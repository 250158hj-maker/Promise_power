# TypeScript実行環境

## セットアップ完了！

このプロジェクトにTypeScript実行環境が構築されました。

## プロジェクト構成

```
CreatingPromises/
├── src/
│   └── app.ts          # TypeScriptソースファイル
│   └── index.html
├── dist/               # コンパイル済みJavaScript（自動生成）
│   ├── app.js
│   └── app.js.map
├── package.json
└── tsconfig.json       # TypeScript設定ファイル
```

## 利用可能なコマンド

- `npm run build` - TypeScriptをコンパイル
- `npm run watch` - ファイル変更を監視して自動コンパイル
- `npm run dev` - ビルドしてNode.jsで実行

## 使い方

1. `src/app.ts`でTypeScriptコードを編集
2. `npm run build`でコンパイル
3. `index.html`をブラウザで開いて確認

または、開発中は `npm run watch` で自動コンパイルを有効にできます！
