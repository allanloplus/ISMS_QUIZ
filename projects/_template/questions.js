/**
 * 課程與測驗題庫（本專案專用）— 範本
 *
 * 做法：複製現有專案的 questions.js 過來，再依本專案的程序書修改題目、答案與說明。
 *
 * 每門課程：
 *   id       課程代碼（C01–C04，會出現在證書編號中）
 *   title    課程名稱（印於證書）
 *   subtitle 課程簡述（顯示於課程列表）
 *   hours    課程時數（印於證書）
 *   questions 題目陣列，各課程配分合計應為 100
 *
 * 每一題：
 *   type     "tf" 是非題（answer 為 true／false）或 "mc" 選擇題（answer 為 "A"–"D"）
 *   points   配分
 *   q        題目
 *   options  選擇題的選項（依序為 A、B、C、D）
 *   explain  說明／依據（僅在通過後的解答附件顯示）
 *   計算題：加上 section: "calc"、no: "16(1)"，第一小題另加 scenario（題目情境）
 */
window.COURSES = [
  {
    id: "C01",
    title: "ISO 27001標準簡介",
    subtitle: "ISO/IEC 27001:2022 條文架構與要求重點",
    hours: 3,
    questions: [
      { type: "tf", points: 50, answer: true,
        q: "（是非題範例）依據標準要求，在訂定ISMS範圍前，應先作組織全景分析。",
        explain: "條文 4.3" },
      { type: "mc", points: 50, answer: "C",
        q: "（選擇題範例）資訊資產盤點之定期執行頻率為：",
        options: ["每季至少 1 次", "每半年至少 1 次", "每年至少 1 次", "每二年至少 1 次"],
        explain: "IS-02-003 §5.7" }
    ]
  }
];
