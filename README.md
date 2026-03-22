# やること管理アプリ

シンプルなToDo管理アプリです。Next.js + TypeScript + Tailwind CSS で構築されています。

## 機能

- ✅ タスクの追加（Enterキーまたはボタンで追加）
- ✅ 完了チェック（クリックで完了/未完了を切り替え）
- ✅ タスクの削除（個別削除 & 完了済み一括削除）
- ✅ フィルタリング（すべて / 未完了 / 完了済み）
- ✅ ローカルストレージでデータを保持

## 開発環境の起動

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## Vercelへのデプロイ

1. このプロジェクトをGitHubにプッシュ
2. [Vercel](https://vercel.com) にアクセスしてGitHubと連携
3. リポジトリを選択して「Deploy」をクリック

設定は不要です。Vercelが自動的にNext.jsプロジェクトを検出してデプロイします。

## 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **データ保存**: localStorage
