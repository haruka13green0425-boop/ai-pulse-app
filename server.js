const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = process.env.PORT || 4173;
const publicDir = path.join(__dirname, "public");
const PASSWORD = process.env.APP_PASSWORD || "research0123";
const AUTH_COOKIE = "ai_pulse_auth=ok";

const fallbackItems = [
  {
    category: "official",
    source: "OpenAI",
    date: "2026/05/15",
    title: "ChatGPTにお金の管理機能が追加（米国版）",
    summary: "自分の銀行口座と連携して、AIにお金の管理や貯金の相談ができるので、家計を整えたいときに便利です。",
    tags: ["重要", "新", "便利", "chatgpt", "finance", "personal-assistant"],
    url: "https://openai.com/index/personal-finance-chatgpt",
    featured: true
  },
  {
    category: "official",
    source: "OpenAI",
    date: "2026/05/14",
    title: "スマホのChatGPTでCodexが利用可能に",
    summary: "パソコンが手元にない外出先でも、スマホからプログラミング作業をAIに進めてもらえるので便利です。",
    tags: ["重要", "新", "便利", "openai-codex", "chatgpt-mobile", "coding"],
    url: "https://openai.com/index/work-with-codex-from-anywhere",
    featured: true
  },
  {
    category: "official",
    source: "Google Workspace Updates",
    date: "2026/05/13",
    title: "Geminiが学習管理システムのMoodleに対応",
    summary: "学校の先生や生徒が、使い慣れた学習管理ツールの中でAIの助けを借りたいときに便利です。",
    tags: ["重要", "新", "便利", "google-workspace", "gemini", "education"],
    url: "http://workspaceupdates.googleblog.com/2026/05/workspace-assignments-lti-and-gemini-lti-for-moodle.html",
    featured: true
  },
  {
    category: "official",
    source: "OpenAI",
    date: "2026/05/11",
    title: "OpenAIが企業向け支援のDeployCoを設立",
    summary: "会社でAIを本格的に導入して仕事の成果を出したいときに、専門的なサポートが受けられるので便利です。",
    tags: ["重要", "新", "便利", "openai", "enterprise", "deployment"],
    url: "https://openai.com/index/openai-launches-the-deployment-company",
    featured: true
  },
  {
    category: "official",
    source: "Google Workspace Updates",
    date: "2026/05/08",
    title: "GmailのAI執筆機能が大幅に進化",
    summary: "過去のメールやGoogleドライブの資料をAIが自動で読み取って、下書きを完璧にしてくれるので時短になります。",
    tags: ["重要", "新", "便利", "gmail", "google-workspace", "writing-assistant"],
    url: "http://workspaceupdates.googleblog.com/2026/05/improvements-to-help-me-write-in-gmail.html",
    featured: true
  },
  {
    category: "official",
    source: "OpenAI",
    date: "2026/05/07",
    title: "最新モデルGPT-5.5がサイバー防衛に対応",
    summary: "最新の非常に賢いAIを使って、サイバー攻撃から会社のシステムを守りたい専門家の方に便利です。",
    tags: ["重要", "新", "便利", "gpt-5-5", "cybersecurity", "openai"],
    url: "https://openai.com/index/gpt-5-5-with-trusted-access-for-cyber",
    featured: true
  },
  {
    category: "official",
    source: "Google Workspace Updates",
    date: "2026/05/07",
    title: "Google Meetの自動連携がより便利に",
    summary: "会議の議事録やメモができた後に、別の作業を自動で始める設定が楽になります。多くの会議をまとめて効率化したいときに活躍します。",
    tags: ["重要", "新", "便利", "google-meet", "gemini", "automation"],
    url: "http://workspaceupdates.googleblog.com/2026/05/improvements-to-meet-starter-step-and-Calendar-time-blocking-capabilities-in-Google-Workspace-Studio.html",
    featured: true
  },
  {
    category: "official",
    source: "Microsoft 365 Blog",
    date: "2026/05/02",
    title: "Microsoft Agent 365が一般公開開始",
    summary: "社内で増えすぎたAIエージェントを一箇所でまとめて管理・保護したいときに役立ちます。",
    tags: ["重要", "新", "便利", "microsoft-365", "agent", "management"],
    url: "https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/",
    featured: true
  },
  {
    category: "official",
    source: "Microsoft 365 Blog",
    date: "2026/04/23",
    title: "OfficeアプリのAI自律機能が正式公開",
    summary: "Word、Excel、PowerPointでAIが自律的に作業をこなしてくれるので、事務作業が圧倒的に早く終わります。",
    tags: ["重要", "新", "便利", "microsoft-365", "copilot", "productivity"],
    url: "https://www.microsoft.com/en-us/microsoft-365/blog/2026/04/22/copilots-agentic-capabilities-in-word-excel-and-powerpoint-are-generally-available/",
    featured: true
  },
  {
    category: "official",
    source: "Google (The Keyword AI)",
    date: "2026/04/17",
    title: "Geminiで自分好みの画像を作る新機能",
    summary: "自分だけの思い出の写真を使って、世界に一つだけの画像を Gemini で作れるようになります。SNSの投稿や資料に使う自分らしい画像が必要なときに便利です。",
    tags: ["重要", "新", "便利", "gemini", "image-generation", "google-photos"],
    url: "https://blog.google/innovation-and-ai/products/gemini-app/personal-intelligence-nano-banana/",
    featured: true
  },
  {
    category: "news",
    source: "The Verge AI",
    date: "2026/05/15",
    title: "ChatGPTが銀行口座と連携可能に OpenAIが発表",
    summary: "銀行口座から支出情報を自動で読み取れるので、家計簿や経費の管理が格段に楽になります。",
    tags: ["重要", "新", "便利", "chatgpt-plaid", "finance", "open-banking"],
    url: "https://www.theverge.com/ai-artificial-intelligence/931122/openai-chatgpt-financial-accounts-plaid-connection",
    featured: true
  },
  {
    category: "news",
    source: "The Decoder",
    date: "2026/05/15",
    title: "OpenAI、Codexをスマホ版アプリで公開",
    summary: "スマホでAIにプログラミングを任せられるようになります。外出先でコードを確認したり、ちょっとした修正を指示したい時に役立ちます。",
    tags: ["重要", "新", "便利", "openai", "codex", "mobile-app"],
    url: "https://the-decoder.com/openai-makes-its-ai-coding-assistant-codex-available-on-ios-and-android/",
    featured: true
  },
  {
    category: "news",
    source: "ITmedia AI+",
    date: "2026/05/15",
    title: "「中小企業向けClaude」登場 各種SaaSと連携し業務を代行",
    summary: "事務作業をAIが代わりに行ってくれるので、人手不足で忙しい中小企業の強い味方になります。",
    tags: ["重要", "新", "便利", "anthropic-claude", "saas-integration", "automation"],
    url: "https://www.itmedia.co.jp/aiplus/articles/2605/15/news094.html",
    featured: true
  },
  {
    category: "news",
    source: "TechCrunch AI",
    date: "2026/05/15",
    title: "OpenAIがCodexのスマホ対応を発表",
    summary: "仕事の合間や移動中など、場所を選ばずAIと協力して開発が進められるようになります。忙しい時の作業効率アップに大きく貢献します。",
    tags: ["重要", "新", "便利", "open-ai-mobile", "codex", "productivity"],
    url: "https://techcrunch.com/2026/05/14/openai-says-codex-is-coming-to-your-phone/",
    featured: true
  },
  {
    category: "official",
    source: "Google Workspace Updates",
    date: "2026/05/15",
    title: "Googleアプリのセキュリティ自動設定機能",
    summary: "社内で使うアプリのセキュリティ設定をまとめて自動で強化できます。IT管理者の作業の手間を減らしつつ、会社のデータを守るのに役立ちます。",
    tags: ["新", "便利", "google-workspace", "security", "admin"],
    url: "http://workspaceupdates.googleblog.com/2026/05/default-CAA-for-SAML.html",
    featured: true
  },
  {
    category: "official",
    source: "OpenAI",
    date: "2026/05/08",
    title: "Codexを安全に運用するセキュリティ向上策表",
    summary: "プログラミングを助けてくれるAIを、安全に動かすための仕組みについて知りたいときに役立ちます。",
    tags: ["新", "便利", "codex", "security", "safety-standards"],
    url: "https://openai.com/index/running-codex-safely",
    featured: true
  },
  {
    category: "official",
    source: "OpenAI",
    date: "2026/05/12",
    title: "AutoScout24がAIで開発を効率化",
    summary: "エンジニアが開発をスピードアップし、より良いコードを書くための具体的な事例として参考にできます。",
    tags: ["便利", "openai-codex", "case-study", "software-development"],
    url: "https://openai.com/index/autoscout24",
    featured: false
  },
  {
    category: "official",
    source: "OpenAI",
    date: "2026/05/11",
    title: "企業がAI活用を拡大するためのガイドライン",
    summary: "大きな組織でAIを安全かつ効果的に広めていくためのコツを学びたいときに参考になります。",
    tags: ["便利", "enterprise-ai", "openai", "scaling-ai"],
    url: "https://openai.com/business/guides-and-resources/how-enterprises-are-scaling-ai",
    featured: false
  },
  {
    category: "official",
    source: "OpenAI",
    date: "2026/05/14",
    title: "ChatGPTが繊細な会話の状況理解を向上",
    summary: "少しデリケートな話題でも、AIが状況を正しく理解し、より安全で適切な返答をしてくれるようになるアップデートです。",
    tags: ["新", "chatgpt", "safety", "context-awareness"],
    url: "https://openai.com/index/chatgpt-recognize-context-in-sensitive-conversations",
    featured: false
  },
  {
    category: "official",
    source: "Google (The Keyword AI)",
    date: "2026/05/09",
    title: "有名クリエイターがAIで中小企業広告を作成",
    summary: "小さなお店を経営している人が、AIを使ってプロのような広告を作りたいときに役立つヒントが得られます。",
    tags: ["新", "google", "ads", "marketing"],
    url: "https://blog.google/company-news/inside-google/company-announcements/the-small-brief/",
    featured: false
  },
  {
    category: "official",
    source: "OpenAI",
    date: "2026/05/12",
    title: "2026年初頭のChatGPT普及状況のレポート",
    summary: "AIが世の中でどのように普及しているかのデータを確認し、最新のトレンドを把握するのに使えます。",
    tags: ["chatgpt", "market-trends", "adoption"],
    url: "https://openai.com/signals/research/2026q1-update",
    featured: false
  },
  {
    category: "official",
    source: "Google (The Keyword AI)",
    date: "2026/04/25",
    title: "Geminiを使った整理整頓の8つのコツ",
    summary: "部屋の片付けやメールの整理など、身の回りのことをAIですっきり整えたいときにすぐ使えます。",
    tags: ["gemini", "productivity-tips", "organization"],
    url: "https://blog.google/products-and-platforms/products/gemini/gemini-spring-cleaning-tips/",
    featured: false
  },
  {
    category: "news",
    source: "ZDNET AI",
    date: "2026/05/15",
    title: "契約書の不備を見抜くClaudeの新機能",
    summary: "難しい契約書の内容をAIがチェックしてくれます。仕事で契約書を読む時間を短縮したい時や、内容に不安がある時に心強い味方になります。",
    tags: ["新", "便利", "claude", "legal-ai", "small-business"],
    url: "https://www.zdnet.com/article/claude-small-business-contract-review-ai-no-lawyer/",
    featured: true
  },
  {
    category: "paper",
    source: "arXiv (prompting)",
    date: "2026/05/15",
    title: "Webエージェントを守る防御技術WARDの開発",
    summary: "ネット上の情報を勝手に見にいくAIが、悪意のあるサイトから攻撃されるのを防ぐ技術です。安全な利用に役立ちます。",
    tags: ["新", "便利", "prompt-injection", "web-agents", "security"],
    url: "https://arxiv.org/search/cs?query=prompt+injection+web+agents+WARD&searchtype=all",
    featured: false
  },
  {
    category: "paper",
    source: "arXiv (LLM応用)",
    date: "2026/05/15",
    title: "プライバシーを守る小型AIでの教材作成",
    summary: "個人情報を守るために、スマホなどで動く小さなAIを使ってテスト問題を作る研究です。塾や学校などで安全にAIを活用したいときに参考になります。",
    tags: ["新", "便利", "slm", "education-tech", "privacy-first"],
    url: "https://arxiv.org/search/cs?query=small+language+model+education+privacy&searchtype=all",
    featured: false
  },
  {
    category: "paper",
    source: "arXiv (LLM応用)",
    date: "2026/05/14",
    title: "関税分類を正確に行うAIエージェントの開発",
    summary: "複雑な輸出入の分類ルールを正しく判断できるため、専門知識が必要な通関業務の助けになります。",
    tags: ["新", "便利", "agentic-workflow", "logistics-ai", "reasoning"],
    url: "https://arxiv.org/search/cs?query=tariff+classification+ai+agent&searchtype=all",
    featured: false
  },
  {
    category: "paper",
    source: "OpenAlex (RAG agent)",
    date: "2026/05/14",
    title: "最新AIを使ったネット情報収集の最新手法",
    summary: "ネット上の情報を自動で集める作業に最新AIを組み込む方法をまとめています。競合調査や市場分析でデータを賢く集めたい時に非常に役立ちます。",
    tags: ["新", "便利", "web-scraping_llm", "data-extraction"],
    url: "https://openalex.org/works?search=web%20scraping%20large%20language%20model%20RAG%20agent",
    featured: false
  },
  {
    category: "paper",
    source: "OpenAlex (RAG agent)",
    date: "2026/05/14",
    title: "企業での生成AI活用と自律型エージェントの構築",
    summary: "契約書の確認や報告書の作成を自動化する仕組みが学べるので、事務効率を上げたい時に役立ちます。",
    tags: ["新", "便利", "rag-agents", "enterprise-ai", "workflow-automation"],
    url: "https://openalex.org/works?search=RAG%20agent%20enterprise%20generative%20AI",
    featured: false
  },
  {
    category: "news",
    source: "Zapier AI",
    date: "2026/05/13",
    title: "財務リーダー向けのAI活用ガイド発表",
    summary: "経理や財務の仕事をAIで自動化したい時に役立ちます。月次決算などの作業を効率化して、チーム全体の負担を減らすヒントが詰まっています。",
    tags: ["新", "便利", "finance-ai", "workflow", "automation"],
    url: "https://zapier.com/blog/ai-finance/",
    featured: false
  },
  {
    category: "paper",
    source: "OpenAlex (ChatGPT 実務)",
    date: "2026/05/13",
    title: "金融業界におけるAI活用のルールと信頼性",
    summary: "銀行などの金融機関が、信頼を守りつつどうAIを導入・規制しているかを解説しています。企業のコンプライアンス担当がルール作りをするヒントになります。",
    tags: ["新", "便利", "finance", "regulation", "transparency"],
    url: "https://openalex.org/works?search=ChatGPT%20finance%20regulation%20transparency",
    featured: false
  },
  {
    category: "news",
    source: "Zapier AI",
    date: "2026/05/13",
    title: "CodexとCursorのどちらを選ぶべきか？",
    summary: "自分にぴったりのAI開発ツールを選びたい時に役立ちます。自動で作業を任せるか、一緒にコードを書くか、目的に合わせてツールを使い分けられます。",
    tags: ["便利", "codex", "cursor", "coding-tool対比"],
    url: "https://zapier.com/blog/codex-vs-cursor/",
    featured: false
  },
  {
    category: "paper",
    source: "OpenAlex (LLM 業務応用)",
    date: "2026/05/13",
    title: "採用活動に生成AIとビデオ会議を導入する調査結果",
    summary: "AIが面接をサポートしてくれるので、採用にかかる時間や手間を減らして良い人材を見つけやすくなります。",
    tags: ["便利", "hr-tech", "recruitment", "generative-ai"],
    url: "https://www.frontiersin.org/journals/artificial-intelligence/articles/10.3389/frai.2026.1784986/pdf",
    featured: false
  }
];

