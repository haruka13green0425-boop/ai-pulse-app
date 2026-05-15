const categoryLabels = {
  official: "公式",
  paper: "論文",
  news: "ニュース・記事"
};

let activeFilter = "all";
let items = [];
const saved = new Set(JSON.parse(localStorage.getItem("savedItems") || "[]"));

const login = document.getElementById("login");
const app = document.getElementById("app");
const cards = document.getElementById("cards");
const statusText = document.getElementById("status");
const refreshButton = document.getElementById("refreshButton");

function showApp() {
  login.classList.add("hidden");
  app.classList.remove("hidden");
  window.history.replaceState(null, "", "/app");
  loadInitialItems();
}

function showLogin() {
  app.classList.add("hidden");
  login.classList.remove("hidden");
  window.history.replaceState(null, "", "/");
}

document.getElementById("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = document.getElementById("loginError");
  error.textContent = "";

  const response = await fetch("/api/login", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password: document.getElementById("password").value })
  });

  if (response.ok) {
    showApp();
    return;
  }

  error.textContent = "パスワードが違います。";
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach((target) => target.classList.toggle("active", target === button));
    render();
  });
});

refreshButton.addEventListener("click", async () => {
  refreshButton.classList.add("loading");
  statusText.textContent = "最新情報を取得しています...";
  try {
    const response = await fetch("/api/latest", { cache: "no-store" });
    if (response.status === 401) {
      showLogin();
      return;
    }
    items = await response.json();
    statusText.textContent = `更新しました。${new Date().toLocaleString("ja-JP")} 時点の候補を表示しています。`;
    render();
  } catch {
    statusText.textContent = "取得できませんでした。保存済みの情報を表示しています。";
  } finally {
    refreshButton.classList.remove("loading");
  }
});

async function loadInitialItems() {
  statusText.textContent = "";
  const response = await fetch("/api/items", { cache: "no-store" });
  if (response.status === 401) {
    showLogin();
    return;
  }
  items = await response.json();
  render();
}

function render() {
  const filtered = activeFilter === "all" ? items : items.filter((item) => item.category === activeFilter);
  cards.innerHTML = filtered.map(renderCard).join("");
  cards.querySelectorAll("[data-save]").forEach((button) => {
    button.addEventListener("click", () => {
      const url = button.dataset.save;
      if (saved.has(url)) saved.delete(url);
      else saved.add(url);
      localStorage.setItem("savedItems", JSON.stringify([...saved]));
      button.classList.toggle("saved", saved.has(url));
    });
  });
}

function renderCard(item) {
  const regularTags = item.tags.filter((tag) => !["重要", "新", "便利"].includes(tag));
  const badgeTags = item.tags.filter((tag) => ["重要", "新", "便利"].includes(tag));
  return `
    <article class="card">
      ${item.featured ? `<div class="star" aria-label="注目">${icon("star")}</div>` : ""}
      <div class="meta">
        <span class="meta-icon">${item.category === "paper" ? icon("paper") : icon("globe")}</span>
        <span class="category">${categoryLabels[item.category]}</span>
        <span>·</span>
        <span>${escapeHtml(item.source)}</span>
        <span>·</span>
        <span>${escapeHtml(item.date)}</span>
      </div>
      <h2>${escapeHtml(item.title)}</h2>
      <p>${escapeHtml(item.summary)}</p>
      <div class="badges">${badgeTags.map(renderBadge).join("")}</div>
      <div class="card-footer">
        <div class="tags">${regularTags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</div>
        <div class="actions">
          <button class="small-icon ${saved.has(item.url) ? "saved" : ""}" data-save="${escapeHtml(item.url)}" title="保存" aria-label="保存">${icon("bookmark")}</button>
          <a class="small-icon" href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer" title="ソースを開く" aria-label="ソースを開く">${icon("external")}</a>
        </div>
      </div>
    </article>
  `;
}

function renderBadge(tag) {
  const className = tag === "重要" ? "important" : tag === "新" ? "new" : "useful";
  return `<span class="badge ${className}">${tag}</span>`;
}

function icon(name) {
  const paths = {
    star: "M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27Z",
    globe: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6 9h-3.1a15.4 15.4 0 0 0-1.05-5A8.02 8.02 0 0 1 18 11Zm-6-6.8c.7 1.02 1.28 3.14 1.45 6.8h-2.9C10.72 7.34 11.3 5.22 12 4.2ZM4 13h3.1c.15 1.88.52 3.6 1.05 5A8.02 8.02 0 0 1 4 13Zm3.1-2H4a8.02 8.02 0 0 1 4.15-5 15.4 15.4 0 0 0-1.05 5ZM12 19.8c-.7-1.02-1.28-3.14-1.45-6.8h2.9c-.17 3.66-.75 5.78-1.45 6.8ZM15.85 18c.53-1.4.9-3.12 1.05-5H20a8.02 8.02 0 0 1-4.15 5Z",
    paper: "M6 2h9l5 5v15H6V2Zm8 1.5V8h4.5L14 3.5ZM8 12h8v2H8v-2Zm0 4h8v2H8v-2Z",
    bookmark: "M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Zm1 2v12.55l5-2.86 5 2.86V5H7Z",
    external: "M14 3h7v7h-2V6.41l-9.3 9.3-1.4-1.42 9.29-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z"
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function boot() {
  const response = await fetch("/api/session", { cache: "no-store" });
  const session = await response.json();
  if (session.authenticated) showApp();
  else showLogin();
}

boot();
