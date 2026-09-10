# 國豐融資品牌更新

- 對外服務品牌：國豐融資。
- 營運及登記名稱：國豐當舖，登記名稱未變更。
- 網址、文章 slug、服務分類、電話、地址、統編與 LINE 連結不變。
- 保留當舖法律與服務類型用語，不以品牌名推論營運者是銀行或一般融資公司。
- 頁首、頁尾、文章及諮詢文案、metadata、結構化資料與分享圖片同步新品牌。
- 原始歷史圖片保留備存；網頁使用共用圖片底標與三張新版招牌圖片。

## 圖片

使用內建 image generation 編輯工具，僅更換品牌文字並保留原有構圖與錢超人。
共同提示詞：將招牌及底部「國豐當舖」改成「國豐融資」，其餘文章標題、文件文字、
構圖、藍金配色、1000 元錢超人表情、雙手、雙腳及披風不變，不裁切。
合法當舖封面另外保留圓形「當」標誌與合法當舖主題字樣。

輸出位置與最佳化檔案大小：
- `public/assets/knowledge/car-loan-keep-car-hero-finance.webp`：117,676 bytes。
- `public/assets/knowledge/car-loan-keep-car-process-finance.webp`：122,534 bytes。
- `public/assets/knowledge/legal-pawnshop-checklist-hero-finance.webp`：116,866 bytes。

分享圖片由 `/brand-share/[slug]` 於建置時產生，使用原始獨立錢超人與新品牌文字，
不再使用含舊品牌底標的文章圖片；不更改 Article 與 canonical 的頁面網址。

## 驗證與部署

發布前執行 lint、build、手機版導覽與文章圖檢查，逐一檢查 sitemap 所列頁面的
HTTP 狀態、品牌、登記名稱、結構化資料與水平溢出。GitHub main 交由 Vercel 部署，
部署後再驗證正式站；不需要資料庫 migration、新環境變數或 DNS 變更。