const feeds = [
  { category: "news", source: "The Verge AI", url: "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml" },
  { category: "news", source: "TechCrunch AI", url: "https://techcrunch.com/category/artificial-intelligence/feed/" },
  { category: "official", source: "Google (The Keyword AI)", url: "https://blog.google/technology/ai/rss/" },
  { category: "official", source: "Microsoft 365 Blog", url: "https://www.microsoft.com/en-us/microsoft-365/blog/feed/" }
];

function send(res, status, body, type = "text/plain; charset=utf-8") {
  res.writeHead(status, { "content-type": type, "cache-control": "no-store" });
  res.end(body);
}

function parseCookies(req) {
  return Object.fromEntries((req.headers.cookie || "").split(";").map((part) => {
    const [key, ...value] = part.trim().split("=");
    return [key, value.join("=")];
  }).filter(([key]) => key));
}

function isAuthenticated(req) {
  return parseCookies(req).ai_pulse_auth === "ok";
}

function readBody(req) {
  return new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 4096) req.destroy();
    });
    req.on("end", () => resolve(body));
    req.on("error", () => resolve(""));
  });
}

function clean(text = "") {
  return text
    .replace(/<!\[CDATA\[|\]\]>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(input) {
  const date = input ? new Date(input) : new Date();
  if (Number.isNaN(date.getTime())) return new Date().toLocaleDateString("ja-JP");
  return date.toLocaleDateString("ja-JP", { year: "numeric", month: "2-digit", day: "2-digit" });
}

function getTag(title, fallback) {
  const lower = title.toLowerCase();
  if (lower.includes("codex")) return "codex";
  if (lower.includes("chatgpt")) return "chatgpt";
  if (lower.includes("gemini")) return "gemini";
  if (lower.includes("agent")) return "agent";
  if (lower.includes("security") || lower.includes("safe")) return "security";
  return fallback;
}

function parseRss(xml, feed) {
  return [...xml.matchAll(/<item\b[\s\S]*?<\/item>/gi)].slice(0, 4).map((match) => {
    const item = match[0];
    const title = clean((item.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]);
    const url = clean((item.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || [])[1]);
    const date = clean((item.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/i) || item.match(/<dc:date[^>]*>([\s\S]*?)<\/dc:date>/i) || [])[1]);
    if (!title || !url) return null;
    return {
      category: feed.category,
      source: feed.source,
      date: formatDate(date),
      title,
      summary: "更新ボタンで取得した最新候補です。元アプリと同じ出どころ区分で、AIに関係する新着情報として確認できます。",
      tags: ["新", "便利", getTag(title, "ai-news")],
      url,
      featured: true
    };
  }).filter(Boolean);
}

function parseArxiv(xml) {
  return [...xml.matchAll(/<entry\b[\s\S]*?<\/entry>/gi)].slice(0, 6).map((match) => {
    const item = match[0];
    const title = clean((item.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]);
    const url = clean((item.match(/<id[^>]*>([\s\S]*?)<\/id>/i) || [])[1]);
    const date = clean((item.match(/<published[^>]*>([\s\S]*?)<\/published>/i) || [])[1]);
    if (!title || !url) return null;
    return {
      category: "paper",
      source: title.toLowerCase().includes("prompt") ? "arXiv (prompting)" : "arXiv (LLM応用)",
      date: formatDate(date),
      title,
      summary: "arXivから取得したAI関連の最新論文候補です。研究動向や実務応用の把握に使えます。",
      tags: ["新", "便利", getTag(title, "llm"), "research"],
      url,
      featured: false
    };
  }).filter(Boolean);
}

async function fetchLatest() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const feedJobs = feeds.map(async (feed) => {
      const res = await fetch(feed.url, { signal: controller.signal, headers: { "user-agent": "AI Pulse local clone" } });
      return parseRss(await res.text(), feed);
    });
    const arxivUrl = "https://export.arxiv.org/api/query?search_query=all:%28large%20language%20model%20OR%20AI%20agent%20OR%20prompting%29&sortBy=submittedDate&sortOrder=descending&max_results=6";
    const arxivJob = fetch(arxivUrl, { signal: controller.signal, headers: { "user-agent": "AI Pulse local clone" } })
      .then((res) => res.text())
      .then(parseArxiv);
    const results = (await Promise.allSettled([...feedJobs, arxivJob]))
      .flatMap((r) => r.status === "fulfilled" ? r.value : []);
    return uniqueByUrl([...results, ...fallbackItems]).slice(0, 36);
  } catch {
    return fallbackItems;
  } finally {
    clearTimeout(timer);
  }
}

