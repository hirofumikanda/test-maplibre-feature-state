import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Protocol } from "pmtiles";

const initialCenter = [139.766966, 35.681163];
const initailZoom = 1;
const map = new maplibregl.Map({
  container: "map",
  zoom: initailZoom,
  hash: true,
  center: initialCenter,
  minZoom: 0,
  maxZoom: 8,
  style: "styles/style.json",
});

window.map = map;

const protocol = new Protocol();
maplibregl.addProtocol("pmtiles", protocol.tile);

map.on("load", async () => {
  map.addControl(new maplibregl.NavigationControl());

  // ホバーエフェクトの実装
  let hoveredFeatureId = null;

  map.on("mousemove", "country", (e) => {
    if (e.features.length > 0) {
      // 前回のホバー状態をクリア
      if (hoveredFeatureId !== null) {
        map.setFeatureState(
          {
            source: "country",
            sourceLayer: "country", // source-layerを指定
            id: hoveredFeatureId,
          },
          { hover: false }
        );
      }

      // 新しいフィーチャにホバー状態を設定
      hoveredFeatureId = e.features[0].id;

      if (hoveredFeatureId !== undefined) {
        map.setFeatureState(
          {
            source: "country",
            sourceLayer: "country",
            id: hoveredFeatureId,
          },
          { hover: true }
        );
      }
    }

    map.getCanvas().style.cursor = "pointer";
  });

  map.on("mouseleave", "country", () => {
    if (hoveredFeatureId !== null) {
      map.setFeatureState(
        {
          source: "country",
          sourceLayer: "country",
          id: hoveredFeatureId,
        },
        { hover: false }
      );
    }
    hoveredFeatureId = null;
    map.getCanvas().style.cursor = "";
  });

  let selectedFeatureId = null;
  let popup = null;

  map.on("click", "country", (e) => {
    if (e.features.length > 0) {
      const clickedFeature = e.features[0];
      const clickedId = clickedFeature.id;

      // IDが存在しない場合は処理しない
      if (clickedId === undefined) {
        console.warn("Feature ID is undefined. Check promoteId configuration.");
        return;
      }

      // 同じフィーチャをクリックした場合は選択解除
      if (selectedFeatureId === clickedId) {
        // 前の選択を解除
        map.setFeatureState(
          {
            source: "country",
            sourceLayer: "country",
            id: selectedFeatureId,
          },
          { selected: false }
        );
        selectedFeatureId = null;

        // ポップアップを閉じる
        if (popup) {
          popup.remove();
          popup = null;
        }
      } else {
        // 前回の選択を解除
        if (selectedFeatureId !== null) {
          map.setFeatureState(
            {
              source: "country",
              sourceLayer: "country",
              id: selectedFeatureId,
            },
            { selected: false }
          );
        }

        // 既存のポップアップがあれば削除
        if (popup) {
          popup.remove();
          popup = null;
        }

        // 新しいフィーチャを選択
        selectedFeatureId = clickedId;
        map.setFeatureState(
          {
            source: "country",
            sourceLayer: "country",
            id: selectedFeatureId,
          },
          { selected: true }
        );

        // フィーチャ情報を表示
        const props = clickedFeature.properties;
        const coordinates = e.lngLat;
        
        const popupContent = `
          <div style="font-family: Arial, sans-serif;">
            <p style="margin: 0;">${props.name}</p>
            <p style="margin: 0;">${props.name_ja}</p>
          </div>
        `;

        // 新しいポップアップを作成
        popup = new maplibregl.Popup({ closeOnClick: false })
          .setLngLat(coordinates)
          .setHTML(popupContent)
          .addTo(map);

        // ポップアップが閉じられたときの処理
        popup.on("close", () => {
          if (selectedFeatureId !== null) {
            map.setFeatureState(
              {
                source: "country",
                sourceLayer: "country",
                id: selectedFeatureId,
              },
              { selected: false }
            );
            selectedFeatureId = null;
          }
          popup = null;
        });
      }
    }
  });
});
