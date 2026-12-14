/**
 * 依網址參數 ?p=專案代碼 載入該專案的設定與題庫，再啟動測驗程式。
 * 專案資料位於 projects/<專案代碼>/project.js 與 questions.js。
 */
(function () {
  "use strict";

  // 顯示入口頁（輸入專案代號）；notFound 為 true 時提示查無此代號
  function fail(notFound) {
    document.getElementById("view-home").hidden = true;
    document.getElementById("view-noproject").hidden = false;
    var CFG = window.QUIZ_CONFIG;
    [[".js-category", CFG.category], [".js-instructor", CFG.instructor]].forEach(function (x) {
      Array.prototype.forEach.call(document.querySelectorAll(x[0]), function (el) { el.textContent = x[1]; });
    });
    var form = document.getElementById("entry-form");
    var err = document.getElementById("entry-error");
    if (notFound === true) {
      err.textContent = "查無此專案代號「" + code + "」，請確認後重新輸入。";
      form.elements.code.value = code;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = form.elements.code.value.trim().toLowerCase();
      if (!CODE_RE.test(v)) { err.textContent = "專案代號格式不正確，請確認後重新輸入。"; return; }
      window.location.search = "?p=" + encodeURIComponent(v);
    });
  }

  // 程式版本號：修改 js/app.js 後請更新（並同步 index.html 的 ?v=），避免瀏覽器使用舊的快取檔
  var VERSION = "20261214d";
  // 專案設定與題庫每 5 分鐘換一次網址參數，修改題目後不必改版本號也會很快生效
  var FRESH = Math.floor(Date.now() / 300000);

  function load(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.body.appendChild(s);
    });
  }

  // 僅允許小寫英數字及連字號，避免載入非預期路徑
  var CODE_RE = /^[a-z0-9](?:[a-z0-9-]{0,30}[a-z0-9])$/;
  var m = /[?&]p=([^&#]*)/.exec(window.location.search);
  var code = "";
  try { code = m ? decodeURIComponent(m[1]).trim().toLowerCase() : ""; } catch (e) { code = ""; }
  if (!code) return fail();
  if (!CODE_RE.test(code)) { code = code.slice(0, 32).replace(/[^a-z0-9-]/g, ""); return fail(true); }

  var base = "projects/" + code + "/";
  load(base + "project.js?t=" + FRESH).then(function () {
    var P = window.PROJECT;
    if (!P || P.code !== code) throw new Error("project code mismatch");
    var CFG = window.QUIZ_CONFIG;
    ["passScore", "recordEndpoint"].forEach(function (k) {
      if (P[k] !== undefined && P[k] !== "") CFG[k] = P[k];
    });
    return load(base + "questions.js?t=" + FRESH);
  }).then(function () {
    if (!Array.isArray(window.COURSES) || !window.COURSES.length) throw new Error("no courses");
    return load("js/app.js?v=" + VERSION);
  }).catch(function () { fail(true); });
})();