function uniqueByUrl(items) {
  const seen = new Set();
  return items.filter((item) => {
    const key = item.url || item.title;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  if (url.pathname === "/api/session") {
    return send(res, 200, JSON.stringify({ authenticated: isAuthenticated(req) }), "application/json; charset=utf-8");
  }
  if (url.pathname === "/health") {
    return send(res, 200, "ok");
  }
  if (url.pathname === "/api/login" && req.method === "POST") {
    const body = await readBody(req);
    let password = "";
    try {
      password = JSON.parse(body).password || "";
    } catch {
      password = "";
    }
    if (password === PASSWORD) {
      res.writeHead(200, {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        "set-cookie": `${AUTH_COOKIE}; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400`
      });
      return res.end(JSON.stringify({ ok: true }));
    }
    return send(res, 401, JSON.stringify({ ok: false }), "application/json; charset=utf-8");
  }
  if (url.pathname === "/api/items") {
    if (!isAuthenticated(req)) return send(res, 401, JSON.stringify({ error: "Unauthorized" }), "application/json; charset=utf-8");
    return send(res, 200, JSON.stringify(fallbackItems), "application/json; charset=utf-8");
  }
  if (url.pathname === "/api/latest") {
    if (!isAuthenticated(req)) return send(res, 401, JSON.stringify({ error: "Unauthorized" }), "application/json; charset=utf-8");
    return send(res, 200, JSON.stringify(await fetchLatest()), "application/json; charset=utf-8");
  }

  const filePath = url.pathname === "/" || url.pathname === "/app" ? path.join(publicDir, "index.html") : path.join(publicDir, url.pathname);
  if (!filePath.startsWith(publicDir)) return send(res, 403, "Forbidden");
  fs.readFile(filePath, (err, data) => {
    if (err) return send(res, 404, "Not found");
    const ext = path.extname(filePath);
    const type = ext === ".html" ? "text/html; charset=utf-8" : ext === ".css" ? "text/css; charset=utf-8" : ext === ".js" ? "text/javascript; charset=utf-8" : "application/octet-stream";
    send(res, 200, data, type);
  });
});

server.listen(PORT, () => {
  console.log(`AI Pulse clone: http://localhost:${PORT}`);
});
