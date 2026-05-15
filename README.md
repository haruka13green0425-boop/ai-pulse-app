# AI Pulse

AI最新情報トラッカーです。公開URLで使うには、ローカルURLではなくホスティングサービスへデプロイします。

## 重要

`http://127.0.0.1:4173/app` はこのパソコン専用の確認URLです。スマホや購入者に送っても開けません。

販売用には Render、Railway、VPS などに置いて、発行された `https://...` のURLを共有してください。

## ログイン

初期パスワードは `research0123` です。

公開時は環境変数 `APP_PASSWORD` を設定すると、コードを変えずにパスワードを変更できます。

## Renderで公開する手順

1. このフォルダをGitHubリポジトリにアップロードします。
2. Renderで「New Web Service」を作成します。
3. リポジトリを選びます。
4. Build Command は `npm install`、Start Command は `npm start` にします。
5. Environment に `APP_PASSWORD=research0123` を設定します。
6. デプロイ後に発行される `https://...onrender.com` のURLを購入者へ共有します。

## ローカル確認

```bash
npm start
```

開くURL:

```text
http://127.0.0.1:4173/
```
