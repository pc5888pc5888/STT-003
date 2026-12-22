# STT 人物圖片替換｜2026-12-22

本次授權：依使用者本次上傳的四張人物原圖，替換 STT 與學會網站既有人物圖片。本紀錄僅涵蓋 STT；學會在既有獨立發布分支處理。

## 現行基準與對應

- 基準分支 `main`，commit `7fd02de33ab0bf6e3044b7b9416d4ef5514f06c8`。
- `/eric-chuang`、`/en/eric-chuang`、`/ja/eric-chuang`、`/ko/eric-chuang`：原抱臂肖像換成本次圖三 `image_796a0f5c.webp`。
- `/`、`/en`、`/ja`、`/ko` 首頁下方 `#governance-engagement`：原桌前交握肖像換成本次圖一 `image_4cbf4ed0.webp`。
- 新原檔保存於 `public/visual-approved/portraits-20261222/`；舊資產與歷史紀錄保留。

## 原圖完整性

| 新檔 | 尺寸 | 位元組 | SHA-256 |
| --- | --- | ---: | --- |
| stt-founder-arms-crossed-original.webp | 1344 × 756 | 38952 | 899a708f338f29103bf7fbc6c87fdea4a7c4851d3b2c273bbb12b05c6868c3c7 |
| stt-home-hands-folded-original.webp | 1472 × 697 | 30560 | beeaa05de541be30cdfc5ddd40e041bf3a85d9b55bb57a887dd3e0f0990aa383 |

兩檔直接複製來源位元組，未重繪、裁切、重新壓縮或更動五官、服裝、背景。更新圖片來源、真實寬高、圖片容器比例及人物頁分享預覽／結構化資料。新首頁下方圖片沒有內嵌文字，移除原本遮住舊圖文字的圖層，保留既有可選取文字。

## 保留範圍與驗收

文案、導覽、Logo、表單、文章、書籍、其他視覺與既有驗證規則不變。按既有發布流程，候選版本須通過 `npm run build`，另檢查桌面、平板及手機的受影響區域、五官原貌、文字不重疊與圖片完整比例；正式網址需核對相同候選版本的圖片位元組。此變更紀錄本身不構成部署或全站 QA 通過證明。
