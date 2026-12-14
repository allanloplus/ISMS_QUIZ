/**
 * 依網址參數 ?p=專案代碼 載入該專案的設定與題庫，再啟動測驗程式。
 * 專案資料位於 projects/<專案代碼>/project.js 與 questions.js。
 */
(function () {
  "use strict";

  function fail() {
    document.getElementById("view-home").hidden = true;
    document.getElementById("view-noproject").hidden = false;
  }

  function load(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.body.appendChild(s);
    });
  }

  var m = /[?&]p=([^&#]*)/.exec(window.location.search);
  var code = m ? decodeURIComponent(m[1]) : "";
  // 僅允許小寫英數字，避免載入非預期路徑
  if (!/^[a-z0-9]{4,32}$/.test(code)) return fail();

  var base = "projects/" + code + "/";
  load(base + "project.js").then(function () {
    var P = window.PROJECT;
    if (!P || P.code !== code) throw new Error("project code mismatch");
    var CFG = window.QUIZ_CONFIG;
    ["passScore", "recordEndpoint"].forEach(function (k) {
      if (P[k] !== undefined && P[k] !== "") CFG[k] = P[k];
    });
    return load(base + "questions.js");
  }).then(function () {
    if (!Array.isArray(window.COURSES) || !window.COURSES.length) throw new Error("no courses");
    return load("js/app.js");
  }).catch(fail);
})();
