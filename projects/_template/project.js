/**
 * 專案設定（每個專案／客戶一份）
 * 測驗網址：index.html?p=請改成專案代碼
 */
window.PROJECT = {
  // 專案代碼：必須與資料夾名稱相同（小寫英數字及連字號，例如 p01、p02-maple）
  code: "請改成專案代碼",
  // 專案名稱（僅供自己辨識及測驗紀錄使用，不會顯示在證書上）
  name: "○○公司 ISMS 導入專案",
  // 公司名稱：固定帶入受測者資料及證書，學員不可修改；留空則由學員自行填寫
  company: "○○股份有限公司",
  // 證書編號中的專案識別碼（2–6 碼英數字），例：ISMS-P01-C02-20261214-A1B2C3
  certCode: "P02",
  // 及格分數（滿分 100）；不設定則使用 js/config.js 的預設值
  passScore: 70,
  // 選用：本專案的測驗紀錄回傳網址（Google Apps Script，見 apps-script/Code.gs）；留空則不回傳
  recordEndpoint: ""
};
