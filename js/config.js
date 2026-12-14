/**
 * 網站共用設定（所有專案共用）
 * 各專案的公司名稱、題庫、及格分數、紀錄回傳網址在 projects/<專案代碼>/ 內設定。
 */
window.QUIZ_CONFIG = {
  siteTitle: "ISMS 課程課後測驗",
  category: "ISMS專業課程教育訓練",
  instructor: "羅宇倫 Allan Lo",
  // 講師簽名圖檔（透明背景 PNG），留空則不顯示
  signature: "img/signature.png",
  // 及格分數（滿分 100）預設值，專案可各自覆寫
  passScore: 70,
  // 證書編號前綴
  certPrefix: "ISMS",
  // 測驗紀錄回傳網址預設值（通常留空，由各專案的 project.js 設定）
  recordEndpoint: ""
};
