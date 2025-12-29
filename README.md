# test-maplibre-feature-state

MapLibre GL JSの`feature-state`機能を検証するためのテストサイトです。

## 概要

このプロジェクトは、MapLibre GL JSの`setFeatureState`を使用して、地図上のフィーチャに対してホバー効果と選択状態を実装するデモアプリケーションです。

## 主な機能

- **ホバーエフェクト**: 国にマウスを重ねると、その国がハイライト表示されます
- **選択機能**: 国をクリックすると選択状態になり、国名情報がポップアップで表示されます

## 技術スタック

- [MapLibre GL JS](https://maplibre.org/) - オープンソースの地図ライブラリ
- [PMTiles](https://github.com/protomaps/PMTiles) - タイルデータの配信フォーマット
- [Vite](https://vitejs.dev/) - ビルドツール

## セットアップ

### インストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:5173` を開いてください。

## feature-stateの実装について

このプロジェクトでは、以下の2つの状態を`feature-state`で管理しています:

1. **hover**: マウスホバー時の状態
2. **selected**: クリックによる選択状態

```javascript
// ホバー状態の設定例
map.setFeatureState(
  {
    source: "country",
    sourceLayer: "country",
    id: featureId,
  },
  { hover: true }
);

// 選択状態の設定例
map.setFeatureState(
  {
    source: "country",
    sourceLayer: "country",
    id: featureId,
  },
  { selected: true }
);
```

これらの状態は、スタイルファイル(`public/styles/style.json`)内で、塗りつぶし色や透過度の視覚的な表現に使用されます。

## データソース

- [Natural Earth 1:10m Admin 0 - Countries](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/)

## ライセンス

MIT

## デモサイト

https://hirofumikanda.github.io/test-maplibre-feature-state
