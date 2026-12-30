/* Loomi English v8 — 4 menu (Hôm nay · Học thêm · Nạp bài · Tiến độ), lượt học, ôn xen, Claude trong app.
   Thiết kế: ky-thuat/ke-hoach-giao-dien.md · luật giao diện: ky-thuat/thiet-ke-giao-dien/nhan-dien-thuong-hieu.md */
(function () {
  "use strict";

  const D = window.DATA;
  const DEMOS = [{ id: "c0", order: 0, title: "Mở đầu buổi Demo", minutes: 1, steps: [D.opening].filter(Boolean) }, ...D.demos];
  const WORDS = D.sessions.flatMap((s) => s.words);
  const FIXES = D.sessions.flatMap((s) => s.fixes.map((f) => ({ ...f, session: s.date })));
  const PHRASES = D.sessions.flatMap((s) => s.phrases);
  const QA = D.qa || [];
  const CUES = D.cueCards || [];
  const TOPICS = D.topics || [];
  const JOURNAL = D.journal || [];
  const READS = D.readings || [];
  const NAPDONE = new Set(D.napDone || []);
  const ICONS = {"home": "<path d=\"M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z\"/>", "book": "<path d=\"M4 19.5V5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5\"/><path d=\"M19 19v3H6.5\"/>", "pen": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z\"/>", "chart": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", "play": "<path d=\"M7 4.5v15l12-7.5z\"/>", "mic": "<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2M12 19v3\"/>", "check": "<path d=\"M20 6 9 17l-5-5\"/>", "x": "<path d=\"M18 6 6 18M6 6l12 12\"/>", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10.3 21a1.9 1.9 0 0 0 3.4 0\"/>", "vol": "<path d=\"M11 5 6 9H2v6h4l5 4z\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14\"/>", "arrow": "<path d=\"M5 12h14M13 6l6 6-6 6\"/>", "chev": "<path d=\"m9 6 6 6-6 6\"/>", "bulb": "<path d=\"M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z\"/>", "puzzle": "<path d=\"M19.4 13a2.5 2.5 0 1 0 0-5H18V5a1 1 0 0 0-1-1h-3v1.5a2.5 2.5 0 1 1-5 0V4H6a1 1 0 0 0-1 1v3h1.5a2.5 2.5 0 1 1 0 5H5v6a1 1 0 0 0 1 1h3v-1.5a2.5 2.5 0 1 1 5 0V20h3a1 1 0 0 0 1-1v-6z\"/>", "eye": "<path d=\"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "chat": "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>", "repeat": "<path d=\"M17 2l4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>", "screen": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/>", "read": "<path d=\"M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z\"/>", "clip": "<rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/>", "link": "<path d=\"M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7\"/><path d=\"M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7\"/>", "image": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-5-5L5 21\"/>", "kbd": "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><path d=\"M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10\"/>", "flame": "<path d=\"M12 22c4 0 7-2.7 7-7 0-4-3-6-4-9-1.5 2-2 3.5-2 5-1-1-2-2.5-2-4.5C8 9 5 11.5 5 15c0 4.3 3 7 7 7z\"/>", "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 10h.1a2 2 0 1 1 0 4z\"/>", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>", "moon": "<path d=\"M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z\"/>", "inbox": "<path d=\"M12 3v10M8 9l4 4 4-4\"/><path d=\"M3 14h5l1.5 3h5l1.5-3h5v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"/>", "back": "<path d=\"M15 18l-6-6 6-6\"/>", "key": "<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"M10.8 12.2 20 3M16 7l3 3M14 9l2 2\"/>", "swap": "<path d=\"M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7\"/>", "head": "<path d=\"M4 15v-3a8 8 0 0 1 16 0v3\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/>"};

  /* ================= Lưu tiến độ trên máy =================
     Khóa giữ nguyên "loomi.english.v1". Chỉ THÊM trường mới, không đổi trường cũ.
     log: [ngày, giờ, loại, ...]
       "s" xong bước demo [cid, i] · "w" chấm từ [từ, 1|0] · "n" nạp [loại]          (từ v7)
       "l" lượt ["b"|"x", loại, số lượt] · "r" ôn [khóa, 0|1|2] · "q" câu phản xạ [id, điểm]
       "d" nghe chép [đúng, tổng] · "c" chạy thử demo [giây, điểm] · "o" mở đọc [j|r/id]  (từ v8)
       "e" Claude đánh giá Nạp [mã nạp, số mục] · "a" bạn duyệt mục [mã nạp, thứ tự, giu|sua|desau|bo]
       "p" ghi âm, máy nghe [bước, mã câu/từ, số từ, [từ máy không nghe ra]]   (từ 2026-12-22, đề xuất ghi-am-va-phien-am)
       "u" giọng đo trên máy [bước, khóa ghi âm, độ chắc chắn 0–1, trôi chảy 0–3, số lần ngừng >1s, đoạn liền dài nhất (giây), từ/phút, × thời gian mẫu, lượt #, số lần chọn cách nghe khác]
       "k" sửa câu trên máy: [mã câu, [luật đã tự sửa], số chỗ tự sửa, số từ tiếng Việt đã đổi, [tiếng Việt chưa biết], [lỗi cũ gặp lại]]
           hoặc ["bi-tu", tiếng Việt, tiếng Anh] · ["tu-dien", tiếng Việt, tiếng Anh] · ["luat-sai", mã luật] · ["cap-sai", cụm]   (từ 2026-12-23, đề xuất cham-giong-tren-may)
       "g" điểm 1–10 [chỗ, mã, điểm, nhanh, rõ, đúng, lượt #]   (từ 2026-12-22, đề xuất diem-theo-khung-va-mau-cau; đạt = 8)
     Đánh giá Nạp trong app ở S.napEval[mã nạp] (co-che-duyet.md mục 2d); bản tạm, về kho qua khối "Nạp đã duyệt".
     Lượt đang học dở nằm ở S.cur; lịch ôn ở S.srs (xem grade). */
  const KEY = "loomi.english.v1";
  const DEFAULT = { words: {}, steps: {}, last: null, log: [], nap: [], backupAt: null,
    settings: { vi: false, qr: true, rate: 1, mode: "auto" }, srs: {}, srsV: 0, cyc: 0, cur: null, luotBase: 0, seenDone: [], lastQ: null, lastRead: null, napEval: {}, guide: {}, tests: [], sumSent: {}, sumRetry: [] };
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  function normalize() {
    S = { ...DEFAULT, ...S, settings: { ...DEFAULT.settings, ...(S.settings || {}) } };
    ["log", "nap", "seenDone", "tests", "sumRetry"].forEach((k) => { if (!Array.isArray(S[k])) S[k] = []; });
    ["srs", "napEval", "guide", "sumSent"].forEach((k) => { if (!S[k] || typeof S[k] !== "object" || Array.isArray(S[k])) S[k] = {}; });
    S.settings.rate = 1; // bỏ nghe chậm 0.75 (đề xuất bo-nghe-cham, 2026-12-30)
  }
  normalize();
  S.nap.forEach((n) => { if (NAPDONE.has(n.id) && !n.doneAt) n.doneAt = new Date().toLocaleDateString("sv-SE"); });
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* đầy bộ nhớ */ } };
  const today = () => new Date().toLocaleDateString("sv-SE");
  const nowTime = () => new Date().toTimeString().slice(0, 5);
  const logEvent = (...e) => { S.log.push([today(), nowTime(), ...e]); };
  const addDays = (d, n) => { const x = new Date(d + "T00:00:00"); x.setDate(x.getDate() + n); return x.toLocaleDateString("sv-SE"); };
  const daysSince = (d) => Math.round((new Date(today()) - new Date(d)) / 86400000);
  const fmtDay = (d) => d.split("-").reverse().join("/");

  /* ================= Ôn xen (Q21) =================
     Hạn gặp lại +1/+3/+7/+14/+30 ngày. Vấp → về +1. Tạm ổn → giữ nấc. Trôi chảy → lên nấc.
     Khóa: "w:<từ>" · "q:<id câu>" · "s:<chặng>:<bước>". */
  const INT = [1, 3, 7, 14, 30];
  function grade(key, g) {
    const it = { b: 0, due: null, n: 0, bad: 0, ...(S.srs[key] || {}) };
    const t = today();
    if (g === 0) { it.b = 0; it.due = addDays(t, 1); it.bad++; }
    else if (g === 1) { it.due = addDays(t, INT[Math.max(0, it.b - 1)] || 1); if (!it.b) it.b = 1; }
    else if (it.up !== t) { it.due = addDays(t, INT[Math.min(it.b, 4)]); it.b = Math.min(it.b + 1, 5); it.up = t; } // mỗi ngày lên tối đa 1 nấc (đề xuất ghi-am-o-hoc-them, câu 3)
    it.n++; it.last = t; it.g = g;
    if (!it.first) { it.first = t; it.firstL = Math.floor(luotCount()) + 1; } // lần đầu học (lượt #N), chỉ thêm trường
    S.srs[key] = it; logEvent("r", key, g); save();
    return it;
  }
  const stOf = (key) => {
    const it = S.srs[key];
    if (!it) return "cho";
    if (it.g === 0) return "vap";
    return it.b >= 3 ? "on" : "hoc";
  };
  const ST_LABEL = { vap: "Vấp", hoc: "Đang học", on: "Đã ổn", cho: "Chưa học" };
  const dueKeys = (prefix) => Object.entries(S.srs)
    .filter(([k, v]) => k.startsWith(prefix) && v.due && v.due <= today())
    .sort((a, b) => (stOf(b[0]) === "vap") - (stOf(a[0]) === "vap") || a[1].due.localeCompare(b[1].due))
    .map(([k]) => k);

  // Chuyển đổi một lần từ tiến độ từ cũ (v7) sang lịch ôn, không xóa gì của dữ liệu cũ.
  function migrateSrs() {
    if (S.srsV >= 1) return;
    const t = today();
    WORDS.forEach((w) => {
      const k = "w:" + w.term;
      if (S.srs[k]) return;
      const st = S.words[w.term];
      if (st && st.lastWrongDay && st.lastWrongDay === st.lastDay) S.srs[k] = { b: 0, due: addDays(st.lastWrongDay, 1), n: 1, bad: (w.errorCount || 0) + (st.extra || 0), g: 0, last: st.lastDay };
      else if (st && (st.streak || 0) >= 3) S.srs[k] = { b: 3, due: addDays(st.lastDay, 14), n: st.streak, bad: 0, g: 2, last: st.lastDay };
      else if (st && st.streak) S.srs[k] = { b: st.streak, due: addDays(st.lastDay, INT[st.streak - 1]), n: st.streak, bad: 0, g: 1, last: st.lastDay };
      else S.srs[k] = { b: 0, due: t, n: 0, bad: w.errorCount || 1, g: (w.errorCount || 0) >= 2 ? 0 : null };
    });
    Object.entries(S.steps).forEach(([k, d]) => { if (d && !S.srs["s:" + k]) S.srs["s:" + k] = { b: 1, due: addDays(d, 3), n: 1, bad: 0, g: 1, last: d }; });
    S.srsV = 1; save();
  }
  migrateSrs();

  /* ================= Lượt (Q17: xong một bài = 1 lượt, lượt ngắn = ½) ================= */
  const TYPES = {
    px: { name: "Phản xạ", icon: "mic", need: "Cần nói to", min: 20 },
    demo: { name: "Demo", icon: "screen", need: "Cần nói to", min: 20 },
    nghe: { name: "Nghe", icon: "head", need: "Chỉ cần tai nghe", min: 20 },
    viet: { name: "Viết & đọc", icon: "pen", need: "Gõ chữ, đọc nhỏ được", min: 20 },
    ngan: { name: "Lượt ngắn 10 phút", icon: "clock", need: "Tính ½ lượt · thẻ từ + câu hỏi nhanh", min: 10 },
  };
  const CYCLES = { 1: ["demo", "px", "nghe", "demo", "px", "viet"], 2: ["px", "nghe", "demo", "px", "nghe", "viet"],
    3: ["demo", "px", "viet", "nghe", "px", "viet"], 4: ["px", "demo", "nghe", "px", "nghe", "demo"] };
  const STAGES = { 1: ["Nền móng", 0, 144], 2: ["Hỏi đáp & nghe", 144, 290], 3: ["Logic & công việc", 290, 380], 4: ["Phản xạ thực chiến", 380, 470] };
  const doneLuot = () => S.log.filter((e) => e[2] === "l" && e[3] === "x");
  const luotCount = () => (+S.luotBase || 0) + doneLuot().reduce((n, e) => n + (e[4] === "ngan" ? 0.5 : 1), 0);
  const stageOf = (c) => (c < 144 ? 1 : c < 290 ? 2 : c < 380 ? 3 : 4);
  const nextType = () => CYCLES[stageOf(luotCount())][(S.cyc || 0) % 6];
  const fmtN = (c) => (c % 1 ? `${Math.floor(c) || ""}½` : String(c));

  /* ================= Tiện ích ================= */
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function md(s) {
    let h = esc(s);
    h = h.replace(/`([^`]+)`/g, "<code>$1</code>");
    h = h.replace(/\*\*(.+?)\*\*/g, '<span class="hl">$1</span>');
    return h.replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/\*/g, "");
  }
  const plain = (s) => String(s || "").replace(/[`*]/g, "").replace(/[—–]/g, ", ").replace(/\(\s*[^\x00-\x7F]+\s*\)/g, "")
    .replace(/[^\x00-\x7F\u00C0-\u024F]/g, " ").replace(/\s+/g, " ").trim();
  const bolds = (s) => [...String(s || "").matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1].replace(/[.,!?]$/, ""));
  const shortTitle = (t) => t.replace(/\s*\(([^)]*)\)\s*$/, "").replace(/^Bước \d+:\s*/, "").replace(/^[\d.&\s]+\.?\s*/, "");
  const stepNo = (t) => (t.match(/^(\d+(?:\.\d+)?)/) || [])[1] || "";
  const ic = (n, s = 20, sw = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${n === "play" ? "currentColor" : "none"}" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;
  const logo = (sm) => `<span class="logo ${sm ? "sm" : ""}" role="img" aria-label="Loomi"><svg width="${sm ? 18 : 22}" height="${sm ? 18 : 22}" viewBox="0 0 24 24" fill="none" stroke-linecap="round" aria-hidden="true"><path d="M6 3v18M12 3v18M18 3v18" stroke="currentColor" stroke-width="2.2"/><path d="M2.5 12c2-3.5 4.5-3.5 6.5 0s4.5 3.5 6.5 0 4.5-3.5 6.5 0" stroke="var(--gold-d)" stroke-width="2.6"/></svg><span class="w">Loomi</span></span>`;
  const pill = (k, t) => `<span class="pill ${k}">${esc(t)}</span>`;
  const shuffle = (a) => { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  let toastT;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), Math.max(2200, String(msg).length * 55)); }
  async function copyText(txt) {
    try { await navigator.clipboard.writeText(txt); return true; } catch (e) { /* cách cũ */ }
    const ta = document.createElement("textarea"); ta.value = txt; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length);
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove(); return ok;
  }

  /* ================= Chế độ sáng / tối ================= */
  const mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  const modeNow = () => (S.settings.mode === "dark" || S.settings.mode === "light" ? S.settings.mode : (mq && mq.matches ? "dark" : "light"));
  function applyMode() {
    const m = modeNow();
    document.documentElement.dataset.mode = m;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = m === "dark" ? "#111214" : "#FAF8F3";
  }
  if (mq && mq.addEventListener) mq.addEventListener("change", () => { applyMode(); });
  applyMode();
  const isDark = () => modeNow() === "dark";

  /* ================= Đọc mẫu (giọng Anh–Mỹ của máy, tốc độ 1.0; bỏ 0.75 từ 2026-12-30) ================= */
  /* Sửa 2026-12-29 (giọng đọc chưa ổn định): iPhone có nhiều giọng en-US "đồ chơi" (Albert, Bad News, Zarvox…):
     loại hẳn, chỉ dùng giọng người thật en-US, ưu tiên bản Premium/Enhanced. Người học chọn được ở Cài đặt → Giọng đọc
     (S.settings.voice = voiceURI). Danh sách giọng của iPhone thường trống lúc mở app: mỗi lần đọc chưa có giọng thì tìm lại. */
  let voice = null, speakToken = 0, curUtt = null;
  const NOVELTY = /Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Junior|Kathy|Organ|Pipe Organ|Princess|Ralph|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/i;
  const GOODV = /Ava|Samantha|Allison|Nicky|Susan|Zoe|Evan|Tom|Nathan|Joelle|Noelle|Aaron|Google US English|Aria|Jenny|Guy|Michelle/i;
  function usVoices() {
    if (!("speechSynthesis" in window)) return [];
    return speechSynthesis.getVoices().filter((v) => /^en[-_]US/i.test(v.lang) && !NOVELTY.test(v.name));
  }
  function pickVoice() {
    const vs = usVoices();
    if (!vs.length) { voice = null; return; }
    const rank = (v) => (/Premium/i.test(v.name) ? 4 : /Enhanced|Neural|Natural/i.test(v.name) ? 3 : 0) + (GOODV.test(v.name) ? 2 : 0) + (v.localService ? 1 : 0);
    voice = vs.find((v) => v.voiceURI === S.settings.voice) || [...vs].sort((a, b) => rank(b) - rank(a))[0];
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; setTimeout(pickVoice, 600); }
  const voiceName = () => (voice ? voice.name.replace(/\s*\(.*\)\s*$/, "") + (/Premium|Enhanced/i.test(voice.name) ? " (" + voice.name.match(/Premium|Enhanced/i)[0] + ")" : "") : "giọng en-US mặc định của iPhone");
  // iOS 17+: báo iPhone đang chỉ phát (giọng to, ra loa ngoài) hay đang ghi âm. Máy cũ không có thì bỏ qua.
  function audioMode(type) { try { if (navigator.audioSession && navigator.audioSession.type !== type) navigator.audioSession.type = type; } catch (_) { /* máy chưa hỗ trợ */ } }
  /* Nghe: bấm một lần là nghe, bấm lần nữa là ngưng (người học yêu cầu 2026-12-23, thay cho thanh Ngưng nổi).
     Áp cho mọi nút đọc mẫu (data-act bắt đầu bằng "say", rplay, rdplay) và nút "Giọng mình" (recplay):
     nút đang phát đổi biểu tượng thành ô vuông dừng. Màn mới chỉ cần dùng speak()/speakSeq()/recplay là tự có. */
  let curAudio = null, speakBusy = false, playMark = null, clickPlay = null;
  const PLAY_ACTS = /^(say\w*|rplay|rdplay|recplay|recbest)$/;
  const playSig = (el) => el.dataset.act + "|" + JSON.stringify(el.dataset);
  function markPlay(el) {
    unmarkPlay();
    if (!el || !el.isConnected) return;
    playMark = { sig: playSig(el), el, html: el.innerHTML };
    el.classList.add("playing"); el.setAttribute("aria-pressed", "true");
    const svg = el.querySelector("svg");
    if (svg) svg.outerHTML = '<i class="stopsq sm" aria-hidden="true"></i>';
  }
  function unmarkPlay() {
    if (!playMark) return;
    const { el, html } = playMark; playMark = null;
    if (el && el.isConnected) { el.classList.remove("playing"); el.removeAttribute("aria-pressed"); el.innerHTML = html; }
  }
  const isPlaying = (el) => !!playMark && playMark.sig === playSig(el) && (speakBusy || !!(curAudio && !curAudio.paused));
  function stopAudio() { if (curAudio) { const au = curAudio; curAudio = null; try { au.pause(); } catch (_) { /* đã dừng */ } } }
  function stopSpeak() { speakToken++; speakBusy = false; if ("speechSynthesis" in window) speechSynthesis.cancel(); document.querySelectorAll(".wave.on,.play.on").forEach((n) => n.classList.remove("on")); unmarkPlay(); }
  // opt.mark: nút sẽ đổi thành nút dừng khi đọc mà không do bấm (vd tự đọc câu hỏi khi mở màn)
  function speak(text, { rate, onend, mark } = {}) {
    if (!("speechSynthesis" in window)) { toast("Máy này chưa hỗ trợ đọc mẫu"); return; }
    const from = clickPlay && Date.now() - clickPlay.at < 80 ? clickPlay.el : mark || null;
    clickPlay = null;
    // Sửa 2026-12-29: iPhone hay bỏ mất câu mới nếu đọc ngay sau khi xóa câu đang đọc → chờ 0,1 giây (chỉ khi có câu đang đọc,
    // để lần đọc đầu tiên vẫn nằm trong lần bấm như iPhone đòi). Bộ đọc kẹt ở "tạm dừng" (sau khi app vào nền) thì gỡ trước.
    const ss = speechSynthesis, busy = ss.speaking || ss.pending || ss.paused;
    speakToken++; if (busy) ss.cancel(); stopAudio();
    if (ss.paused) { try { ss.resume(); } catch (_) { /* bỏ qua */ } }
    if (!recCur) audioMode("playback");
    if (!voice) pickVoice();
    if (from) markPlay(from); // đọc nối tiếp (speakSeq) thì giữ nguyên nút đang dừng
    const my = speakToken;
    const u = new SpeechSynthesisUtterance(plain(text));
    curUtt = u; // giữ chỗ cho câu đang đọc, để máy luôn báo đọc xong
    u.lang = "en-US"; if (voice) u.voice = voice;
    u.rate = rate || S.settings.rate;
    document.querySelectorAll(".wave,.play.xl").forEach((n) => n.classList.add("on"));
    const end = (ok) => {
      if (my !== speakToken) return;
      if (curUtt === u) curUtt = null;
      document.querySelectorAll(".wave.on,.play.on").forEach((n) => n.classList.remove("on"));
      if (ok && onend) onend();
      if (my === speakToken) { speakBusy = false; unmarkPlay(); } // onend không đọc tiếp thì nút về như cũ
    };
    u.onend = () => end(true);
    u.onerror = (e) => { if (e && e.error && !["interrupted", "canceled"].includes(e.error)) micNote("doc-mau:" + e.error); end(false); };
    speakBusy = true;
    if (busy) setTimeout(() => { if (my === speakToken) ss.speak(u); }, 100); else ss.speak(u);
  }
  function speakSeq(texts, onEach, onDone) {
    let i = 0;
    const next = () => { if (i >= texts.length) { onDone && onDone(); return; } onEach && onEach(i); speak(texts[i++], { onend: next }); };
    next();
  }
  const speedSeg = () => ""; // bỏ chọn tốc độ (đề xuất bo-nghe-cham, 2026-12-30)

  /* ================= Claude trong app (Q29) =================
     Key chỉ nằm ở khóa riêng này trên iPhone: không vào S, không vào file sao lưu, tóm tắt hay khối Nạp. */
  const AIK = "loomi.english.claude";
  const MODELS = [["claude-opus-5-5", "Claude Opus 5.5 · mặc định"], ["claude-sonnet-5-5", "Claude Sonnet 5.5 · rẻ hơn"], ["claude-haiku-5-5", "Claude Haiku 5.5 · rẻ nhất"]];
  const aiCfg = () => { try { return JSON.parse(localStorage.getItem(AIK)) || {}; } catch (e) { return {}; } };
  const setAi = (c) => { try { localStorage.setItem(AIK, JSON.stringify(c)); } catch (e) { /* bỏ qua */ } };
  const hasAI = () => !!aiCfg().key;
  const modelName = () => (MODELS.find((m) => m[0] === (aiCfg().model || MODELS[0][0])) || MODELS[0])[1].split(" · ")[0];
  const TEACHER = "Bạn là thầy dạy tiếng Anh (giọng Anh–Mỹ) cho một người Việt làm BA/Product, trình độ A1–A2, học trên điện thoại. " +
    "Quy tắc sửa: giữ tối đa từ của người học; chỉ dùng từ đơn giản, tối đa 2 từ mới mỗi câu; câu ngắn kiểu S + V + O; không dùng thành ngữ. " +
    "Người học có thể chen tiếng Việt khi bí từ: hãy dịch phần đó sang tiếng Anh đơn giản. Giải thích bằng tiếng Việt, ngắn, mỗi lỗi một dòng. " +
    "Nếu câu đã đúng thì giữ nguyên và khen ngắn. Khi nói với người học, xưng là Loomi và gọi người học là bạn (không xưng tôi, mình hay thầy).";
  async function claude(user, schema, opt) {
    const cfg = aiCfg();
    if (!cfg.key) throw new Error("Chưa kết nối Claude");
    opt = typeof opt === "number" ? { maxTokens: opt } : (opt || {});
    const body = { model: cfg.model || MODELS[0][0], max_tokens: opt.maxTokens || 4000, system: opt.system || TEACHER, messages: [{ role: "user", content: user }], // user: chuỗi, hoặc mảng khối (ảnh + chữ)
      output_config: { effort: opt.effort || "low", format: { type: "json_schema", schema } }, fallbacks: "default" };
    const headers = { "content-type": "application/json", "x-api-key": cfg.key, "anthropic-version": "2026-10-21",
      "anthropic-dangerous-direct-browser-access": "true", "anthropic-beta": "server-side-fallback-2026-07-01" };
    const post = () => { const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), opt.timeout || 60000);
      return fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers, body: JSON.stringify(body), signal: ac.signal }).finally(() => clearTimeout(tm)); };
    let res;
    try { res = await post(); } catch (e) { throw new Error("Mất mạng hoặc Claude không trả lời"); }
    if (res.status === 400) {
      const t = await res.clone().text();
      if (/fallback/i.test(t)) { delete body.fallbacks; delete headers["anthropic-beta"]; try { res = await post(); } catch (e) { throw new Error("Mất mạng"); } }
    }
    if (!res.ok) {
      const t = await res.text();
      if (res.status === 401 || res.status === 403) throw new Error("Key sai hoặc đã bị thu hồi");
      if (/credit|billing|balance/i.test(t)) throw new Error("Hết tiền trong Claude Console");
      if (res.status === 429) throw new Error("Đang quá giới hạn, thử lại sau ít phút");
      if (res.status >= 500) throw new Error("Claude đang bận, thử lại sau");
      throw new Error("Claude báo lỗi " + res.status);
    }
    const msg = await res.json();
    if (msg.stop_reason === "refusal") throw new Error("Claude không sửa được câu này");
    if (msg.stop_reason === "max_tokens") throw new Error("Bản sửa bị cắt, thử lại");
    const tb = (msg.content || []).find((b) => b.type === "text");
    if (!tb) throw new Error("Không có bản sửa");
    return JSON.parse(tb.text);
  }
  const SCHEMA_PX = { type: "object", additionalProperties: false,
    required: ["fixed", "why", "short", "long", "keywords", "used_words", "new_words", "heard_wrong", "used_groups"],
    properties: {
      fixed: { type: "string", description: "Câu của người học đã sửa, giữ tối đa từ của họ" },
      why: { type: "array", items: { type: "string" }, description: "Lý do từng lỗi, tiếng Việt, ngắn" },
      short: { type: "string", description: "Bản Ngắn: hỏi gì đáp nấy, 1 câu, kèm 1 câu hỏi lại" },
      long: { type: "string", description: "Bản Mở rộng: 2–3 câu, có lý do, đúng ngữ pháp" },
      keywords: { type: "array", items: { type: "string" }, description: "3–5 cụm từ khóa lấy từ bản Mở rộng" },
      used_words: { type: "array", items: { type: "string" }, description: "Từ trong danh sách 'thử dùng' mà người học đã dùng đúng" },
      new_words: { type: "array", items: { type: "object", additionalProperties: false, required: ["en", "vi", "ipa"], properties: { en: { type: "string" }, vi: { type: "string" }, ipa: { type: "string", description: "Phiên âm IPA giọng Mỹ, có dấu nhấn ˈ, trong /.../" } } }, description: "Tối đa 3 từ mới đáng học" },
      heard_wrong: { type: "array", items: { type: "object", additionalProperties: false, required: ["heard", "meant", "ipa"], properties: { heard: { type: "string", description: "Chữ máy nghe được" }, meant: { type: "string", description: "Từ người học có lẽ muốn nói" }, ipa: { type: "string", description: "IPA giọng Mỹ của từ đó" } } }, description: "Chỉ khi câu do máy nhận giọng nói: từ có vẻ máy nghe nhầm vì người học đọc chưa rõ (vd nghe \"bossy\" khi ý là \"busy\"). Chỉ ghi khi khá chắc; rỗng nếu không có hoặc câu được gõ" },
      used_groups: { type: "array", items: { type: "integer" }, description: "Số nhóm mẫu câu (chỉ trong danh sách gợi ý) mà người học đã dùng đúng trong câu trả lời; rỗng nếu không dùng" },
    } };
  const SCHEMA_VIET = { type: "object", additionalProperties: false, required: ["sentences", "used_words", "repeat_error"],
    properties: {
      sentences: { type: "array", items: { type: "object", additionalProperties: false, required: ["mine", "fixed", "why"],
        properties: { mine: { type: "string" }, fixed: { type: "string" }, why: { type: "string", description: "Lý do, tiếng Việt, ngắn; rỗng nếu câu đúng" } } } },
      used_words: { type: "array", items: { type: "string" } },
      repeat_error: { type: "string", description: "Lỗi lặp lại nhiều nhất, tiếng Việt, ngắn; rỗng nếu không có" },
    } };
  const pxPrompt = (q, ans, tryWords, spoken, pats) => `Câu hỏi: "${q.en}"\n${(pats || []).length ? `Mẫu câu đã gợi ý cho người học: ${pats.map((p) => `nhóm ${p.g} ${p.name} (${p.formula})`).join("; ")}. Ghi vào used_groups nhóm nào được dùng đúng.\n` : ""}Người học trả lời: "${ans}"\n${spoken ? "Câu trả lời này do máy nhận giọng nói (en-US) chuyển thành chữ, người nói là người Việt: từ lạ, sai nghĩa có thể là do đọc chưa rõ, hãy ghi vào heard_wrong." : "Câu trả lời này được gõ: heard_wrong để rỗng."}\nTừ cũ người học được gợi ý thử dùng: ${tryWords.join(", ") || "(không)"}\nHãy sửa theo quy tắc.`;
  const copyPrompt = (q, ans) => `Sửa câu trả lời tiếng Anh của tôi (trình độ A1–A2, giọng Mỹ).\nCâu hỏi: "${q}"\nTôi trả lời: "${ans}"\n\nHãy cho tôi:\n1) Câu đã sửa và lý do ngữ pháp (tiếng Việt, ngắn).\n2) Bản Ngắn: hỏi gì đáp nấy + một câu hỏi lại.\n3) Bản Mở rộng: 2–3 câu, có lý do.\nGiữ tối đa từ của tôi, câu ngắn, không thành ngữ.`;

  /* ================= Router ================= */
  let route = { tab: "today", parts: [] };
  function parseHash() {
    let h = location.hash.replace(/^#\/?/, "");
    // đường dẫn cũ (v7) → mới
    h = h.replace(/^demo(\/|$)/, "them/demo$1").replace(/^logs.*/, "them/tu").replace(/^prog\/day\//, "tiendo/ngay/")
      .replace(/^(prog|more)$/, "tiendo").replace(/^(lib|qa|journal)$/, "them");
    const parts = h ? h.split("/") : [];
    return { tab: parts[0] || "today", parts: parts.slice(1) };
  }
  const go = (h) => { if (location.hash === "#" + h) render(); else location.hash = h; window.scrollTo(0, 0); };
  window.addEventListener("hashchange", () => { if (recCur) recStop(); stopAudio(); stopSpeak(); closeDry(); stopTimers(); render(); window.scrollTo(0, 0); });
  let timers = [];
  const stopTimers = () => { timers.forEach(clearInterval); timers = []; };

  const head = () => `<div class="top">${logo()}<button class="sqbtn" data-act="togglemode" aria-label="${isDark() ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối"}">${ic(isDark() ? "sun" : "moon")}</button></div>`;
  const subHead = (back, backTo, title, sub) => `<div class="top"><button class="back" data-go="${backTo}">${ic("back", 20, 2.4)}${esc(back)}</button>${logo(true)}</div>` +
    (title ? `<div><h1 class="h2">${title}</h1>${sub ? `<div class="sub">${sub}</div>` : ""}</div>` : "");

  /* ================= Bước demo & từ (dùng chung) ================= */
  const stepKey = (cid, i) => `${cid}:${i}`;
  const findStep = (cid, i) => { const c = DEMOS.find((x) => x.id === cid); return c ? c.steps[i] : null; };
  const doneCount = (c) => c.steps.reduce((n, _, i) => n + (S.steps[stepKey(c.id, i)] ? 1 : 0), 0);
  const wstate = (term) => S.words[term] || { extra: 0, streak: 0, lastDay: null, lastWrongDay: null };
  const errCount = (w) => (w.errorCount || 0) + (wstate(w.term).extra || 0);
  const wordSt = (w) => stOf("w:" + w.term);
  const mastered = (w) => wordSt(w) === "on";
  function markWord(term, ok) { // giữ bộ đếm cũ (log "w") để tóm tắt và sổ lỗi vẫn khớp
    const st = { ...wstate(term) }; const d = today();
    if (ok) { if (st.lastDay !== d) { st.streak = (st.streak || 0) + 1; st.lastDay = d; } }
    else { st.streak = 0; st.lastDay = d; if (st.lastWrongDay !== d) { st.extra = (st.extra || 0) + 1; st.lastWrongDay = d; } }
    S.words[term] = st; logEvent("w", term, ok ? 1 : 0);
  }
  const gradeWord = (term, g) => { markWord(term, g > 0); return grade("w:" + term, g); };
  const wordsByNeed = () => WORDS.slice().sort((a, b) => {
    const o = { vap: 0, hoc: 1, cho: 2, on: 3 };
    return o[wordSt(a)] - o[wordSt(b)] || errCount(b) - errCount(a);
  });
  function tryWordsFor(n) {
    const due = dueKeys("w:").map((k) => k.slice(2));
    const pool = [...due, ...wordsByNeed().filter((w) => !mastered(w)).map((w) => w.term)];
    return [...new Set(pool)].slice(0, n).map((t) => WORDS.find((w) => w.term === t)).filter(Boolean);
  }
  const gradesHtml = (items, act, extra = "", sel = null, sug = null) => `<div class="grades" style="grid-template-columns:repeat(${items.length},minmax(0,1fr))">` +
    items.map(([t, d, k, g]) => `<button class="${k}${g === sel ? " sel" : ""}${g === sug ? " sug" : ""}" data-act="${act}" data-g="${g}" ${extra}>${g === sel ? "✓ " : ""}${t}<small>${d}</small></button>`).join("") + `</div>`;

  /* ================= Dựng lượt =================
     Mỗi lượt: danh sách màn hình. Mới : cũ ≈ 2 : 1 (ôn xen, không có phần ôn riêng). */
  function buildLesson(type, opts = {}) {
    const num = Math.floor(luotCount()) + 1;
    const L = { type, num, mode: "long", i: 0, ans: {}, screens: [], started: new Date().toISOString(), units: 0, planned: nextType() };
    const add = (k, x = {}) => L.screens.push({ k, ...x });
    const front = (P) => { // ① Từ → ② Mẫu câu đầu lượt (u = 0: thanh tiến độ của ③ giữ nguyên)
      L.v2 = 1; L.topic = P.topic; L.tw = P.tw; L.pats = P.pats; L.qs = L.qs || []; L.qbase = 0;
      const pre = [];
      P.tw.forEach((w, k) => { pre.push({ k: "wq", w: k, u: 0 }); (w.rel || []).forEach((_, j) => pre.push({ k: "wrel", w: k, r: j, u: 0 })); });
      P.pats.forEach((p, k) => { pre.push({ k: "pfill", p: k, u: 0 }); pre.push({ k: "pprac", p: k, u: 0 }); });
      L.screens.unshift(...pre);
    };
    if (type === "px" || type === "ngan") { // lượt theo chủ đề: ① Học từ → ② Mẫu câu → ③ Nghe + Phản xạ
      const P = nextPlan(type); PREV = null;
      L.v2 = 1; L.topic = P.topic; L.tw = P.tw; L.pats = P.pats; L.qs = P.qs;
      L.words = type === "ngan" ? [] : tryWordsFor(2).map((w) => w.term);
      if (type === "ngan") L.mode = "nhanh";
      L.qbase = L.pats.length ? 2 : 1;
      L.tw.forEach((w, k) => { add("wq", { w: k, u: 0 }); (w.rel || []).forEach((_, j) => add("wrel", { w: k, r: j, u: 0 })); });
      L.words.forEach((w) => add("word", { w, u: 0 }));
      L.pats.forEach((p, k) => { add("pfill", { p: k, u: 1 }); add("pprac", { p: k, u: 1 }); });
      L.qs.forEach((id, k) => { const u = L.qbase + k; add("listen", { q: id, u }); add("answer", { q: id, u }); add("eval", { q: id, u }); add("fix", { q: id, u }); if (type === "px" && k === L.qs.length - 1) add("nac", { q: id, u, long: true }); });
      L.units = L.qbase + L.qs.length;
    } else if (type === "q1") {
      let qs;
      if (type === "q1") qs = [QA.find((q) => q.id === opts.q)].filter(Boolean);
      else {
        const n = type === "ngan" ? 3 : 6;
        const old = dueKeys("q:").slice(0, Math.round(n / 3)).map((k) => QA.find((q) => "q:" + q.id === k)).filter(Boolean);
        const fresh = QA.filter((q) => !S.srs["q:" + q.id] && !old.includes(q)).slice(0, n - old.length);
        qs = [...fresh];
        old.forEach((q, k) => qs.splice(Math.min(qs.length, 2 + k * 3), 0, q));
        if (qs.length < n) qs.push(...shuffle(QA.filter((q) => !qs.includes(q))).slice(0, n - qs.length));
      }
      L.qs = qs.map((q) => q.id);
      L.words = tryWordsFor(type === "ngan" ? 3 : 2).map((w) => w.term);
      if (type === "ngan") L.mode = "nhanh";
      if (type === "ngan") L.words.forEach((w, k) => add("word", { w, u: k }));
      const base = type === "ngan" ? L.words.length : 0;
      L.qs.forEach((id, k) => { add("listen", { q: id, u: base + k }); add("answer", { q: id, u: base + k }); add("eval", { q: id, u: base + k }); add("fix", { q: id, u: base + k }); add("nac", { q: id, u: base + k, long: true }); });
      L.units = base + L.qs.length;
    } else if (type === "demo") {
      const nx = [];
      for (const c of DEMOS) c.steps.forEach((_, i) => { if (nx.length < 2 && !S.steps[stepKey(c.id, i)]) nx.push({ cid: c.id, i }); });
      const rev = dueKeys("s:").slice(0, 1).map((k) => { const [, cid, i] = k.split(":"); return { cid, i: +i, review: true }; })
        .filter((x) => !nx.some((y) => y.cid === x.cid && y.i === x.i));
      L.steps = [...nx, ...rev];
      if (!L.steps.length) L.steps = [{ cid: "c1", i: 0, review: true }];
      L.words = tryWordsFor(2).map((w) => w.term);
      const kc = L.steps[0].cid, kit = kitOf(kc);
      if (kit) { L.kit = kc; L.prep = { ph: kitPick(kc, "ph", 3), kw: kitPick(kc, "kw", 5) }; add("prep", { u: 0 }); }
      L.steps.forEach((s, u) => { add("learn", { u }); add("dnac", { u }); if (u === 1) L.words.forEach((w) => add("word", { w, u })); });
      if (L.steps.length < 2) L.words.forEach((w) => add("word", { w, u: 0 }));
      add("run", { u: L.steps.length });
      if (kit && kit.qa.length) { L.kq = kitPick(kc, "qa", 1)[0]; add("dqa", { u: L.steps.length }); }
      L.units = L.steps.length + 1;
      front(planOther("demo", DEMO_TOPIC[L.steps[0].cid] || "demo", L.steps.map((s) => findStep(s.cid, s.i).en.join(" ")).join(" ")));
    } else if (type === "nghe" && (D.dialogs || []).length) { // ③ Nghe hội thoại của chủ đề + Viết: nghe chép 3 câu của bài
      const gdNow = stageOf(luotCount()), last = S.cur && S.cur.topic ? S.cur.topic.id : "";
      const DL = (D.dialogs || []).filter((d) => (d.gd || 1) <= gdNow);
      const dl = DL.find((d) => !S.srs["h:" + d.id] && !d.topics.includes(last)) || DL.find((d) => !S.srs["h:" + d.id]) || shuffle(DL.slice())[0] || D.dialogs[0];
      L.dlg = dl.id; L.qs = [];
      const cand = dl.lines.map((x) => plain(x.en)).filter((t) => { const n = t.split(/\s+/).length; return n >= 4 && n <= 16; });
      const ansW = ((dl.dict || {}).ans || []).map((x) => x.toLowerCase());
      L.dict = [...cand.filter((t) => ansW.some((w) => t.toLowerCase().includes(w))), ...cand].filter((t, k, arr) => arr.indexOf(t) === k).slice(0, 3);
      L.words = [];
      add("hlisten", { u: 0 });
      L.dict.forEach((t, k) => { add("dict", { d: k, u: 1 + k }); add("dres", { d: k, u: 1 + k }); });
      add("luyenam", { u: L.dict.length }); // Luyện âm (Phần I, 2b): ngay sau kết quả chép, tối đa 1 nhóm lỗi; chép đúng hết thì bỏ qua
      L.units = 1 + L.dict.length;
      front(planOther("nghe", dl.topics[0] || "chung", dl.lines.map((x) => x.en).join(" ")));
    } else if (type === "nghe") {
      const seen = QA.filter((q) => S.srs["q:" + q.id]);
      const qs = [...shuffle(seen), ...QA.filter((q) => !S.srs["q:" + q.id])].slice(0, 8);
      L.qs = qs.map((q) => q.id);
      const learned = [];
      DEMOS.forEach((c) => c.steps.forEach((st, i) => { if (S.steps[stepKey(c.id, i)]) st.en.forEach((t) => learned.push(t)); }));
      const pool = (learned.length >= 3 ? learned : DEMOS.flatMap((c) => c.steps.slice(0, 3).flatMap((s) => s.en)))
        .map(plain).filter((t) => { const n = t.split(" ").length; return n >= 6 && n <= 18; });
      L.dict = shuffle(pool).slice(0, 3);
      L.qs.forEach((id, u) => { add("nlisten", { q: id, u }); add("ncheck", { q: id, u }); });
      L.dict.forEach((t, k) => { add("dict", { d: k, u: L.qs.length + k }); add("dres", { d: k, u: L.qs.length + k }); });
      L.units = L.qs.length + L.dict.length;
    } else if (type === "viet" && READS.some((r) => (r.qs || []).length)) { // ③ Đọc bài cùng chủ đề + Viết tin nhắn mẫu cùng chủ đề
      const gdNow = stageOf(luotCount()), last = S.cur && S.cur.topic ? S.cur.topic.id : "";
      const RD = READS.filter((r) => (r.gd || 1) <= gdNow && (r.qs || []).length);
      const rd = RD.find((r) => !S.srs["r:" + r.id] && !(r.topics || []).includes(last)) || RD.find((r) => !S.srs["r:" + r.id]) || RD[0] || READS.find((r) => (r.qs || []).length);
      const tid = (rd.topics || [])[0] || "chung";
      const MS = (D.messages || []).filter((m) => (m.gd || 1) <= gdNow);
      const ms = MS.find((m) => !S.srs["m:" + m.id] && m.topics.includes(tid)) || MS.find((m) => !S.srs["m:" + m.id]) || MS[0];
      L.rd = rd.id; L.msg = ms ? ms.id : null; L.msgOut = !!(ms && !ms.topics.includes(tid)); L.qs = [];
      L.prompt = ms ? [ms.title, "Viết bằng tiếng Anh, dùng từ và mẫu câu vừa học"] : PROMPTS[doneLuot().filter((e) => e[4] === "viet").length % PROMPTS.length];
      L.words = tryWordsFor(3).map((w) => w.term);
      add("rread", { u: 0 }); add("rq", { u: 1 }); add("write", { u: 2 }); add("vfix", { u: 3 }); add("read", { u: 4 });
      L.units = 5;
      front(planOther("viet", tid, rd.sections.map((x) => x.en).join(" ")));
    } else if (type === "viet") {
      const done = doneLuot().filter((e) => e[4] === "viet").length;
      L.prompt = PROMPTS[done % PROMPTS.length];
      L.words = tryWordsFor(3).map((w) => w.term);
      add("write", { u: 0 }); add("vfix", { u: 1 }); add("read", { u: 2 });
      L.units = 3;
    }
    if (type !== "q1") { // Phần E3: từ máy chưa nghe rõ ở lần trước → đọc lại đầu lượt (thôi khi đã Trôi chảy 3 ngày)
      const pr = dueKeys("m:").filter((k) => (S.srs[k].b || 0) < 3).slice(0, 3);
      if (pr.length) { L.pron = pr.map((k) => k.slice(2)); L.screens.splice(0, 0, ...L.pron.map((w) => ({ k: "pron", w, u: 0 }))); }
      // F2: lỗi sửa câu lặp từ 2 lượt → nói lại cụm đúng đầu lượt (thôi khi đã Trôi chảy 3 lần)
      const fr = dueKeys("f:").filter((k) => (S.srs[k].b || 0) < 3 && (S.fixBook || {})[k.slice(2)] && !S.fixBook[k.slice(2)].off).slice(0, 2);
      if (fr.length) L.screens.splice(0, 0, ...fr.map((k) => ({ k: "fixr", f: k.slice(2), u: 0 })));
    }
    if (type !== "q1") {
      const nc = napCardsFor(2);
      if (nc.length) { L.napc = nc; L.screens.splice(0, 0, ...nc.flatMap((c, k) => c.kind === "khung" || c.kind === "meo" ? [{ k: "napcard", c: k, u: 0 }] : [{ k: "napcard", c: k, u: 0 }, { k: "napsay", c: k, u: 0 }])); }
    }
    add("sum", { u: L.units });
    return L;
  }
  const PROMPTS = [
    ["What did you do at work today?", "Hôm nay ở chỗ làm bạn đã làm gì?"],
    ["Write a short message to your team about your progress.", "Viết tin nhắn ngắn báo tiến độ cho team."],
    ["Introduce yourself to a new client.", "Tự giới thiệu với một khách hàng mới."],
    ["What will you do this weekend?", "Cuối tuần này bạn sẽ làm gì?"],
    ["Explain one feature you tested this week.", "Giải thích một tính năng bạn đã kiểm thử tuần này."],
    ["Write a message to move a meeting to another day.", "Viết tin nhắn xin dời buổi họp sang hôm khác."],
  ];

  /* ================= Lượt theo chủ đề (UI đợt B · mockup "Loomi · Lượt học theo chủ đề" duyệt 2026-12-29, lượt 20') =================
     Lượt Phản xạ = 3 bậc cùng một chủ đề: ① Học từ → ② Mẫu câu + mẹo → ③ Nghe + Phản xạ (câu cuối nói dài).
     Lượt ngắn 10' = ① 3 từ → ③ 3 câu nhanh. Màn chỉ đọc "phiếu lượt" do planLuot() trả về (L.topic, L.tw, L.pats, L.qs).
     Đợt B (B1 + B3, 2026-12-29): topicBank() đọc D.chuDe, D.topicWords, q.topics, p.topics; planLuot() chọn chủ đề theo công thức lượt III.6d.
     Còn chờ dữ liệu: mẹo ngữ pháp (p.tip), câu khác mẫu (p.alt), Nghe/Đọc/Viết theo chủ đề; thiếu thì các màn tự ẩn phần đó. */
  const PARTS7 = [["tu", "Từ"], ["mau", "Mẫu câu"], ["np", "Ngữ pháp"], ["nghe", "Nghe"], ["noi", "Nói"], ["doc", "Đọc"], ["viet", "Viết"]];
  const SKILLS_OF = { px: ["Từ vựng", "Mẫu câu", "Ngữ pháp", "Nghe", "Nói"], ngan: ["Từ vựng", "Nghe", "Nói"], demo: ["Từ vựng", "Mẫu câu", "Nói", "Nghe"], nghe: ["Từ vựng", "Mẫu câu", "Nghe", "Viết"], viet: ["Từ vựng", "Mẫu câu", "Đọc", "Viết"] };
  const NEXT_LAB = { wrel: "Tiếp: từ cùng nhóm", wq: "Từ tiếp", word: "Tiếp: từ cũ đến hạn", pfill: "Tiếp: mẫu câu", prep: "Tiếp: chuẩn bị demo", learn: "Tiếp: demo", hlisten: "Tiếp: nghe hội thoại", rread: "Tiếp: đọc bài", listen: "Tiếp: Phản xạ" };
  const FUNCW = /^(a|an|the|and|but|or|so|because|if|then|very|really|too|also|just|not|no|yes|i|you|he|she|it|we|they|my|your|our|is|am|are|was|were|be|do|does|did|have|has|had|can|will|would|to|of|in|on|at|for|with|from|by|about|this|that|these|those|there|here)$/;
  let EN_VI = null;
  function enVi(en) { // nghĩa tiếng Việt của từ / cụm tiếng Anh: từ ngành của các câu trước, rồi từ điển Bí từ
    if (!EN_VI) {
      EN_VI = new Map();
      QA.forEach((q) => (q.terms || []).forEach((t) => { const k = t.en.toLowerCase(); if (!EN_VI.has(k)) EN_VI.set(k, t.vi); }));
      (D.viDict || []).forEach(([vi, en2]) => { const k = String(en2).toLowerCase(); if (!EN_VI.has(k)) EN_VI.set(k, vi); });
    }
    const k = String(en || "").toLowerCase().trim();
    return EN_VI.get(k) || EN_VI.get(k.replace(/'s$/, "")) || EN_VI.get(k.replace(/(es|s)$/, "")) || EN_VI.get(k.replace(/ed$/, "")) || EN_VI.get(k.replace(/d$/, "")) || "";
  }
  function qWords(q) { // từ của một câu: từ ngành trước, rồi từ in đậm có nghĩa (≤ 3 chữ)
    const out = [], seen = new Set();
    const add = (en, vi) => { const k = en.toLowerCase(); if (!vi || seen.has(k) || k.split(" ").length > 3 || FUNCW.test(k)) return; seen.add(k); out.push({ en, vi }); };
    (q.terms || []).forEach((t) => add(t.en, t.vi));
    q.levels.forEach((l) => bolds(l.en).forEach((b) => add(b, enVi(b))));
    return out;
  }
  let BANK = null;
  function topicBank() { // [{ name, topics: [{ id, name, items: { tu, mau, np, nghe, noi, doc, viet } }] }]; null = phần chưa có bài
    // Đợt B: 18 chủ đề của nap/chu-de.md (D.chuDe), từ theo cột Chủ đề (D.topicWords), câu hỏi và mẫu câu theo bảng Mã và Chủ đề (q.topics, p.topics)
    if (BANK) return BANK;
    const CD = D.chuDe || [];
    if (!CD.length) return (BANK = []);
    const tw = D.topicWords || [];
    BANK = ["Giao tiếp", "Hằng ngày", "Công việc"].map((nhom) => ({
      name: nhom,
      topics: CD.filter((c) => c.nhom === nhom).map((c) => {
        const words = tw.filter((w) => (" " + w[2] + " ").includes(" " + c.id + " ")).map((w) => ({ en: w[0], vi: w[1] }));
        const qs = QA.filter((q) => (q.topics || []).includes(c.id)).map((q) => q.id);
        const has = (x) => (x.topics || []).includes(c.id);
        const nghe = (D.dialogs || []).filter(has).map((x) => x.id), doc = READS.filter(has).map((x) => x.id), viet = (D.messages || []).filter(has).map((x) => x.id);
        const mau = [...PATS.filter((x) => (x.topics || []).includes(c.id)), ...PATS.filter((x) => (x.topics || []).includes("chung"))].map((x) => x.g); // mẫu riêng của chủ đề trước, rồi mẫu chung
        return { id: c.id, name: c.name, gd: c.gd, items: { tu: words.length ? words : null, mau: mau.length ? mau : null, np: null, nghe: nghe.length ? nghe : null, noi: qs.length ? qs : null, doc: doc.length ? doc : null, viet: viet.length ? viet : null } };
      }).filter((t) => t.items.tu || t.items.noi || t.items.nghe || t.items.doc || t.items.viet),
    })).filter((g) => g.topics.length);
    return BANK;
  }
  const topicsFlat = () => topicBank().flatMap((g) => g.topics);
  const inTopic = (id, t) => !!(t && t.items.noi && t.items.noi.includes(id));
  const topicOfQ = (id) => topicsFlat().find((t) => inTopic(id, t));
  const variant = (s) => { // dạng gần đúng làm từ nhiễu (worked late / work late); không đoán được thì bỏ
    const m = s.match(/^(\w+?)(ed|ing)\b(.*)$/i);
    if (m) return m[2].toLowerCase() === "ed" ? m[1] + m[3] : m[1] + "ed" + m[3];
    const v = s.match(/^(\w+)\s+(.+)$/);
    return v && /^(work|go|finish|start|have|make|take|get|check|send|show|click|open|meet|call|ask|tell|need|want|like)$/i.test(v[1]) ? `${v[1]}ed ${v[2]}`.replace(/^(go|have|make|take|get|send|meet|tell)ed/i, (x, w) => ({ go: "went", have: "had", make: "made", take: "took", get: "got", send: "sent", meet: "met", tell: "told" }[w.toLowerCase()])) : "";
  };
  function planPat(g) { // một khung: câu nghe-điền + câu cho Cách 1; mẹo (p.tip) và câu khác mẫu (p.alt) có khi đợt B thêm
    const p = PATS.find((x) => x.g === g); if (!p || !p.ex.length) return null;
    const k0 = (Math.floor(luotCount()) + g) % p.ex.length, ex = p.ex[k0], ex2 = p.ex[(k0 + 1) % p.ex.length];
    const chunks = (e) => String(e.qr || "").split(/\s+·\s+/).map((x) => x.replace(/\s*\[.*$/, "").trim()).filter(Boolean);
    const low = ex.en.toLowerCase();
    const cand = chunks(ex).filter((c) => low.includes(c.toLowerCase()));
    let blank = cand[cand.length - 1];
    if (!blank) blank = (ex.en.match(/[A-Za-z']{4,}/g) || ["the"]).pop();
    const at = low.indexOf(blank.toLowerCase());
    blank = ex.en.slice(at, at + blank.length);
    const others = [...new Set(p.ex.filter((e) => e !== ex).flatMap(chunks))].filter((c) => !low.includes(c.toLowerCase()) && c.toLowerCase() !== blank.toLowerCase());
    const v = variant(blank), opts = [blank];
    if (v && v.toLowerCase() !== blank.toLowerCase()) opts.push(v);
    shuffle(others).forEach((c) => { if (opts.length < 4 && !opts.some((o) => o.toLowerCase() === c.toLowerCase())) opts.push(c); });
    return { g, name: p.name, formula: p.formula, en: ex.en, vi: ex.vi, blank, before: ex.en.slice(0, at), after: ex.en.slice(at + blank.length), opts: shuffle(opts),
      ex2: ex2 !== ex ? { en: ex2.en, vi: ex2.vi } : null, tip: p.tip || null, alt: p.alt ? { ...p.alt, opts: shuffle(p.alt.opts.slice()) } : null };
  }
  function planLuot(type) {
    const n = type === "ngan" ? 3 : 4, nw = type === "ngan" ? 3 : 5;
    const all = topicsFlat(); if (!all.length) return { topic: { id: "", name: "Câu hỏi giao tiếp" }, tw: [], pats: [], qs: QA.slice(0, n).map((q) => q.id) };
    // Chủ đề (công thức lượt III.6d mục 3): có câu hỏi; không lặp chủ đề lượt trước; ưu tiên chủ đề còn nhiều câu chưa học
    const gdNow = stageOf(luotCount()), qOk = (id) => { const q = qOf(id); return q && (q.gd || 1) <= gdNow; }; // câu hỏi giai đoạn sau chưa vào lượt
    const last = S.cur && S.cur.topic ? S.cur.topic.id : "", withQ = all.filter((t) => t.items.noi && t.items.noi.some(qOk) && t.id !== last);
    const leftQ = (t) => t.items.noi.filter((id) => qOk(id) && !S.srs["q:" + id]).length;
    // xen kẽ Giao tiếp, Hằng ngày với Công việc (III.6d mục 3): GĐ1 nghiêng xã giao (3 lượt có 1 lượt Công việc), từ GĐ2 một nửa
    const nL = Math.floor(luotCount()), wantWork = gdNow === 1 ? nL % 3 === 2 : nL % 2 === 1;
    const isWork = (t) => topicBank().some((g) => g.name === "Công việc" && g.topics.includes(t));
    let cand = withQ.filter((t) => isWork(t) === wantWork && leftQ(t)); if (!cand.length) cand = withQ.filter((t) => leftQ(t)); if (!cand.length) cand = withQ;
    const fresh = QA.find((q) => !S.srs["q:" + q.id] && qOk(q.id) && cand.some((t) => inTopic(q.id, t)));
    const fT = fresh && cand.find((t) => inTopic(fresh.id, t));
    const tp = fT || cand.slice().sort((x, y) => leftQ(y) - leftQ(x))[0] || all.find((t) => t.items.noi) || all[0];
    const inT = (tp.items.noi || []).filter(qOk), due = dueKeys("q:").map((k) => +k.slice(2)).filter((id) => qOf(id));
    let qs = inT.filter((id) => !S.srs["q:" + id]);
    qs = [...qs, ...due.filter((id) => inT.includes(id) && !qs.includes(id))].slice(0, n);
    if (qs.length < n) qs.push(...shuffle(inT.filter((id) => !qs.includes(id))).slice(0, n - qs.length));
    const out = n >= 4 && due.find((id) => !inT.includes(id)); // 1 câu cũ đến hạn ở chủ đề khác, không đứng cuối
    if (out && qs.length >= n) qs.splice(n - 2, 1, out);
    // ① từ: từ của các câu sắp hỏi trước, rồi từ khác của chủ đề; chưa học trước
    const seen = new Set(), pool = [];
    [...(tp.items.tu || []), ...qs.flatMap((id) => qWords(qOf(id)))].forEach((w) => { const k = w.en.toLowerCase(); if (!seen.has(k)) { seen.add(k); pool.push(w); } });
    const twp = buildTw(pool, nw, type !== "ngan");
    // ② mẫu câu: nhóm của chủ đề trước, rồi nhóm hợp với câu sắp hỏi; 1 khung; lượt ngắn không có
    const gs = [];
    if (type === "px") {
      const ok = stageGroups();
      (tp.items.mau || []).forEach((g) => { if (ok.includes(g) && !gs.includes(g)) gs.push(g); }); // mẫu của chủ đề (thuộc giai đoạn) trước
      qs.forEach((id) => patsFor(qOf(id)).forEach((p) => { if (!gs.includes(p.g)) gs.push(p.g); }));
    }
    return { topic: { id: tp.id, name: tp.name }, tw: twp, pats: gs.slice(0, 1).map(planPat).filter(Boolean), qs }; // 1 khung mỗi lượt (công thức III.6d ②)
  }
  function buildTw(pool, nw, withRel) { // ① thẻ từ: ≤ nw từ mới (chưa học trước), có cả đồng nghĩa và trái nghĩa nếu được; ≤ 3 thẻ cùng nhóm cả lượt
    const info0 = D.wordInfo || {}, hasKind = (w, k) => ((info0[w.en.toLowerCase()] || {}).rel || []).some((r) => r.kind === k);
    let tw = [...pool.filter((w) => !S.srs["t:" + w.en]), ...pool.filter((w) => S.srs["t:" + w.en])].slice(0, nw);
    ["dong-nghia", "trai-nghia"].forEach((k) => { // lượt có cả từ đồng nghĩa và trái nghĩa nếu chủ đề có (công thức lượt III.6d ①)
      if (tw.length < 2 || tw.some((w) => hasKind(w, k))) return;
      const sw = pool.find((w) => !tw.includes(w) && !S.srs["t:" + w.en] && hasKind(w, k));
      if (sw) tw.splice(tw.length - 1, 1, sw);
    });
    const allW = topicsFlat().flatMap((t) => t.items.tu || []);
    const info = D.wordInfo || {};
    const twp = tw.map((w) => {
      const near = shuffle(pool.filter((x) => x.vi !== w.vi && x.en !== w.en)), far = shuffle(allW.filter((x) => x.vi !== w.vi && x.en !== w.en));
      const alt = []; [...near, ...far].forEach((x) => { if (alt.length < 3 && !alt.some((y) => y.vi === x.vi)) alt.push(x); });
      const wi = info[w.en.toLowerCase()] || {};
      return { en: w.en, vi: w.vi, ipa: wi.ipa || "", pos: wi.pos || "", opts: shuffle([{ en: w.en, vi: w.vi }, ...alt.map((x) => ({ en: x.en, vi: x.vi }))]), rel: (wi.rel || []).slice(0, 4) };
    });
    // ≤ 3 thẻ cùng nhóm cho cả lượt: lần lượt đồng nghĩa, trái nghĩa, rồi loại nào cũng được
    const twEn = new Set(twp.map((w) => w.en.toLowerCase())), relAll = twp.map((w) => w.rel.filter((r) => !twEn.has(r.en.toLowerCase()))), pick = twp.map(() => []); // bỏ thẻ là từ mới của chính lượt này
    let budget = withRel ? 3 : 0;
    for (const k of ["dong-nghia", "trai-nghia", ""]) for (let i = 0; i < twp.length && budget; i++) {
      const r = relAll[i].find((x) => (!k || x.kind === k) && !pick[i].includes(x));
      if (r) { pick[i].push(r); budget--; }
    }
    twp.forEach((w, i) => { w.rel = pick[i]; });
    return twp;
  }
  // Bước 3 (2026-12-30): lượt Demo, Nghe, Viết & đọc cũng theo khung ① Từ → ② Mẫu câu → ③ hai kỹ năng, cùng một chủ đề
  const DEMO_TOPIC = { c0: "demo", c1: "demo-lich-hen", c2: "demo-hoa-don", c3: "demo-luu-tru", c4: "demo-kho", c5: "demo-nhac-viec" };
  function topicById(id) {
    const t = topicsFlat().find((x) => x.id === id); if (t) return t;
    const c = (D.chuDe || []).find((x) => x.id === id) || { id: id || "chung", name: id === "demo" ? "Demo" : "Chung" };
    const tu = (D.topicWords || []).filter((w) => (" " + w[2] + " ").includes(" " + c.id + " ")).map((w) => ({ en: w[0], vi: w[1] }));
    return { id: c.id, name: c.name, items: { tu, mau: PATS.filter((x) => (x.topics || []).some((k) => k === c.id || k === "chung")).map((x) => x.g) } };
  }
  function wordPool(tp, text) { // từ của chủ đề có trong bài ở ③ trước, rồi từ in đậm của bài có nghĩa, rồi từ khác của chủ đề
    const low = " " + plain(text || "").toLowerCase() + " ", seen = new Set(), pool = [];
    const add = (w) => { const k = String(w.en || "").toLowerCase(); if (!w.vi || !k || seen.has(k) || FUNCW.test(k) || k.split(" ").length > 3) return; seen.add(k); pool.push(w); };
    const tu = tp.items.tu || [];
    tu.filter((w) => low.includes(w.en.toLowerCase())).forEach(add);
    bolds(text || "").forEach((x) => add({ en: x, vi: enVi(x) }));
    tu.forEach(add);
    return pool;
  }
  function planOther(type, topicId, text) {
    const tp = topicById(topicId), ok = stageGroups(), g = (tp.items.mau || []).find((x) => ok.includes(x)) || ok[0];
    return { topic: { id: tp.id, name: tp.name }, tw: buildTw(wordPool(tp, text), 5, true), pats: [planPat(g)].filter(Boolean) };
  }
  let PREV = null; // phiếu lượt đã báo ở Hôm nay: bấm Bắt đầu thì dùng đúng phiếu đó
  function nextPlan(type) {
    const key = [type, today(), luotCount(), Object.keys(S.srs).length, S.cyc || 0].join("|");
    if (!PREV || PREV.key !== key) PREV = { key, plan: planLuot(type) };
    return PREV.plan;
  }
  const typeAfter = () => CYCLES[stageOf(luotCount() + 1)][((S.cyc || 0) + 1) % 6];
  let PREVL = null; // lượt Demo, Nghe, Viết & đọc đã báo ở Hôm nay: bấm Bắt đầu thì dùng đúng lượt đó
  function nextLesson(type) {
    const key = [type, today(), luotCount(), Object.keys(S.srs).length, S.cyc || 0].join("|");
    if (!PREVL || PREVL.key !== key) PREVL = { key, L: buildLesson(type) };
    return PREVL.L;
  }
  function heroPlan(nt) { // Hôm nay: lượt theo chủ đề (mockup màn 1)
    const isPx = nt === "px" || nt === "ngan";
    const P = isPx ? nextPlan(nt) : nextLesson(nt), T = TYPES[nt], old = tryWordsFor(2).map((w) => w.term);
    const nx = typeAfter(), skills = (SKILLS_OF[nt] || []).filter((x) => x !== "Ngữ pháp" || P.pats.some((p) => p.tip)).filter((x) => x !== "Mẫu câu" || P.pats.length);
    const tws = P.tw.map((w) => w.en);
    const rows = [["Học từ", `${P.tw.length} từ: ${tws.slice(0, 3).join(", ")}${tws.length > 3 ? "…" : ""}`, "~5'"]];
    if (P.pats.length) rows.push(["Mẫu câu + ngữ pháp", `${P.pats.length} khung · ${P.pats.map((p) => p.name + (p.tip ? " · có mẹo" : "")).join(" · ")}`, "~5'"]);
    if (nt === "demo") rows.push(["Demo theo nấc", `${P.steps.length} bước · chạy thử cuối lượt`, "~10'"]);
    else if (nt === "nghe" && P.dlg) rows.push(["Nghe + nghe chép", `Hội thoại “${((D.dialogs || []).find((x) => x.id === P.dlg) || {}).title || P.dlg}” · chép ${P.dict.length} câu`, "~10'"]);
    else if (nt === "viet" && P.rd) rows.push(["Đọc + viết", `Bài “${(READS.find((x) => x.id === P.rd) || {}).title || ""}”${P.msg ? ` · tin nhắn “${((D.messages || []).find((x) => x.id === P.msg) || {}).title || ""}”` : ""}`, "~10'"]);
    else rows.push(["Nghe + Phản xạ", `${P.qs.length} câu hỏi · câu cuối nói dài`, "~10'"]);
    return `<div class="luotcard">
        <div class="row" style="justify-content:space-between;align-items:flex-start"><div class="col" style="gap:4px"><span class="lab">Chủ đề lượt này</span><span class="tn">${esc(P.topic.name)}</span><span class="small muted">${esc(T.name)} · ~${T.min}' · từ, mẫu câu, ${{ demo: "bước demo", nghe: "hội thoại", viet: "bài đọc, tin nhắn" }[nt] || "câu hỏi"} cùng chủ đề</span></div><button class="link" style="white-space:nowrap" data-act="sheet">Đổi bài</button></div>
        <div class="col" style="gap:8px">${rows.map(([t, d, m], k) => `<div class="stepn ${k ? "" : "on"}"><span class="sn">${k + 1}</span><span class="grow"><b>${esc(t)}</b><span class="small muted" style="display:block">${esc(d)}</span></span><span class="small muted">${m}</span></div>`).join("")}</div>
        <div class="col" style="gap:6px"><span class="lab">Lượt này có</span><div class="wrap">${skills.map((x) => `<span class="pill ${/Nghe|Nói|Đọc|Viết/.test(x) ? "sk" : "on"}">${esc(x)}</span>`).join("")}</div></div>
        <div class="small" style="color:var(--t0i)">Lượt sau: <b>${esc((SKILLS_OF[nx] || []).filter((x) => x !== "Từ vựng").join(" + ") || TYPES[nx].name)}</b> (lượt ${esc(TYPES[nx].name)}). Bốn kỹ năng chia đều qua vòng 6 lượt.</div></div>
      ${old.length && nt === "px" ? `<div class="xenvao">${ic("repeat", 18)}<span class="small" style="color:var(--t0i)">Xen vào: ${old.length} từ cũ đến hạn ôn (${esc(old.join(", "))})</span></div>` : ""}
      <button class="btn primary big" data-act="lstart" data-t="${nt}">Bắt đầu ${ic("arrow", 19, 2.4)}</button>
      ${nt === "px" ? `<button class="link" style="align-self:center;min-height:44px" data-act="lstart" data-t="ngan">Lượt ngắn 10' (3 từ → 3 câu)</button>` : ""}`;
  }
  function phieuSkills(L) { // 4 kỹ năng của phiếu lượt theo loại lượt (công thức III.6d bảng 2)
    const n = (L.dict || []).length, qn = (L.qs || []).length;
    const dl = L.dlg && (D.dialogs || []).find((x) => x.id === L.dlg), rd = L.rd && READS.find((x) => x.id === L.rd);
    if (L.type === "demo") return [["Nghe", `câu mẫu ${L.steps.length} bước`], ["Nói", `${L.steps.length} bước theo nấc · chạy thử`], ["Đọc", "lượt Viết & đọc"], ["Viết", "lượt Viết & đọc"]];
    if (L.type === "nghe" && dl) return [["Nghe", `hội thoại ${dl.id}`], ["Nói", `nói lại ${n} câu`], ["Đọc", "lượt Viết & đọc"], ["Viết", `nghe chép ${n} câu`]];
    if (L.type === "viet" && rd) return [["Nghe", "lượt Nghe"], ["Nói", "đọc to bài viết"], ["Đọc", `bài “${rd.title}”`], ["Viết", L.msg ? `tin nhắn ${L.msg}` : "1 bài"]];
    return [["Nghe", `${qn} câu hỏi`], ["Nói", `${qn} câu${L.type === "px" ? " · 1 câu dài" : ""}`], ["Đọc", "lượt Viết & đọc"], ["Viết", "lượt Viết & đọc"]];
  }
  // Phiếu lượt: lượt này lấy mục nào ở phần nào (Tổng kết + tóm tắt gửi Claude)
  function phieuOf(L) {
    const tips = (L.pats || []).filter((p) => p.tip).length, outQ = (L.qs || []).filter((id) => L.topic && topicOfQ(id) && !inTopic(id, topicsFlat().find((t) => t.id === L.topic.id))).length;
    const rows = [
      ["Từ vựng", `${(L.tw || []).length} mới${(L.words || []).length ? ` · ${L.words.length} ôn` : ""}`],
      ["Mẫu câu", (L.pats || []).length ? String(L.pats.length) : "không có"],
      ["Ngữ pháp", tips ? `${tips} mẹo` : (L.pats || []).length ? "chưa có mẹo" : "không có"],
      ...phieuSkills(L),
    ];
    const tp = L.topic && topicsFlat().find((t) => t.id === L.topic.id), outP = (L.pats || []).filter((p) => !(tp && (tp.items.mau || []).includes(p.g))).length;
    const outside = [outP ? `${outP} mẫu câu chủ đề khác` : "", outQ ? `${outQ} câu ôn chủ đề khác` : "", L.msgOut ? "tin nhắn mẫu chủ đề khác" : ""].filter(Boolean);
    const missing = [(L.pats || []).length && !tips ? "mẹo ngữ pháp" : "", !(L.tw || []).some((w) => (w.rel || []).length) ? "thẻ từ cùng nhóm" : ""].filter(Boolean);
    return { rows, outside, missing };
  }
  function phieuHtml(L) {
    const P = phieuOf(L);
    return `<div class="card"><div class="row" style="justify-content:space-between"><span class="lab">Phiếu lượt</span><span class="xs muted">lượt này lấy gì từ kho</span></div>
      <div class="col" style="gap:0;margin-top:6px">${P.rows.map(([k, v]) => `<div class="row small" style="justify-content:space-between;min-height:32px;border-top:1px solid var(--line)"><span>${esc(k)}</span><b style="${/^(không|lượt|chưa)/.test(v) ? "color:var(--muted);font-weight:600" : ""}">${esc(v)}</b></div>`).join("")}</div>
      <div class="xs muted" style="margin-top:8px">Lấy ngoài chủ đề: ${esc(P.outside.join(", ") || "không")} · Phần thiếu: ${esc(P.missing.join(", ") || "không")}</div></div>`;
  }
  function phieuLog(L) {
    const P = phieuOf(L);
    logEvent("k", L.num, L.topic ? L.topic.name : "", P.rows.map(([k, v]) => `${k}: ${v}`).join(" · "), P.outside.join(", ") || "không", P.missing.join(", ") || "không",
      (L.tw || []).map((w) => `${w.en}${(L.ans["t:" + w.en] || {}).ok ? "" : " (sai)"}`).join(", "));
  }
  // Màn Kho theo chủ đề (Tiến độ, mockup màn 6). Số = mục còn chưa học; phần chưa có bài ghi Sắp có.
  function viewKho() {
    const cur = S.cur && !S.cur.done && S.cur.topic ? S.cur.topic.id : (PREV && PREV.plan.topic.id) || "";
    const left = (k, arr) => (k === "tu" ? arr.filter((w) => !S.srs["t:" + w.en]).length : k === "noi" ? arr.filter((id) => !S.srs["q:" + id]).length : arr.length);
    const chip = (k, lab, arr) => {
      if (!arr) return `<span class="kchip soon">${esc(lab)} · sắp có</span>`;
      const n = left(k, arr);
      return `<span class="kchip ${n <= 1 ? "low" : ""}">${esc(lab)} ${n}</span>`;
    };
    return subHead("Tiến độ", "tiendo", "Kho theo chủ đề", "Mọi chủ đề, mỗi chủ đề 7 phần. Số là mục còn chưa học. Phần chưa có bài ghi Sắp có: Claude soạn bù hoặc chờ bạn tải lên.") +
      `<div class="wrap"><span class="kchip">Từ 18 · có bài</span><span class="kchip low">Mẫu câu 1 · sắp cạn</span><span class="kchip soon">Đọc · sắp có</span></div>` +
      topicBank().map((g) => `<div class="col" style="gap:8px"><div class="lab" style="margin-top:6px">${esc(g.name)} · ${g.topics.length} chủ đề</div>${g.topics.map((t) =>
        `<div class="card tight col" style="gap:8px"><div class="row" style="justify-content:space-between"><b>${esc(t.name)}</b>${t.id === cur ? pill("hoc", "đang học") : ""}</div>
          <div class="wrap">${PARTS7.map(([k, lab]) => chip(k, lab, t.items[k])).join("")}</div></div>`).join("")}</div>`).join("") +
      `<div class="xs muted center">Nghe = hội thoại, Đọc = bài đọc, Viết = tin nhắn mẫu của chủ đề. Ngữ pháp theo chủ đề: Loomi đang soạn.</div>`;
  }
  const LV2 = { // các màn mới của lượt theo chủ đề
    wq(L, sc) { // ① bước 1: nghe rồi chọn nghĩa
      const w = L.tw[sc.w], a = ansOf("t:" + w.en), picked = a.pick != null;
      const nx = L.screens[L.i + 1] || {};
      const next = NEXT_LAB[nx.k] || "Học tiếp";
      return lframe(L.topic.name, `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">① Nghe và chọn nghĩa</span><span class="small muted">Từ ${sc.w + 1} / ${L.tw.length}</span></div>
        <div class="card col center" style="align-items:center;gap:6px;padding:22px 18px">
          <div class="bigword">${esc(w.en)}</div>
          <div class="muted">${[w.pos ? esc(w.pos) : "", w.ipa ? ipaHtml(w.ipa) : ""].filter(Boolean).join(" · ")}</div>
          ${picked ? `<div style="font-weight:700">${esc(w.vi)}</div>` : ""}
          <button class="sbtn" data-act="saytxt" data-txt="${esc(w.en)}" data-r="1">${ic("vol", 16)}Nghe</button></div>
        ${picked ? `<div class="small" style="font-weight:700;color:var(${a.ok ? "--on" : "--vap"})">${a.ok ? "Đúng" : `Chưa đúng: ${esc(w.en)} là “${esc(w.vi)}”`}</div>` : ""}
        <div class="g2">${w.opts.map((o, i) => { const right = o.en === w.en, st = !picked ? "" : right ? "ok" : i === a.pick ? "bad" : "";
          return `<button class="wopt ${st}" data-act="${picked ? "saytxt" : "wpick"}" data-i="${i}" data-txt="${esc(o.en)}"><b>${esc(o.vi)}</b>${picked ? `<span>${esc(o.en)}${right ? " ✓" : ""}</span>` : ""}</button>`; }).join("")}</div>
        ${picked ? `${recUI("t:" + w.en, { target: w.en, step: "the-tu", id: w.en, label: "Bấm để đọc từ " + w.en, hint: " " })}` : ""}`,
        `<button class="btn primary big" data-act="lnext" ${picked ? "" : "disabled"}>${next} ${ic("arrow", 19, 2.4)}</button>${picked ? "" : `<button class="btn ghost" data-act="lnext">Bỏ qua từ này</button>`}`);
    },
    wrel(L, sc) { // ① bước 2: mỗi từ đồng nghĩa / trái nghĩa là một thẻ; trả lời xong hiện như thẻ từ chính, cụm đi kèm là thẻ lật (góp ý 2026-12-29)
      const w = L.tw[sc.w], r = w.rel[sc.r], a = ansOf(`t:${w.en}:r${sc.r}`), done = a.chk != null;
      const KIND = { "dong-nghia": "Đồng nghĩa", "trai-nghia": "Trái nghĩa", "thay-the": "Từ thay được" };
      const viEn = r.dir !== "en-vi", kn = (KIND[r.kind] || "cùng nhóm").toLowerCase();
      const head = `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">① Từ ${esc(kn)} với ${esc(w.en)}</span><span class="small muted">Thẻ ${sc.r + 1} / ${w.rel.length}</span></div>`;
      const foot = `<div class="g2"><button class="btn ghost" data-act="lback">Thẻ trước</button><button class="btn primary" data-act="lnext"${done ? "" : " disabled"}>Thẻ tiếp</button></div>`;
      if (!done) return lframe(L.topic.name, head + `<div class="card col" style="gap:12px;padding:22px 18px">
          <div style="font-size:22px;font-weight:700;line-height:1.3">${viEn ? `“${esc(r.vi)}” tiếng Anh là gì?` : `“${esc(r.en)}” nghĩa là gì?`}</div>
          <input class="fi" id="relin" autocomplete="off" autocapitalize="off" placeholder="${viEn ? "Gõ từ tiếng Anh" : "Gõ nghĩa tiếng Việt"}"><button class="btn soft" data-act="relcheck">Kiểm tra</button><button class="link" data-act="relcheck" data-skip="1">Chưa biết, xem luôn</button></div>`, foot);
      const collo = (Array.isArray(r.collo) ? r.collo : String(r.collo || "").split(" · ")).filter(Boolean), CX = D.colloEx || {}, fl = a.flip || {};
      const cards = collo.map((c, k) => { const ex = CX[c.toLowerCase()];
        if (!ex) return `<div class="ccard"><b>${esc(c)}</b><button class="mplay" data-act="saytxt" data-txt="${esc(c)}" data-r="1" aria-label="Nghe">${ic("vol", 16)}</button></div>`;
        return fl[k] ? `<div class="ccard back"><div class="grow"><div class="cex">${md(ex[0])}</div><div class="small muted">${esc(ex[1])}</div></div><button class="mplay" data-act="saytxt" data-txt="${esc(plain(ex[0]))}" data-r="1" aria-label="Nghe câu">${ic("vol", 16)}</button></div>`
          : `<button class="ccard" data-act="cflip" data-k="${k}" data-txt="${esc(plain(ex[0]))}"><b>${esc(c)}</b><span class="xs muted">Chạm để xem câu</span></button>`; }).join("");
      return lframe(L.topic.name, head + `
        <div class="card col center" style="align-items:center;gap:6px;padding:22px 18px">
          <div class="bigword">${esc(r.en)}</div>
          <div class="muted">${[r.pos ? esc(r.pos) : "", r.ipa ? ipaHtml(r.ipa) : ""].filter(Boolean).join(" · ")}</div>
          <div style="font-weight:700">${esc(r.vi)}</div>
          <button class="sbtn" data-act="saytxt" data-txt="${esc(r.en)}" data-r="1">${ic("vol", 16)}Nghe</button></div>
        ${a.ok || a.mine ? `<div class="small" style="font-weight:700;color:var(${a.ok ? "--on" : "--vap"})">${a.ok ? "Đúng" : `Bạn trả lời “${esc(a.mine)}”: chưa đúng`}</div>` : ""}
        ${recUI(`t:${w.en}:${r.en}`, { target: r.en, step: "the-tu", id: r.en, label: "Bấm để đọc từ " + r.en, hint: " " })}
        ${r.diff ? `<div class="card tight col" style="gap:6px"><div class="xs muted" style="font-weight:700">KHÁC ${esc(w.en.toUpperCase())} THẾ NÀO</div><div>${md(r.diff)}</div>${r.note ? `<div class="small muted">${md(r.note)}</div>` : ""}</div>` : ""}
        ${cards ? `<div class="col" style="gap:8px"><div class="xs muted" style="font-weight:700">HAY ĐI VỚI · CHẠM ĐỂ LẬT</div>${cards}</div>` : ""}`, foot);
    },
    hlisten(L) { // ③ lượt Nghe: nghe cả hội thoại của chủ đề, chưa nhìn chữ; tự chấm mức hiểu
      const d = (D.dialogs || []).find((x) => x.id === L.dlg), a = ansOf("h");
      return lframe(L.topic.name, `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">③ Nghe hội thoại</span><span class="small muted">${esc(d.id)}</span></div>
        <div class="card col center" style="align-items:center;gap:10px;padding:20px 18px"><div style="font-size:18px;font-weight:700">${esc(d.title)}</div>
          <button class="play xl" data-act="saydlg" aria-label="Nghe cả bài">${ic("play", 40, 1)}</button><div class="small muted">${a.show ? "Nghe lại cả bài" : "Nghe cả bài, chưa nhìn chữ"}</div></div>
        ${a.show ? `<div class="card col" style="gap:12px">${d.lines.map((x) => `<div class="row" style="gap:8px;align-items:flex-start"><span class="pill ${x.who.startsWith("A") ? "on" : "hoc"}">${esc(x.who)}</span><div class="grow"><div style="font-size:17px;font-weight:600;line-height:1.4">${md(x.en)}</div>${x.vi ? `<div class="small muted">${esc(x.vi)}</div>` : ""}</div><button class="mplay" data-act="saytxt" data-txt="${esc(plain(x.en))}" data-r="1" aria-label="Nghe câu">${ic("vol", 16)}</button></div>`).join("")}</div>` : `<button class="btn soft" data-act="hshow">${ic("eye", 18)} Hiện chữ và nghĩa</button>`}
        <div class="h3">Bạn nghe hiểu ở mức nào?</div>
        ${gradesHtml([["Không hiểu", "Nghe lại sau", "vap", 0], ["Hiểu một phần", "Gặp lại vài ngày", "hoc", 1], ["Hiểu hết", "Giãn lịch", "on", 2]], "hgrade", "", a.g)}`,
        `<button class="btn primary big" data-act="lnext" ${a.g != null ? "" : "disabled"}>Tiếp: nghe chép ${ic("arrow", 19, 2.4)}</button>`);
    },
    rread(L) { // ③ lượt Viết & đọc: đọc bài cùng chủ đề
      const r = READS.find((x) => x.id === L.rd), a = ansOf("r");
      return lframe(L.topic.name, `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">③ Đọc bài</span><span class="small muted">${r.sections.length} đoạn</span></div>
        <div><div style="font-size:22px;font-weight:700;line-height:1.25">${esc(r.title)}</div>${r.vi ? `<div class="small muted">${esc(r.vi)}</div>` : ""}</div>
        ${r.sections.map((x) => `<div class="card col" style="gap:6px"><div class="row"><b class="grow small muted">${esc(x.title)}</b><button class="mplay" data-act="saytxt" data-txt="${esc(plain(x.en))}" data-r="1" aria-label="Nghe đoạn">${ic("vol", 16)}</button></div><div style="font-size:17px;line-height:1.5">${md(x.en)}</div>${a.vi && x.vi ? `<div class="small muted">${esc(x.vi)}</div>` : ""}</div>`).join("")}
        <button class="btn ghost" data-act="rvi">${a.vi ? "Ẩn" : "Hiện"} nghĩa tiếng Việt</button>`,
        `<button class="btn primary big" data-act="lnext">Tiếp: câu hỏi ${ic("arrow", 19, 2.4)}</button>`);
    },
    rq(L) { // ③ câu hỏi đọc hiểu: tự trả lời trong đầu rồi xem đáp án; tự chấm mức hiểu
      const r = READS.find((x) => x.id === L.rd), a = ansOf("r"), sh = a.sh || {};
      return lframe(L.topic.name, `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">③ Câu hỏi đọc hiểu</span><span class="small muted">${r.qs.length} câu</span></div>
        ${r.qs.map((q, k) => `<div class="card col" style="gap:6px"><div style="font-size:17px;font-weight:700">${k + 1}. ${esc(q.q)}</div>${sh[k] ? `<div class="row" style="gap:8px"><span class="grow" style="color:var(--on);font-weight:600">${esc(q.a)}</span><button class="mplay" data-act="saytxt" data-txt="${esc(q.a)}" data-r="1" aria-label="Nghe">${ic("vol", 16)}</button></div>` : `<button class="link" data-act="rshow" data-k="${k}">Xem đáp án</button>`}</div>`).join("")}
        <div class="h3">Bạn hiểu bài ở mức nào?</div>
        ${gradesHtml([["Chưa hiểu", "Đọc lại sau", "vap", 0], ["Hiểu một phần", "Gặp lại vài ngày", "hoc", 1], ["Hiểu hết", "Giãn lịch", "on", 2]], "rgrade", "", a.g)}`,
        `<button class="btn primary big" data-act="lnext" ${a.g != null ? "" : "disabled"}>Tiếp: viết ${ic("arrow", 19, 2.4)}</button>`);
    },
    pfill(L, sc) { // ② bước 1: nghe câu, điền chỗ trống
      const p = L.pats[sc.p], a = ansOf("p" + sc.p), picked = a.pick != null;
      const fill = picked ? `<u class="blank ${a.ok ? "ok" : "bad"}">${esc(p.blank)}</u>` : `<u class="blank">&nbsp;</u>`;
      return lframe(L.topic.name, `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">② Nghe và điền mẫu câu</span><span class="small muted">Khung ${sc.p + 1} / ${L.pats.length}</span></div>
        <div class="card col" style="gap:12px"><div class="row"><button class="play" data-act="saytxt" data-txt="${esc(p.en)}" data-r="1" aria-label="Nghe câu">${ic("play", 18, 1)}</button><span class="small muted grow">Nghe câu</span></div>
          <div style="font-size:21px;font-weight:700;line-height:1.5">${esc(p.before)}${fill}${esc(p.after)}</div>
          <div class="wrap">${p.opts.map((o, i) => `<button class="fchip ${picked && o === p.blank ? "ok" : picked && i === a.pick ? "bad" : ""}" data-act="${picked ? "saytxt" : "pfpick"}" data-i="${i}" data-txt="${esc(o)}">${esc(o)}</button>`).join("")}</div>
          ${picked ? `<div class="small muted">${esc(p.vi)}</div>` : ""}</div>
        ${p.tip ? `<div class="card tight col" style="gap:6px"><div class="xs muted" style="font-weight:700">MẸO NGỮ PHÁP TRONG MẪU NÀY</div><div style="font-weight:700">${md(p.tip.rule)}</div>${(p.tip.ex || []).map(([bad, good]) => `<div class="small"><s style="color:var(--vap)">${esc(bad)}</s> → <b style="color:var(--on)">${esc(good)}</b></div>`).join("")}</div>`
          : `<div class="card tight col" style="gap:4px"><div class="xs muted" style="font-weight:700">KHUNG CÂU · ${esc(p.name.toUpperCase())}</div><div class="small" style="font-weight:600">${esc(p.formula)}</div></div>`}`,
        `<button class="btn primary big" data-act="lnext" ${picked ? "" : "disabled"}>Tiếp: luyện theo mẫu ${ic("arrow", 19, 2.4)}</button>${picked ? "" : `<button class="btn ghost" data-act="lnext">Bỏ qua</button>`}`);
    },
    pprac(L, sc) { // ② bước 2: luyện theo mẫu, 3 cách (Cách 2 hiện khi đợt B có câu khác mẫu)
      const p = L.pats[sc.p], a = ansOf("p" + sc.p);
      const nx = L.screens[L.i + 1] || {};
      let n = 0, body = `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">② Nói và viết theo mẫu</span><span class="small muted">${p.alt ? 3 : p.ex2 ? 2 : 1} cách</span></div>
        ${p.tip ? `<div class="small muted">Mẹo: ${md(p.tip.rule)}</div>` : ""}`;
      if (p.ex2) body += `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">CÁCH ${++n} · ĐỔI CÂU VIỆT THEO MẪU</div><div style="font-weight:700">“${esc(p.ex2.vi)}”</div>
          ${recUI(`p${p.g}:c1`, { target: p.ex2.en, step: "mau-cau", id: p.g, label: "Bấm rồi nói câu tiếng Anh", hint: "Máy so với câu mẫu, chỉ ra từ đúng, từ chưa rõ" })}
          ${a.c1 ? `<div class="row"><span class="grow" style="font-weight:600">${esc(p.ex2.en)}</span><button class="mplay" data-act="saytxt" data-txt="${esc(p.ex2.en)}" aria-label="Nghe">${ic("vol", 16)}</button></div>` : `<button class="link" data-act="pshow" data-p="${sc.p}">Xem câu mẫu</button>`}</div>`;
      if (p.alt) { const al = ansOf("p" + sc.p + "a"), pk = al.pick != null, parts = String(p.alt.en).split("___");
        body += `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">CÁCH ${++n} · CÙNG MẸO, CÂU KHÁC MẪU</div><div style="font-weight:700;font-size:18px">${esc(parts[0])}<u class="blank ${pk ? (al.ok ? "ok" : "bad") : ""}">${pk ? esc(p.alt.ans) : "&nbsp;"}</u>${esc(parts[1] || "")}</div>
          <div class="wrap">${p.alt.opts.map((o, i) => `<button class="fchip ${pk && o === p.alt.ans ? "ok" : pk && i === al.pick ? "bad" : ""}" data-act="${pk ? "saytxt" : "papick"}" data-i="${i}" data-txt="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`; }
      const own = a.own || "", fx = a.ownFix;
      body += `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">CÁCH ${++n} · TỰ ĐẶT CÂU CỦA BẠN</div>
          <textarea class="fi" id="pown" rows="2" placeholder="Một câu theo mẫu, về bạn hoặc công việc">${esc(own)}</textarea>
          <button class="btn soft" data-act="pown" data-p="${sc.p}">Loomi xem câu này</button>
          ${fx ? (fx.fixed.trim() === own.trim() && !fx.hints.length ? `<div class="small" style="color:var(--on)">${ic("check", 15, 2.6)} Loomi chưa thấy lỗi nào. Nói to câu này một lần.</div>`
            : `<div class="fixline" style="border:0;padding:0"><div class="small">${diffHtml(own, fx.fixed).b}</div></div>${fx.hints.map((h) => `<div class="xs muted">${esc(h.why || "")}</div>`).join("")}`) : ""}
</div>`;
      return lframe(L.topic.name, body, `<button class="btn primary big" data-act="lnext">${nx.k === "pfill" ? "Tiếp: khung sau" : NEXT_LAB[nx.k] || "Học tiếp"} ${ic("arrow", 19, 2.4)}</button>`);
    },
  };
  function sumV2(L) { // Tổng kết + phiếu lượt (mockup màn 5)
    const T = TYPES[L.type];
    const okW = L.tw.filter((w) => (L.ans["t:" + w.en] || {}).ok).length;
    const okP = L.pats.filter((_, k) => (L.ans["p" + k] || {}).ok).length;
    const scs = Object.values(L.ans.sc || {}), avg = scs.length ? Math.round((scs.reduce((n, x) => n + x.best, 0) / scs.length) * 10) / 10 : null;
    const answered = L.qs.filter((_, k) => (L.ans[L.qbase + k] || {}).text).length;
    const mins = Math.max(1, Math.round((Date.now() - new Date(L.started).getTime()) / 60000));
    const rows = [["① Từ", `${okW}/${L.tw.length}`, "nhớ"]];
    if (L.pats.length) rows.push(["② Mẫu câu", `${okP}/${L.pats.length}`, "điền đúng"]);
    if (L.type === "demo") rows.push(["③ Demo", String(L.steps.length), "bước đã nói"]);
    else if (L.type === "nghe" && L.dlg) { const d = (L.dict || []).map((_, k) => L.ans["d" + k] || {}).filter((x) => x.total); rows.push(["③ Nghe chép", d.length ? Math.round((d.reduce((n, x) => n + x.ok, 0) / d.reduce((n, x) => n + x.total, 0)) * 100) + "%" : "–", "chép đúng"]); }
    else if (L.type === "viet" && L.rd) rows.push(["③ Viết", String(splitSent((L.ans.v || {}).text || "").length), "câu đã viết"]);
    else rows.push([`${L.pats.length ? "③" : "②"} Phản xạ`, avg != null ? f10(avg) : `${answered}/${L.qs.length}`, avg != null ? "điểm TB" : "câu đã trả lời"]);
    const review = [];
    L.tw.forEach((w) => { if ((L.ans["t:" + w.en] || {}).pick != null && !(L.ans["t:" + w.en] || {}).ok) review.push(["vap", w.en]); });
    L.words.forEach((w) => { if (stOf("w:" + w) === "vap") review.push(["vap", w]); });
    L.qs.forEach((id) => { if (stOf("q:" + id) === "vap") review.push(["vap", `Câu: ${qOf(id).en}`]); });
    (L.steps || []).forEach((st) => { if (stOf(`s:${st.cid}:${st.i}`) === "vap") review.push(["vap", shortTitle(findStep(st.cid, st.i).title)]); });
    if (L.dlg && (L.ans.h || {}).g === 0) review.push(["vap", `Hội thoại ${L.dlg}`]);
    if (L.rd && (L.ans.r || {}).g === 0) review.push(["vap", "Bài đọc vừa học"]);
    const va = L.ans.v || {}, vExtra = L.type !== "viet" ? "" : (va.text && !va.napped) ? `<button class="card tight row" style="width:100%;text-align:left" data-act="vnap"><span class="iconbox t1">${ic("inbox", 19)}</span><span class="grow small">Muốn bài này thành bài học? <b>Gửi vào Nạp bài</b></span>${ic("chev", 18)}</button>` : va.napped ? `<div class="card tight small">Đã thêm vào Nạp bài, chờ gửi cho Claude.</div>` : "";
    const nx = CYCLES[stageOf(luotCount())][(S.cyc || 0) % 6];
    return lframe("Hoàn thành", `<div class="center"><div class="done-ic">${ic("check", 40, 3)}</div><div class="small muted" style="margin-top:6px">Lượt #${L.num} · ${esc(L.topic.name)} · ${mins}'</div><div class="h1" style="font-size:28px">${L.type === "ngan" ? "Xong ½ lượt!" : "Xong lượt"}</div></div>
      <div class="g3">${rows.map(([t, n, l], k) => `<div class="stat t${k}"><div class="xs muted" style="font-weight:700">${esc(t)}</div><div class="n">${esc(n)}</div><div class="l">${esc(l)}</div></div>`).join("")}</div>
      ${lessonScore(L)}
      ${vExtra}
      ${phieuHtml(L)}
      <div class="card tight row"><span class="iconbox t1">${ic(TYPES[nx].icon, 19)}</span><span class="grow small"><b style="display:block">Lượt sau · ${esc(TYPES[nx].name)}</b><span class="muted">${esc((SKILLS_OF[nx] || []).join(", "))}${L.tw.length ? ` · dùng lại từ hôm nay: ${esc(L.tw.slice(0, 3).map((w) => w.en).join(", "))}` : ""}</span></span></div>
      ${dukKet([""], "Đúc kết lượt này", L)}
      ${review.length ? `<div class="card"><div class="small muted" style="font-weight:700;margin-bottom:8px">Lượt sau sẽ ôn lại</div><div class="wrap">${review.slice(0, 6).map(([k, t]) => pill(k, t)).join("")}</div></div>` : ""}`,
      `${hasGH() ? "" : `<button class="btn soft" data-go="tiendo/ngay/${today()}">${ic("chat", 18)} Gửi tóm tắt cho Claude</button>`}<button class="btn primary big" data-act="lmore">Học thêm 1 lượt ${ic("arrow", 19, 2.4)}</button><button class="btn ghost" data-act="lend" data-to="today">Về Hôm nay</button>`);
  }

  function startLesson(type, opts) {
    stopSpeak();
    S.cur = ["demo", "nghe", "viet"].includes(type) && !(opts && opts.q) ? { ...JSON.parse(JSON.stringify(nextLesson(type))), started: new Date().toISOString() } : buildLesson(type, opts);
    PREVL = null;
    if (type !== "q1") logEvent("l", "b", type, S.cur.num);
    save(); closeSheet(); go("luot");
  }
  const curScreen = () => S.cur && S.cur.screens[S.cur.i];
  function lgo(delta) {
    const L = S.cur; if (!L) return;
    if (biSR || biState) { biEnd(""); } // rời màn: tắt hẳn Bí từ
    if (recCur) recStop();
    let i = L.i + delta;
    // bỏ qua: bước nấc ở chế độ Nhanh; bước Đánh giá khi chưa trả lời gì
    const skip = (x) => x && ((x.long && L.mode === "nhanh") || (x.k === "eval" && !((L.ans[x.u] || {}).text || "").trim()) || (x.k === "luyenam" && !laGroup(L)));
    while (skip(L.screens[i])) i += delta > 0 ? 1 : -1;
    L.i = Math.max(0, Math.min(L.screens.length - 1, i));
    const sc = curScreen();
    if (sc.k === "word" && delta < 0) ansOf("w:" + sc.w).t0 = 0; // quay lại thẻ từ: đếm 15 giây lại từ đầu
    if (sc.k === "sum") finishLesson();
    save(); stopSpeak(); stopTimers(); render(); window.scrollTo(0, 0);
    if (sc.k === "answer") { const a = ansOf(sc.u); a.ansAt = Date.now(); a.recT0 = null; }
    if (sc.k === "listen" || sc.k === "nlisten") { const q = QA.find((x) => x.id === sc.q); setTimeout(() => speak(q.en, { rate: 1, mark: $('.play.xl[data-act="sayq"]'), onend: () => { if (S.cur && sc.k === "listen") ansOf(sc.u).qEnd = Date.now(); } }), 250); }
    if (sc.k === "dict") setTimeout(() => speak(L.dict[sc.d]), 250);
    if (sc.k === "wq" && ansOf("t:" + L.tw[sc.w].en).pick == null) setTimeout(() => speak(L.tw[sc.w].en), 250);
    if (sc.k === "pfill" && ansOf("p" + sc.p).pick == null) setTimeout(() => speak(L.pats[sc.p].en), 250);
  }
  function finishLesson() {
    const L = S.cur;
    if (L.done) return;
    L.done = true;
    if (L.type !== "q1") {
      if (L.v2) phieuLog(L);
      logEvent("l", "x", L.type, L.num);
      if (L.type === L.planned) S.cyc = ((S.cyc || 0) + 1) % 6;
    }
    keepLessonText(L);
    save();
    autoSendSummary();
  }
  // Q28b phần A: bài viết và câu Claude sửa không mất khi xong lượt. Chỉ ghi câu có sửa (lý do không rỗng).
  function keepLessonText(L) {
    const cut = (x, n) => String(x || "").slice(0, n || 200);
    L.screens.filter((sc) => sc.k === "fix").forEach((sc) => {
      const a = (L.ans || {})[sc.u], q = qOf(sc.q);
      if (a && a.ai && a.ai.fixed && (a.ai.why || []).length) logEvent("f", "px", L.num || 0, cut(q && q.en), cut(a.text), cut(a.ai.fixed), cut(a.ai.why.join("; ")), cut(a.ai.short), cut(a.ai.long));
    });
    const v = (L.ans || {}).v;
    if (L.type === "viet" && v && (v.text || v.paste)) {
      const de = cut(Array.isArray(L.prompt) ? L.prompt[0] : L.prompt);
      logEvent("v", L.num || 0, de, cut(v.text || v.paste, 1000));
      if (v.ai) v.ai.sentences.filter((x) => x.why && x.fixed !== x.mine).forEach((x) => logEvent("f", "viet", L.num || 0, de, cut(x.mine), cut(x.fixed), cut(x.why), "", ""));
    }
  }
  /* Ngữ cảnh ghi âm/chấm: trong lượt là S.cur; ngoài lượt (Học thêm, đề xuất ghi-am-o-hoc-them) là S.free của hôm nay.
     S.free = { day, ans, i, num: 0, free: true }: chỉ thêm, đổi ngày thì làm mới. Log "p"/"g" ngoài lượt có tiền tố "ht-". */
  function ctx() {
    if (route.tab === "luot" && S.cur) return S.cur;
    if (!S.free || S.free.day !== today()) S.free = { day: today(), ans: {}, i: 0, num: 0, free: true };
    return S.free;
  }
  const ansOf = (u) => { const c = ctx(); return (c.ans[u] = c.ans[u] || {}); };

  /* ---------- Ghi âm + máy nghe (duyệt 2026-12-22, hoc-english/lo-trinh/de-xuat-thay-doi/2026-12-22-ghi-am-va-phien-am.md)
     iPhone vừa ghi âm (MediaRecorder) vừa nhận chữ en-US (SpeechRecognition, nếu Safari cho).
     Bản ghi LẦN CUỐI của mỗi câu / từ / mục (khóa cố định, vd "q12:tl") được giữ trên iPhone trong IndexedDB "loomi-ghi-am"
     (tối đa 200 bản gồm cả bản đúng nhất, cũ nhất tự xóa) để lần sau nghe lại. Không vào localStorage, file sao lưu, tóm tắt; không gửi đi đâu.
     (Người học đổi câu 2 của đề xuất ngày 2026-12-22: muốn nghe lại lần cuối mình nói.)
     Chữ máy nghe được và từ lệch còn ghi vào S.cur.ans và log "p". */
  /* Sửa 2026-12-29 (người học: "ghi âm đi ghi âm lại thì vẫn phải lưu lại lần đúng nhất"): mỗi câu/từ/mục giữ HAI bản:
     lần cuối (khóa "q12:tl") và lần đúng nhất (khóa "q12:tl#best", trong BEST). Có câu mẫu: đúng nhất = nhiều từ khớp mẫu nhất
     (bằng nhau thì máy nghe chắc hơn, rồi lần mới hơn). Không có câu mẫu (tự trả lời): lần máy nghe ra nhiều chữ rõ nhất.
     Câu mẫu đổi thì bản đúng nhất của câu cũ không còn tính. Lần bấm nhầm (máy không nghe ra chữ nào) không đè lên bản đã có. */
  const REC = {}, RECOPT = {}, RECLOAD = {}, BEST = {};
  let recCur = null, recDbP = null;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  const REC_MAX = 200;
  function recDb() {
    if (!recDbP) recDbP = new Promise((ok) => {
      try { const q = indexedDB.open("loomi-ghi-am", 1); q.onupgradeneeded = () => q.result.createObjectStore("rec"); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null); } catch (e) { ok(null); }
    });
    return recDbP;
  }
  async function recPut(key, val) {
    const db = await recDb(); if (!db) return;
    try {
      const st = db.transaction("rec", "readwrite").objectStore("rec");
      st.put(val, key);
      const g = st.get("__idx");
      g.onsuccess = () => { const idx = (g.result || []).filter((k) => k !== key); idx.push(key); while (idx.length > REC_MAX) st.delete(idx.shift()); st.put(idx, "__idx"); };
    } catch (e) { /* đầy bộ nhớ: bỏ qua, lần này vẫn nghe lại được trong phiên */ }
  }
  async function recGet(key) {
    const db = await recDb(); if (!db) return null;
    return new Promise((ok) => { try { const g = db.transaction("rec").objectStore("rec").get(key); g.onsuccess = () => ok(g.result || null); g.onerror = () => ok(null); } catch (e) { ok(null); } });
  }
  function recLoad(key) { // nạp bản ghi lần trước và lần đúng nhất (nếu có) rồi vẽ lại
    if (RECLOAD[key]) return;
    RECLOAD[key] = 1;
    const had = !!REC[key];
    Promise.all([had ? null : recGet(key), recGet(key + "#best")]).then(([v, b]) => {
      let ch = false;
      if (v && v.blob && !REC[key]) { REC[key] = { url: URL.createObjectURL(v.blob), said: v.said || "", at: v.at, pm: v.pm || null, finished: true, old: true, srOk: true }; ch = true; }
      if (b && b.blob && !BEST[key]) {
        const last = REC[key];
        const same = last && last.at && last.at === b.at; // lần cuối cũng là lần đúng nhất: dùng chung một bản
        BEST[key] = { url: same ? last.url : URL.createObjectURL(b.blob), said: b.said || "", at: b.at, pm: b.pm || null, score: b.score || 0, ok: b.ok, total: b.total };
        ch = true;
      }
      if (ch) render();
    });
  }
  // Điểm của một lần nói, để chọn lần đúng nhất
  function recScore(r, opt) {
    const said = (r.said || "").trim();
    if (!said) return -1;
    if (opt.target && r.pm && r.pm.total) return (r.pm.ok / r.pm.total) * 100 + (r.conf || 0);
    const n = said.split(/\s+/).filter(Boolean).length;
    return Math.min(n, 80) * (r.conf || 0.7);
  }
  const urlInUse = (u) => !!u && ((curAudio && curAudio.src === u) || Object.values(REC).some((x) => x && x.url === u) || Object.values(BEST).some((x) => x && x.url === u));
  function urlDrop(u) { if (u && !urlInUse(u)) { try { URL.revokeObjectURL(u); } catch (_) { /* đã bỏ */ } } }
  // Bản ghi vừa xong: giữ làm "lần cuối" (trừ lần bấm nhầm) và so với lần đúng nhất
  function recKeep(key, r, blob) {
    const opt = RECOPT[key] || {}, said = r.said || "";
    const dur = (r.stopAt || Date.now()) - r.t0;
    // Bỏ bản này (giữ bản trước) chỉ khi chắc là bấm nhầm: máy không nghe ra chữ VÀ (quá ngắn hoặc bộ đo thấy im lặng).
    // Máy nghe chữ im lặng mà bạn có nói (độ to có tiếng) thì vẫn giữ: ưu tiên ghi lại được những gì bạn nói.
    const quiet = r.peak >= 1e-5 && r.peak < 0.02, firstTime = !r.url;
    const keep = blob && blob.size > 0 && (said || (dur >= 800 && (firstTime || !r.srOk)) || (dur >= 1500 && !quiet));
    if (!keep) { if (blob && blob.size && r.url) { r.kept = false; micNote("giu-ban-truoc"); } return; }
    const prevUrl = r.url;
    r.url = URL.createObjectURL(blob); r.kept = true;
    urlDrop(prevUrl);
    const sc = recScore(r, opt), tg = opt.target ? String(opt.target).slice(0, 300) : "";
    recPut(key, { blob, said, at: r.at, pm: r.pm, score: sc });
    const b = BEST[key];
    const valid = b && (!tg || (b.pm && b.pm.target === tg));
    r.hadBest = !!valid;
    if (sc >= 0 && (!valid || sc >= b.score)) {
      const old = b && b.url;
      BEST[key] = { url: r.url, said, at: r.at, pm: r.pm, score: sc, ok: r.pm ? r.pm.ok : null, total: r.pm ? r.pm.total : null };
      r.isBest = true;
      urlDrop(old);
      recPut(key + "#best", { blob, said, at: r.at, pm: r.pm, score: sc, ok: r.pm ? r.pm.ok : null, total: r.pm ? r.pm.total : null });
    }
  }
  // Nhật ký micro (15 dòng cuối) để biết vì sao có lần không nhận: đưa vào tóm tắt, mục Khác. Không có âm thanh hay chữ.
  function micNote(ev) { S.micLog = (S.micLog || []).concat([[today(), nowTime(), ev]]).slice(-15); }
  // Sửa 2026-12-22 (micro lúc nhận lúc không): bấm là phản hồi ngay ("Đang mở micro…") và không nhận bấm trùng;
  // nhận chữ (SpeechRecognition) bật NGAY trong lúc bấm (iPhone đòi đúng thao tác bấm), ghi âm (MediaRecorder) mở sau;
  // hai phần độc lập: một phần lỗi thì phần kia vẫn chạy.
  // Sửa 2026-12-23 (ghi xong bấm nói lại không được): mỗi lần ghi là một phiên riêng (r). Việc của phiên cũ đến muộn
  // (máy nhận chữ báo xong, bản ghi xong) chỉ được đụng vào chính phiên đó, không chốt nhầm lần mới.
  // Bấm nói lại khi lần trước còn đang lưu: bỏ lần đó, ghi lần mới ngay.
  function recKill(r) {
    r.dead = true; r.on = false;
    try { if (r.sr) r.sr.abort(); } catch (_) { /* đã dừng */ }
    try { if (r.mr && r.mr.state !== "inactive") r.mr.stop(); } catch (_) { /* đã dừng */ }
    if (r.stream) r.stream.getTracks().forEach((t) => t.stop());
    envStop(r);
    if (r.blobRes) r.blobRes(null);
  }
  function recStart(key) {
    if (biSR || biBusy()) { biEnd(""); setTimeout(() => recStart(key), 400); return; } // trả micro từ Bí từ trước, rồi mới nghe tiếng Anh
    if (recCur && recCur !== key) recStop();
    const prev = REC[key];
    if (prev && !prev.finished && !prev.old) recKill(prev);
    stopSpeak(); stopAudio();
    audioMode("play-and-record");
    acWake(); // tạo/đánh thức bộ đo độ to NGAY trong lần bấm: iPhone chỉ cho trong lần bấm, ngoài lần bấm nó ngủ và đo toàn 0
    const opt = RECOPT[key] || {};
    if (opt.into) {
      const el = $(opt.into), a = ansOf(opt.u), f = opt.field || "text";
      a[f] = opt.replace ? "" : el ? el.value : a[f] || ""; // ô Câu đúng: nói là thay cả câu trong ô
      if (f === "good") a.goodFor = a.text || "";
      if (f === "text" && !a.recT0) a.recT0 = Date.now();
      if (f === "good") a.goodSaved = false;
    }
    const old = prev || {};
    const r = REC[key] = { on: true, starting: true, t0: Date.now(), text: "", done: "", interim: "", url: old.url, srOk: !!SR, mrOk: true, err: "", finished: false, pm: null, restarts: 0 };
    r.blobP = new Promise((res) => { r.blobRes = res; });
    recCur = key;
    if (SR) {
      try {
        const sr = new SR(); r.sr = sr;
        sr.lang = "en-US"; sr.continuous = true; sr.interimResults = true; sr.maxAlternatives = 3; // lấy vài cách nghe, chọn cách khớp từ đang học
        r.lang = "en-US"; r.viLog = []; r.viDone = [];
        const ready = () => { r.srT = r.srT || Date.now(); if (r.dead || r.langReady) return; r.langReady = true; if (r.lang === "vi-VN" || r.afterSw) { r.afterSw = false; render(); recLive(key); } };
        sr.onstart = ready; sr.onaudiostart = ready;
        sr.onresult = (e) => {
          if (r.dead) return;
          let fin = "", inter = ""; const cs = [];
          const vi = r.lang === "vi-VN";
          for (let i = 0; i < e.results.length; i++) {
            const t = e.results[i][0].transcript;
            if (!e.results[i].isFinal) { inter += vi ? `«${t.trim()}»` : t; continue; }
            if (vi) { // Bí từ giữa lúc nói: đổi sang tiếng Anh ngay, giữ đúng chỗ trong câu, rồi quay lại nghe tiếng Anh
              const c = viBestAlt(e.results[i]); fin += c.en + " ";
              if (!r.viDone.includes(i)) { r.viDone.push(i); r.viLog.push(c); recViBack(key, r); }
            } else {
              const pk = pickAlt(e.results[i], key); fin += pk.t + " ";
              if (pk.alt && !(r.altDone || []).includes(i)) { r.altDone = (r.altDone || []).concat(i); r.altN = (r.altN || 0) + 1; }
              const c = e.results[i][0].confidence; if (c > 0) cs.push(c);
            }
          }
          r.text = (r.done + " " + fin).trim(); r.interim = inter; r.heard = true; if (!vi) r.cfCur = cs; recLive(key);
        };
        sr.onerror = (e) => {
          if (r.dead) return;
          if (["no-speech", "aborted"].includes(e.error)) return;
          micNote("nhan-chu:" + e.error);
          if (["not-allowed", "service-not-allowed", "audio-capture"].includes(e.error)) { r.srOk = false; r.srErr = e.error; }
        };
        sr.onend = () => {
          if (r.dead) return;
          r.done = (r.text + " " + (r.interim || "")).trim(); r.text = r.done; r.interim = "";
          r.cfDone = (r.cfDone || []).concat(r.cfCur || []); r.cfCur = [];
          const sw = r.switching; r.switching = false; r.langReady = false; r.afterSw = sw;
          // Sửa 2026-12-29: iPhone tắt máy nghe sau mỗi chỗ ngừng nói. Trước đây chỉ bật lại 8 lần nên câu dài mất chữ đoạn cuối.
          // Giờ bật lại mãi trong lúc còn ghi; chỉ dừng khi máy tắt liền 5 lần mà mỗi lần chạy chưa tới 1 giây (đang lỗi lặp).
          const quick = r.srT && Date.now() - r.srT < 1000; r.srT = 0;
          r.quick = quick ? (r.quick || 0) + 1 : 0;
          if (r.on && r.srOk && (sw || r.quick < 5)) { if (!sw) r.restarts++; sr.lang = r.lang; r.viDone = []; r.altDone = []; setTimeout(() => { if (r.on) { try { sr.start(); r.srT = Date.now(); } catch (_) { /* đang chạy */ } } }, sw ? 60 : 120); }
          else if (r.on && r.srOk) { micNote("nhan-chu:lap"); }
          else if (!r.on) recFinish(key, r);
        };
        sr.start(); r.srT = Date.now();
      } catch (e) { r.srOk = false; micNote("nhan-chu:start:" + (e.name || e.message)); }
    }
    render(); // phản hồi ngay: nút đỏ, "Đang mở micro…"
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then((stream) => {
      if (!r.on || r.dead) { stream.getTracks().forEach((t) => t.stop()); r.blobRes(null); return; }
      const chunks = [], mr = new MediaRecorder(stream);
      r.stream = stream; r.mr = mr; envStart(r, stream);
      mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = () => {
        envStop(r); stream.getTracks().forEach((t) => t.stop()); // trả micro ngay để giọng mẫu phát to lại
        const blob = new Blob(chunks, { type: mr.mimeType || "audio/mp4" });
        if (r.dead || REC[key] !== r) { r.blobRes(null); return; }
        r.blobRes(blob.size ? blob : null); // giữ hay bỏ bản này: recKeep quyết khi đã biết máy nghe ra chữ gì
      };
      mr.start(250);
      r.starting = false; render();
    }).catch((e) => {
      if (r.dead) return;
      r.mrOk = false; r.starting = false; r.blobRes(null); micNote("ghi-am:" + (e.name || e.message));
      if (!r.srOk) { r.on = false; recCur = null; audioMode("playback"); r.err = e.name === "NotAllowedError" ? "iPhone chưa cho Loomi dùng micro. Vào Cài đặt iPhone → Safari → Micrô, chọn Hỏi hoặc Cho phép, rồi mở lại Loomi và bấm micro." : e.name === "NotReadableError" ? "Micro đang bận (cuộc gọi hoặc app khác đang dùng). Tắt app đó rồi bấm lại." : "Chưa mở được micro. Đóng hẳn Loomi rồi mở lại, bấm micro lần nữa."; }
      render();
    });
  }
  /* Đo giọng trên máy (đề xuất cham-giong-tren-may, Phần A–B): độ to mỗi 50 ms → chỗ ngừng, đoạn nói liền, tốc độ.
     Chỉ để xem, không chấm điểm (B), trừ khi chưa có lần "Nói lại câu đúng" thì Rõ lấy theo độ chắc chắn máy nghe (A). */
  let AC = null;
  function acWake() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== "running") AC.resume(); } catch (_) { AC = null; } }
  // Ghi xong cho bộ đo ngủ: nếu để chạy, iPhone giữ chế độ ghi âm và giọng mẫu, "Giọng mình" phát rất nhỏ (Sửa 2026-12-29)
  function acSleep() { try { if (AC && AC.state === "running" && !recCur) AC.suspend(); } catch (_) { /* bỏ qua */ } }
  function envStart(r, stream) {
    try {
      acWake(); if (!AC) throw new Error("no-ac");
      const src = AC.createMediaStreamSource(stream), an = AC.createAnalyser(); an.fftSize = 1024; src.connect(an);
      const buf = new Float32Array(an.fftSize); r.env = []; r.envSrc = src;
      r.envT = setInterval(() => { an.getFloatTimeDomainData(buf); let x = 0; for (let i = 0; i < buf.length; i++) x += buf[i] * buf[i]; r.env.push(Math.sqrt(x / buf.length)); }, 50);
    } catch (_) { r.env = null; }
  }
  function envStop(r) { if (r.envT) clearInterval(r.envT); r.envT = null; try { r.envSrc && r.envSrc.disconnect(); } catch (_) { /* đã ngắt */ } r.envSrc = null; setTimeout(acSleep, 50); }
  function fluency(r, said, target) {
    const e = r.env; if (!e || e.length < 20) return null;
    if (Math.max(...e) < 1e-5) return null; // bộ đo không nhận được tiếng (iPhone cho ngủ): không đo, không báo nhầm "giọng nhỏ"
    const sorted = [...e].sort((a, b) => a - b), floor = sorted[Math.floor(e.length * 0.1)], peak = sorted[Math.floor(e.length * 0.95)];
    const th = Math.max(0.01, floor + (peak - floor) * 0.18), on = e.map((x) => x > th);
    let first = on.indexOf(true), last = on.lastIndexOf(true); if (first < 0) return { quiet: true };
    let pauses = 0, run = 0, best = 0, gap = 0;
    for (let i = first; i <= last; i++) { if (on[i]) { if (gap >= 20) pauses++; if (gap >= 8) run = 0; gap = 0; run++; best = Math.max(best, run); } else { gap++; if (gap < 8) run++; } }
    const secs = (last - first + 1) / 20, words = String(said || "").split(/\s+/).filter(Boolean).length; if (words < 3) return null; const wpm = secs > 0.5 ? Math.round(words / secs * 60) : 0;
    const ratio = target ? +(secs / Math.max(0.6, String(target).split(/\s+/).length / 2.5)).toFixed(1) : null; // giọng mẫu ~150 từ/phút
    const low = peak < 0.03, longest = +(best / 20).toFixed(1);
    let sc = 3; if (pauses >= 2) sc--; if ((ratio && ratio > 2) || (wpm && wpm < 60)) sc--; if (words >= 6 && longest < 3) sc--;
    return { secs: +secs.toFixed(1), pauses, longest, wpm, ratio, low, sc: Math.max(0, sc) };
  }
  function recStop() {
    const key = recCur, r = REC[key];
    recCur = null;
    if (!r || r.dead) return;
    r.on = false; r.starting = false; r.stopAt = Date.now();
    try { if (r.mr && r.mr.state !== "inactive") r.mr.stop(); else if (!r.mr) r.blobRes(null); } catch (_) { /* đã dừng */ }
    // chờ máy nhận chữ trả nốt câu cuối (thường < 0,5 giây), tối đa 1,2 giây
    if (r.sr && r.srOk) { try { r.sr.stop(); } catch (_) { /* đã dừng */ } render(); setTimeout(() => recFinish(key, r), 1200); } else recFinish(key, r);
  }
  function recFinish(key, r) {
    r = r || REC[key];
    if (!r || r.finished || r.dead || REC[key] !== r) return;
    r.finished = true; r.at = new Date().toISOString();
    const said = (r.text || r.interim || "").trim();
    r.said = said; r.interim = "";
    if (!said && r.srOk) micNote("nhan-chu:rong");
    if (r.restarts >= 3) micNote("nghe-bat-lai:" + r.restarts);
    const opt = RECOPT[key] || {};
    const cf = (r.cfDone || []).concat(r.cfCur || []); r.conf = cf.length ? +(cf.reduce((n, x) => n + x, 0) / cf.length).toFixed(2) : 0;
    r.peak = r.env && r.env.length ? Math.max(...r.env) : -1; // độ to lớn nhất (-1: không đo được)
    r.flu = said ? fluency(r, said, opt.target) : null; r.env = null; clearTimeout(r.viT);
    (r.viLog || []).forEach((c) => logEvent("k", "bi-tu", c.vi, c.missing.length ? "" : c.en));
    if (said && (r.flu || r.conf)) { const L = ctx(); logEvent("u", (L.free ? "ht-" : "") + (opt.step || (opt.into ? "tu-tra-loi" : "")), key, r.conf || "", r.flu ? r.flu.sc : "", r.flu ? r.flu.pauses : "", r.flu ? r.flu.longest : "", r.flu ? r.flu.wpm : "", r.flu && r.flu.ratio != null ? r.flu.ratio : "", L.num || 0, r.altN || 0); }
    if (opt.u != null && opt.into && said) { const a = ansOf(opt.u), f = opt.field || "text"; a[f] = ((a[f] || "").trim() + " " + said).trim(); if (f === "text") a.spoken = true; else a.goodSaved = false; }
    if (opt.target && said) pmCheck(key, opt);
    const ms = key.match(/^q(\d+):sua$/), csc = S.cur && S.cur.screens ? S.cur.screens[S.cur.i] : null;
    if (ms && csc && csc.k === "eval") { const a = ansOf(csc.u); if (a.goodSaved && !a.ai) answerScoreLocal(qOf(+ms[1]), a); }
    // Giữ bản ghi: chờ bản ghi xong (tối đa 4 giây, phòng khi iPhone không báo), rồi giữ làm lần cuối và so với lần đúng nhất
    r.saving = true;
    Promise.race([r.blobP || Promise.resolve(null), new Promise((ok) => setTimeout(() => ok(null), 4000))]).then((blob) => {
      r.saving = false;
      if (REC[key] === r && !r.dead) recKeep(key, r, blob);
      if (!recCur) audioMode("playback"); // trả iPhone về chế độ phát to
      render();
    });
    save(); render();
  }
  // "I'm" và "I am" là một: mở dạng viết tắt ở cả hai bên trước khi so ('s bỏ qua vì có thể là sở hữu)
  const openShort = (t) => String(t).replace(/[’]/g, "'").replace(/\b(I)'m\b/gi, "$1 am").replace(/n't\b/gi, " not").replace(/'re\b/gi, " are").replace(/'ll\b/gi, " will").replace(/'ve\b/gi, " have").replace(/'d\b/gi, " would").replace(/\bca not\b/gi, "can not").replace(/\bwo not\b/gi, "will not");
  // Từ máy không nghe ra (hoặc Claude thấy có vẻ đọc chưa rõ): log "p"; từ đã có trong sổ lỗi thì tăng Sai trong app (một lần mỗi lượt).
  function pmNote(step, id, total, miss) {
    const L = ctx();
    logEvent("p", (L.free ? "ht-" : "") + (step || ""), String(id || ""), total, miss.slice(0, 10));
    L.pmVap = L.pmVap || [];
    miss.forEach((w) => {
      const hit = WORDS.find((x) => x.term.toLowerCase() === String(w).toLowerCase());
      if (hit && !L.pmVap.includes(hit.term)) { L.pmVap.push(hit.term); gradeWord(hit.term, 0); }
      else if (!hit && pronOk(w)) { const k = "m:" + String(w).toLowerCase(); if (!L.pmVap.includes(k) && L.pmVap.filter((x) => x.startsWith("m:")).length < 8) { L.pmVap.push(k); grade(k, 0); } }
    });
  }
  function pmCheck(key, opt) {
    const r = REC[key];
    const res = diffWords(openShort(opt.target), openShort(r.said));
    const miss = [...new Set(res.marks.filter((m) => !m.ok).map((m) => m.w.replace(/[^\w'-]/g, "")).filter(Boolean))];
    r.pm = { said: r.said.slice(0, 200), miss, total: res.total, ok: res.ok, marks: res.marks.map((m) => [m.w, m.ok ? 1 : 0]), target: String(opt.target).slice(0, 300) };
    const pm = (ansOf("pm").list = ansOf("pm").list || {});
    pm[key] = r.pm;
    pmNote(opt.step, opt.id, res.total, miss);
    scoreNote(key, opt.step || "noi", opt.id || "", sc10(res.ok, res.total));
  }
  const pmOf = (key) => (((ctx().ans.pm || {}).list || {})[key]); // chỉ lần nói trong lượt này (để gợi ý chấm)
  const sugOf = (key) => { const s = (ctx().ans.sc || {})[key]; return s ? (s.last >= 8 ? 2 : s.last >= 5 ? 1 : 0) : null; };
  /* Nghe đúng hơn (người học chọn 2026-12-23): iPhone trả vài cách nghe cho mỗi đoạn. Loomi chọn cách có nhiều từ
     đang học nhất (câu mẫu của màn này, từ khóa chặng demo, thẻ từ, câu hỏi, mục đã nạp, mẫu câu), vd "in voice" → "invoice".
     Không cách nào khớp hơn thì giữ cách máy chắc nhất (cách đầu). iPhone chỉ trả một cách thì như cũ. */
  let CTXW = null;
  function ctxWords() {
    if (CTXW) return CTXW;
    const set = new Set(), add = (t) => String(t || "").split(/[\s/]+/).map(normW).forEach((w) => { if (w.length > 2 && !STOPW.has(w)) set.add(w); });
    WORDS.forEach((w) => add(w.term));
    Object.values((D.demoKit || {}).chang || {}).forEach((c) => (c.words || []).forEach((w) => add(w.en)));
    ((D.demoKit || {}).phrases || []).forEach((x) => add(x.en));
    QA.forEach((q) => { add(q.en); (q.levels || []).forEach((l) => add(plain(l.en))); });
    (D.napLessons || []).forEach((n) => { add(n.en); add(n.ex); });
    PATS.forEach((p) => p.ex.forEach((x) => add(x.en)));
    return (CTXW = set);
  }
  function pickAlt(res, key) {
    const t0 = res[0].transcript;
    if (!res.length || res.length < 2) return { t: t0, alt: false };
    const tg = new Set(String((RECOPT[key] || {}).target || "").split(/\s+/).map(normW).filter(Boolean)), cw = ctxWords();
    const score = (t) => t.split(/\s+/).map(normW).filter(Boolean).reduce((n, w) => n + (tg.has(w) ? 2 : cw.has(w) ? 1 : 0), 0);
    let best = 0, bs = score(t0);
    for (let k = 1; k < res.length; k++) { const sc = score(res[k].transcript); if (sc > bs) { bs = sc; best = k; } }
    return { t: res[best].transcript, alt: best > 0 };
  }
  // Tiếng Việt: chọn cách nghe mà từ điển đổi được nhiều nhất (ít chữ "chưa biết" nhất)
  function viBestAlt(res) {
    let best = viConvert(res[0].transcript);
    for (let k = 1; k < res.length; k++) { const c = viConvert(res[k].transcript); if (c.missing.length < best.missing.length) best = c; }
    return best;
  }
  function recLive(key) {
    const el = $("#reclive"), r = REC[key], o = RECOPT[key] || {};
    if (el && r) el.innerHTML = `${esc(r.text)} <span class="muted">${esc(r.interim)}</span>`;
    if (r && o.into && o.u != null) { const ta = $(o.into); if (ta) { ta.value = [(ansOf(o.u)[o.field || "text"] || "").trim(), r.text, r.interim].filter(Boolean).join(" "); if (!o.field) viMissPaint(ta.value); } } // chữ vào ô ngay khi nói
  }
  const viMissPaint = (text) => { const el = $("#livefix"); if (el) el.innerHTML = liveFixHtml(text, +el.dataset.u); };
  /* Loomi sửa trên máy ngay ở màn trả lời, cập nhật khi đang nói/gõ (người học đề xuất 2026-12-23: sửa ở màn nói luôn,
     màn Đánh giá chỉ lấy câu đã sửa cho đỡ rối). Ô trả lời giữ nguyên văn để tính điểm Đúng. */
  function liveFixHtml(text, u) {
    if (!String(text || "").trim()) return "";
    const lf = localFix(text), d = diffHtml(text, lf.fixed), changed = lf.edits.length > 0;
    if (!changed && !lf.hints.length && !lf.missing.length) return `<div class="xs muted" style="color:var(--on)">${ic("check", 13, 2.6)} Loomi chưa thấy lỗi chắc chắn trong câu này.</div>`;
    let h = `<div class="card tight col" style="gap:8px">`;
    if (changed) h += `<div class="row"><span class="xs muted grow" style="font-weight:700">LOOMI SỬA TRÊN MÁY · CHỖ XANH</span><button class="mplay" data-act="saytxt" data-txt="${esc(lf.fixed)}" aria-label="Nghe">${ic("vol", 17)}</button></div>
      <div style="font-size:17px;font-weight:700">${d.b}</div>
      <div class="col" style="gap:4px">${lf.edits.map((e) => `<div class="xs"><b>${esc(e.from)} → ${esc(e.to)}</b>: ${whyHtml(e.why)}${e.kind === "rule" ? ` <button class="linkbtn xs" data-act="rulebad" data-id="${esc(e.id)}">Sửa này sai</button>` : ""}</div>`).join("")}</div>`;
    if (lf.hints.length) h += `<div class="xs muted" style="font-weight:700">GỢI Ý, BẠN TỰ QUYẾT</div>${lf.hints.map((x) => x.kind === "old"
      ? `<div class="xs">Lỗi cũ${x.n > 1 ? ` (${x.n} lần)` : ""}: <b>${esc(x.from)}</b> → <b>${esc(x.to)}</b>${x.why ? `. ${whyHtml(x.why)}` : ""} <button class="linkbtn xs" data-act="hintapply" data-u="${u}" data-from="${esc(x.from)}" data-to="${esc(x.to)}">Sửa như vậy</button></div>`
      : `<div class="xs">“${esc(x.from)}”: ${whyHtml(x.why)}</div>`).join("")}`;
    const miss = [...new Set(lf.missing)];
    if (miss.length) h += `<div class="xs" style="font-weight:700;color:var(--vap)">LOOMI CHƯA BIẾT TỪ NÀY</div>
      ${miss.map((m, k) => `<div class="row" style="gap:8px"><span class="small grow">«${esc(m)}» tiếng Anh là…</span><input class="fi" style="max-width:140px" id="vm${k}" data-vi="${esc(m)}" placeholder="vd: lollipop"><button class="sbtn" data-act="vmsave" data-k="${k}" data-u="${u}">Lưu</button></div>`).join("")}
      <div class="xs muted">Không biết thì chạm giữ chữ đó trong ô → <b>Dịch</b> → <b>Thay bằng bản dịch</b>.</div>`;
    return h + `</div>`;
  }
  // Tiếng Việt → tiếng Anh cho một cụm nghe được (cả cụm trước, rồi từng phần)
  function viConvert(t) {
    const vi = String(t || "").trim(), whole = viLookup(vi);
    if (whole) return { vi, en: whole, missing: [] };
    const vr = viReplace(vi.split(/\s+/)); return { vi, en: vr.words.join(" "), missing: vr.missing };
  }
  // Đang ghi tiếng Anh mà bí từ: đổi máy nghe sang tiếng Việt ngay trong lần ghi đó (không dừng ghi âm, không mất chữ đã nói)
  function recViToggle(key) {
    const r = REC[key]; if (!r || !r.on || !r.sr || !r.srOk) return false;
    clearTimeout(r.viT);
    r.lang = r.lang === "vi-VN" ? "en-US" : "vi-VN"; r.switching = true; r.langReady = false;
    try { r.sr.stop(); } catch (_) { /* đang dừng */ }
    if (r.lang === "vi-VN") r.viT = setTimeout(() => { if (REC[key] === r && r.on && r.lang === "vi-VN") { r.viMiss = true; recViToggle(key); } }, 9000); // 9 giây chưa nghe ra: quay lại tiếng Anh
    render(); recLive(key); return true;
  }
  function recViBack(key, r) { clearTimeout(r.viT); r.viMiss = false; setTimeout(() => { if (REC[key] === r && r.on && r.lang === "vi-VN") recViToggle(key); }, 50); }
  // Nút nghe lần đúng nhất: chỉ hiện khi lần đúng nhất khác lần cuối
  function bestBtn(key) {
    const b = BEST[key], r = REC[key] || {}, o = RECOPT[key] || {};
    if (!b || !b.url || b.url === r.url) return "";
    if (o.target && b.pm && b.pm.target && b.pm.target !== String(o.target).slice(0, 300)) return ""; // câu mẫu đã đổi
    const d = b.at ? b.at.slice(0, 10) : "", when = d && d !== today() ? `, ${fmtDay(d).slice(0, 5)}` : "";
    return `<button class="sbtn" data-act="recbest" data-k="${esc(key)}">${ic("play", 14, 1)}${b.total ? `Lần đúng nhất · ${b.ok}/${b.total} từ` : "Lần nghe rõ nhất"}${when}</button>`;
  }
  const recWhen = (r) => { if (!r.old || !r.at) return ""; const d = r.at.slice(0, 10); return d === today() ? " (lần trước, hôm nay)" : ` (lần trước, ${fmtDay(d).slice(0, 5)})`; };
  // Nút ghi âm dùng chung. Khóa cố định theo câu/từ/mục để giữ lần cuối.
  // opt: { u, into } điền chữ vào ô trả lời · { target, step, id } so với câu mẫu · label, hint
  function recUI(key, opt = {}) {
    RECOPT[key] = opt;
    if (!canRec()) return "";
    recLoad(key);
    const r = REC[key] || {}, on = recCur === key && r.on, p = opt.target && r.pm && (!r.pm.target || r.pm.target === String(opt.target).slice(0, 300)) ? r.pm : null; // câu mẫu đã đổi: không hiện kết quả so với câu cũ
    const saving = !on && r.on === false && (r.finished === false || r.saving) && !r.dead;
    const btns = [];
    if (!on && !saving && r.url) btns.push(`<button class="sbtn" data-act="recplay" data-k="${esc(key)}">${ic("play", 14, 1)}Giọng mình${recWhen(r)}${r.kept === false ? " (lần trước)" : ""}</button>`);
    if (!on && !saving) { const bb = bestBtn(key); if (bb) btns.push(bb); }
    // Không thêm nút nghe mẫu ở đây: màn nào cũng đã có nút nghe ngay phía trên (góp ý 2026-12-22)
    let h = `<div class="recbox"><button class="recbtn ${on ? "on" : ""}" data-act="rec" data-k="${esc(key)}" aria-label="${on ? "Dừng ghi âm" : "Ghi âm"}">${on ? '<i class="stopsq"></i>' : ic("mic", 26, 2.2)}</button>
      <div class="grow"><b class="small" style="display:block">${on ? (r.starting ? "Đang mở micro… bấm lần nữa để hủy" : r.lang === "vi-VN" ? (r.langReady ? "🇻🇳 Đang nghe TIẾNG VIỆT… nói 1–3 từ" : "Đang chuyển sang tiếng Việt… chờ chút") : r.switching ? "Đang quay lại tiếng Anh… chờ chút" : "Đang nghe tiếng Anh… nói xong bấm để dừng") : saving ? "Đang lưu lần vừa nói…" : r.url ? (opt.again || "Bấm để nói lại") : opt.label || "Bấm để nói"}</b>
      ${on ? `<div class="small" id="reclive">${esc(r.text || "")}</div>${opt.into && r.srOk !== false && !r.starting ? `<div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap"><button class="sbtn ${r.lang === "vi-VN" ? "vion" : ""}" data-act="recvi" data-k="${esc(key)}">${r.lang === "vi-VN" ? "Quay lại tiếng Anh" : "🇻🇳 Bí từ: nói tiếng Việt"}</button>${r.viLog && r.viLog.length ? `<span class="xs muted">${r.viLog.slice(-1).map((c) => c.missing.length ? `«${esc(c.vi)}»: từ điển chưa có, giữ tiếng Việt (xem dưới ô)` : `«${esc(c.vi)}» → ${esc(c.en)}`)[0]}</span>` : r.viMiss ? `<span class="xs" style="color:var(--vap)">Chưa nghe ra tiếng Việt, đã quay lại tiếng Anh</span>` : ""}</div>` : ""}` : btns.length ? `<div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap">${btns.join("")}</div>` : `<span class="xs muted">${opt.hint || "Loomi giữ lần ghi âm cuối trên máy để bạn nghe lại"}</span>`}</div></div>`;
    if (r.err) h += `<div class="small" style="color:var(--vap)">${esc(r.err)}</div>`;
    else if (!on && r.finished && !r.old && r.mrOk === false && r.srOk) h += `<div class="xs muted">Lần này iPhone không cho ghi âm, chỉ nhận chữ. Bấm micro lại nếu muốn nghe lại giọng mình.</div>`;
    else if (!on && r.finished && !r.old && r.srErr === "service-not-allowed") h += `<div class="xs" style="color:var(--vap)">iPhone đang tắt Đọc chính tả nên Loomi chưa nghe ra chữ (vẫn ghi âm được). Bật: Cài đặt iPhone → Chung → Bàn phím → Bật Đọc chính tả, rồi đóng hẳn Loomi và mở lại.</div>`;
    else if (!on && r.finished && !r.old && r.srErr === "not-allowed") h += `<div class="xs" style="color:var(--vap)">iPhone chưa cho Loomi nhận giọng nói. Vào Cài đặt iPhone → Safari → Micrô → Cho phép, và Cài đặt → Quyền riêng tư → Nhận dạng lời nói → bật cho Safari.</div>`;
    else if (!on && r.finished && !r.old && (!SR || r.srOk === false)) h += `<div class="xs muted">iPhone chưa cho Loomi nghe ra chữ, chỉ ghi âm được. Bạn vẫn nghe lại để tự so${opt.into ? "; chữ thì gõ vào ô" : ""}.</div>`;
    else if (!on && !saving && r.finished && !r.old && r.kept === false) h += `<div class="xs muted">Lần này ngắn quá hoặc không có tiếng nên Loomi giữ bản ghi trước. Nói to, gần micro hơn rồi bấm lại.</div>`;
    else if (!on && r.finished && !r.old && !r.said) h += `<div class="xs muted">Máy chưa nghe ra chữ nào. Nói to, gần micro hơn rồi thử lại.</div>`;
    else if (!on && !saving && r.kept && r.isBest && r.hadBest) h += `<div class="xs" style="color:var(--on)">Lần đúng nhất đến giờ: Loomi đã giữ bản này.</div>`;
    if (p && !on) {
      const line = p.marks.map(([w, ok]) => (ok ? esc(w) : `<span class="miss" data-act="pmword" data-w="${esc(w.replace(/[^\w'-]/g, ""))}">${esc(w)}</span>`)).join(" ");
      h += `<div class="card tight col" style="gap:6px"><div class="xs muted" style="font-weight:700">${r.old ? "LẦN TRƯỚC · " : ""}${p.miss.length ? `ĐÚNG ${p.total - p.miss.length}/${p.total} TỪ · CHỖ TÔ ĐỎ CẦN ĐỌC LẠI` : `ĐÚNG CẢ ${p.total} TỪ`}</div>
        <div style="font-size:16px;line-height:1.7">${line}</div>
        <div class="xs muted">Máy nghe thành: “${esc(p.said)}”</div>
        ${p.miss.length ? `<div class="xs muted">Chạm từ tô đỏ để nghe chậm và xem cách đọc, rồi bấm micro nói lại.</div>` : ""}</div>`;
    }
    if (!on && r.flu && !r.old) {
      const f = r.flu;
      h += f.quiet || f.low ? `<div class="xs" style="color:var(--vap)">Giọng hơi nhỏ, máy khó nghe. Cầm iPhone gần miệng hơn rồi nói lại.</div>`
        : `<div class="xs muted">Trôi chảy ${f.sc}/3 · ${f.secs} giây${f.wpm ? ` · ${f.wpm} từ/phút` : ""} · ${f.pauses ? `ngừng lâu ${f.pauses} lần` : "không ngừng lâu"} · đoạn nói liền dài nhất ${String(f.longest).replace(".", ",")} giây${f.ratio ? ` · ${String(f.ratio).replace(".", ",")}× thời gian giọng mẫu` : ""}</div>`;
    }
    if (!on && r.url && opt.target && !r.old) h += `<button class="sbtn" data-act="recvs" data-k="${esc(key)}" data-txt="${esc(opt.target)}">${ic("play", 14, 1)}So với mẫu: nghe mình rồi nghe mẫu</button>`;
    if (!on) h += scoreHtml(key);
    return h;
  }
  function sugMany(prefix, names) {
    const xs = Object.entries(ctx().ans.sc || {}).filter(([k]) => k.startsWith(prefix)).map(([, x]) => x.last);
    if (!xs.length) return "";
    const avg = Math.round(xs.reduce((n, x) => n + x, 0) / xs.length), g = avg >= 8 ? 2 : avg >= 5 ? 1 : 0;
    return `<div class="small muted">Loomi gợi ý: <b>${names[g]}</b> (${xs.length} câu đã nói, điểm trung bình ${avg}/10). Bạn vẫn là người chọn.</div>`;
  }
  const sugLine = (key, names) => { const g = sugOf(key), s = (ctx().ans.sc || {})[key]; return g == null ? "" : `<div class="small muted">Loomi gợi ý: <b>${names[g]}</b> (điểm ${s.last}/10). Bạn vẫn là người chọn.</div>`; };
  /* ---------- Điểm 1–10 cho mỗi chỗ học (hoc-english/lo-trinh/de-xuat-thay-doi/2026-12-22-diem-theo-khung-va-mau-cau.md,
     duyệt 2026-12-22: thang 1–10, ĐẠT = 8/10 cho từng chỗ và cả lượt, KHÔNG chặn sang lượt/bài khác).
     Tự trả lời (nói): Nhanh 4 · Rõ 3 · Đúng 3. Nói theo câu mẫu, thẻ từ, mục Nạp: % từ máy nghe đúng → 1–10.
     Lưu: S.cur.ans.sc[khóa] = { first, best, last, n, i (màn), kind, id }; log "g" [chỗ, mã, điểm, nhanh, rõ, đúng, lượt #]. */
  const PASS = 8;
  const f10 = (x) => String(x).replace(".", ",");
  const KLAB = { "buoc-demo": "Bước demo", "cau-sua": "Câu cần sửa", "tu-khoa": "Từ khóa", "cau-dan-dat": "Câu dẫn dắt", "cuu-canh": "Câu cứu cánh", "khach-hoi": "Khách hỏi",
    "phat-am": "Đọc lại từ", "noi-theo-nac-demo": "Bước demo", "chay-thu": "Chạy thử", "noi-duoi": "Nói đuổi", "doc-to": "Đọc to", "chuan-bi": "Chuẩn bị", "tu-tra-loi": "Tự trả lời", "noi-lai-cau-sua": "Nói lại câu đúng", "mau-ngan": "Mẫu Ngắn", "mau-dai": "Mẫu Mở rộng", "noi-lai": "Nói theo nấc", "the-tu": "Thẻ từ", "muc-nap": "Mục Nạp" };
  const scOf = (key) => (ctx().ans.sc || {})[key];
  function scoreNote(key, kind, id, score, parts) {
    const L = ctx(), all = ansOf("sc");
    const it = all[key] || { first: score, best: 0, n: 0, i: L.i, kind, id: String(id) };
    it.n++; it.last = score; it.best = Math.max(it.best, score); if (parts) it.parts = parts;
    all[key] = it;
    logEvent("g", (L.free ? "ht-" : "") + kind, String(id), score, parts ? parts.nhanh : "", parts ? parts.ro : "", parts ? parts.dung : "", L.num || 0);
  }
  // Lần nói đầu chưa đạt 8 → xếp ôn sớm hơn: Trôi chảy ghi vào lịch ôn như Tạm ổn (đề xuất A3)
  function capByScore(prefix, g) {
    const low = Object.entries(ctx().ans.sc || {}).some(([k, x]) => (k === prefix || k.startsWith(prefix + ":")) && x.first < PASS);
    return low && g === 2 ? 1 : g;
  }
  const sc10 = (ok, total) => (total ? Math.max(1, Math.round((10 * ok) / total)) : 1);
  // Nhanh (đầu ra #2: trả lời trong 5 giây): tính từ lúc nghe xong câu hỏi (hoặc mở màn trả lời) tới lúc bấm micro.
  function nhanhOf(a) {
    if (!a.recT0) return 0;
    const base = a.qEnd && (a.qEnd > (a.ansAt || 0) || (a.ansAt || 0) - a.qEnd < 20000) ? a.qEnd : a.ansAt || a.recT0;
    const s = Math.max(0, (a.recT0 - base) / 1000);
    return s <= 5 ? 4 : s <= 7 ? 3 : s <= 9 ? 2 : s <= 12 ? 1 : 0;
  }
  function answerScore(q, a) { // gọi khi Claude chấm xong
    const ai = a.ai, du = Math.min(3, Math.max(0, 3 - ai.why.length) + ((ai.used_groups || []).length ? 0.5 : 0));
    if (!a.spoken) { a.dung = du; return; } // gõ: chỉ có Đúng, không tính điểm nói
    const nh = nhanhOf(a), ro = Math.max(0, 3 - (ai.heard_wrong || []).length);
    scoreNote(`q${q.id}:tl`, "tu-tra-loi", q.id, Math.max(1, Math.round(nh + ro + du)), { nhanh: nh, ro, dung: du });
  }
  function scoreHtml(key) {
    const s = scOf(key);
    if (!s) return "";
    const ok = s.last >= PASS;
    return `<div class="score ${ok ? "ok" : ""}"><b>${s.last}<small>/10</small></b><div class="grow small">${ok ? "Đạt" : `Chưa đạt · cần ${PASS}/10`}${s.parts && s.parts.nhanh !== "" && s.parts.nhanh != null ? `<div class="xs muted">Nhanh ${s.parts.nhanh}/4 · Rõ ${s.parts.ro}/3 · Đúng ${s.parts.dung}/3</div>` : ""}${s.n > 1 ? `<div class="xs muted">Lần đầu ${s.first} · cao nhất ${s.best} · ${s.n} lần</div>` : ""}</div>${ok ? "" : s.parts ? `<button class="sbtn" data-act="lback">${ic("mic", 14)}Trả lời lại</button>` : `<button class="sbtn" data-act="rec" data-k="${esc(key)}">${ic("mic", 14)}Luyện lại</button>`}</div>`;
  }

  // Điểm cả lượt: trung bình điểm cao nhất mỗi chỗ, đạt khi ≥ 8/10 (không chặn học tiếp)
  function lessonScore(L) {
    const scs = Object.values(L.ans.sc || {});
    if (!scs.length) return "";
    const avg = Math.round((scs.reduce((n, x) => n + x.best, 0) / scs.length) * 10) / 10, pass = scs.filter((x) => x.best >= PASS).length;
    const low = scs.filter((x) => x.best < PASS).sort((a, b) => a.best - b.best).slice(0, 3);
    const nm = (x) => (/^\d+$/.test(x.id) && qOf(+x.id) ? `Câu ${x.id}` : x.id);
    return `<div class="score ${avg >= PASS ? "ok" : ""}"><b>${f10(avg)}<small>/10</small></b><div class="grow small">${avg >= PASS ? `Đạt ${L.type === "q1" ? "câu" : "lượt"} này` : "Chưa đạt 8/10 · vẫn học tiếp bình thường"}<div class="xs muted">${pass}/${scs.length} chỗ đạt 8 · tính điểm cao nhất mỗi chỗ</div></div></div>` +
      (low.length ? `<div class="card list"><div class="li xs muted" style="min-height:34px;font-weight:700">LUYỆN THÊM CHỖ CHƯA ĐẠT</div>${low.map((x) => `<button class="li" data-act="lgoto" data-i="${x.i}"><span class="grow"><b style="display:block">${esc(KLAB[x.kind] || x.kind)} · ${esc(nm(x))}</b><span class="xs muted">${x.best}/10 · bấm để luyện lại</span></span>${ic("chev", 18)}</button>`).join("")}</div>` : "");
  }

  /* ---------- Mẫu câu giao tiếp khi tự trả lời (cùng đề xuất, Phần B): 8 nhóm cụm câu, chỉ nhóm của giai đoạn đang học ---------- */
  const PATS = D.patterns || [];
  const stageGroups = () => { const c = luotCount(); return c < 144 ? [1, 2, 3, 4] : c < 290 ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 7, 8]; };
  function patsFor(q) {
    if (!q || !PATS.length) return [];
    const napG = (D.napLessons || []).filter((n) => n.kind === "khung" && n.g).map((n) => n.g); // khung bạn tự nạp: hiện cả khi nhóm thuộc giai đoạn sau
    const t = q.en.toLowerCase(), ok = [...new Set([...stageGroups(), ...napG])], gs = [];
    [[6, /working on|this week|progress|finish|task|project|busy|deadline|ready/], [8, /think|opinion|idea|suggest|prefer|should|favou?rite/], [7, /why|how does|explain|process|work\?/],
      [5, /mean|confirm|clarify/], [1, /before|used to|yesterday|last |next |will |plan|future|did you|have you/], [4, /how are|how's|weekend|hobby|like|free time|family|feel|today/]]
      .forEach(([g, re]) => { if (re.test(t) && ok.includes(g) && !gs.includes(g)) gs.push(g); });
    if (!gs.length) gs.push(ok.includes(1) ? 1 : ok[0]);
    if (!gs.includes(4) && ok.includes(4)) gs.push(4); // luôn có mẫu hỏi lại người kia
    return gs.slice(0, 2).map((g) => {
      const p = PATS.find((x) => x.g === g); if (!p) return null;
      const one = (g === 4 && p.ex.find((e) => /about you|and you|\?/i.test(e.en))) || p.ex[q.id % p.ex.length];
      return { g, name: p.name, formula: p.formula, one };
    }).filter(Boolean);
  }
  function patHtml(q) {
    const ps = patsFor(q);
    if (!ps.length) return "";
    if (S.settings.pat === false) return `<button class="link" data-act="pattoggle">${ic("bulb", 15)} Hiện mẫu câu có thể dùng</button>`;
    return `<div class="card tight col" style="gap:10px"><div class="row"><span class="xs muted grow" style="font-weight:700">MẪU CÂU CÓ THỂ DÙNG</span><button class="link" data-act="pattoggle">Ẩn</button></div>` +
      ps.map((p) => `<div class="col" style="gap:4px"><div class="xs" style="font-weight:700;color:var(--acc)">${esc(p.name)} · ${esc(p.formula)}</div>
        <div class="row" style="align-items:flex-start;gap:8px"><button class="mplay" data-act="saytxt" data-txt="${esc(p.one.en)}" aria-label="Nghe">${ic("vol", 16)}</button><div class="grow"><div style="font-weight:600">${esc(p.one.en)}</div>${S.settings.vi ? `<div class="xs muted">${esc(p.one.vi)}</div>` : ""}</div></div>
        ${(D.napLessons || []).filter((n) => n.kind === "khung" && n.g === p.g).slice(0, 1).map((n) => `<div class="row" style="align-items:flex-start;gap:8px"><button class="mplay" data-act="saytxt" data-txt="${esc(n.ex || n.en)}" aria-label="Nghe">${ic("vol", 16)}</button><div class="grow"><div style="font-weight:600">${esc(n.en)} <span class="xs" style="color:var(--acc)">· bạn nạp</span></div>${n.ex ? `<div class="xs muted">${esc(n.ex)}</div>` : ""}</div></div>`).join("")}</div>`).join("") + `</div>`;
  }
  function notePatUse(L, groups) {
    S.patUse = S.patUse || {};
    groups.forEach((g) => { const arr = S.patUse[g] || []; if (!arr.includes(L.num)) arr.push(L.num); S.patUse[g] = arr.slice(-10); });
  }
  const patLearned = () => Object.values(S.patUse || {}).filter((a) => a.length >= 3).length; // dùng đúng ở 3 lượt khác nhau = đã thuộc
  // IPA: chạm để xem cách đọc ký hiệu thuộc 5 nhóm lỗi trong sổ lỗi phát âm (quyết định 4 của đề xuất).
  // Đọc nhanh "cụm [kiểu Việt] /IPA/ · cụm [..] /../": mỗi cụm một dòng. Chuỗi không theo mẫu thì hiện nguyên.
  function qrHtml(qr, ipa) {
    const items = String(qr || "").split(/\s+·\s+/).map((x) => x.match(/^(.*?)\s*\[([^\]]+)\]\s*(\/[^/]+\/)?$/));
    if (qr && items.length > 1 && items.every(Boolean))
      return `<div class="qrlist">${items.map((m) => `<div><b>${esc(m[1])}</b> <span class="muted">${esc(m[2])}</span>${m[3] ? ` ${ipaHtml(m[3])}` : ""}</div>`).join("")}</div>`;
    return `<div class="small muted">Đọc nhanh: ${esc(qr || "")}${ipa ? ` · ${ipaHtml(ipa)}` : ""}</div>`;
  }
  const ipaHtml = (ipa) => (ipa ? `<span class="ipa" data-act="ipahelp" data-ipa="${esc(ipa)}">${esc(ipa)}</span>` : "");
  function ipaHelp(ipa) {
    const b = String(ipa).replace(/^\/|\/$/g, ""), out = [];
    if (b.includes("ˈ")) out.push("ˈ đứng trước âm nhấn: đọc to, dài, cao hơn");
    if (/θ/.test(b)) out.push("θ (th gió): đầu lưỡi giữa hai hàm răng, thổi hơi");
    if (/ð/.test(b)) out.push("ð (th rung): như θ nhưng rung cổ");
    if (/ɪd$/.test(b)) out.push("-ɪd: đuôi -ed sau t/d đọc 'ịđ'");
    const cl = b.match(/(?:^|[.ˈˌ ])(s[ptk][rl]?|[ptkbgf][rl])/);
    if (cl) out.push(`Cụm "${cl[1]}": đọc liền, không chèn "ơ"`);
    const last = b.replace(/[ː.]/g, "").slice(-1);
    if (/[ptkdbgsʃzfvθmn]/.test(last)) out.push(`Âm cuối /${last}/: phải nghe thấy, đừng nuốt`);
    return (out.length ? out : ["Phiên âm chuẩn giọng Mỹ"]).join("\n");
  }

  /* ---------- khung màn hình lượt ---------- */
  function lframe(label, inner, foot, note) {
    const L = S.cur, sc = curScreen();
    const segs = Array.from({ length: L.units }, (_, k) => `<i class="${k < (sc.u || 0) || sc.k === "sum" ? "on" : ""}"></i>`).join("");
    return `<div class="ltop"><div class="r1">${logo(true)}<span>${esc(label)}</span></div>
      <div class="r2"><button class="sqbtn" data-act="lexit" aria-label="Thoát lượt, giữ chỗ đang học">${ic("x", 18, 2.2)}</button>${L.i > 0 && sc.k !== "sum" ? `<button class="sqbtn" data-act="lback" aria-label="Quay lại màn trước">${ic("back", 18, 2.4)}</button>` : ""}<div class="segs">${segs}</div></div></div>
      ${inner}
      <div class="lfoot"><div class="in">${foot || ""}${note ? `<div class="note">${note}</div>` : ""}</div></div>`;
  }
  const qOf = (id) => QA.find((q) => q.id === id);
  const levelOf = (q, k) => (q.levels.find((l) => l.k === k) || q.levels[0] || { en: "", vi: "" });

  function viewLesson() {
    const L = S.cur;
    if (!L) { go("today"); return ""; }
    const sc = curScreen();
    const fn = LV[sc.k];
    return fn ? fn(L, sc) : "";
  }
  const nofq = (L, sc) => { const base = L.qbase != null ? L.qbase : L.type === "ngan" ? L.words.length : 0, k = sc.u - base + 1;
    return L.v2 ? `${L.pats.length ? "③" : "②"} Nghe + Phản xạ · Câu ${k}/${L.qs.length}${L.type === "px" && k === L.qs.length ? " · nói dài" : ""}` : `Câu ${k}/${L.qs.length}`; };
  const LV = {
    intro(L) {
      const T = TYPES[L.type];
      const dark = isDark();
      let title = "", hello = "", rows = [], btn = "Bắt đầu", note = "", modes = "";
      if (L.type === "px") {
        title = `${L.qs.length} câu hỏi về bạn và công việc`;
        hello = dark ? `${L.qs.length} câu. 20 phút. Tập trung.` : "Sẵn sàng chưa? Bắt đầu nào!";
        rows = [["repeat", "Nghe câu hỏi → tự trả lời → Loomi đánh giá → học theo mẫu → nói lại"], ["puzzle", `Ôn lại ${L.words.length} từ cũ: ${L.words.map((w) => `<b>${esc(w)}</b>`).join(", ") || "(chưa có)"}`], ["clock", "Khoảng 20 phút · thoát giữa chừng vẫn giữ chỗ"]];
        modes = `<div class="col"><div class="lab">Chế độ</div><div class="g2">
          <button class="mode ${L.mode === "nhanh" ? "on" : ""}" data-act="lmode" data-m="nhanh"><b>Nhanh</b><span>Chỉ bản ngắn, không nói lại theo nấc</span></button>
          <button class="mode ${L.mode === "long" ? "on" : ""}" data-act="lmode" data-m="long"><b>Nói dài</b><span>Đủ các bước, có bản mở rộng</span></button></div></div>`;
        btn = "Bắt đầu câu 1"; note = "Không tiện nói to? Gõ hoặc đọc chính tả cũng được.";
      } else if (L.type === "demo") {
        const s0 = L.steps[0], c = DEMOS.find((x) => x.id === s0.cid);
        title = `${c.order ? `Chặng ${c.order} · ` : ""}${esc(c.title)}: ${L.steps.length} bước`;
        hello = dark ? `${L.steps.length} bước. Nói to. Chạy thử.` : "Hôm nay Loomi cùng bạn tập demo nhé!";
        rows = [["screen", `Học ${L.steps.length} bước demo: nghe, hiểu, nói theo nấc`], ["puzzle", "Xen thẻ từ cũ 15 giây"], ["repeat", "Cuối lượt: chạy thử liền, chỉ nhìn gợi ý"], ["clock", "Khoảng 20 phút · thoát vẫn giữ chỗ"]];
        btn = "Bắt đầu bước 1"; note = "Cần nói to. Đang ở chỗ đông người? Bấm ✕ rồi Đổi bài.";
      } else if (L.type === "nghe") {
        title = "Nghe câu hỏi và nghe chép câu demo";
        hello = dark ? "Đeo tai nghe. Không cần nói to." : "Đeo tai nghe vào, Loomi với bạn cùng nghe nhé!";
        rows = [["head", `Phần 1 · ${L.qs.length} câu hỏi: nghe 1.0, chưa rõ thì 0.75`], ["kbd", "Trả lời nhanh 1 câu: gõ hoặc nói nhỏ"], ["pen", `Phần 2 · Nghe chép ${L.dict.length} câu demo`], ["clock", "Khoảng 20 phút · thoát vẫn giữ chỗ"]];
        btn = "Bắt đầu nghe"; note = "Hợp lúc đi đường hoặc giờ trưa.";
      } else if (L.type === "viet") {
        title = esc(L.prompt[1]);
        hello = dark ? "3–5 câu. 3 từ cũ. Đọc to." : "Kể Loomi nghe nhé!";
        rows = [["pen", "Viết 3–5 câu, dùng 3 từ cũ"], ["chat", hasAI() ? "Claude sửa từng câu, nói rõ vì sao" : "Nhờ Claude sửa (dán sang app Claude)"], ["read", "Đọc to bài đã sửa, câu đang đọc sáng lên"], ["clock", "Khoảng 20 phút · thoát vẫn giữ chỗ"]];
        btn = "Bắt đầu viết"; note = "Bài lưu trên máy. Muốn thành bài học thì gửi qua Nạp bài.";
      } else if (L.type === "ngan") {
        title = "Lượt ngắn 10 phút";
        hello = "3 thẻ từ + 3 câu hỏi nhanh · tính ½ lượt";
        rows = [["puzzle", `Thẻ từ: ${L.words.map((w) => `<b>${esc(w)}</b>`).join(", ")}`], ["mic", `${L.qs.length} câu phản xạ nhanh, chỉ bản ngắn`], ["clock", "Khoảng 10 phút"]];
        btn = "Bắt đầu";
      }
      if (L.kit) rows.splice(1, 0, ["bulb", "Chuẩn bị 1 phút: câu dẫn dắt và từ khóa của chặng"]);
      if (L.kq != null) rows.splice(rows.length - 1, 0, ["chat", "Cuối lượt: 1 câu khách hay hỏi, tự trả lời trước"]);
      if (L.pron && L.pron.length) rows.splice(1, 0, ["mic", `Đọc lại ${L.pron.length} từ lần trước máy chưa nghe rõ: ${L.pron.map((w) => `<b>${esc(w)}</b>`).join(", ")}`]);
      if (L.napc && L.napc.length) rows.splice(1, 0, ["inbox", `Có ${L.napc.length} mục bạn đã nạp và duyệt, học ngay đầu lượt`]);
      const rr = rows.map(([i, t], k) => `<div class="row"><span class="iconbox t${k % 3}">${ic(i, 19)}</span><span>${t}</span></div>`).join("");
      return lframe(`Lượt #${L.num}`, `<div class="col" style="gap:6px;margin-top:10px"><div class="kind">Lượt ${esc(T.name)}</div><div class="h1">${title}</div><div class="sub">${hello}</div></div>
        <div class="col" style="gap:14px">${rr}</div>${modes}`,
        `<button class="btn primary big" data-act="lnext">${esc(btn)} ${ic("arrow", 19, 2.4)}</button>`, note);
    },
    word(L, sc) {
      const w = WORDS.find((x) => x.term === sc.w) || { term: sc.w, easy: "", tip: "", example: "" };
      const a = ansOf("w:" + sc.w);
      const left = Math.max(0, 15 - Math.floor((Date.now() - (a.t0 || Date.now())) / 1000));
      if (!a.t0) { a.t0 = Date.now(); }
      setTimeout(() => {
        const t = setInterval(() => {
          const el = $("#cring"); if (!el) { clearInterval(t); return; }
          const s = Math.max(0, 15 - Math.floor((Date.now() - a.t0) / 1000));
          el.querySelector("span").textContent = s;
          el.style.background = `conic-gradient(var(--gold) 0 ${(s / 15) * 100}%, var(--surf2) ${(s / 15) * 100}% 100%)`;
          if (!s) clearInterval(t);
        }, 500);
        timers.push(t);
      }, 0);
      return lframe("Ôn nhanh", `<div class="center col" style="gap:4px;margin-top:8px"><div class="lab">Thẻ từ cũ · Nói một câu có từ này</div></div>
        <div class="card col center" style="padding:22px 18px;align-items:center">
          <div class="cring" id="cring" style="background:conic-gradient(var(--gold) 0 ${(left / 15) * 100}%, var(--surf2) 0 100%)"><span>${left}</span></div>
          <div class="bigword" style="margin-top:6px">${esc(w.term)}</div>
          <div class="muted">${esc(w.easy)}${w.ipa ? ` · ${ipaHtml(w.ipa)}` : ""}</div>
          <button class="sbtn" data-act="sayword" data-t="${esc(w.term)}">${ic("vol", 16)}Nghe</button>
          ${w.example ? `<div class="small muted" style="margin-top:8px">Gợi ý: ${md(w.example)}</div>` : ""}</div>
        ${recUI("w:" + w.term, { target: w.term, step: "the-tu", id: w.term, label: "Bấm rồi nói một câu có từ này", hint: " " })}
        <div class="small muted">Bạn còn nhớ từ này không?</div>
        ${gradesHtml([["Quên", "Gặp lại ngày mai", "vap", 0], ["Nhớ", "Giãn lịch gặp lại", "on", 2]], "wgrade", `data-t="${esc(w.term)}"`, a.g)}`,
        `<button class="btn primary big" data-act="cardnext" data-k="${esc("w:" + w.term)}">Học tiếp ${ic("arrow", 19, 2.4)}</button>`);
    },
    napcard(L, sc) { // mục bạn đã nạp · màn 1: nghe và hiểu (audit 2026-12-30: một màn một việc)
      const c = L.napc[sc.c], na = ansOf("c:" + c.key);
      if (c.kind === "khung" || c.kind === "meo") return napCardKind(L, c, na);
      return lframe("Mục bạn đã nạp", `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">${S.srs[c.key] ? "Ôn mục bạn đã nạp" : "Mục bạn vừa nạp"} · Nghe và hiểu</span></div>
        <div class="card col center" style="padding:22px 18px;align-items:center;gap:8px">
          ${c.q ? `<div class="small muted">Khách hỏi</div><div class="row" style="gap:8px"><div style="font-size:18px;font-weight:700">${esc(c.q)}</div><button class="mplay" data-act="saytxt" data-txt="${esc(c.q)}" data-r="1" aria-label="Nghe câu hỏi">${ic("vol", 16)}</button></div><div class="small muted" style="margin-top:6px">Bạn trả lời</div>` : ""}
          <div class="bigword" style="font-size:${c.en.length > 24 ? 24 : 34}px;line-height:1.25">${esc(c.en)}</div>
          <div class="muted">${esc(c.vi)}</div>
          <button class="sbtn" data-act="saytxt" data-txt="${esc(c.en)}" data-r="1">${ic("vol", 16)}Nghe</button></div>
        ${c.qr || c.ipa ? `<div class="card tight">${qrHtml(c.qr, c.ipa)}</div>` : ""}`,
        `<button class="btn primary big" data-act="lnext">Tiếp: nói ${ic("mic", 19, 2.4)}</button>`);
    },
    napsay(L, sc) { // mục bạn đã nạp · màn 2: nói
      const c = L.napc[sc.c], na = ansOf("c:" + c.key);
      return lframe("Mục bạn đã nạp", `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">${c.q ? "Nói câu trả lời" : "Nói to mục này"}</span></div>
        ${c.q ? `<div class="card tight row" style="gap:10px"><button class="mplay" data-act="saytxt" data-txt="${esc(c.q)}" data-r="1" aria-label="Nghe câu hỏi">${ic("vol", 17)}</button><div style="font-size:18px;font-weight:700">${esc(c.q)}</div></div>` : ""}
        <div class="card col" style="gap:6px"><div style="font-size:20px;font-weight:700;line-height:1.35">${esc(c.en)}</div><div class="small muted">${esc(c.vi)}</div></div>
        ${recUI(`c:${c.key}:ngan`, { target: c.en, step: "muc-nap", id: c.en, label: c.q ? "Bấm rồi nói câu trả lời" : "Bấm rồi nói to mục này", hint: " " })}
        ${c.ex ? `<details class="card col" style="gap:8px"><summary style="font-weight:700">${c.q ? "Nói dài hơn" : "Câu mẫu"}</summary><div class="row" style="gap:8px;margin-top:8px"><div class="grow" style="font-size:17px;font-weight:700;line-height:1.45">${esc(c.ex)}</div><button class="mplay" data-act="saytxt" data-txt="${esc(c.ex)}" data-r="1" aria-label="Nghe">${ic("vol", 16)}</button></div>
          ${recUI(`c:${c.key}:dai`, { target: c.ex, step: "muc-nap", id: c.en, label: "Bấm rồi nói câu dài", hint: " " })}</details>` : ""}
        <div class="h3">Bạn còn nhớ mục này không?</div>
        ${gradesHtml([["Quên", "Gặp lại ngày mai", "vap", 0], ["Nhớ", "Giãn lịch gặp lại", "on", 2]], "ncgrade", `data-k="${esc(c.key)}"`, na.g)}`,
        `<button class="btn primary big" data-act="cardnext" data-k="${esc("c:" + c.key)}">Học tiếp ${ic("arrow", 19, 2.4)}</button>`);
    },
    listen(L, sc) {
      const q = qOf(sc.q), a = ansOf(sc.u);
      const hs = [10, 18, 26, 14, 32, 40, 22, 30, 44, 28, 16, 36, 24, 12, 30, 20, 38, 26, 14, 22, 10, 18, 12, 8];
      return lframe(L.type === "q1" ? "Một câu" : nofq(L, sc), `<div class="col center" style="align-items:center;gap:18px;margin-top:18px">
          <div class="lab">Bước 1 · Nghe câu hỏi</div>
          <button class="play xl" data-act="sayq" data-q="${q.id}" aria-label="Nghe lại câu hỏi">${ic("play", 44, 1)}</button>
          <div class="wave">${hs.map((h) => `<i style="height:${h}px"></i>`).join("")}</div>${speedSeg()}</div>
        <div class="card tight row"><span class="iconbox">${ic("eye", 19)}</span><span class="grow">${a.show ? `<b style="font-size:18px">${esc(q.en)}</b>` : `<span class="small muted">Chữ đang ẩn</span>`}</span><button class="sbtn" data-act="showq" data-u="${sc.u}">${a.show ? "Ẩn" : "Hiện chữ"}</button></div>
`,
        `<button class="btn primary big" data-act="lnext">Mình trả lời ${ic("mic", 19, 2.4)}</button>`);
    },
    answer(L, sc) {
      const q = qOf(sc.q), a = ansOf(sc.u);
      return lframe(L.type === "q1" ? "Một câu" : nofq(L, sc), `<div class="col" style="gap:6px;margin-top:6px"><div class="lab">Bước 2 · Tự trả lời</div>
          <div style="font-size:23px;font-weight:700;letter-spacing:-.02em;line-height:1.3">${esc(q.en)}</div><div class="small muted">${esc(q.vi)}</div></div>
        ${(() => { const w = (L.words || [])[sc.u % Math.max(1, (L.words || []).length)], ww = w && L.type !== "ngan" && WORDS.find((x) => x.term === w); return ww ? `<div class="small">Nên dùng: <b>${esc(ww.term)}</b> <span class="muted">${esc(ww.easy)}</span></div>` : ""; })()}
        ${patHtml(q)}
        ${recUI(`q${q.id}:tl`, { u: sc.u, into: "#lans", label: "Bấm để nói câu trả lời", again: "Bấm để nói thêm", hint: "Chữ nói ra điền vào ô" })}
        <label><span class="fl">Câu trả lời của bạn</span><textarea class="fi big" id="lans" data-u="${sc.u}" rows="3" placeholder="Gõ câu trả lời, hoặc bấm micro ở trên để nói">${esc(a.text || "")}</textarea></label>
        <div class="row" style="justify-content:flex-end;margin-top:-4px"><button class="sbtn" data-act="clearans" data-u="${sc.u}">${ic("x", 14)}Xóa hết</button></div>
        <div id="livefix" data-u="${sc.u}">${liveFixHtml(a.text, sc.u)}</div>
        ${biBox(sc.u)}
`,
        `<button class="btn primary big" data-act="tofix">Xem đánh giá ${ic("arrow", 19, 2.4)}</button><button class="btn ghost" data-act="skipq">Bỏ qua câu này</button>`);
    },
    // Bước 3 (mới, theo góp ý 2026-12-22): đánh giá đúng câu bạn nói trước, rồi mới học theo mẫu.
    eval(L, sc) {
      const q = qOf(sc.q), a = ansOf(sc.u), r = REC[`q${q.id}:tl`] || {};
      const mineBtn = r.url ? `<button class="sbtn" data-act="recplay" data-k="q${q.id}:tl">${ic("play", 14, 1)}Giọng mình${recWhen(r)}</button>${bestBtn(`q${q.id}:tl`)}` : "";
      let body = `<div class="col" style="gap:8px;margin-top:6px"><div class="lab">Bước 3 · Đánh giá câu bạn nói</div>
        <div class="card tight row" style="gap:10px"><button class="mplay" data-act="saytxt" data-txt="${esc(q.en)}" aria-label="Nghe lại câu hỏi">${ic("vol", 17)}</button><div class="grow"><div style="font-size:18px;font-weight:700;line-height:1.3">${esc(q.en)}</div><div class="xs muted">${esc(q.vi)}</div></div></div></div>`;
      const foot = `<button class="btn primary big" data-act="lnext">Học theo mẫu ${ic("arrow", 19, 2.4)}</button><button class="btn ghost" data-act="lback">Trả lời lại câu này</button>`;
      if (a.aiBusy) {
        body += `<div class="card tight"><div class="row"><span class="xs muted grow" style="font-weight:700">BẠN NÓI</span>${mineBtn}</div><div style="font-size:17px;margin-top:4px">${esc(a.text)}</div></div>
          <div class="card"><div class="row" style="margin-bottom:14px"><span class="dot"></span><b>Claude đang chấm câu của bạn…</b></div><div class="col">${[92, 70, 84, 48].map((w) => `<span class="skel" style="width:${w}%"></span>`).join("")}</div></div><div class="small muted center">Thường mất vài giây</div>`;
        return lframe(nofq(L, sc), body, `<button class="btn ghost" data-act="aistop" data-u="${sc.u}">Mạng chậm? Bỏ qua bước chấm</button>`);
      }
      const ai = a.ai;
      if (ai && a.spoken) body += scoreHtml(`q${q.id}:tl`);
      else if (ai) body += `<div class="score ${a.dung >= 3 ? "ok" : ""}"><b>${a.dung ?? "–"}<small>/3</small></b><div class="grow small">Điểm Đúng (câu gõ)<div class="xs muted">Nói bằng micro để được chấm đủ 10 điểm: Nhanh, Rõ, Đúng</div></div></div>`;
      else if (a.spoken && a.goodSaved) body += scoreHtml(`q${q.id}:tl`);
      else if (a.spoken) body += `<div class="score"><b>${nhanhOf(a)}<small>/4</small></b><div class="grow small">Điểm Nhanh<div class="xs muted">Chốt câu đúng ở dưới để có điểm Đúng; nói lại câu đúng để có điểm Rõ</div></div></div>`;
      if (ai) {
        const d = diffHtml(a.text, ai.fixed), ok = !ai.why.length && !(ai.heard_wrong || []).length;
        body += `<div class="card col" style="gap:8px"><div class="row"><span class="xs muted grow" style="font-weight:700">BẠN NÓI${ok ? "" : " · CHỖ GẠCH LÀ CHƯA ĐÚNG"}</span>${mineBtn}</div>
            <div class="fixline" style="border:0;padding:0"><div style="font-size:17px">${d.a}</div></div>
            <div style="height:1px;background:var(--line)"></div>
            <div class="row"><span class="xs muted grow" style="font-weight:700">${ok ? "CÂU CỦA BẠN ĐÃ ĐÚNG" : "NÓI ĐÚNG LÀ · CHỖ XANH LÀ ĐÃ SỬA"}</span><button class="mplay" data-act="saytxt" data-txt="${esc(ai.fixed)}" aria-label="Nghe">${ic("vol", 17)}</button></div>
            <div class="fixline" style="border:0;padding:0"><div style="font-size:18px;font-weight:700">${d.b}</div></div>
            ${ai.why.length ? `<div class="xs muted" style="font-weight:700;margin-top:4px">VÌ SAO</div><ul class="small" style="margin:0;padding-left:18px">${ai.why.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : `<div class="small" style="color:var(--on)">${ic("check", 15, 2.6)} Đúng ngữ pháp, Loomi giữ nguyên.</div>`}</div>`;
        if ((ai.heard_wrong || []).length) body += `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">CÓ THỂ ĐỌC CHƯA RÕ</div>
            ${ai.heard_wrong.map((h) => `<div class="small">Máy nghe thành “${esc(h.heard)}”, có lẽ bạn muốn nói <span class="miss" data-act="pmword" data-w="${esc(h.meant)}">${esc(h.meant)}</span> ${ipaHtml(h.ipa)}</div>`).join("")}
            <div class="xs muted">Chạm từ tô đỏ để nghe chậm. Từ này được xếp ôn ở bài sau.</div></div>`;
        const pills = (ai.used_groups || []).map((g) => { const p = PATS.find((x) => x.g === g); return p ? pill("on", "Dùng đúng mẫu: " + p.name) : ""; }).join("") + (ai.used_words || []).map((w) => pill("on", "Dùng đúng: " + w)).join("") + (ai.new_words || []).map((w) => pill("smoke", `Từ mới: ${w.en}${w.ipa ? " " + w.ipa : ""} · ${w.vi}`)).join("");
        if (pills) body += `<div class="wrap">${pills}</div>`;
        body += `<div class="lab" style="margin-top:4px">Nói lại câu đúng</div>` + recUI(`q${q.id}:sua`, { target: ai.fixed, step: "noi-lai-cau-sua", id: q.id, label: "Bấm rồi nói lại câu đúng", hint: "Máy so với câu đúng, chỉ ra từ chưa rõ" });
      } else {
        body += evalLocal(q, a, sc, mineBtn);
      }
      if (hasAI()) body += `<button class="btn ghost" data-act="askclaude" data-u="${sc.u}">✨ ${ai ? "Chấm lại với Claude" : "Chấm thêm với Claude"}</button>`;
      return lframe(L.type === "q1" ? "Một câu" : nofq(L, sc), body, foot);
    },
    fix(L, sc) {
      const q = qOf(sc.q), a = ansOf(sc.u);
      const nhanh = L.mode === "nhanh";
      const g = levelOf(q, "g"), y = levelOf(q, "y"), b = q.levels.find((l) => l.k === "b") || { en: "", vi: "" }; // câu khách hỏi chỉ có 2 mức
      const empty = !(a.text || "").trim(), ai = a.aiBusy ? null : a.ai;
      const hasEval = L.screens.some((x) => x.k === "eval");
      let body = `<div class="lab">${empty ? "Bước 3 · Gợi ý trả lời" : `Bước ${hasEval ? 4 : 3} · Học theo mẫu`}</div>`;

      if (a.aiBusy) body += `<div class="card tight small">Claude đang sửa, tạm dùng mẫu soạn sẵn.</div>`;
      if (ai && !hasEval) body += `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">ĐÃ SỬA</div><div style="font-size:18px;font-weight:700">${esc(ai.fixed)}</div>${ai.why.length ? `<ul class="small muted" style="margin:0;padding-left:18px">${ai.why.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div>`;
      const mine = !ai && a.goodSaved && (a.good || "").trim() ? a.good.trim() : "";
      const shortT = ai ? ai.short : mine || plain(g.en) + " " + plain(q.follow), longT = ai ? ai.long : plain(y.en) + " " + plain(b.en);
      body += `<div class="card col" style="gap:8px"><div class="row">${pill("on", "Ngắn")}<span class="grow"></span><button class="mplay" data-act="saytxt" data-txt="${esc(shortT)}" aria-label="Nghe">${ic("vol", 17)}</button></div>
          <div style="font-weight:600">${ai ? esc(ai.short) : mine ? esc(mine) : `${md(g.en)} ${md(q.follow)}`}</div>${mine ? `<div class="xs muted">Câu đúng bạn đã chốt ở bước trước</div>` : !ai && S.settings.vi ? `<div class="small muted">${esc(g.vi)}</div>` : ""}</div>
        ${recUI(`q${q.id}:ngan`, { target: shortT, step: "mau-ngan", id: q.id, label: "Bấm rồi nói bản Ngắn", hint: " " })}`;
      if (!nhanh) body += `<details class="card col" style="gap:8px"><summary style="font-weight:700">Xem bản Mở rộng</summary><div class="row" style="margin-top:8px"><span class="grow"></span><button class="mplay" data-act="saytxt" data-txt="${esc(longT)}" aria-label="Nghe">${ic("vol", 17)}</button></div>
          <div style="font-weight:600">${ai ? esc(ai.long) : `${md(y.en)} <span class="small" style="font-weight:500">${md(b.en)}</span>`}</div>
        ${recUI(`q${q.id}:dai`, { target: longT, step: "mau-dai", id: q.id, label: "Bấm rồi nói bản Mở rộng", hint: " " })}</details>`;
      const retry = `<button class="btn ${empty ? "primary big" : "ghost"}" data-act="lback">${empty ? "Thử tự trả lời " + ic("mic", 19, 2.4) : "Quay lại phần đánh giá"}</button>`;
      if (nhanh) {
        const sk = `q${q.id}:ngan`;
        body += `<div class="h3">Bạn trả lời thế nào?</div>` + sugLine(sk, ["Vấp", "Tạm ổn", "Trôi chảy"]) + gradesHtml([["Vấp", "Gặp lại ngày mai", "vap", 0], ["Tạm ổn", "Gặp lại vài ngày", "hoc", 1], ["Trôi chảy", "Giãn lịch", "on", 2]], "qgrade", `data-q="${q.id}"`, null, sugOf(sk));
        return lframe(nofq(L, sc), body, empty ? retry : "");
      }
      return lframe(L.type === "q1" ? "Một câu" : nofq(L, sc), body, empty
        ? retry + `<button class="btn ghost" data-act="lnext">Nói theo mẫu này ${ic("arrow", 17, 2.4)}</button>`
        : `<button class="btn primary big" data-act="lnext">${L.v2 && (L.screens[L.i + 1] || {}).k !== "nac" ? ((L.screens[L.i + 1] || {}).k === "sum" ? "Xem tổng kết" : "Câu tiếp") : "Nói lại theo nấc"} ${ic("arrow", 19, 2.4)}</button>` + retry);
    },
    nac(L, sc) {
      const q = qOf(sc.q), a = ansOf(sc.u);
      const lv = a.lv || 0;
      const target = (a.ai && a.ai.long) || plain(levelOf(q, "y").en);
      const kws = (a.ai && a.ai.keywords && a.ai.keywords.length ? a.ai.keywords : bolds(levelOf(q, "y").en)).slice(0, 5);
      const rk = `q${q.id}:nac${lv}`, hasEval = L.screens.some((x) => x.k === "eval");
      return lframe(L.type === "q1" ? "Một câu" : nofq(L, sc), nacBlock(lv, target, kws, `Bước ${hasEval ? 5 : 4} · Nói lại theo nấc`) +
        recUI(rk, { target, step: "noi-lai", id: q.id, label: "Bấm rồi nói to cả câu", hint: "Máy so với câu mẫu, chỉ ra từ đúng, từ chưa rõ" }) +
        `<div class="h3">${isDark() ? "Bạn nói thế nào?" : "Bạn thấy mình nói thế nào?"}</div>` + sugLine(rk, ["Vấp", "Tạm ổn", "Trôi chảy"]) +
        gradesHtml([["Vấp", "Nói lại nấc này", "vap", 0], ["Tạm ổn", lv < 2 ? "Sang nấc sau" : "Gặp lại vài ngày", "hoc", 1], ["Trôi chảy", lv < 2 ? "Sang nấc sau" : "Giãn lịch", "on", 2]], "nacgrade", `data-u="${sc.u}"`, null, sugOf(rk)), "");
    },
    learn(L, sc) {
      const s = L.steps[sc.u], st = findStep(s.cid, s.i), c = DEMOS.find((x) => x.id === s.cid);
      const lines = st.en.map((t, k) => `<div class="sline" data-li="${k}">${`<button class="play" data-act="sayline" data-k="${k}" aria-label="Nghe câu này">${ic("play", 15, 1)}</button>`}<div><div class="en">${md(t)}</div></div></div>`).join("");
      return lframe(`${c.order ? `Chặng ${c.order} · ` : ""}Bước ${sc.u + 1}/${L.steps.length}${s.review ? " · ôn" : ""}`,
        `<div class="row" style="justify-content:space-between"><div class="lab">Nghe &amp; hiểu</div>${speedSeg()}</div>
        <div class="h3" style="font-size:22px">${md(shortTitle(st.title))}</div>
        ${st.action ? `<div class="card tight row" style="align-items:flex-start"><span class="iconbox t2">${ic("screen", 19)}</span><div><div class="xs muted" style="font-weight:700">THAO TÁC TRÊN MÀN HÌNH</div><div class="small">${md(st.action)}</div></div></div>` : ""}
        <div class="card" style="padding:4px 16px">${lines}</div>
        ${st.vi && st.vi.length ? `<button class="link" data-act="vi">${S.settings.vi ? "Ẩn" : "Hiện"} nghĩa tiếng Việt</button>${S.settings.vi ? `<div class="card tight small muted">${st.vi.map((p) => md(p)).join("<br>")}</div>` : ""}` : ""}`,
        `<button class="btn primary big" data-act="lnext">Nói theo nấc ${ic("mic", 19, 2.4)}</button><button class="btn ghost" data-act="saystep">Nghe cả bước liền</button>`);
    },
    dnac(L, sc) {
      const s = L.steps[sc.u], st = findStep(s.cid, s.i), a = ansOf("d" + sc.u);
      const lv = a.lv || 0;
      const kws = st.en.flatMap(bolds).slice(0, 6);
      return lframe(`Bước ${sc.u + 1}/${L.steps.length}`, nacBlock(lv, st.en.map(plain).join(" "), kws.length ? kws : plain(st.en[0]).split(" ").slice(0, 4), "Nói theo nấc · như đang demo cho khách") +
        recUI(`ds:${s.cid}:${s.i}`, { target: st.en.map(plain).join(" "), step: "noi-theo-nac-demo", id: `bước ${stepNo(st.title) || s.i + 1}`, label: "Bấm rồi nói cả bước", hint: " " }) +
        `<div class="h3">${isDark() ? "Bạn nói thế nào?" : "Bạn thấy mình nói thế nào?"}</div>${sugLine(`ds:${s.cid}:${s.i}`, ["Vấp", "Tạm ổn", "Trôi chảy"])}` +
        gradesHtml([["Vấp", "Nói lại nấc này", "vap", 0], ["Tạm ổn", lv < 2 ? "Sang nấc sau" : "Gặp lại vài ngày", "hoc", 1], ["Trôi chảy", lv < 2 ? "Sang nấc sau" : "Giãn lịch", "on", 2]], "dnacgrade", `data-u="${sc.u}"`), "");
    },
    run(L, sc) {
      const a = ansOf("run");
      if (!a.t0) a.t0 = Date.now();
      const secs = a.stop != null ? a.stop : Math.floor((Date.now() - a.t0) / 1000);
      const fm = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      if (a.stop == null) setTimeout(() => { const t = setInterval(() => { const el = $("#runt"); if (!el) { clearInterval(t); return; } el.textContent = fm(Math.floor((Date.now() - a.t0) / 1000)); }, 500); timers.push(t); }, 0);
      const cues = L.steps.map((s, k) => { const st = findStep(s.cid, s.i);
        return `<div class="card tight cue"><span class="n">${k + 1}</span><div><div style="font-size:17px;font-weight:800">${md(shortTitle(st.title))}</div>
          <div class="small muted">${a.full ? st.en.map((t) => md(t)).join(" ") : esc(st.en.flatMap(bolds).slice(0, 4).join(" · "))}</div></div></div>`; }).join("");
      const goal = Math.max(1, L.steps.length) * 45;
      return lframe("Chạy thử", `<div class="col" style="gap:6px;margin-top:6px"><div class="lab">Chạy thử liền mạch</div><div class="h3" style="font-size:22px;line-height:1.25">Nói liền ${L.steps.length} bước như đang demo thật, chỉ nhìn gợi ý</div></div>
        <div><div class="timer" id="runt">${fm(secs)}</div><div class="small muted center">mục tiêu dưới ${fm(goal)}</div></div>
        ${recUI(`drun:${L.num}`, { target: L.steps.map((s) => findStep(s.cid, s.i).en.map(plain).join(" ")).join(" "), step: "chay-thu", id: `lượt #${L.num}`, label: "Bấm rồi chạy thử, nói xong bấm dừng", hint: " " })}${cues}
        ${a.stop != null ? `<div class="h3">Chạy thử thế nào?</div>${sugLine(`drun:${L.num}`, ["Vấp", "Tạm ổn", "Trôi chảy"])}` + gradesHtml([["Vấp", "Chạy lại lượt sau", "vap", 0], ["Tạm ổn", "Còn ngập ngừng", "hoc", 1], ["Trôi chảy", "Liền mạch", "on", 2]], "rungrade") : ""}`,
        a.stop != null ? "" : `<button class="btn primary big" data-act="runstop">Xong, tự chấm ${ic("check", 19, 2.4)}</button><button class="btn ghost" data-act="runfull">${a.full ? "Ẩn câu đầy đủ" : "Quên câu? Xem câu đầy đủ"}</button>`);
    },
    nlisten(L, sc) {
      const q = qOf(sc.q), a = ansOf(sc.u);
      const hs = [10, 18, 26, 14, 32, 40, 22, 30, 44, 28, 16, 36, 24, 12, 30, 20, 38, 26, 14, 22];
      return lframe(`Câu ${sc.u + 1}/${L.qs.length}`, `<div class="col center" style="align-items:center;gap:14px;margin-top:10px"><div class="lab">Phần 1 · Nghe câu hỏi</div>
          <button class="play xl" data-act="sayq" data-q="${q.id}" aria-label="Nghe lại">${ic("play", 40, 1)}</button>
          <div class="wave">${hs.map((h) => `<i style="height:${h}px"></i>`).join("")}</div>
</div>
        ${recUI(`q${q.id}:nl`, { u: sc.u, into: "#lans", label: "Bấm để nói nhanh câu trả lời", again: "Bấm để nói thêm", hint: " " })}
        <label><span class="fl">Trả lời nhanh 1 câu</span><textarea class="fi big" id="lans" data-u="${sc.u}" rows="2" style="min-height:64px" placeholder="Gõ, hoặc bấm micro để nói">${esc(a.text || "")}</textarea></label>`,
        `<button class="btn primary big" data-act="lnext">Xem câu hỏi &amp; bản mẫu ${ic("eye", 19, 2.4)}</button><button class="btn ghost" data-act="lnext">Không hiểu, xem luôn</button>`);
    },
    ncheck(L, sc) {
      const q = qOf(sc.q), a = ansOf(sc.u), g = levelOf(q, "g");
      return lframe(`Câu ${sc.u + 1}/${L.qs.length}`, `<div class="col" style="gap:6px;margin-top:6px"><div class="lab">Đối chiếu</div>
          <div class="row" style="align-items:flex-start"><button class="play" data-act="sayq" data-q="${q.id}" aria-label="Nghe">${ic("play", 15, 1)}</button><div><div style="font-size:21px;font-weight:700;line-height:1.3">${esc(q.en)}</div><div class="small muted">${esc(q.vi)}</div></div></div></div>
        <div class="card"><div class="xs muted" style="font-weight:700">BẠN TRẢ LỜI</div><div style="font-size:17px;margin-top:4px">${esc(a.text || "(bỏ trống)")}</div>
          <div style="height:1px;background:var(--line);margin:12px 0"></div><div class="xs muted" style="font-weight:700">BẢN MẪU NGẮN</div><div style="font-size:17px;margin-top:4px;font-weight:600">${md(g.en)} ${md(q.follow)}</div></div>
        <div class="h3">Bạn nghe hiểu ở mức nào?</div>` + gradesHtml([["Không hiểu", "Nghe lại sau", "vap", 0], ["Hiểu một phần", "Gặp lại vài ngày", "hoc", 1], ["Hiểu hết", "Giãn lịch", "on", 2]], "ngrade", `data-q="${q.id}" data-u="${sc.u}"`), "");
    },
    dict(L, sc) {
      const a = ansOf("d" + sc.d);
      return lframe(`Chép ${sc.d + 1}/${L.dict.length}`, `<div class="col" style="gap:6px;margin-top:6px"><div class="lab">${L.dlg ? "③ Nghe chép câu trong hội thoại" : "Phần 2 · Nghe chép câu demo"}</div><div class="muted">Nghe rồi gõ lại đúng từng chữ. Nghe bao nhiêu lần cũng được.</div></div>
        <div class="row"><button class="play lg" data-act="saydict" data-d="${sc.d}" aria-label="Nghe câu">${ic("play", 24, 1)}</button>${speedSeg()}</div>
        <label><span class="fl">Bạn nghe được</span><textarea class="fi big" id="ldict" data-d="${sc.d}" rows="4" autocapitalize="off" spellcheck="false">${esc(a.text || "")}</textarea></label>`,
        `<button class="btn primary big" data-act="dcheck" data-d="${sc.d}">Kiểm tra ${ic("check", 19, 2.4)}</button><button class="btn ghost" data-act="lnext2">Bỏ qua câu này</button>`);
    },
    dres(L, sc) {
      const a = ansOf("d" + sc.d), target = L.dict[sc.d];
      const r = diffWords(target, a.text || "");
      const line = r.marks.map((m) => (m.ok ? esc(m.w) : `<span class="miss">${esc(m.w)}</span>`)).join(" ");
      const missed = r.marks.filter((m) => !m.ok).map((m) => m.w.replace(/[^\w'-]/g, "")).filter(Boolean);
      return lframe(`Chép ${sc.d + 1}/${L.dict.length}`, `<div class="row" style="justify-content:space-between;margin-top:6px"><div class="lab">Kết quả</div><span style="font-size:28px;font-weight:800">${r.ok}/${r.total} <span class="small muted" style="font-weight:600">từ đúng</span></span></div>
        <div class="card"><div style="font-size:19px;line-height:1.75">${line}</div><div style="height:1px;background:var(--line);margin:12px 0"></div><div class="small muted">Bạn gõ: ${esc(a.text || "(bỏ trống)")}</div></div>
        ${missed.length ? `<div class="card tight"><div class="small muted" style="font-weight:700;margin-bottom:6px">Hay lỡ ở đây</div><div class="wrap">${missed.slice(0, 6).map((w) => pill("vap", w)).join("")}</div>
          ${missed.some((w) => /ed$/i.test(w)) ? `<div class="small" style="margin-top:8px">Âm cuối <b>-ed</b> nghe nhẹ, dễ mất.</div>` : ""}</div>` : `<div class="card tight small">Chép đúng hết, giỏi lắm.</div>`}
        <div class="lab">Nói lại câu vừa nghe</div>${recUI(`nd:${L.num}:${sc.d}`, { target, step: "noi-duoi", id: `câu chép ${sc.d + 1}`, label: "Bấm rồi nói lại câu này", hint: " " })}`,
        `<button class="btn primary big" data-act="lnext">${sc.d + 1 < L.dict.length ? "Câu tiếp" : laGroup(L) ? "Tiếp: luyện âm" : "Xem tổng kết"} ${ic("arrow", 19, 2.4)}</button><button class="btn ghost" data-act="saydict" data-d="${sc.d}">Nghe lại câu này</button>`);
    },
    luyenam(L) { // Luyện âm 4 bước: cách đọc → nghe cặp từ, thử tai → đọc → ghi nhận
      const la = laGroup(L) || { g: 1, words: [] }, lp = (D.listenPairs || []).find((x) => x.g === la.g) || { pairs: [], title: "" };
      const eg = (D.errorGroups || []).find((x) => x.id === la.g) || {}, a = ansOf("la"), q = a.q || {}, r = a.r || {};
      const pairs = lp.pairs.slice(0, 3), say = (w) => w.replace(/\s*\(.*?\)\s*/g, "").trim();
      const okN = Object.values(r).filter(Boolean).length;
      return lframe(L.topic ? L.topic.name : "Luyện âm", `<div class="row" style="justify-content:space-between;margin-top:6px"><span class="kind">Luyện âm · ${esc(lp.title || eg.title || "")}</span><span class="small muted">bạn lỡ: ${esc(la.words.slice(0, 3).join(", "))}</span></div>
        <div class="card col" style="gap:6px"><div class="xs muted" style="font-weight:700">1 · CÁCH ĐỌC</div><div>${md(eg.fix || lp.fix || "")}</div></div>
        <div class="card col" style="gap:10px"><div class="xs muted" style="font-weight:700">2 · NGHE CẶP TỪ · THỬ TAI ${okN}/${pairs.length}</div>
          ${pairs.map((pr, k) => `<div class="col" style="gap:6px"><div class="row" style="gap:8px">${pr.map((w) => `<button class="sbtn" data-act="saytxt" data-txt="${esc(say(w))}" data-r="1">${ic("vol", 14)}${esc(w)}</button>`).join("")}</div>
            ${q[k] == null ? `<button class="link" data-act="latest" data-k="${k}">Thử tai: nghe một từ rồi chọn</button>`
              : r[k] == null ? `<div class="row" style="gap:8px"><span class="small muted">Bạn vừa nghe từ nào?</span>${pr.map((w, i) => `<button class="fchip" data-act="lapick" data-k="${k}" data-i="${i}">${esc(say(w))}</button>`).join("")}</div>`
              : `<div class="small" style="font-weight:700;color:var(${r[k] ? "--on" : "--vap"})">${r[k] ? "Đúng" : `Chưa đúng: đó là “${esc(say(pr[q[k]]))}”`}</div>`}</div>`).join("")}</div>
        <div class="xs muted" style="font-weight:700">3 · ĐỌC CÁC TỪ TRÊN</div>
        ${recUI("la:" + L.num, { target: pairs.flat().map(say).join(" "), step: "luyen-am", id: lp.title || "", label: "Bấm rồi đọc lần lượt các từ trên", hint: " " })}`,
        `<button class="btn primary big" data-act="ladone">Xong luyện âm ${ic("arrow", 19, 2.4)}</button>`);
    },
    write(L) {
      const a = ansOf("v");
      const txt = a.text || "";
      const used = L.words.map((w) => ({ w, ok: new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(txt) }));
      const nS = txt.split(/[.!?]+/).filter((s) => s.trim()).length, nW = txt.split(/\s+/).filter(Boolean).length;
      const ms = L.msg && (D.messages || []).find((x) => x.id === L.msg);
      return lframe(ms ? L.topic.name : "Viết", (ms ? `<div class="col" style="gap:6px;margin-top:6px"><span class="kind">③ Viết tin nhắn Slack</span><div style="font-size:21px;font-weight:700;line-height:1.3">${esc(ms.title)}</div>
          <div class="card tight col" style="gap:4px"><div class="xs muted" style="font-weight:700">Ý CẦN VIẾT BẰNG TIẾNG ANH</div><div>${esc(String(ms.vi).split(" · *Email:*")[0])}</div></div></div>`
        : `<div class="col" style="gap:4px;margin-top:6px"><div class="lab">Đề hôm nay</div><div style="font-size:22px;font-weight:700;line-height:1.3">${esc(L.prompt[0])}</div><div class="small muted">${esc(L.prompt[1])}</div></div>`) + `
        <div class="wrap" id="vwords"><span class="small muted">Dùng ${L.words.length} từ:</span>${used.map((u) => pill(u.ok ? "on" : "cho", u.w + (u.ok ? " ✓" : ""))).join("")}</div>
        <textarea class="fi big" id="lviet" rows="7" style="min-height:190px" placeholder="${L.msg ? "Viết tin nhắn 1–3 câu. Bí từ thì chen tiếng Việt." : "Viết 3–5 câu. Bí từ thì chen tiếng Việt."}">${esc(txt)}</textarea>
        <div class="row small muted" style="justify-content:space-between"><span id="vcount">${nS} câu · ${nW} từ</span><span>Bí từ? Chen tiếng Việt</span></div>`,
        `<button class="btn primary big" data-act="vsend">${hasAI() ? "Claude sửa bài" : "Xem lại bài"} ${ic("arrow", 19, 2.4)}</button>`);
    },
    vfix(L) {
      const a = ansOf("v");
      if (a.aiBusy) return lframe("Bản sửa", `<div class="lab">Claude sửa từng câu</div><div class="card"><div class="row" style="margin-bottom:14px"><span class="dot"></span><b>Claude đang sửa bài của bạn…</b></div><div class="col">${[92, 70, 84, 60, 48].map((w) => `<span class="skel" style="width:${w}%"></span>`).join("")}</div></div>`,
        `<button class="btn ghost" data-act="vaistop">Mạng chậm? Bỏ qua</button>`);
      let body = "";
      if (a.ai) {
        body = `<div class="row" style="justify-content:space-between;margin-top:6px"><div class="lab">Claude sửa từng câu</div>${pill("hoc", modelName())}</div>
          <div class="card" style="padding:2px 16px">${a.ai.sentences.map((s) => `<div class="fixline"><div class="small muted">${diffHtml(s.mine, s.fixed).a}</div><div style="font-size:17px;font-weight:600;margin-top:2px">${diffHtml(s.mine, s.fixed).b}</div>${s.why ? `<div class="xs muted" style="margin-top:4px">${esc(s.why)}</div>` : ""}</div>`).join("")}</div>
          <div class="wrap">${a.ai.used_words.length ? pill("on", "Dùng đúng: " + a.ai.used_words.join(", ")) : ""}${a.ai.repeat_error ? pill("vap", "Lỗi lặp: " + a.ai.repeat_error) : ""}</div>`;
      } else {
        const fx = vLocal(a.text), nFix = fx.filter((x) => x.mine !== x.fixed).length;
        body = `<div class="row" style="justify-content:space-between;margin-top:6px"><div class="lab">Loomi sửa từng câu</div><span class="small muted">${nFix ? `${nFix} câu có chỗ sửa` : "chưa thấy lỗi chắc chắn"}</span></div>${a.aiErr ? `<div class="card tight small" style="color:var(--vap)">${esc(a.aiErr)}</div>` : ""}
          ${fx.length ? `<div class="card" style="padding:2px 16px">${fx.map((x) => `<div class="fixline">${x.mine !== x.fixed ? `<div class="small muted">${diffHtml(x.mine, x.fixed).a}</div>` : ""}<div style="font-size:17px;font-weight:600;margin-top:2px">${x.mine !== x.fixed ? diffHtml(x.mine, x.fixed).b : esc(x.fixed)}</div>${x.why.map((w) => `<div class="xs muted" style="margin-top:4px">${whyHtml(w)}</div>`).join("")}</div>`).join("")}</div>` : `<div class="card small muted">Chưa viết gì</div>`}
          ${hasAI() ? `<button class="btn soft" data-act="vai">${ic("chat", 18)} Chấm kỹ hơn với Claude</button>` : ""}`;
      }
      const ms = L.msg && (D.messages || []).find((x) => x.id === L.msg);
      if (ms) body += `<div class="card col" style="gap:6px"><div class="row"><span class="xs muted grow" style="font-weight:700">TIN NHẮN MẪU ĐỂ SO</span><button class="mplay" data-act="saytxt" data-txt="${esc(plain(ms.slack))}" data-r="1" aria-label="Nghe">${ic("vol", 16)}</button></div><div style="font-size:17px;line-height:1.45">${md(ms.slack)}</div></div>`;
      return lframe("Bản sửa", body, `<button class="btn primary big" data-act="lnext">Đọc to bài đã sửa ${ic("read", 19, 2.4)}</button>`);
    },
    read(L) {
      const a = ansOf("v");
      const txt = a.ai ? a.ai.sentences.map((s) => s.fixed).join(" ") : (a.paste || vLocal(a.text).map((x) => x.fixed).join(" ") || a.text || "");
      const sents = splitSent(txt);
      const cur = a.ri || 0;
      return lframe("Đọc to", `<div class="row" style="justify-content:space-between;margin-top:6px"><div class="lab">Nghe rồi đọc to theo</div>${speedSeg()}</div>
        <div class="card kara">${sents.map((s, k) => `<span class="${k < cur ? "past" : k === cur ? "cur" : ""}">${esc(s)}</span> `).join("") || "<span class='muted'>(chưa có bài)</span>"}</div>
        <div class="row" style="justify-content:center;gap:12px"><button class="mplay" style="width:48px;height:48px;border-radius:50%" data-act="rprev" aria-label="Câu trước">${ic("back", 20, 2.4)}</button>
          <button class="play lg" data-act="rplay" aria-label="Nghe câu này">${ic("play", 24, 1)}</button>
          <button class="mplay" style="width:48px;height:48px;border-radius:50%;transform:scaleX(-1)" data-act="rnext" aria-label="Câu sau">${ic("back", 20, 2.4)}</button></div>
        <div class="small muted center">Câu ${Math.min(cur + 1, sents.length)}/${sents.length}</div>
        ${sents[cur] ? recUI(`vr:${L.num}:${cur}`, { target: sents[cur], step: "doc-to", id: `câu ${cur + 1}`, label: "Bấm rồi đọc to câu này", hint: "Máy so với câu đã sửa, tô đỏ chỗ chưa nghe rõ" }) : ""}`,
        `<button class="btn primary big" data-act="lnext">Xong đọc ${ic("check", 19, 2.4)}</button>`);
    },
    fixr(L, sc) {
      const e = (S.fixBook || {})[sc.f] || { bad: sc.f, good: "", why: "" }, rk = "f:" + sc.f;
      return lframe("Lỗi hay lặp lại", `<div class="col" style="gap:8px;margin-top:10px"><div class="lab">Bạn đã sửa lỗi này ${e.n || 2} lần</div>
          <div class="card col" style="gap:6px"><div class="small"><s>${esc(e.bad)}</s></div><div class="row"><div style="font-size:22px;font-weight:700" class="grow">${esc(e.good || "(bỏ)")}</div>${e.good ? `<button class="mplay" data-act="saytxt" data-txt="${esc(e.good)}" aria-label="Nghe">${ic("vol", 17)}</button>` : ""}</div>
          ${e.why ? `<div class="small muted">${whyHtml(e.why)}</div>` : ""}${e.ex ? `<div class="xs muted">Câu cũ: “${esc(e.ex)}”</div>` : ""}</div></div>
        ${e.good ? recUI(rk, { target: e.good, step: "loi-lap", id: sc.f, label: "Bấm rồi nói cụm đúng" }) : ""}
        <div class="row" style="justify-content:flex-end"><button class="linkbtn xs" data-act="fixoff" data-f="${esc(sc.f)}">Cặp sửa này sai, bỏ đi</button></div>
        <div class="h3">Lần này thế nào?</div>${sugLine(rk, ["Vấp", "Tạm ổn", "Trôi chảy"])}` +
        gradesHtml([["Vấp", "Gặp lại ngày mai", "vap", 0], ["Tạm ổn", "Sau vài ngày", "hoc", 1], ["Trôi chảy", "Giãn lịch", "on", 2]], "fixgrade", `data-f="${esc(sc.f)}"`), "");
    },
    pron(L, sc) {
      const rk = "m:" + sc.w;
      return lframe("Đọc lại từ lần trước", `<div class="col center" style="align-items:center;gap:8px;margin-top:10px"><div class="lab">Lần trước máy chưa nghe rõ từ này</div>
          <div class="bigword" style="font-size:38px">${esc(sc.w)}</div>
          <div class="row"><button class="play lg" data-act="sayword" data-t="${esc(sc.w)}" aria-label="Nghe">${ic("play", 22, 1)}</button><button class="sbtn" data-act="saytxt" data-txt="${esc(sc.w)}" data-r="0.7">Nghe chậm</button></div></div>
        ${recUI(rk, { target: sc.w, step: "phat-am", id: sc.w, label: "Bấm rồi đọc từ này" })}
        <div class="h3">Lần này đọc thế nào?</div>${sugLine(rk, ["Vấp", "Tạm ổn", "Trôi chảy"])}` +
        gradesHtml([["Vấp", "Gặp lại ngày mai", "vap", 0], ["Tạm ổn", "Sau vài ngày", "hoc", 1], ["Trôi chảy", "Giãn lịch", "on", 2]], "prongrade", `data-w="${esc(sc.w)}"`), "");
    },
    prep(L) {
      const k = kitOf(L.kit), ph = L.prep.ph.map((i) => KIT.phrases[i]).filter(Boolean), kw = L.prep.kw.map((i) => k.words[i]).filter(Boolean);
      const tgt = [...ph.map((x) => x.en), ...kw.map((w) => w.en)].join(". ");
      return lframe("Chuẩn bị 1 phút", `<div class="col" style="gap:4px;margin-top:6px"><div class="lab">Chuẩn bị 1 phút</div><div class="h3" style="font-size:22px;line-height:1.25">Câu dẫn dắt và từ khóa của chặng sắp nói</div><div class="small muted">Nghe từng dòng, rồi bấm micro đọc liền cả danh sách.</div></div>
        <div class="card list">${ph.map((x) => kitRow(L.kit, "ph", x, KIT.phrases.indexOf(x))).join("")}</div>
        <div class="card list">${kw.map((w) => kitRow(L.kit, "kw", w, k.words.indexOf(w))).join("")}</div>
        ${recUI(`prep:${L.kit}`, { target: tgt, step: "chuan-bi", id: DEMOS.find((x) => x.id === L.kit).title, label: "Bấm rồi đọc liền cả danh sách" })}`,
        `<button class="btn primary big" data-act="lnext">Bắt đầu bước 1 ${ic("arrow", 19, 2.4)}</button>`);
    },
    dqa(L) {
      const rk = `dq:${L.kit}:${L.kq}`, it = kitItems(L.kit, "qa")[L.kq], show = ansOf("kshow:" + rk).on;
      return lframe("Khách hỏi", `<div class="col" style="gap:4px;margin-top:6px"><div class="lab">Cuối lượt · 1 câu khách hay hỏi</div><div class="small muted">Tự trả lời trước bằng vốn của bạn, rồi mới xem mẫu.</div></div>${qaBody(L.kit, L.kq, rk)}` +
        (show ? `<div class="h3">Bạn trả lời thế nào?</div>${sugLine(rk, ["Vấp", "Tạm ổn", "Trôi chảy"])}` + gradesHtml([["Vấp", "Gặp lại ngày mai", "vap", 0], ["Tạm ổn", "Sau vài ngày", "hoc", 1], ["Trôi chảy", "Giãn lịch", "on", 2]], "dqagrade", `data-k="${esc(kitKey(L.kit, "qa", it))}" data-rk="${esc(rk)}"`) : ""),
        show ? "" : `<button class="btn ghost" data-act="lnext">Bỏ qua câu này</button>`);
    },
    sum(L) {
      if (L.v2) return sumV2(L);
      const dark = isDark();
      const T = TYPES[L.type];
      let stats = [], review = [], sub = "", extra = "";
      const vals = Object.values(L.ans);
      if (L.type === "q1") {
        return lframe("Xong", `<div class="done-ic">${ic("check", 40, 3)}</div><div class="h1 center">Xong câu này!</div>${lessonScore(L)}`,
          `<button class="btn primary big" data-act="lend" data-to="them/hoi/${L.qs[0]}">Về câu hỏi</button>`);
      }
      if (L.type === "px" || L.type === "ngan") {
        const answered = L.qs.filter((id, k) => (L.ans[(L.type === "ngan" ? L.words.length : 0) + k] || {}).text).length;
        const usedW = new Set(vals.flatMap((a) => (a.ai && a.ai.used_words) || []));
        const newW = vals.reduce((n, a) => n + ((a.ai && a.ai.new_words) || []).length, 0);
        stats = [[answered, "câu đã trả lời"], [`${usedW.size}/${L.words.length}`, "từ cũ dùng được"], [newW, "từ mới"]];
        review = L.qs.filter((id) => stOf("q:" + id) === "vap").map((id) => ["vap", `Câu ${id}: ${qOf(id).en}`]);
      } else if (L.type === "demo") {
        const run = L.ans.run || {};
        stats = [[L.steps.length, "bước demo"], [run.stop != null ? `${Math.floor(run.stop / 60)}:${String(run.stop % 60).padStart(2, "0")}` : "–", "chạy thử"], [`${L.words.filter((w) => (L.ans["w:" + w] || {}).g === 2).length}/${L.words.length}`, "thẻ từ nhớ"]];
        review = L.steps.filter((s) => stOf(`s:${s.cid}:${s.i}`) === "vap").map((s) => ["vap", shortTitle(findStep(s.cid, s.i).title)]);
      } else if (L.type === "nghe") {
        const ok1 = L.qs.filter((id) => (L.ans["n" + id] || {}).g === 2).length;
        const d = L.dict.map((_, k) => L.ans["d" + k] || {}).filter((x) => x.total);
        const pct = d.length ? Math.round((d.reduce((n, x) => n + x.ok, 0) / d.reduce((n, x) => n + x.total, 0)) * 100) : 0;
        stats = [[L.qs.length, "câu hỏi"], [`${ok1}/${L.qs.length}`, "hiểu ở 1.0"], [d.length ? pct + "%" : "–", "chép đúng"]];
        sub = `Hiểu ngay ở 1.0: ${ok1}/${L.qs.length} câu.`;
        review = L.qs.filter((id) => (L.ans["n" + id] || {}).g === 0).map((id) => ["vap", `Câu ${id}`]);
      } else if (L.type === "viet") {
        const a = L.ans.v || {};
        const sents = a.ai ? a.ai.sentences : splitSent(a.text || "");
        stats = [[sents.length, "câu đã viết"], [`${a.ai ? a.ai.used_words.length : L.words.filter((w) => new RegExp(w, "i").test(a.text || "")).length}/${L.words.length}`, "từ cũ dùng"], [a.ai ? a.ai.sentences.filter((s) => s.why).length : "–", "câu đã sửa"]];
        if (a.ai && a.ai.repeat_error) review.push(["vap", a.ai.repeat_error]);
        extra = (a.text && !a.napped) ? `<button class="card tight row" style="width:100%;text-align:left" data-act="vnap"><span class="iconbox t1">${ic("inbox", 19)}</span><span class="grow small">Muốn bài này thành bài học? <b>Gửi qua Nạp bài</b></span>${ic("chev", 18)}</button>`
          : a.napped ? `<div class="card tight small">Đã thêm vào Nạp bài, chờ gửi cho Claude.</div>` : "";
      }
      L.words.forEach((w) => { if (stOf("w:" + w) === "vap") review.push(["vap", w]); else if (stOf("w:" + w) === "hoc") review.push(["hoc", w]); });
      const c = luotCount();
      const nextCheck = Math.ceil((c + 0.01) / 72) * 72;
      if (!sub) sub = `Tổng ${fmtN(c)} lượt. Còn ${fmtN(nextCheck - c)} lượt tới mốc kiểm tra.`;
      const head = L.type === "ngan" ? `Xong ½ lượt!` : dark ? `Xong lượt #${L.num}!` : `Tuyệt vời, xong lượt #${L.num}!`;
      const scoreCard = lessonScore(L);
      return lframe("Hoàn thành", `<div class="center"><div class="done-ic">${ic("check", 40, 3)}</div><div class="h1" style="font-size:28px;margin-top:6px">${head}</div><div class="sub">${esc(sub)}</div></div>
        <div class="g3">${stats.map(([n, l], k) => `<div class="stat t${k}"><div class="n">${esc(n)}</div><div class="l">${esc(l)}</div></div>`).join("")}</div>
        ${scoreCard}
        ${dukKet([""], "Đúc kết lượt này", L)}
        ${review.length ? `<div class="card"><div class="small muted" style="font-weight:700;margin-bottom:8px">Lượt sau sẽ ôn lại</div><div class="wrap">${review.slice(0, 6).map(([k, t]) => pill(k, t)).join("")}</div></div>` : ""}${extra}`,
        `<button class="btn primary big" data-act="lmore">Học thêm 1 lượt ${ic("arrow", 19, 2.4)}</button><button class="btn ghost" data-act="lend" data-to="today">Về Hôm nay</button>`);
    },
  };
  Object.assign(LV, LV2);
  function nacBlock(lv, target, kws, label) {
    const names = ["Cả câu", "Từ khóa", "Không nhìn"];
    const seg = names.map((t, k) => `<div class="${k < lv ? "done" : k === lv ? "on" : ""}"><i></i>${t}${k < lv ? " ✓" : ""}</div>`).join("");
    const what = lv === 0 ? `<div class="small muted" style="margin-bottom:10px">Nhìn cả câu, nói to</div><div style="font-size:18px;font-weight:600;line-height:1.5">${esc(target)}</div>`
      : lv === 1 ? `<div class="small muted" style="margin-bottom:12px">Nhìn từ khóa, nói to cả câu</div><div class="kchips">${kws.map((w) => `<span>${esc(w)}</span>`).join("")}</div>`
        : `<div class="small muted">Không nhìn gì, nói to cả câu. Quên thì bấm nghe mẫu.</div>`;
    return `<div class="col" style="gap:12px;margin-top:6px"><div class="lab">${label}</div><div class="nac">${seg}</div></div>
      <div class="card" style="padding:18px">${what}<div class="row" style="margin-top:16px;gap:8px"><button class="sbtn" data-act="saytxt" data-txt="${esc(target)}" data-r="1">${ic("vol", 16)}Nghe mẫu</button></div></div>`;
  }
  const vLocal = (t) => splitSent(t).map((mine) => { const lf = localFix(mine); return { mine, fixed: lf.fixed, why: lf.edits.map((e) => e.why).filter(Boolean) }; }); // bài viết: sửa trên máy từng câu (audit 2026-12-30)
  function laGroup(L) { // nhóm lỗi phát âm của chữ chép sai trong lượt Nghe: -ed (5) · th (3) · cụm phụ âm cuối (4) · âm cuối (1)
    const miss = (L.dict || []).flatMap((t, k) => { const a = L.ans["d" + k]; return a && a.text != null ? diffWords(t, a.text).marks.filter((m) => !m.ok).map((m) => m.w.replace(/[^\w'-]/g, "").toLowerCase()) : []; }).filter(Boolean);
    const rules = [[5, (w) => /ed$/.test(w)], [3, (w) => /th/.test(w)], [4, (w) => /(st|ts|ks|nd|nt|ps|sk|ld|rt)s?$/.test(w)], [1, (w) => /([tdkpgsfvz]|sh|ch)$/.test(w)]];
    for (const [g, f] of rules) { const ws = miss.filter(f); if (ws.length && (D.listenPairs || []).some((x) => x.g === g)) return { g, words: [...new Set(ws)] }; }
    return null;
  }
  const splitSent = (t) => (String(t || "").match(/[^.!?]+[.!?]*/g) || []).map((s) => s.trim()).filter(Boolean);
  const normW = (w) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
  function lcs(a, b) {
    const m = a.length, n = b.length, dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const keepA = new Array(m).fill(false), keepB = new Array(n).fill(false);
    let i = 0, j = 0;
    while (i < m && j < n) { if (a[i] === b[j]) { keepA[i] = keepB[j] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    return { keepA, keepB, len: dp[0][0] };
  }
  function diffWords(target, typed) {
    const tw = target.split(/\s+/).filter(Boolean), yw = typed.split(/\s+/).filter(Boolean);
    const r = lcs(tw.map(normW), yw.map(normW));
    return { marks: tw.map((w, k) => ({ w, ok: r.keepA[k] })), ok: r.len, total: tw.length };
  }
  function diffHtml(mine, fixed) {
    const a = String(mine || "").split(/\s+/).filter(Boolean), b = String(fixed || "").split(/\s+/).filter(Boolean);
    const r = lcs(a.map(normW), b.map(normW));
    return { a: a.map((w, k) => (r.keepA[k] ? esc(w) : `<s>${esc(w)}</s>`)).join(" "), b: b.map((w, k) => (r.keepB[k] ? esc(w) : `<span class="ok">${esc(w)}</span>`)).join(" ") };
  }
  /* ---------- Sửa câu trên máy, không cần Claude (đề xuất cham-giong-tren-may, Phần F, duyệt 2026-12-23)
     F1 bộ luật (D.fixRules, chỉ có khi luat-sua-cau.md đã duyệt) · F2 sổ sửa câu S.fixBook · F3 Bí từ: tiếng Việt → tiếng Anh
     (thứ tự tra: từ chính mình thêm S.myDict → từ khóa chặng demo, mục đã nạp → 800 từ cốt lõi D.viDict → hỏi người học)
     F4 ô "Câu đúng" (Hiệu đính của iPhone) · F5 câu mẫu gần ý. Máy không hiểu ý câu: chỉ sửa chỗ chắc chắn, còn lại gợi ý. */
  // Chữ tiếng Việt không dấu hay đi sau một chữ có dấu ("trải qua", "giúp cho"): tính chung vào cụm tiếng Việt
  const VI_NODIA = new Set("qua cho khi xin anh em con hay nhanh theo trong sau nghe xem mua vui xa nhau chung tim tin sinh ngon quan tra nha nhe thanh kinh xinh tranh canh hanh banh danh tai ma va la".split(" "));
  const VI_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
  const viKey = (s) => String(s || "").normalize("NFC").toLowerCase().replace(/[.,!?;:"“”()]/g, "").replace(/\s+/g, " ").trim();
  let ownDictC = null, coreDictC = null;
  function ownDict() { // từ của chính mình: từ khóa các chặng demo, mục đã nạp (cụm ngắn)
    if (ownDictC) return ownDictC;
    const m = new Map(), add = (vi, en) => { const k = viKey(vi); if (k && en && !m.has(k)) m.set(k, en); };
    const kit = D.demoKit || { chang: {} };
    Object.values(kit.chang || {}).forEach((c) => (c.words || []).forEach((w) => String(w.vi || "").replace(/\(.*?\)/g, "").split(/[/,;]| · /).forEach((v) => add(v, w.en))));
    (D.napLessons || []).filter((n) => n.en && (n.kind === "cum" || n.kind === "hoi-dap") && n.en.split(/\s+/).length <= 4).forEach((n) => String(n.vi || "").split(/[/,;]/).forEach((v) => add(v, n.en.replace(/[.!?]$/, ""))));
    return (ownDictC = m);
  }
  const coreDict = () => coreDictC || (coreDictC = new Map((D.viDict || []).map(([vi, en]) => [viKey(vi), en])));
  function viLookup1(k) {
    const core = coreDict().get(k), en = (S.myDict || {})[k] || ownDict().get(k) || core || null;
    return en && core && en.toLowerCase() === core.toLowerCase() ? core : en; // "Invoice" ở từ khóa chặng → "invoice" như từ thường
  }
  // Không có nguyên cụm thì hiểu thêm: bỏ chữ đệm trước/sau ("bị mệt lắm rồi" → "mệt"), bỏ lặp ("dài dài" → "dài")
  const VI_PRE = new Set("bị được đã đang sẽ rất hơi cũng vẫn cái những các mấy thật khá quá".split(" "));
  const VI_POST = new Set("rồi lắm quá nữa luôn nhé nha nhá ạ á ấy đó thôi ghê lắm_luôn".split(" "));
  function viLookup(vi) {
    const k = viKey(vi); if (!k) return null;
    const hit = viLookup1(k); if (hit) return hit;
    let w = k.split(" ");
    if (w.length === 2 && w[0] === w[1]) return viLookup1(w[0]);
    while (w.length > 1 && VI_PRE.has(w[0])) w = w.slice(1);
    while (w.length > 1 && VI_POST.has(w[w.length - 1])) w = w.slice(0, -1);
    return w.join(" ") !== k ? viLookup1(w.join(" ")) : null;
  }
  const whyHtml = (t) => esc(t).replace(/\*([^*]+)\*/g, "<i>$1</i>");
  // Thay các cụm tiếng Việt (chữ có dấu) bằng tiếng Anh: thử cụm dài nhất trước
  function viReplace(words) {
    const out = [], edits = [], missing = [];
    for (let i = 0; i < words.length;) {
      const viStart = VI_RE.test(words[i]) || (VI_NODIA.has(normW(words[i])) && i + 1 < words.length && VI_RE.test(words[i + 1])); // "thanh toán": chữ đầu không dấu
      if (!viStart) { out.push(words[i++]); continue; }
      let j = i; while (j < words.length && (VI_RE.test(words[j]) || ((j > i || !VI_RE.test(words[j])) && VI_NODIA.has(normW(words[j]))))) j++;
      let k = i;
      while (k < j) {
        let hit = null, len = j - k;
        for (; len > 0; len--) { const ph = words.slice(k, k + len).join(" "), en = viLookup(ph); if (en) { hit = { ph, en }; break; } }
        if (hit) { const tail = (words[k + len - 1].match(/[.,!?;:]+$/) || [""])[0]; out.push(hit.en + tail); edits.push({ kind: "vi", from: viKey(hit.ph), to: hit.en, why: "Đổi tiếng Việt sang tiếng Anh." }); k += len; }
        else {
          const st = k; while (k < j && !viLookup(words[k])) k++;
          const rest = words.slice(st, k).filter((x) => !VI_PRE.has(viKey(x)) && !VI_POST.has(viKey(x))); // chữ đệm đứng một mình ("bị", "rồi"): bỏ, không hỏi
          if (rest.length) { const ph = rest.join(" "); out.push(ph); missing.push(viKey(ph)); }
        }
      }
      i = j;
    }
    return { words: out, edits, missing };
  }
  const ruleRx = (r) => { try { return (r._rx = r._rx || new RegExp(r.re, "gi")); } catch (e) { return null; } };
  const keepCase = (m, out) => (m && m[0] === m[0].toUpperCase() && m[0] !== m[0].toLowerCase() ? out.charAt(0).toUpperCase() + out.slice(1) : out);
  function ruleFill(r, m, groups) {
    let out = r.to.replace(/\$(\d)/g, (_, n) => groups[n - 1] || "");
    return out.replace(/\{(\d)\}/g, (_, n) => (r.map || {})[String(groups[n - 1] || "").toLowerCase()] || groups[n - 1] || "");
  }
  // Cặp "cụm sai → cụm đúng" từ mục Câu cần sửa (Phần B các lượt): dùng như lỗi cũ, chỉ gợi ý
  let fixPairsC = null;
  function fixPairs() {
    if (fixPairsC) return fixPairsC;
    fixPairsC = [];
    FIXES.forEach((f) => (f.better || []).slice(0, 1).forEach((b) => diffRuns(plain(f.said).split(/\s+/), plain(b).split(/\s+/)).forEach((r) => {
      if (r.bad.length && r.bad.length <= 5 && r.good.length <= 5) fixPairsC.push({ bad: r.bad.join(" ").replace(/[.,!?]$/, ""), good: r.good.join(" ").replace(/[.,!?]$/, ""), why: plain((f.why || [])[0] || "").slice(0, 140), ex: plain(f.said), src: "phan-b" });
    })));
    return fixPairsC;
  }
  function diffRuns(aw, bw) {
    aw = aw.filter(Boolean); bw = bw.filter(Boolean);
    const r = lcs(aw.map(normW), bw.map(normW)), runs = [];
    let i = 0, j = 0;
    while (i < aw.length || j < bw.length) {
      if (i < aw.length && j < bw.length && r.keepA[i] && r.keepB[j]) { i++; j++; continue; }
      const bad = [], good = [];
      while (i < aw.length && !r.keepA[i]) bad.push(aw[i++]);
      while (j < bw.length && !r.keepB[j]) good.push(bw[j++]);
      if (bad.length || good.length) runs.push({ bad, good }); else { i++; j++; }
    }
    return runs;
  }
  const escRx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function localFix(text) {
    const w0 = String(text || "").normalize("NFC").split(/\s+/).filter(Boolean);
    const vr = viReplace(w0);
    let t = vr.words.join(" ");
    const edits = [...vr.edits], hints = [];
    (D.fixRules || []).forEach((r) => {
      if ((S.ruleOff || {})[r.id]) return;
      const rx = ruleRx(r); if (!rx) return;
      rx.lastIndex = 0;
      if (r.kind === "hint") { const m = t.match(rx); if (m) hints.push({ kind: "rule", id: r.id, from: m[0], why: r.why }); return; }
      t = t.replace(rx, (...args) => { const m = args[0], groups = args.slice(1, -2).filter((x) => typeof x !== "object"); const out = keepCase(m, ruleFill(r, m, groups)); if (out !== m) edits.push({ kind: "rule", id: r.id, from: m, to: out, why: r.why }); return out; });
    });
    // lỗi cũ (sổ sửa câu + Câu cần sửa): chỉ gợi ý, có câu cũ làm ngữ cảnh
    const seen = new Set();
    [...Object.values(S.fixBook || {}).filter((x) => !x.off), ...fixPairs()].forEach((p) => {
      const k = p.bad.toLowerCase(); if (seen.has(k) || p.bad.length < 3) return;
      if (new RegExp(`(^|[^\\w'])${escRx(p.bad)}(?=$|[^\\w'])`, "i").test(t)) { seen.add(k); hints.push({ kind: "old", from: p.bad, to: p.good, why: p.why, ex: p.ex, n: p.n || 1, src: p.src || "tu-sua" }); }
    });
    return { fixed: t, edits, hints, missing: vr.missing };
  }
  // Lý do 1 dòng cho chỗ người học tự sửa (Hiệu đính) mà không khớp luật nào
  const PAST = { went: "go", saw: "see", came: "come", had: "have", made: "make", said: "say", took: "take", got: "get", knew: "know", sent: "send", found: "find", gave: "give", told: "tell", bought: "buy", thought: "think", wrote: "write", met: "meet", paid: "pay" };
  function editWhy(bad, good) {
    const b = bad.map(normW), g = good.map(normW), B = b.join(" "), G = g.join(" ");
    const art = (x) => x.filter((w) => ["a", "an", "the"].includes(w)).length;
    if (!g.length) return "Bỏ từ thừa.";
    if (!b.length) return art(g) ? "Danh từ đếm được, số ít cần a / an / the." : "Thêm từ còn thiếu cho câu đủ ý.";
    if (b.length === 1 && g.length === 1) {
      const x = b[0], y = g[0];
      if (y === x + "s" || y === x + "es" || (x.endsWith("y") && y === x.slice(0, -1) + "ies")) return "Thêm -s: nhiều hơn một, hoặc động từ sau he / she / it.";
      if (x === y + "s" || x === y + "es") return "Bỏ -s: số ít, hoặc sau I / you / we / they.";
      if (PAST[y] === x || y === x + "ed" || y === x + "d") return "Chuyện đã xảy ra: dùng quá khứ.";
      if (PAST[x] === y || x === y + "ed" || x === y + "d") return "Sau did / to / can…: dùng động từ nguyên mẫu.";
      if (["in", "on", "at", "for", "to", "with", "of", "about", "from", "by"].includes(x) && ["in", "on", "at", "for", "to", "with", "of", "about", "from", "by"].includes(y)) return `Cụm này đi với "${y}", không phải "${x}".`;
    }
    if (art(g) > art(b) && G.replace(/\b(a|an|the) /g, "") === B.replace(/\b(a|an|the) /g, "")) return "Danh từ đếm được, số ít cần a / an / the.";
    if (art(b) > art(g) && B.replace(/\b(a|an|the) /g, "") === G.replace(/\b(a|an|the) /g, "")) return "Chỗ này không cần a / an / the.";
    if (b.some((w) => ["am", "is", "are"].includes(w)) && !g.some((w) => ["am", "is", "are"].includes(w))) return "Bỏ am / is / are thừa trước động từ.";
    return "Đổi từ cho đúng nghĩa, tự nhiên hơn.";
  }
  // Số chỗ phải sửa giữa câu nói và câu đúng (chỗ chen tiếng Việt tính ½)
  function editSpots(said, good) {
    return diffRuns(String(said).split(/\s+/), String(good).split(/\s+/)).reduce((n, r) => n + (r.bad.length && r.bad.every((w) => VI_RE.test(w)) ? 0.5 : 1), 0);
  }
  // Câu mẫu gần ý nhất (F5): nhiều từ chung nhất, bỏ từ quá thường
  
  function nearSample(q, text) {
    const mine = new Set(String(text).split(/\s+/).map(normW).filter((w) => w && !STOPW.has(w)));
    if (!mine.size) return null;
    let best = null;
    (q.levels || []).forEach((l) => { const en = plain(l.en), ws = en.split(/\s+/).map(normW).filter((w) => w && !STOPW.has(w)); const hit = ws.filter((w) => mine.has(w)).length; const sc = hit / Math.max(3, ws.length); if (hit && (!best || sc > best.sc)) best = { en, vi: l.vi, sc }; });
    return best && best.sc >= 0.15 ? best : null;
  }
  /* Câu đúng gắn với đúng câu trả lời đã sinh ra nó (a.goodFor). Trả lời lại bằng câu khác thì câu đúng cũ, điểm Đúng
     và lần "Nói lại câu đúng" cũ bỏ đi, làm lại từ câu mới (lỗi người học báo 2026-12-23: câu mới bị so với câu đúng đã lưu). */
  function goodFresh(q, a) {
    if (a.good == null && !a.goodSaved) return;
    if ((a.goodFor ?? "") === (a.text || "")) return;
    a.good = null; a.goodSaved = false; a.dungL = undefined; a.goodFor = undefined;
    [`q${q.id}:sua`, `q${q.id}:dung`].forEach((k) => { const r = REC[k]; if (r && r.on) return; delete REC[k]; RECLOAD[k] = 1; }); // không nạp lại bản cũ
  }
  const setGood = (a, v) => { a.good = v; a.goodFor = a.text || ""; };
  // Ghi câu đúng: chấm Đúng, cất cặp sửa vào sổ (F2), xếp ôn lỗi lặp từ 2 lượt
  function commitGood(q, a, L) {
    const good = String(a.good || "").trim(); if (!good) return;
    a.goodSaved = true; a.goodFor = a.text || "";
    const lf = localFix(a.text), spots = editSpots(a.text, good);
    a.dungL = Math.max(0, 3 - spots);
    S.fixBook = S.fixBook || {};
    const userRuns = diffRuns(lf.fixed.split(/\s+/), good.split(/\s+/)).filter((r) => r.bad.length && r.bad.length <= 5 && r.good.length <= 5 && !r.bad.some((w) => VI_RE.test(w)));
    userRuns.forEach((r) => {
      const bad = r.bad.join(" ").replace(/[.,!?]$/, ""), goodP = r.good.join(" ").replace(/[.,!?]$/, ""), k = bad.toLowerCase();
      if (bad.length < 3 || normW(bad) === normW(goodP)) return;
      const e = S.fixBook[k] || (S.fixBook[k] = { bad, good: goodP, why: editWhy(r.bad, r.good), ex: plain(a.text).slice(0, 160), n: 0, luots: [], at: today(), src: "tu-sua" });
      e.n++; if (!e.luots.includes(L.num || 0)) e.luots.push(L.num || 0);
      if (e.luots.length >= 2) grade("f:" + k, 0); // lặp từ 2 lượt: xen vào bài ôn lượt sau
    });
    lf.edits.filter((e) => e.kind === "rule").forEach((e) => { S.ruleHits = S.ruleHits || {}; S.ruleHits[e.id] = (S.ruleHits[e.id] || 0) + 1; });
    const olds = lf.hints.filter((h) => h.kind === "old").map((h) => h.from);
    logEvent("k", String(q.id), lf.edits.filter((e) => e.kind === "rule").map((e) => e.id), userRuns.length, lf.edits.filter((e) => e.kind === "vi").length, lf.missing.slice(0, 5), olds.slice(0, 5));
    answerScoreLocal(q, a);
  }
  // Điểm tự trả lời chấm trên máy: Nhanh 4 · Rõ 3 · Đúng 3 (Rõ lấy từ lần "Nói lại câu đúng"; chưa nói thì theo mức chắc chắn của máy)
  function scorePartsLocal(q, a) {
    const nh = nhanhOf(a), du = a.dungL ?? Math.max(0, 3 - editSpots(a.text, a.good || a.text));
    const sua0 = (REC[`q${q.id}:sua`] || {}).pm, sua = sua0 && sua0.target === String(a.good || "").trim().slice(0, 300) ? sua0 : null, r0 = REC[`q${q.id}:tl`] || {};
    let ro = null;
    if (sua && sua.total) ro = Math.round((3 * (sua.total - sua.miss.length)) / sua.total * 2) / 2;
    else if (r0.conf > 0) ro = Math.round(3 * r0.conf * 2) / 2;
    return { nhanh: nh, ro, dung: du };
  }
  function answerScoreLocal(q, a) {
    if (!a.spoken) return;
    const p = scorePartsLocal(q, a), ro = p.ro == null ? 0 : p.ro, score = Math.max(1, Math.round(p.nhanh + ro + p.dung)), parts = { nhanh: p.nhanh, ro, dung: p.dung };
    const key = `q${q.id}:tl`, it = (ctx().ans.sc || {})[key];
    if (it && a.scoredFor === a.text) { it.last = score; it.best = Math.max(it.best, score); it.parts = parts; if (it.n === 1) it.first = score; save(); return; } // cập nhật sau khi nói lại câu đúng, không tính thêm lần
    a.scoredFor = a.text; scoreNote(key, "tu-tra-loi", q.id, score, parts);
  }
  /* F3 Bí từ: nghe 1–3 từ tiếng Việt (vi-VN), tra theo thứ tự rồi chèn tiếng Anh vào ô trả lời.
     Bật/tắt như nút ghi âm: bấm là nghe, bấm lần nữa là dừng. Trạng thái luôn hiện ở ô Bí từ:
     "" chưa nghe · "mo" đang mở micro · "nghe" đang nghe (nút đỏ nhấp nháy) · "doi" đang đổi · kết quả giữ lại tới lần sau.
     Sửa 2026-12-23: không treo khi iPhone không báo kết thúc (tự hủy sau 8 giây im), và hủy hẳn phiên tiếng Việt
     trước khi bấm micro tiếng Anh, để micro tiếng Anh nghe lại được ngay. */
  let biSR = null, biState = "", biMsg = "", biTimer = null;
  const biBusy = () => biState === "mo" || biState === "nghe" || biState === "doi";
  function biPaint() { const el = $("#bibox"); if (el) el.outerHTML = biBox(+el.dataset.u); }
  function biBox(u) {
    const on = biState === "mo" || biState === "nghe";
    const title = biState === "mo" ? "Đang mở micro… chờ chữ “Đang nghe” rồi nói" : biState === "nghe" ? "Đang nghe tiếng Việt… nói xong bấm để dừng" : biState === "doi" ? "Đang đổi sang tiếng Anh…" : "Bí từ: bấm rồi nói tiếng Việt";
    return `<div class="recbox sm" id="bibox" data-u="${u}"><button class="recbtn sm ${on ? "on" : ""} ${biState === "mo" ? "wait" : ""}" data-act="bitu" data-u="${u}" aria-label="${on ? "Dừng nghe tiếng Việt" : "Nghe tiếng Việt"}">${on ? '<i class="stopsq sm"></i>' : '<b style="font-size:13px">VI</b>'}</button>
      <div class="grow"><b class="small" style="display:block">${title}</b><span class="xs ${biMsg && biMsg.startsWith("!") ? "" : "muted"}" ${biMsg && biMsg.startsWith("!") ? 'style="color:var(--vap)"' : ""}>${biMsg ? esc(biMsg.replace(/^!/, "")) : "Nói 1–3 từ, Loomi chèn tiếng Anh vào cuối ô"}</span></div></div>`;
  }
  function biEnd(msg) { clearTimeout(biTimer); biTimer = null; const sr = biSR; biSR = null; if (sr) { sr.onresult = sr.onerror = sr.onend = sr.onstart = sr.onaudiostart = null; try { sr.abort(); } catch (_) { /* đã dừng */ } } if (msg != null) biMsg = msg; biState = ""; biPaint(); }
  function biTu(u) {
    if (!SR) { biMsg = "!iPhone chưa cho nghe tiếng Việt. Gõ chen tiếng Việt vào câu, Loomi tự đổi."; biPaint(); return; }
    if (biState === "nghe" || biState === "mo") { // bấm lần nữa: dừng, lấy chữ đã nghe
      if (biSR) { biState = "doi"; biPaint(); try { biSR.stop(); } catch (_) { biEnd(); } biTimer = setTimeout(() => biEnd(biMsg || "!Chưa nghe ra chữ nào. Bấm lại, chờ chữ “Đang nghe” rồi nói to hơn."), 2500); } else biEnd();
      return;
    }
    if (biState === "doi") return;
    const go = () => {
      let got = false, sr;
      try { sr = new SR(); sr.lang = "vi-VN"; sr.continuous = false; sr.interimResults = true; sr.maxAlternatives = 3; } catch (_) { biMsg = "!Chưa mở được nghe tiếng Việt"; biPaint(); return; }
      biSR = sr; biState = "mo"; biMsg = ""; biPaint();
      const listening = () => { if (biSR === sr && biState === "mo") { biState = "nghe"; biPaint(); } };
      sr.onstart = listening; sr.onaudiostart = listening;
      const arm = () => { clearTimeout(biTimer); biTimer = setTimeout(() => { if (biSR === sr) biEnd(got ? null : "!Không nghe thấy gì trong 8 giây. Bấm lại để nói."); }, 8000); };
      arm();
      sr.onresult = (e) => {
        if (biSR !== sr) return;
        const last = e.results[e.results.length - 1], vi = String(last[0].transcript || "").trim();
        if (!vi) return;
        if (!last.isFinal) { biMsg = `Đang nghe: «${vi}»`; listening(); biPaint(); arm(); return; }
        got = true;
        const bc = viBestAlt(last), whole = bc.missing.length ? null : bc.en, vr = whole ? null : viReplace(bc.vi.split(/\s+/)), en = whole || vr.words.join(" ");
        const el = $("#lans"), x = ansOf(u); x.text = ((el ? el.value : x.text || "").trim() + " " + en).trim(); if (el) el.value = x.text;
        logEvent("k", "bi-tu", vi, whole || (vr.missing.length ? "" : en)); save();
        biEnd(whole || !vr.missing.length ? `Nghe được «${vi}» → đã chèn “${en}”` : `!Nghe được «${vi}» nhưng Loomi chưa biết «${vr.missing.join(", ")}»: giữ tiếng Việt, hỏi bạn ở bước đánh giá`);
      };
      sr.onerror = (e) => { if (biSR !== sr) return; if (e.error !== "no-speech" && e.error !== "aborted") micNote("bi-tu:" + e.error); biEnd(e.error === "service-not-allowed" ? "!iPhone đang tắt Đọc chính tả: Cài đặt → Chung → Bàn phím → Bật Đọc chính tả, rồi mở lại Loomi" : e.error === "not-allowed" ? "!iPhone chưa cho dùng micro: Cài đặt → Safari → Micrô → Cho phép" : e.error === "no-speech" ? "!Không nghe thấy gì. Bấm lại, chờ chữ “Đang nghe” rồi nói." : null); };
      sr.onend = () => { if (biSR === sr) biEnd(got ? null : "!Chưa nghe ra chữ nào. Bấm lại, chờ chữ “Đang nghe” rồi nói to hơn."); };
      try { sr.start(); } catch (_) { biEnd("!Micro đang bận. Chờ 1 giây rồi bấm lại."); }
    };
    const cur = recCur && REC[recCur]; // đang ghi tiếng Anh vào ô này: đổi sang nghe tiếng Việt ngay trong lần ghi, không dừng
    if (cur && cur.on && (RECOPT[recCur] || {}).into && recViToggle(recCur)) return;
    if (cur && cur.on) { biState = "mo"; biMsg = "Đang lưu phần tiếng Anh vừa nói…"; biPaint(); recStop(); setTimeout(() => { biState = ""; go(); }, 1400); } else go();
  }
  // Màn Đánh giá khi không có Claude: Loomi sửa chỗ chắc chắn, bạn chốt câu đúng (có thể nhờ Hiệu đính của iPhone)
  function evalLocal(q, a, sc, mineBtn) {
    goodFresh(q, a);
    const lf = localFix(a.text), saved = !!a.goodSaved, good = a.good != null ? a.good : lf.fixed;
    const d = diffHtml(a.text, lf.fixed), changed = lf.edits.length > 0;
    // Màn trả lời đã hiện chỗ Loomi sửa; ở đây chỉ còn câu bạn nói (một dòng) và ô Câu đúng
    let h = `<div class="card tight col" style="gap:4px"><div class="row"><span class="xs muted grow" style="font-weight:700">BẠN NÓI${changed ? ` · ${lf.edits.length} CHỖ CHƯA ĐÚNG` : ""}</span>${mineBtn}</div><div class="fixline" style="border:0;padding:0"><div style="font-size:17px">${changed ? d.a : esc(a.text)}</div></div></div>`;
    const miss = [...new Set(lf.missing)];
    if (miss.length) h += `<div class="card tight col" style="gap:8px"><div class="xs" style="font-weight:700;color:var(--vap)">CÒN TỪ TIẾNG VIỆT LOOMI CHƯA BIẾT</div>
      ${miss.map((m, k) => `<div class="row" style="gap:8px"><span class="small grow">«${esc(m)}» tiếng Anh là…</span><input class="fi" style="max-width:140px" id="vm${k}" data-vi="${esc(m)}" placeholder="vd: lollipop"><button class="sbtn" data-act="vmsave" data-k="${k}" data-u="${sc.u}">Lưu</button></div>`).join("")}</div>`;
    h += `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">CÂU ĐÚNG${saved ? " · ĐÃ LƯU" : " · SỬA NẾU CẦN"}</div>
      <textarea class="fi big" id="lgood" data-u="${sc.u}" rows="3" placeholder="Viết hoặc nói câu đúng của bạn">${esc(good)}</textarea>
      ${recUI(`q${q.id}:dung`, { u: sc.u, into: "#lgood", field: "good", replace: true, label: "Hoặc nói cả câu đúng", again: "Nói lại cả câu đúng", hint: "Chữ nói ra thay vào ô" })}
      <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn primary" style="flex:1" data-act="goodsave" data-u="${sc.u}">${ic("check", 16, 2.6)} Lưu</button><button class="sbtn" data-act="cleargood" data-u="${sc.u}">${ic("x", 14)}Xóa hết</button></div></div>`;
    if (saved) {
      const runs = diffRuns(String(a.text).split(/\s+/), good.split(/\s+/)).filter((r) => r.bad.length || r.good.length);
      const dd = diffHtml(a.text, good);
      h += `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">${runs.length ? `SO VỚI CÂU BẠN NÓI · ${runs.length} CHỖ SỬA` : "CÂU CỦA BẠN ĐÃ ĐÚNG"}</div>
        <div style="font-size:18px;font-weight:700">${dd.b}</div>
        ${runs.length ? `<div class="col" style="gap:6px">${runs.slice(0, 6).map((r) => { const rule = lf.edits.find((e) => { const fw = String(e.from).split(/\s+/).map(normW), tw = String(e.to).split(/\s+/).map(normW); return r.bad.every((w) => fw.includes(normW(w))) && r.good.every((w) => tw.includes(normW(w))) && (r.bad.length + r.good.length) > 0; }); const why = rule ? rule.why : r.bad.length && r.bad.every((w) => VI_RE.test(w)) ? "Đổi tiếng Việt sang tiếng Anh." : editWhy(r.bad, r.good); return `<div class="small">${r.bad.length ? `<s>${esc(r.bad.join(" "))}</s> ` : ""}→ <b>${esc(r.good.join(" ") || "(bỏ)")}</b>: ${whyHtml(why)}</div>`; }).join("")}</div>` : ""}</div>`;
      h += `<div class="lab" style="margin-top:4px">Nói lại câu đúng</div>` + recUI(`q${q.id}:sua`, { target: good, step: "noi-lai-cau-sua", id: q.id, label: "Bấm rồi nói lại câu đúng", hint: "Máy so với câu đúng, chỉ ra từ chưa rõ; lần nói này cho điểm Rõ" });
    }
    const ns = nearSample(q, saved ? good : lf.fixed);
    if (ns) h += `<div class="card col" style="gap:6px"><div class="row"><span class="xs muted grow" style="font-weight:700">CÂU MẪU GẦN Ý BẠN NHẤT</span><button class="mplay" data-act="saytxt" data-txt="${esc(ns.en)}" aria-label="Nghe">${ic("vol", 17)}</button></div><div style="font-size:17px;font-weight:700">${esc(ns.en)}</div>${S.settings.vi && ns.vi ? `<div class="small muted">${esc(ns.vi)}</div>` : ""}</div>`;
    return h;
  }
  async function runAiFix(u) {
    const L = S.cur, a = ansOf(u), sc = L.screens.find((s) => s.k === "answer" && s.u === u), q = qOf(sc.q);
    a.aiBusy = true; a.aiErr = null; a.aiFor = a.text; save(); render();
    const token = (a.tok = Date.now());
    try {
      const r = await claude(pxPrompt(q, a.text, L.words, a.spoken, patsFor(q)), SCHEMA_PX);
      if (a.tok !== token) return;
      a.ai = { fixed: r.fixed || "", why: r.why || [], short: r.short || "", long: r.long || "", keywords: r.keywords || [], used_words: r.used_words || [], new_words: r.new_words || [], heard_wrong: a.spoken ? (r.heard_wrong || []) : [], used_groups: (r.used_groups || []).filter((g) => patsFor(q).some((p) => p.g === g)) };
      notePatUse(L, a.ai.used_groups);
      answerScore(q, a);
      if (a.ai.heard_wrong.length) pmNote("tu-tra-loi", q.id, a.text.split(/\s+/).filter(Boolean).length, a.ai.heard_wrong.map((x) => x.meant));
    } catch (e) { if (a.tok !== token) return; a.aiErr = e.message; }
    a.aiBusy = false; save(); if (curScreen() && curScreen().u === u) render();
  }
  async function runAiViet() {
    const L = S.cur, a = ansOf("v");
    a.aiBusy = true; a.aiErr = null; save(); render();
    const token = (a.tok = Date.now());
    try {
      const r = await claude(`Đề viết: "${L.prompt[0]}"\nTừ cũ nên dùng: ${L.words.join(", ")}\nBài của người học:\n${a.text}\n\nSửa từng câu theo quy tắc.`, SCHEMA_VIET, 6000);
      if (a.tok !== token) return;
      a.ai = { sentences: r.sentences || [], used_words: r.used_words || [], repeat_error: r.repeat_error || "" };
    } catch (e) { if (a.tok !== token) return; a.aiErr = e.message; }
    a.aiBusy = false; save(); render();
  }

  /* ================= 🏠 Hôm nay ================= */
  const WD = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const activeDays = () => [...new Set(S.log.map((e) => e[0]).concat(Object.values(S.steps).filter(Boolean)))].sort().reverse();
  function streak() {
    const set = new Set(activeDays());
    let d = today(), n = 0;
    if (!set.has(d)) d = addDays(d, -1);
    while (set.has(d)) { n++; d = addDays(d, -1); }
    return n;
  }
  function viewToday() {
    const t = today(), dt = new Date();
    const set = new Set(activeDays());
    const st = streak();
    const first = !S.log.length && !Object.keys(S.steps).length;
    const days = Array.from({ length: 7 }, (_, k) => addDays(t, k - 6)).map((d) => `<span class="${set.has(d) ? "on" : ""}">${WD[new Date(d + "T00:00:00").getDay()]}</span>`).join("");
    const stepsDone = D.demos.reduce((n, c) => n + doneCount(c), 0);
    const qDone = Object.keys(S.srs).filter((k) => k.startsWith("q:")).length;
    const ach = [
      stepsDone ? `Nói được ${stepsDone} bước demo` : "Mở đầu buổi demo đang chờ bạn",
      `Thuộc ${WORDS.filter(mastered).length} từ trong sổ lỗi`,
      qDone ? `Trả lời được ${qDone} câu hỏi` : "Lượt Phản xạ đầu tiên: 4 câu dễ cùng chủ đề",
    ];
    const newDone = S.nap.filter((n) => NAPDONE.has(n.id) && !S.seenDone.includes(n.id)).length;
    const planMode = !(S.cur && !S.cur.done && S.cur.type !== "q1") && nextType() === "px" && QA.length;
    let h = planMode ? head() + `<div class="row" style="justify-content:space-between;align-items:baseline"><h1 class="h2">Hôm nay học gì</h1><span class="small muted">Lượt #${Math.floor(luotCount()) + 1} · Giai đoạn ${stageOf(luotCount())}</span></div>` : head() + `<div><div class="muted" style="font-weight:500">${WD[dt.getDay()] === "CN" ? "Chủ nhật" : "Thứ " + ["", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy"][dt.getDay()]}, ${fmtDay(t).slice(0, 5)} · ${first ? "Chào bạn" : "Chào mừng quay lại"}</div>
      <div class="streak"><span class="n">${st}</span><span class="t">ngày học<br>liền nhau</span></div></div>
      <div class="days">${days}</div>
      <div class="card ach" style="padding:4px 16px"><div class="lab" style="padding-top:10px">${first ? "Bắt đầu từ đây" : "Những buổi trước bạn đã"}</div>${ach.map((x) => `<div class="it">${ic("check", 18, 2.6)}<span>${esc(x)}</span></div>`).join("")}</div>`;
    if (!S.seenNew && !S.log.length) { S.seenNew = newKey(); save(); }
    if (S.seenNew !== newKey()) h += `<button class="banner" data-go="tiendo/moi">${ic("bell", 18)}<span class="grow small">Loomi có bản mới (${verText(newKey()).replace("Phiên bản ", "")}): ${WHATS_NEW[0].items.length} thay đổi</span><b class="small">Xem</b></button>`;
    if (newDone) h += `<button class="banner" data-act="seedone">${ic("bell", 18)}<span class="grow small">${newDone} mục bạn nạp đã thành bài</span><b class="small">Học ngay</b></button>`;
    const unsent = hasGH() ? [] : [...new Set(S.log.map((e) => e[0]))].filter((d) => d < today() && !S.sumSent[d] && !claudeWrote(d) && S.log.some((e) => e[0] === d && e[2] === "l"));
    if (unsent.length) h += `<button class="banner" data-go="tiendo/ngay/${unsent[unsent.length - 1]}">${ic("chat", 18)}<span class="grow small">${unsent.length > 1 ? `${unsent.length} ngày chưa gửi tóm tắt` : `Ngày ${fmtDay(unsent[0]).slice(0, 5)} chưa gửi tóm tắt`} cho Claude</span><b class="small">Gửi</b></button>`;
    if (S.log.length && (!S.backupAt || daysSince(S.backupAt) >= 7)) h += `<button class="banner" data-go="tiendo/caidat">${ic("settings", 18)}<span class="grow small">Nên sao lưu tiến độ: ${S.backupAt ? `lần cuối ${fmtDay(S.backupAt)}` : "chưa sao lưu lần nào"}</span><b class="small">Sao lưu</b></button>`;
    if (S.cur && !S.cur.done && S.cur.type !== "q1") {
      const T = TYPES[S.cur.type];
      h += `<div class="hero"><div class="row" style="justify-content:space-between"><span class="k">Đang học dở · lượt #${S.cur.num}</span><button class="sw" data-act="ldrop">Bỏ lượt này</button></div>
        <div class="t">${esc(T.name)}</div><div class="s">${S.cur.topic ? `Chủ đề: ${esc(S.cur.topic.name)} · ` : ""}Đang ở màn ${S.cur.i + 1}/${S.cur.screens.length}</div>
        ${S.cur.v2 ? "" : `<div class="s" style="margin-top:6px">Lượt này soạn theo bản cũ (bắt đầu ${esc(fmtDay(String(S.cur.started || "").slice(0, 10)).slice(0, 5))}), chưa có ① Từ → ② Mẫu câu theo chủ đề.</div>`}
        <button class="go" data-go="luot">Học tiếp ${ic("arrow", 20, 2.4)}</button>
        ${S.cur.v2 ? "" : `<button class="go" style="margin-top:8px" data-act="lnew">Bỏ, học lượt mới ${ic("arrow", 20, 2.4)}</button>`}</div>`;
    } else if (["px", "demo", "nghe", "viet"].includes(nextType()) && QA.length) {
      h += heroPlan(nextType());
    } else {
      const nt = nextType(), T = TYPES[nt];
      h += `<div class="hero"><div class="row" style="justify-content:space-between"><span class="k">Bài hôm nay · ${T.min} phút</span><button class="sw" data-act="sheet">Đổi bài</button></div>
        <div class="t">${esc(T.name)}</div><div class="s">Lượt #${Math.floor(luotCount()) + 1} · giai đoạn ${stageOf(luotCount())}</div>
        <button class="go" data-act="lstart" data-t="${nt}">Bắt đầu ${ic("arrow", 20, 2.4)}</button></div>`;
    }
    h += `<button class="link" style="align-self:center" data-act="gopen">Cách dùng Loomi</button>`;
    return h;
  }
  function openSheet() {
    closeSheet();
    const nt = nextType();
    const el = document.createElement("div");
    el.id = "sheetwrap";
    el.innerHTML = `<div class="dim" data-act="sheetclose"></div><div class="sheet" role="dialog" aria-label="Đổi bài"><span class="grab"></span>
      <div class="h3" style="font-size:22px;margin-top:4px">Đổi bài</div><div class="small muted" style="margin-top:-6px">Loại bạn bỏ qua sẽ quay lại ở lượt sau, không mất chỗ trong vòng.</div>
      ${["px", "demo", "nghe", "viet", "ngan"].map((k) => { const T = TYPES[k]; return `<button class="opt ${k === nt ? "on" : ""}" data-act="lstart" data-t="${k}"><span class="iconbox">${ic(T.icon, 19)}</span><span class="grow"><b>${esc(T.name)}</b><span class="d">${esc(T.need)}${k === nt ? " · kế tiếp trong vòng" : ""}</span></span>${k === nt ? `<span class="acc">${ic("check", 18, 2.6)}</span>` : ""}</button>`; }).join("")}</div>`;
    document.body.appendChild(el);
  }
  function closeSheet() { const el = $("#sheetwrap"); if (el) el.remove(); }

  /* ================= 📚 Học thêm ================= */
  let libQ = "";
  function viewLibrary() {
    const stepsAll = D.demos.reduce((n, c) => n + c.steps.length, 0);
    const stepsDone = D.demos.reduce((n, c) => n + doneCount(c), 0);
    const cnt = { vap: 0, hoc: 0, on: 0, cho: 0 };
    WORDS.forEach((w) => { cnt[wordSt(w)]++; });
    const qSeen = QA.filter((q) => S.srs["q:" + q.id]).length;
    const chips = [];
    if (S.last) { const c = DEMOS.find((x) => x.id === S.last.cid); if (c) chips.push([`them/demo/${c.id}/${S.last.i}`, `Demo ${String(c.order).padStart(2, "0")} · bước ${S.last.i + 1}`]); }
    if (S.lastQ) { const lq = QA.find((q) => q.id === S.lastQ); chips.push([`them/hoi/${S.lastQ}`, lq && lq.set === "s2" ? `IELTS câu ${lq.n}` : `Câu hỏi ${S.lastQ}`]); }
    if (S.lastRead) chips.push([`them/doc/${S.lastRead}`, "Bài đang đọc"]);
    const tiles = [["them/demo", "screen", "Kịch bản demo", `Đã luyện ${stepsAll ? Math.round((stepsDone / stepsAll) * 100) : 0}%`, stepsAll ? (stepsDone / stepsAll) * 100 : 0],
      ["them/hoi", "chat", "Câu hỏi giao tiếp", `${qSeen}/${QA.length} câu`, QA.length ? (qSeen / QA.length) * 100 : 0],
      ["them/doc", "pen", "Nhật ký", `${JOURNAL.length} bài song ngữ`, null], ["them/doc", "read", "Bài đọc", `${READS.length} bài`, null]];
    const done = S.nap.filter((n) => NAPDONE.has(n.id)).length + napTemp().length;
    return `${head()}<div><h1 class="h1">Học thêm</h1><div class="sub">Ngoài bài hôm nay, muốn học gì thì mở ở đây.</div></div>
      <label class="row card tight" style="padding:0 14px;min-height:46px">${ic("search", 18)}<input id="libq" type="search" value="${esc(libQ)}" placeholder="Tìm một từ, một câu, một bước demo" style="border:0;outline:0;background:transparent;font-size:15px;flex:1;min-height:44px"></label>
      <div id="libres">${libResults()}</div>
      ${chips.length ? `<div class="wrap"><span class="small muted" style="font-weight:600">Học tiếp</span>${chips.map(([g, t], k) => `<button class="chip ${k ? "" : "on"}" data-go="${g}">${esc(t)}</button>`).join("")}</div>` : ""}
      <button class="card" style="text-align:left;width:100%" data-go="them/tu"><div class="row" style="justify-content:space-between"><span class="h3">Từ của tôi</span><span class="small muted row" style="gap:2px">${WORDS.length} từ ${ic("chev", 16)}</span></div>
        <div style="display:flex;height:10px;border-radius:10px;overflow:hidden;gap:3px;margin-top:10px"><div style="flex:${cnt.vap || 0.01};background:var(--vap-s)"></div><div style="flex:${cnt.hoc + cnt.cho || 0.01};background:var(--hoc-s)"></div><div style="flex:${cnt.on || 0.01};background:var(--on-s)"></div></div>
        <div class="row small muted" style="gap:14px;margin-top:10px"><span><b style="color:var(--vap);font-size:15px">${cnt.vap}</b> đang vấp</span><span><b style="color:var(--hoc);font-size:15px">${cnt.hoc + cnt.cho}</b> đang học</span><span><b style="color:var(--on);font-size:15px">${cnt.on}</b> đã ổn</span></div></button>
      <div class="g2">${tiles.map(([g, i, t, m, p], k) => `<button class="card" style="text-align:left;padding:14px;border-radius:20px" data-go="${g}"><span class="iconbox t${k % 3}">${ic(i, 19)}</span><div style="font-size:16px;font-weight:800;line-height:1.2;margin-top:8px">${t}</div><div class="small muted" style="margin-top:2px">${m}</div>${p != null ? `<div class="bar"><i style="width:${p}%"></i></div>` : ""}</button>`).join("")}</div>
      <button class="btn ${isDark() ? "soft" : ""}" style="${isDark() ? "" : "background:var(--text);color:var(--bg)"};justify-content:space-between" data-go="them/danap"><span>Bài từ những gì bạn đã nạp</span>${pill("hoc", `${done} mục`)}</button>`;
  }
  function libResults() {
    const q = libQ.trim().toLowerCase();
    if (q.length < 2) return "";
    const out = [];
    WORDS.filter((w) => w.term.toLowerCase().includes(q)).slice(0, 4).forEach((w) => out.push([`them/tu/${encodeURIComponent(w.term)}`, "puzzle", w.term, "Từ của tôi"]));
    QA.filter((x) => x.en.toLowerCase().includes(q) || x.levels.some((l) => plain(l.en).toLowerCase().includes(q))).slice(0, 4).forEach((x) => out.push([`them/hoi/${x.id}`, "chat", x.en, x.set === "s2" ? `IELTS Part 1 · câu ${x.n}` : `Câu hỏi ${x.n || x.id}`]));
    DEMOS.forEach((c) => c.steps.forEach((st, i) => { if (out.length < 12 && (st.title.toLowerCase().includes(q) || st.en.some((t) => plain(t).toLowerCase().includes(q)))) out.push([`them/demo/${c.id}/${i}`, "screen", shortTitle(st.title).replace(/`/g, ""), c.title]); }));
    if (!out.length) return `<div class="small muted" style="padding:0 4px">Không thấy "${esc(libQ)}".</div>`;
    return `<div class="card list">${out.map(([g, i, t, m]) => `<button class="li" data-go="${g}"><span class="iconbox">${ic(i, 18)}</span><span class="grow"><b style="display:block">${esc(t)}</b><span class="small muted">${esc(m)}</span></span>${ic("chev", 18)}</button>`).join("")}</div>`;
  }

  /* ---------- Từ của tôi (Q23) ---------- */
  let wordFilter = "all";
  function viewWords() {
    const cnt = { vap: 0, hoc: 0, on: 0 };
    WORDS.forEach((w) => { const s = wordSt(w); cnt[s === "cho" ? "hoc" : s]++; });
    const f = { all: () => true, vap: (w) => wordSt(w) === "vap", hoc: (w) => ["hoc", "cho"].includes(wordSt(w)), on: (w) => wordSt(w) === "on" }[wordFilter];
    const ws = wordsByNeed().filter(f);
    return subHead("Học thêm", "them", "Từ của tôi", "Từ vấp lên đầu. Chạm vào từ để luyện.") +
      `<div class="seg">${[["all", `Tất cả ${WORDS.length}`], ["vap", `Vấp ${cnt.vap}`], ["hoc", `Học ${cnt.hoc}`], ["on", `Ổn ${cnt.on}`]].map(([k, t]) => `<button class="${wordFilter === k ? "on" : ""}" data-act="wfilter" data-k="${k}">${t}</button>`).join("")}</div>
      <div class="card list">${ws.map((w) => { const s = wordSt(w); return `<div class="li"><button class="grow" style="border:0;background:transparent;text-align:left;padding:0" data-go="them/tu/${encodeURIComponent(w.term)}"><div style="font-size:17px;font-weight:800">${esc(w.term)}</div><div class="small muted">${esc(w.easy)}${w.ipa ? ` · ${esc(w.ipa)}` : ""}</div></button>${pill(s, s === "vap" ? `Vấp · sai ${errCount(w)}` : ST_LABEL[s])}<button class="mplay" data-act="sayword" data-t="${esc(w.term)}" aria-label="Nghe">${ic("vol", 17)}</button></div>`; }).join("") || `<div class="li small muted">Chưa có từ nào ở mục này.</div>`}</div>
      ${FIXES.length ? `<button class="card tight row" style="width:100%;text-align:left" data-go="them/cau"><span class="iconbox t1">${ic("repeat", 19)}</span><span class="grow"><b>Câu cần sửa</b><span class="small muted" style="display:block">${FIXES.length} câu đã nói sai · ${PHRASES.length} câu ngắn dùng lại được</span></span>${ic("chev", 18)}</button>` : ""}` + dukKet(["hw:", "hf:"], "Đúc kết hôm nay · Từ của tôi");
  }
  function viewWord(term) {
    const w = WORDS.find((x) => x.term === term);
    if (!w) return viewWords();
    const s = wordSt(w);
    return subHead("Từ của tôi", "them/tu") + `<div class="card col center" style="align-items:center;gap:6px;padding:20px 16px">${pill(s, s === "vap" ? `Vấp · sai ${errCount(w)} lần` : ST_LABEL[s])}
        <div class="bigword" style="font-size:38px;margin-top:4px">${esc(w.term)}</div><div class="muted">${esc(w.easy)}${w.ipa ? ` · ${ipaHtml(w.ipa)}` : ""}</div>${w.ipa ? `<div class="xs muted">Chạm phiên âm để xem cách đọc âm khó</div>` : ""}
        <div class="row" style="margin-top:8px"><button class="play lg" data-act="sayword" data-t="${esc(w.term)}" aria-label="Nghe">${ic("play", 22, 1)}</button>${speedSeg()}</div></div>
      <div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">CÂU MẪU</div><div class="row" style="align-items:flex-start"><button class="mplay" data-act="saytxt" data-txt="${esc(plain(w.example))}" aria-label="Nghe">${ic("vol", 17)}</button><div style="font-weight:600">${md(w.example)}</div></div>
        <div class="small muted">Lưu ý: ${md(w.tip)}${w.stress ? ` · Nhấn: ${esc(w.stress)}` : ""}</div></div>
      ${recUI("hw:" + w.term, { target: `${w.term}. ${plain(w.example)}`, step: "the-tu", id: w.term, label: "Bấm rồi đọc từ, sau đó đọc câu mẫu", hint: "Máy so với từ và câu mẫu, tô đỏ chỗ chưa nghe rõ" })}
      <div class="h3">Nói to từ này, bạn thấy sao?</div>${sugLine("hw:" + w.term, ["Vấp", "Tạm ổn", "Trôi chảy"])}` + gradesHtml([["Vấp", "Gặp lại ngày mai", "vap", 0], ["Tạm ổn", "Sau vài ngày", "hoc", 1], ["Trôi chảy", "Giãn lịch", "on", 2]], "wcard", `data-t="${esc(w.term)}"`);
  }
  function viewFixes() {
    return subHead("Từ của tôi", "them/tu", "Câu cần sửa", "Câu đã nói sai trong các buổi trước") + FIXES.map((f, fi) => `<div class="card col" style="gap:8px">
        <div class="xs muted" style="font-weight:700">${esc(f.code)} · ${esc(fmtDay(f.session))}</div><b>${esc(f.title)}</b>
        <div class="small"><span class="pill vap">Đã nói</span> ${md(f.said)}</div>
        ${f.better.map((b, bi) => `<div class="row" style="align-items:flex-start"><button class="mplay" data-act="sayfix" data-f="${fi}" data-b="${bi}" aria-label="Nghe">${ic("vol", 17)}</button><div style="font-weight:600">${md(b)}</div></div>${recUI(`hf:${fi}:${bi}`, { target: plain(b), step: "cau-sua", id: f.code, label: "Bấm rồi nói câu đúng", hint: "Máy so với câu đúng, tô đỏ chỗ chưa nghe rõ" })}`).join("")}
        ${f.alt.map((a) => `<div class="small muted">Hoặc: ${md(a)}</div>`).join("")}
        ${f.why.length ? `<ul class="small muted" style="margin:0;padding-left:18px">${f.why.map((x) => `<li>${md(x)}</li>`).join("")}</ul>` : ""}</div>`).join("") +
      (PHRASES.length ? `<div class="lab">Câu ngắn dùng lại được</div><div class="card list">${PHRASES.map((p, pi) => `<div class="li"><button class="mplay" data-act="sayphrase" data-k="${pi}" aria-label="Nghe">${ic("vol", 17)}</button><span class="grow"><b style="display:block">${md(p.en)}</b><span class="small muted">${esc(p.vi)}</span></span></div>`).join("")}</div>` : "");
  }

  /* ---------- Nói gì ở chặng này (đề xuất ghi-am-o-hoc-them, Phần D) ----------
     Chức năng chung: chặng nào có mục "## … Chặng X (…)" trong một file phụ lục là tự có thẻ (build.py → D.demoKit).
     Lịch ôn (chỉ thêm khóa): từ khóa k:<chặng>:<từ> (từ đã có trong sổ lỗi thì dùng w:<từ>) · câu khách hỏi kq:<chặng>:<câu> · câu dẫn dắt kp:<câu> · cứu cánh kr:<câu>.
     Ghi âm: hk:<chặng>:<loại>:<số> (+ ":tl" tự trả lời, ":dai" bản Mở rộng). */
  const KIT = D.demoKit || { phrases: [], rescue: [], chang: {} };
  const KIND_KIT = { ph: "Câu dẫn dắt", kw: "Từ khóa", qa: "Khách hay hỏi", rs: "Câu cứu cánh" };
  const kitOf = (cid) => { const c = DEMOS.find((x) => x.id === cid); return c && c.order ? KIT.chang[String(c.order)] || null : null; };
  function kitItems(cid, kind) { const k = kitOf(cid) || { words: [], qa: [] }; return kind === "ph" ? KIT.phrases : kind === "rs" ? KIT.rescue : kind === "kw" ? k.words : k.qa; }
  function kitKey(cid, kind, it) {
    if (kind === "kw") { const w = WORDS.find((x) => x.term.toLowerCase() === it.en.toLowerCase()); return w ? "w:" + w.term : `k:${cid}:${it.en}`; }
    return kind === "qa" ? `kq:${cid}:${it.q}` : kind === "ph" ? `kp:${it.en}` : `kr:${it.en}`;
  }
  const ST_ORDER = { vap: 0, cho: 1, hoc: 2, on: 3 };
  const kitTodo = (cid, kind) => { const xs = kitItems(cid, kind); const i = xs.findIndex((it) => stOf(kitKey(cid, kind, it)) !== "on"); return Math.max(0, i); };
  const kitPick = (cid, kind, n) => kitItems(cid, kind).map((it, i) => [i, ST_ORDER[stOf(kitKey(cid, kind, it))]]).sort((a, b) => a[1] - b[1] || a[0] - b[0]).slice(0, n).map(([i]) => i);
  const kitPill = (cid, kind, it) => { const st = stOf(kitKey(cid, kind, it)); return st === "cho" ? "" : pill(st, ST_LABEL[st]); };
  function kitRow(cid, kind, it, n) {
    if (kind === "kw") return `<div class="li"><button class="mplay" data-act="sayword" data-t="${esc(it.en)}" aria-label="Nghe">${ic("vol", 17)}</button><button class="grow nlink" style="padding:0" data-go="them/demo/${cid}/kit/kw/${n}"><span><b style="display:block;font-size:16px">${esc(it.en)}</b><span class="xs muted">${esc(it.qr)}${it.ipa ? " · " + esc(it.ipa) : ""} · ${esc(it.vi)}</span></span></button>${kitPill(cid, kind, it)}</div>`;
    if (kind === "qa") return `<div class="li"><button class="mplay" data-act="saytxt" data-txt="${esc(it.q)}" aria-label="Nghe câu hỏi">${ic("vol", 17)}</button><button class="grow nlink" style="padding:0" data-go="them/demo/${cid}/kit/qa/${n}"><span><b style="display:block;font-weight:600">${esc(it.q)}</b>${it.qvi ? `<span class="xs muted">${esc(it.qvi)}</span>` : ""}${it.warn ? `<span class="xs" style="display:block;color:var(--vap)">⚠️ ${esc(it.warn)}</span>` : ""}</span></button>${kitPill(cid, kind, it)}</div>`;
    return `<div class="li"><button class="mplay" data-act="saytxt" data-txt="${esc(it.en)}" aria-label="Nghe">${ic("vol", 17)}</button><button class="grow nlink" style="padding:0" data-go="them/demo/${cid}/kit/${kind}/${n}"><span><b style="display:block;font-weight:600">${esc(it.en)}</b><span class="xs muted">${it.sit ? esc(it.sit) + " · " : ""}${esc(it.vi)}</span></span></button>${kitPill(cid, kind, it)}</div>`;
  }
  function viewKit(cid) {
    const c = DEMOS.find((x) => x.id === cid), k = kitOf(cid);
    if (!c) return viewDemoHome();
    const head = subHead(`Chặng ${c.order}`, `them/demo/${cid}`, "Nói gì ở chặng này", `${esc(c.title)} · nghe, rồi bấm Luyện nói để đọc từng mục có ghi âm`);
    if (!k) return head + `<div class="card small muted">Chặng này chưa có phụ lục từ khóa và câu khách hỏi. Khi phụ lục được duyệt và thêm vào, thẻ sẽ tự hiện.</div>`;
    const sec = (kind, items) => items.length ? `<div class="row" style="justify-content:space-between;align-items:center;margin-top:4px"><div class="lab">${KIND_KIT[kind]} · ${items.length}</div><button class="sbtn" data-go="them/demo/${cid}/kit/${kind}/${kitTodo(cid, kind)}">${ic("mic", 14)} Luyện nói</button></div>
      <div class="card list">${items.map((it, n) => kitRow(cid, kind, it, n)).join("")}</div>` : "";
    return head + sec("ph", KIT.phrases) + sec("kw", k.words) + sec("qa", k.qa) + sec("rs", KIT.rescue) + dukKet([`hk:${cid}:`], "Đúc kết hôm nay · Nói gì ở chặng này");
  }
  // Câu khách hỏi: tự trả lời trước (ghi âm, không chấm), rồi mới xem mẫu ⚡ / 🌱 / 🛟 và nói theo mẫu (có chấm)
  function qaBody(cid, n, rk) {
    const it = kitItems(cid, "qa")[n], show = ansOf("kshow:" + rk).on;
    let h = `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">KHÁCH HỎI</div>
      <div class="row" style="align-items:flex-start"><button class="play" data-act="saytxt" data-txt="${esc(it.q)}" aria-label="Nghe câu hỏi">${ic("play", 15, 1)}</button><div><div style="font-size:19px;font-weight:700;line-height:1.35">${esc(it.q)}</div>${it.qvi ? `<div class="small muted">${esc(it.qvi)}</div>` : ""}</div></div></div>
      ${recUI(rk + ":tl", { label: "Bấm rồi tự trả lời trước", hint: "Nói bằng vốn của bạn, chưa cần đúng. Loomi giữ lần cuối để bạn nghe lại" })}`;
    if (!show) return h + `<button class="btn soft" data-act="kshow" data-k="${esc(rk)}">${ic("eye", 18)} Xem câu trả lời mẫu</button>`;
    const say = (t) => `<button class="mplay" data-act="saytxt" data-txt="${esc(t)}" aria-label="Nghe">${ic("vol", 16)}</button>`;
    h += `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">⚡ TRẢ LỜI NGẮN</div><div class="row" style="align-items:flex-start">${say(it.en)}<div style="font-weight:600">${esc(it.en)}</div></div>
      ${it.long ? `<div class="xs muted" style="font-weight:700;margin-top:4px">🌱 MỞ RỘNG</div><div class="row" style="align-items:flex-start">${say(it.long)}<div>${esc(it.long)}</div></div>` : ""}
      ${it.rescue ? `<div class="xs muted" style="font-weight:700;margin-top:4px">🛟 CỨU CÁNH</div><div class="row" style="align-items:flex-start">${say(it.rescue)}<div>${esc(it.rescue)}</div></div>` : ""}
      ${it.qr ? qrHtml(it.qr) : ""}${it.vi ? `<div class="small muted">${esc(it.vi)}</div>` : ""}
      ${it.warn ? `<div class="small" style="color:var(--vap)">⚠️ ${esc(it.warn)}</div>` : ""}</div>
      ${recUI(rk, { target: it.en, step: "khach-hoi", id: it.q.slice(0, 48), label: "Bấm rồi nói bản Ngắn" })}
      ${it.long ? recUI(rk + ":dai", { target: it.long, step: "khach-hoi", id: it.q.slice(0, 48) + " (mở rộng)", label: "Bấm rồi nói bản Mở rộng" }) : ""}`;
    return h;
  }
  function viewKitItem(cid, kind, n) {
    const items = kitItems(cid, kind);
    if (!items.length || !KIND_KIT[kind]) return viewKit(cid);
    n = Math.max(0, Math.min(items.length - 1, n | 0));
    const it = items[n], rk = `hk:${cid}:${kind}:${n}`, NM = ["Vấp", "Tạm ổn", "Trôi chảy"];
    let body = "";
    if (kind === "kw") body = `<div class="card col center" style="align-items:center;gap:6px;padding:20px 16px">${kitPill(cid, kind, it)}<div class="bigword" style="font-size:34px">${esc(it.en)}</div>
        <div class="muted">${esc(it.qr)}${it.ipa ? ` · ${ipaHtml(it.ipa)}` : ""}</div><div class="small">${esc(it.vi)}</div>
        <div class="row" style="margin-top:8px"><button class="play lg" data-act="sayword" data-t="${esc(it.en)}" aria-label="Nghe">${ic("play", 22, 1)}</button>${speedSeg()}</div></div>
      ${recUI(rk, { target: it.en, step: "tu-khoa", id: it.en, label: "Bấm rồi đọc từ này" })}`;
    else if (kind === "qa") body = qaBody(cid, n, rk);
    else body = `<div class="card col" style="gap:8px">${it.sit ? `<div class="xs muted" style="font-weight:700">${esc(it.sit).toUpperCase()}</div>` : ""}
        <div class="row" style="align-items:flex-start"><button class="play" data-act="saytxt" data-txt="${esc(it.en)}" aria-label="Nghe">${ic("play", 15, 1)}</button><div style="font-size:19px;font-weight:700;line-height:1.35">${esc(it.en)}</div></div>
        <div class="small muted">${esc(it.vi)}</div><div class="row" style="gap:8px">${speedSeg()}</div></div>
      ${recUI(rk, { target: it.en, step: kind === "ph" ? "cau-dan-dat" : "cuu-canh", id: it.en.slice(0, 48), label: "Bấm rồi nói câu này" })}`;
    const canGrade = kind !== "qa" || ansOf("kshow:" + rk).on;
    return subHead("Nói gì ở chặng này", `them/demo/${cid}/kit`, `${KIND_KIT[kind]} ${n + 1}/${items.length}`, "") + body +
      (canGrade ? `<div class="h3">Bạn nói thế nào?</div>${sugLine(rk, NM)}` + gradesHtml([["Vấp", "Gặp lại ngày mai", "vap", 0], ["Tạm ổn", "Sau vài ngày", "hoc", 1], ["Trôi chảy", "Giãn lịch", "on", 2]], "kitgrade", `data-cid="${cid}" data-kind="${kind}" data-n="${n}"`) : "") +
      `<div class="row" style="gap:8px"><button class="btn soft" style="width:56px;flex-shrink:0" data-go="them/demo/${cid}/kit/${kind}/${n - 1}" ${n === 0 ? "disabled" : ""} aria-label="Mục trước">${ic("back", 20, 2.4)}</button>
        <button class="btn ghost" data-go="them/demo/${cid}/kit/${kind}/${n + 1 < items.length ? n + 1 : "xong"}">${n + 1 < items.length ? "Mục sau, chưa chấm" : "Xem đúc kết"} ${ic("arrow", 18, 2.4)}</button></div>`;
  }
  function viewKitDone(cid, kind) {
    const dk = dukKet([`hk:${cid}:${kind}:`], `Đúc kết · ${KIND_KIT[kind] || ""}`);
    return subHead("Nói gì ở chặng này", `them/demo/${cid}/kit`, `Xong ${KIND_KIT[kind] || ""}`, "") + (dk || `<div class="card small muted">Hôm nay chưa ghi âm mục nào ở phần này. Bấm micro ở từng mục để Loomi nghe và đúc kết.</div>`) +
      `<div style="display:grid;gap:8px"><button class="btn primary" data-go="them/demo/${cid}/kit">Về Nói gì ở chặng này</button><button class="btn soft" data-go="them/demo/${cid}/kit/${kind}/0">Luyện lại từ đầu</button></div>`;
  }

  /* ---------- Đúc kết nhỏ (Phần E2): Đã làm · Cần sửa · Lượt sau Loomi sẽ. Tính từ điểm (ans.sc) và từ lệch (ans.pm) ---------- */
  const STOPW = new Set("a an the to of and or is are am be in on at for it its we you i me my our your this that with so can do does did not no yes as by from then there here they he she his her them us".split(" "));
  const pronOk = (w) => w.length >= 3 && !STOPW.has(w.toLowerCase()) && /^[a-z][a-z'-]*$/i.test(w);
  function dukKet(prefixes, title, L) {
    const c = L || ctx(), all = c.ans.sc || {}, pml = (c.ans.pm || {}).list || {};
    const es = Object.entries(all).filter(([k]) => prefixes.some((p) => k.startsWith(p)));
    if (!es.length) return "";
    const n = es.reduce((a, [, x]) => a + x.n, 0), avg = Math.round((es.reduce((a, [, x]) => a + x.last, 0) / es.length) * 10) / 10;
    const up = es.filter(([, x]) => x.n > 1 && x.last > x.first).length;
    const low = es.filter(([, x]) => x.last < PASS).sort((a, b) => a[1].last - b[1].last).slice(0, 3);
    const miss = [...new Set(es.flatMap(([k]) => (pml[k] || {}).miss || []).map((w) => w.toLowerCase()))].slice(0, 6);
    const inBook = (w) => WORDS.some((x) => x.term.toLowerCase() === w);
    const nm = (x) => `${KLAB[x.kind] || x.kind}${x.id ? ` · ${x.id}` : ""}`;
    const next = [], known = miss.filter(inBook).slice(0, 3), pron = miss.filter((w) => !inBook(w) && pronOk(w)).slice(0, 3);
    if (known.length) next.push(`Ôn ${known.map((w) => `<b>${esc(w)}</b>`).join(", ")} từ ngày mai (từ trong sổ lỗi)`);
    if (pron.length) next.push(`Cho bạn đọc lại ${pron.map((w) => `<b>${esc(w)}</b>`).join(", ")} ở đầu lượt sau`);
    low.forEach(([, x]) => next.push(`${esc(nm(x))}: gặp lại ${x.last < 5 ? "ngày mai" : "sau vài ngày"}`));
    if (!next.length) next.push("Các chỗ này đã đạt: Loomi giãn lịch, gặp lại sau vài ngày");
    return `<div class="card col" style="gap:10px"><div class="xs muted" style="font-weight:700">${esc(title).toUpperCase()}</div>
      <div class="small"><b>Đã làm:</b> nói ${n} lần ở ${es.length} chỗ · điểm trung bình ${f10(avg)}/10${up ? ` · ${up} chỗ khá hơn lần đầu` : ""}</div>
      <div class="small"><b>Cần sửa:</b> ${low.length ? low.map(([, x]) => `${esc(nm(x))} (${x.last}/10)`).join(" · ") : miss.length ? "vài từ máy chưa nghe rõ" : "không có, máy nghe ra hết"}
        ${miss.length ? `<div class="wrap" style="margin-top:6px">${miss.map((w) => `<button class="pill vap" data-act="pmword" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>` : ""}</div>
      <div class="small"><b>Lượt sau Loomi sẽ:</b><ul style="margin:4px 0 0;padding-left:18px">${next.slice(0, 4).map((x) => `<li>${x}</li>`).join("")}</ul></div></div>`;
  }

  /* ---------- Kịch bản demo (Q24) ---------- */
  function viewDemoHome() {
    const op = DEMOS[0];
    const opOk = op.steps.length && S.steps[stepKey("c0", 0)];
    return subHead("Học thêm", "them", "Kịch bản demo", `${D.demos.length} chặng. Lượt Demo đi theo thứ tự này.`) +
      `<button class="card tight row" style="width:100%;text-align:left" data-go="them/demo/c0/0"><span class="iconbox t2">${ic("screen", 19)}</span><span class="grow"><b style="display:block">Mở đầu buổi demo</b><span class="small muted">30 giây</span></span>${pill(opOk ? "on" : "cho", opOk ? "Đã luyện" : "Chưa học")}</button>
      <div class="card list">${D.demos.map((c) => { const dn = doneCount(c), pct = c.steps.length ? Math.round((dn / c.steps.length) * 100) : 0;
        return `<button class="li" data-go="them/demo/${c.id}"><span class="num">${String(c.order).padStart(2, "0")}</span><span class="grow" style="padding:6px 0"><span class="row" style="justify-content:space-between;gap:8px"><b style="font-size:16px">${esc(c.title)}</b>${dn && dn < c.steps.length ? pill("hoc", "Đang luyện") : dn ? pill("on", "Xong") : ""}</span>
          <span class="small muted">${c.steps.length} bước · ${c.minutes} phút · luyện ${pct}%</span><div class="bar"><i style="width:${pct}%"></i></div></span>${ic("chev", 18)}</button>`; }).join("")}</div>`;
  }
  function stepSt(cid, i) { const s = stOf(`s:${cid}:${i}`); return S.steps[stepKey(cid, i)] && s === "cho" ? "hoc" : s; }
  function viewChapter(cid) {
    const c = DEMOS.find((x) => x.id === cid);
    if (!c) return viewDemoHome();
    const cnt = { on: 0, hoc: 0, vap: 0, cho: 0 };
    c.steps.forEach((_, i) => { cnt[stepSt(cid, i)]++; });
    const nextI = c.steps.findIndex((_, i) => !S.steps[stepKey(cid, i)]);
    return subHead("Kịch bản demo", "them/demo", `${c.order ? `Chặng ${c.order} · ` : ""}${esc(c.title)}`, `${c.steps.length} bước · chạm một bước để xem câu nói`) +
      (kitOf(cid) ? `<button class="card tight row" style="width:100%;text-align:left" data-go="them/demo/${cid}/kit"><span class="iconbox t1">${ic("bulb", 19)}</span><span class="grow"><b style="display:block">Nói gì ở chặng này</b><span class="small muted">${KIT.phrases.length} câu dẫn dắt · ${kitOf(cid).words.length} từ khóa · ${kitOf(cid).qa.length} câu khách hỏi · ${KIT.rescue.length} câu cứu cánh</span></span>${ic("chev", 18)}</button>` : "") +
      `<div class="wrap">${cnt.on ? pill("on", `${cnt.on} đã ổn`) : ""}${cnt.hoc ? pill("hoc", `${cnt.hoc} đang học`) : ""}${cnt.vap ? pill("vap", `${cnt.vap} vấp`) : ""}${cnt.cho ? pill("cho", `${cnt.cho} chưa học`) : ""}</div>
      <div class="card list">${c.steps.map((st, i) => { const s = stepSt(cid, i); return `<button class="li" data-go="them/demo/${cid}/${i}"><span class="small muted" style="min-width:36px;font-weight:800">${esc(stepNo(st.title) || i + 1)}</span><span class="grow" style="font-weight:600">${md(shortTitle(st.title))}</span>${pill(s, ST_LABEL[s])}</button>`; }).join("")}</div>
      <div style="display:grid;gap:8px"><button class="btn primary" data-go="them/demo/${cid}/${Math.max(0, nextI)}">${nextI < 0 ? "Luyện lại từ đầu" : `Luyện tiếp từ bước ${esc(stepNo(c.steps[nextI].title) || nextI + 1)}`} ${ic("arrow", 19, 2.4)}</button>
      <button class="btn soft" data-act="dry" data-cid="${cid}" data-i="0">${ic("repeat", 18)} Chạy thử cả chặng</button></div>` + dukKet([`hs:${cid}:`, `hk:${cid}:`], "Đúc kết hôm nay ở chặng này");
  }
  function viewStep(cid, i) {
    const c = DEMOS.find((x) => x.id === cid);
    if (!c) return viewDemoHome();
    i = Math.max(0, Math.min(c.steps.length - 1, i | 0));
    S.last = { cid, i }; save();
    const st = c.steps[i];
    const done = !!S.steps[stepKey(cid, i)];
    const last = i === c.steps.length - 1;
    return subHead(c.order ? `Chặng ${c.order}` : "Kịch bản demo", cid === "c0" ? "them/demo" : `them/demo/${cid}`) +
      `<div><div class="lab">Bước ${i + 1}/${c.steps.length}</div><h1 class="h2" style="margin-top:4px">${md(shortTitle(st.title))}</h1></div>
      ${st.action ? `<div class="card tight row" style="align-items:flex-start"><span class="iconbox t2">${ic("screen", 19)}</span><div><div class="xs muted" style="font-weight:700">THAO TÁC TRÊN MÀN HÌNH</div><div class="small">${md(st.action)}</div></div></div>` : ""}
      <div class="row" style="flex-wrap:wrap;gap:8px">${speedSeg()}<button class="sbtn" data-act="saystepv" data-cid="${cid}" data-i="${i}">${ic("play", 14, 1)} Nghe cả bước</button><button class="sbtn" data-act="dry" data-cid="${cid}" data-i="${i}">${ic("repeat", 15)} Chạy thử</button></div>
      <div class="card" style="padding:4px 16px 12px">${st.en.map((t, k) => `<div class="sline" data-li="${k}"><button class="play" data-act="saylinev" data-cid="${cid}" data-i="${i}" data-k="${k}" aria-label="Nghe">${ic("play", 15, 1)}</button><div class="en">${md(t)}</div></div>${recUI(`hs:${cid}:${i}:${k}`, { target: plain(t), step: "buoc-demo", id: `bước ${stepNo(st.title) || i + 1}${st.en.length > 1 ? ` câu ${k + 1}` : ""}`, label: `Bấm rồi nói câu ${st.en.length > 1 ? k + 1 : "này"}`, hint: "Máy so với câu mẫu, tô đỏ chỗ chưa nghe rõ" })}`).join("")}
        ${st.quickRead ? `<div class="small muted" style="padding:10px 0;border-top:1px solid var(--line)">Đọc nhanh: ${md(st.quickRead)}</div>` : ""}</div>
      ${st.vi && st.vi.length ? `<button class="link" data-act="vi">${S.settings.vi ? "Ẩn" : "Hiện"} nghĩa tiếng Việt</button>${S.settings.vi ? `<div class="card tight small muted">${st.vi.map((p) => md(p)).join("<br>")}</div>` : ""}` : ""}
      <div class="h3">Bước này bạn nói thế nào?${done ? ` <span class="small muted" style="font-weight:500">· đã luyện</span>` : ""}</div>${sugMany(`hs:${cid}:${i}:`, ["Vấp", "Tạm ổn", "Trôi chảy"])}` +
      gradesHtml([["Vấp", "Gặp lại ngày mai", "vap", 0], ["Tạm ổn", "Sau vài ngày", "hoc", 1], ["Trôi chảy", last ? "Giãn lịch" : "Sang bước sau", "on", 2]], "stepgrade", `data-cid="${cid}" data-i="${i}"`) +
      `<div class="row" style="gap:8px"><button class="btn soft" style="width:56px;flex-shrink:0" data-go="them/demo/${cid}/${i - 1}" ${i === 0 ? "disabled" : ""} aria-label="Bước trước">${ic("back", 20, 2.4)}</button>
        ${last ? "" : `<button class="btn ghost" data-go="them/demo/${cid}/${i + 1}">Bước sau, chưa chấm ${ic("arrow", 18, 2.4)}</button>`}</div>`;
  }

  /* ---------- Dry-run: chạy thử cả chặng ---------- */
  let dry = null;
  function openDry(cid, startStep) {
    const c = DEMOS.find((x) => x.id === cid);
    const lines = [];
    let html = "";
    c.steps.forEach((st, si) => {
      html += `<div class="sh">${esc(stepNo(st.title) || si + 1)}. ${md(shortTitle(st.title))}</div>`;
      st.en.forEach((t) => { html += `<button class="dl" data-li="${lines.length}">${md(t)}</button>`; lines.push({ text: t, si }); });
      if (st.vi && st.vi.length) html += `<div class="dv vi-dry" ${S.settings.vi ? "" : "hidden"}>${st.vi.map((p) => md(p)).join("<br>")}</div>`;
    });
    const el = document.createElement("div");
    el.className = "dry";
    el.innerHTML = `<div class="dtop"><button class="sqbtn" data-act="closedry" aria-label="Đóng">${ic("x", 18, 2.2)}</button><div class="grow"><div class="lab">Chạy thử · nói to</div><b>${esc(c.title)}</b></div><div class="dtimer" id="drytimer">0:00 / ${c.minutes}:00</div></div>
      <div class="scroll" id="dryscroll"><div class="pad"></div>${html}<div class="pad"></div></div>
      <div class="ctrl"><div class="row" style="justify-content:center;gap:8px"><button class="sbtn" data-act="dryvi">Nghĩa tiếng Việt</button>${speedSeg()}</div>
        <div class="main"><button class="mplay" style="width:48px;height:48px;border-radius:50%" data-act="dryprev" aria-label="Câu trước">${ic("back", 20, 2.4)}</button><button class="play lg" data-act="dryplay" id="dryplay" aria-label="Phát">${ic("play", 24, 1)}</button><button class="mplay" style="width:48px;height:48px;border-radius:50%;transform:scaleX(-1)" data-act="drynext" aria-label="Câu sau">${ic("back", 20, 2.4)}</button></div>
        <div class="small muted center">Phát = nghe mẫu tự chạy · mũi tên = tự nói xong thì sang câu · chạm một câu để nhảy tới</div></div>`;
    document.body.appendChild(el);
    document.body.classList.add("hide-tabs");
    const startLine = Math.max(0, lines.findIndex((l) => l.si === (startStep | 0)));
    dry = { c, lines, el, cur: -1, playing: false, t0: Date.now(), timer: null };
    dry.timer = setInterval(() => {
      if (!dry) return;
      const s = Math.floor((Date.now() - dry.t0) / 1000), t = $("#drytimer");
      t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} / ${dry.c.minutes}:00`;
      t.classList.toggle("over", s > dry.c.minutes * 60);
    }, 500);
    setDryCur(startLine, true);
  }
  function setDryCur(i, instant) {
    if (!dry) return;
    i = Math.max(0, Math.min(dry.lines.length - 1, i));
    const prev = dry.el.querySelector(".dl.cur"); if (prev) prev.classList.remove("cur");
    const node = dry.el.querySelector(`.dl[data-li="${i}"]`); node.classList.add("cur");
    const box = dry.el.querySelector(".scroll");
    box.scrollTo({ top: node.offsetTop - box.offsetTop - box.clientHeight / 2 + node.offsetHeight / 2, behavior: instant ? "auto" : "smooth" });
    dry.cur = i;
  }
  function dryPlayFrom(i) {
    if (!dry) return;
    if (i >= dry.lines.length) { dryStop(); toast("Xong cả chặng"); return; }
    setDryCur(i);
    speak(dry.lines[i].text, { onend: () => { if (dry && dry.playing) setTimeout(() => dry && dry.playing && dryPlayFrom(dry.cur + 1), 350); } });
  }
  function dryStop() { if (!dry) return; dry.playing = false; stopSpeak(); }
  function closeDry() { if (!dry) return; stopSpeak(); clearInterval(dry.timer); dry.el.remove(); dry = null; document.body.classList.remove("hide-tabs"); }

  /* ---------- Câu hỏi giao tiếp (Q25) ---------- */
  let qaSeg = "set";
  function viewQA() {
    let body = "";
    if (qaSeg === "set" || qaSeg === "s2") {
      let part = "";
      body = `<div class="card list">` + QA.filter((q) => (q.set || "s1") === (qaSeg === "s2" ? "s2" : "s1")).map((q) => {
        const s = stOf("q:" + q.id);
        const hd = q.part !== part ? (part = q.part, `<div class="li lab" style="min-height:40px">${esc(q.part)}</div>`) : "";
        return hd + `<button class="li" data-go="them/hoi/${q.id}"><span class="small muted" style="min-width:24px;font-weight:800">${q.n || q.id}</span><span class="grow" style="font-weight:600">${esc(q.en)}</span>${pill(s, ST_LABEL[s])}</button>`;
      }).join("") + `</div>` + (qaSeg === "s2" && CUES.length ? `<div class="lab">Đề nói dài · Part 2–3 · để sau (khi tới B1)</div><div class="card list">${CUES.map((c) => `<button class="li" data-go="them/hoi/c${c.id}"><span class="num">${c.id}</span><span class="grow"><b style="display:block">${esc(c.title)}</b><span class="small muted">Đề nói 1–2 phút · ${c.qs.length} câu thảo luận</span></span>${ic("chev", 18)}</button>`).join("")}</div>` : "");
    } else {
      body = `<div class="card list">${TOPICS.map((t) => `<button class="li" data-go="them/hoi/t${t.id}"><span class="num">${t.id}</span><span class="grow"><b style="display:block">${esc(t.title)}</b><span class="small muted">${t.questions.length} câu hỏi · ${t.hints.length} gợi ý</span></span>${ic("chev", 18)}</button>`).join("")}</div>`;
    }
    return subHead("Học thêm", "them", "Câu hỏi giao tiếp", "Câu hỏi về bạn và công việc") +
      `<div class="seg"><button class="${qaSeg === "set" ? "on" : ""}" data-act="qaseg" data-k="set">Set-01 · ${QA.filter((q) => (q.set || "s1") === "s1").length} câu</button>${QA.some((q) => q.set === "s2") ? `<button class="${qaSeg === "s2" ? "on" : ""}" data-act="qaseg" data-k="s2">IELTS · ${QA.filter((q) => q.set === "s2").length} câu</button>` : ""}<button class="${qaSeg === "top" ? "on" : ""}" data-act="qaseg" data-k="top">${TOPICS.length} chủ đề</button></div>` + body;
  }
  function viewQuestion(id) {
    const q = QA.find((x) => x.id === +id);
    if (!q) return viewQA();
    S.lastQ = q.id; save();
    if (q.set === "s2") qaSeg = "s2"; else if (qaSeg === "s2") qaSeg = "set";
    const tags = { g: ["on", "Ngắn"], y: ["hoc", "Vừa"], b: ["smoke", "Mở rộng"] };
    return subHead("Câu hỏi giao tiếp", "them/hoi") +
      `<div class="row" style="align-items:flex-start"><button class="play" style="width:44px;height:44px" data-act="sayq" data-q="${q.id}" aria-label="Nghe câu hỏi">${ic("play", 17, 1)}</button><div><div style="font-size:20px;font-weight:700;line-height:1.3">${esc(q.en)}</div>${S.settings.vi ? `<div class="small muted">${esc(q.vi)}</div>` : ""}</div></div>
      <div class="row" style="gap:8px">${speedSeg()}<button class="sbtn" data-act="vi">${S.settings.vi ? "Ẩn" : "Hiện"} tiếng Việt</button></div>
      <div class="card" style="padding:2px 16px">${q.levels.map((l, k) => `<div class="fixline"><div class="row">${pill(...tags[l.k])}<span class="small muted grow">${esc(l.label)}</span><button class="mplay" data-act="saytxt" data-txt="${esc(plain(l.en))}" aria-label="Nghe">${ic("vol", 17)}</button></div>
        <div style="font-size:15px;font-weight:600;margin-top:4px">${md(l.en)}</div>${S.settings.vi && l.vi ? `<div class="small muted">${esc(l.vi)}</div>` : ""}</div>`).join("")}</div>
      <div class="card tight"><div class="xs muted" style="font-weight:700">HỎI LẠI ĐỂ NÓI TIẾP</div><div class="row" style="margin-top:4px"><span class="grow" style="font-weight:600">${md(q.follow)}</span><button class="mplay" data-act="saytxt" data-txt="${esc(plain(q.follow))}" aria-label="Nghe">${ic("vol", 17)}</button></div></div>
      ${q.quickRead ? `<div class="small muted">Đọc nhanh: ${md(q.quickRead)}</div>` : ""}
      ${(q.terms || []).length ? `<div class="card tight"><div class="xs muted" style="font-weight:700">💼 TỪ NGÀNH</div>${q.terms.map((t) => `<div class="row" style="margin-top:4px"><span class="grow"><b>${esc(t.en)}</b> <span class="small muted">${esc(t.vi)}</span></span><button class="mplay" data-act="saytxt" data-txt="${esc(t.en)}" aria-label="Nghe">${ic("vol", 17)}</button></div>`).join("")}</div>` : ""}
      <button class="btn primary" data-act="lstart" data-t="q1" data-q="${q.id}">Tự trả lời câu này ${ic("mic", 19, 2.4)}</button>`;
  }
  function viewCue(id) {
    const c = CUES.find((x) => x.id === +id);
    if (!c) return viewQA();
    qaSeg = "s2";
    const row = (q) => `<div class="li"><button class="mplay" data-act="saytxt" data-txt="${esc(q)}" aria-label="Nghe">${ic("vol", 17)}</button><span class="grow" style="font-weight:600">${esc(q)}</span></div>`;
    return subHead("Câu hỏi giao tiếp", "them/hoi", esc(c.title), "IELTS Part 2–3 · chỉ xem đề, chưa vào bài học") +
      `<div class="card tight"><div class="xs muted" style="font-weight:700">PART 2 · NÓI 1–2 PHÚT</div><div class="row" style="align-items:flex-start;margin-top:4px"><button class="mplay" data-act="saytxt" data-txt="${esc(c.task)}" aria-label="Nghe">${ic("vol", 17)}</button><span style="font-weight:600">${esc(c.task)}</span></div>${c.say.length ? `<div class="small muted" style="margin-top:6px">You should say: ${c.say.map(esc).join(" · ")}</div>` : ""}</div>
      ${c.qs.length ? `<div class="lab">Part 3 · Câu hỏi thảo luận</div><div class="card list">${c.qs.map(row).join("")}</div>` : ""}
      <div class="small muted">Part 2–3 cần khoảng B1. Tới lúc đó, Loomi có bài trả lời vừa sức cho các đề này.</div>`;
  }
  function viewTopic(id) {
    const t = TOPICS.find((x) => x.id === +id);
    if (!t) return viewQA();
    return subHead("Câu hỏi giao tiếp", "them/hoi", esc(t.title), `${t.questions.length} câu hỏi`) +
      `<div class="card list">${t.questions.map((q) => `<div class="li"><button class="mplay" data-act="saytxt" data-txt="${esc(q)}" aria-label="Nghe">${ic("vol", 17)}</button><span class="grow" style="font-weight:600">${esc(q)}</span></div>`).join("")}</div>
      <div class="lab">Gợi ý trả lời</div><div class="card list">${t.hints.map((h) => `<div class="li"><span class="grow"><b style="display:block">${esc(h.en)}</b><span class="small muted">${esc(h.vi)}</span></span></div>`).join("")}</div>
      ${t.example ? `<div class="card tight"><div class="xs muted" style="font-weight:700">VÍ DỤ</div><div class="row" style="align-items:flex-start;margin-top:4px"><button class="mplay" data-act="saytxt" data-txt="${esc(t.example)}" aria-label="Nghe">${ic("vol", 17)}</button><span>${esc(t.example)}</span></div></div>` : ""}`;
  }

  /* ---------- Nhật ký & Bài đọc (Q26) ---------- */
  let docSeg = "j";
  function viewDocs() {
    const readN = (id) => S.log.filter((e) => e[2] === "o" && e[3] === id).length;
    const jl = JOURNAL.slice().reverse().map((j) => { const n = readN("j/" + j.id); return `<button class="li" data-go="them/doc/j/${j.id}"><span class="iconbox t1">${ic("pen", 19)}</span><span class="grow" style="padding:6px 0"><b style="display:block">Nhật ký ${String(j.n).padStart(2, "0")}${j.source === "nap" ? " · từ Nạp" : ""}</b><span class="small muted">${esc(j.date)} · ${esc(j.title)}</span></span>${pill(n ? (n >= 3 ? "on" : "hoc") : "cho", n ? `Đọc ${n} lần` : "Chưa đọc")}</button>`; }).join("");
    const rl = READS.map((r) => { const n = readN("r/" + r.id); return `<button class="li" data-go="them/doc/r/${r.id}"><span class="iconbox t2">${ic("read", 19)}</span><span class="grow" style="padding:6px 0"><b style="display:block">${esc(r.title)}</b><span class="small muted">Bài đọc · ${r.sections.length} đoạn</span></span>${pill(n ? "hoc" : "cho", n ? `Đọc ${n} lần` : "Chưa đọc")}</button>`; }).join("");
    return subHead("Học thêm", "them", "Nhật ký &amp; Bài đọc", "Đọc theo câu, nghe giọng mẫu") +
      `<div class="seg"><button class="${docSeg === "j" ? "on" : ""}" data-act="docseg" data-k="j">Nhật ký</button><button class="${docSeg === "r" ? "on" : ""}" data-act="docseg" data-k="r">Bài đọc</button></div>
      <div class="card list">${(docSeg === "j" ? jl : rl) || `<div class="li small muted">Chưa có bài.</div>`}</div>`;
  }
  let readCur = 0;
  function viewReader(kind, id) {
    const isJ = kind === "j";
    const doc = isJ ? JOURNAL.find((x) => x.id === id) : READS.find((x) => x.id === id);
    if (!doc) return viewDocs();
    S.lastRead = `${kind}/${id}`; save();
    const lines = isJ ? doc.paras.map((p) => ({ en: p.en, vi: "", qr: p.quickRead })) : doc.sections.map((s) => ({ en: s.en, vi: s.vi, qr: s.quickRead, t: s.title }));
    readCur = Math.min(readCur, lines.length - 1);
    return subHead(isJ ? "Nhật ký" : "Bài đọc", "them/doc", esc(isJ ? doc.title : doc.title), isJ ? `Nhật ký ${doc.n} · ${esc(doc.date)}` : `${lines.length} đoạn`) +
      `<div class="row" style="justify-content:space-between">${speedSeg()}<button class="sbtn" data-act="vi">${S.settings.vi ? "Ẩn" : "Hiện"} tiếng Việt</button></div>
      ${isJ && S.settings.vi ? `<div class="card tight small muted">${doc.vi.map(esc).join("<br><br>")}</div>` : ""}
      <div class="card" style="padding:8px 6px">${lines.map((l, k) => `<div class="rline ${k === readCur ? "cur" : ""}" data-act="rdpick" data-k="${k}">${l.t ? `<div class="xs muted" style="font-weight:700">${esc(l.t)}</div>` : ""}<div class="en">${md(l.en)}</div>${S.settings.vi && l.vi ? `<div class="vi">${md(l.vi)}</div>` : ""}${k === readCur && l.qr ? `<div class="vi">Đọc nhanh: ${md(l.qr)}</div>` : ""}</div>`).join("")}</div>
      <div class="row" style="justify-content:center;gap:12px"><button class="mplay" style="width:48px;height:48px;border-radius:50%" data-act="rdprev" aria-label="Đoạn trước">${ic("back", 20, 2.4)}</button>
        <button class="play lg" data-act="rdplay" data-n="${lines.length}" aria-label="Nghe đoạn này">${ic("play", 24, 1)}</button>
        <button class="mplay" style="width:48px;height:48px;border-radius:50%;transform:scaleX(-1)" data-act="rdnext" data-n="${lines.length}" aria-label="Đoạn sau">${ic("back", 20, 2.4)}</button></div>
      <div class="small muted center">Đoạn ${readCur + 1}/${lines.length} · nghe rồi đọc to theo</div>`;
  }
  const readerLines = () => { const [, , kind, id] = ["", "", ...route.parts.slice(1)]; const doc = kind === "j" ? JOURNAL.find((x) => x.id === id) : READS.find((x) => x.id === id); return doc ? (kind === "j" ? doc.paras : doc.sections).map((x) => x.en) : []; };

  function viewNapDone() {
    const done = S.nap.filter((n) => NAPDONE.has(n.id));
    const nj = JOURNAL.filter((j) => j.source === "nap");
    return subHead("Học thêm", "them", "Bài từ những gì bạn đã nạp", "Đã duyệt và xen vào các lượt học") +
      (nj.length ? `<div class="lab">Nhật ký đã thành bài</div><div class="card list">${nj.map((j) => `<button class="li" data-go="them/doc/j/${j.id}"><span class="iconbox t1">${ic("pen", 19)}</span><span class="grow"><b>${esc(j.title)}</b></span>${ic("chev", 18)}</button>`).join("")}</div>` : "") +
      (napTemp().length ? `<div class="lab">Duyệt trong app · bản tạm</div><div class="card list">${napTemp().map((x) => `<div class="li"><button class="mplay" data-act="saytxt" data-txt="${esc(x.en)}" aria-label="Nghe">${ic("vol", 17)}</button><span class="grow"><b style="display:block">${esc(x.en)}</b><span class="small muted">${esc(x.vi)} · ${x.ready ? (S.srs[x.key] ? ST_LABEL[stOf(x.key)] : "vào lượt kế tiếp") : esc(xepText(x.xep))}</span></span></div>`).join("")}</div>` : "") +
      `<div class="card list">${done.map((n) => { const ty = napType(n.type); return `<div class="li"><span class="iconbox">${ic(ty.i, 19)}</span><span class="grow"><b style="display:block">${esc(n.topic || ty.t)}</b><span class="small muted">${esc(ty.t)} · nạp ${fmtDay(n.t.slice(0, 10))}</span></span>${pill("on", "Đã thành bài")}</div>`; }).join("") || `<div class="li small muted">Chưa có mục nào thành bài. Nạp ở menu Nạp bài, gửi cho Claude, duyệt xong sẽ hiện ở đây.</div>`}</div>`;
  }

  /* ================= ➕ Nạp bài ================= */
  const NAP_TYPES = [
    { k: "noisai", i: "mic", short: "Câu nói sai", t: "Câu nói sai / bí từ", ph: "Vd: Hôm nay demo không biết nói \"hoàn tiền một phần\". Mình đã nói: \"we return some money\"." },
    { k: "muonhoc", i: "bulb", short: "Muốn học", t: "Ý muốn học", ph: "Vd: Muốn học cách xin dời lịch họp." },
    { k: "chu", i: "clip", short: "Dán chữ", t: "Chữ dán vào", ph: "Dán đoạn hội thoại, list từ, ghi chú sau buổi họp / demo thật…" },
    { k: "link", i: "link", short: "Link", t: "Link", ph: "Dán link video YouTube hoặc bài viết, ghi thêm muốn học phần nào." },
    { k: "anh", i: "image", short: "Ảnh", t: "Ảnh chụp", ph: "Ảnh có gì, muốn học phần nào." },
    { k: "nhatky", i: "pen", short: "Nhật ký", t: "Nhật ký", ph: "Viết ý gốc tiếng Việt về hôm nay / tuần này. Claude sẽ làm bản song ngữ." },
  ];
  const napType = (k) => NAP_TYPES.find((x) => x.k === k) || NAP_TYPES[2];
  const fmtTime = (iso) => { const [d, tm] = iso.split("T"); return `${fmtDay(d).slice(0, 5)} ${tm.slice(0, 5)}`; };
  function napSt(n) {
    if (NAPDONE.has(n.id)) return ["on", "Đã thành bài"];
    if (evalJob && evalJob.state === "busy" && evalJob.id === n.id) return ["hoc", "Claude đang đánh giá"];
    const ev = S.napEval[n.id];
    if (ev && ev.result) return ev.exported ? ["hoc", "Chờ lưu vào kho"] : allDecided(ev) ? ["on", "Đã duyệt trong app"] : ["smoke", "Chờ bạn duyệt"];
    if (ghDraft.map[n.id] && ghDraft.map[n.id].da_duyet) return ["hoc", "Đã duyệt · chờ lên app"];
    if (ghDraft.map[n.id]) return ["smoke", "Có bản nháp"];
    if (n.gh) return ["hoc", "Đã tới repo"];
    return n.sent ? ["hoc", "Đã copy, chờ dán"] : ["cho", "Chờ gửi"];
  }
  function napText(items) {
    const out = [`# Loomi English · Nạp · ${fmtDay(today())} · ${items.length} mục`,
      "> Claude: xử lý theo quy trình Nạp. Khi duyệt xong vào hoc-english/nap/from-lessons_tu-buoi-hoc/, ghi dòng 'Mã mục nạp: <mã>' để app báo Đã thành bài."];
    items.forEach((n, k) => {
      const ty = napType(n.type);
      out.push("", `## ${k + 1}. ${ty.t}${n.topic ? ` — ${n.topic}` : ""}`, `- Mã: ${n.id}`, `- Lúc: ${fmtTime(n.t)}`);
      if (n.where) out.push(`- Nói ở đâu: ${n.where}`);
      if (n.imgFiles && n.imgFiles.length) out.push(`- Ảnh: ${n.imgFiles.join(", ")}`);
      else if (n.imgs) out.push(`- Ảnh: ${n.imgs} ảnh (chưa tới repo, gửi bằng "Gửi qua app khác")`);
      else if (n.photo) out.push("- Kèm ảnh: có, gửi riêng" + (n.via ? ` qua ${n.via}` : ""));
      out.push("", n.text || "(trống)");
      if (n.meant) out.push("", `Ý muốn nói: ${n.meant}`);
      if (n.note) out.push(`Ghi chú: ${n.note}`);
    });
    return out.join("\n");
  }

  /* ================= Ảnh nạp (Q27b): kho tạm IndexedDB, không vào localStorage hay file sao lưu =================
     "anh": ảnh cỡ gửi (cạnh dài ≤ 1600px), xóa sau khi gửi về repo. "nho": ảnh nhỏ xem trước (~200px), giữ trên máy. */
  const IMG_MAX = 5, IMG_SIDE = 1600, THUMB_SIDE = 200;
  let idbP = null;
  const idb = () => idbP || (idbP = new Promise((res, rej) => {
    const r = indexedDB.open("loomi-english-anh", 1);
    r.onupgradeneeded = () => { r.result.createObjectStore("anh"); r.result.createObjectStore("nho"); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const idbDo = (store, mode, fn) => idb().then((db) => new Promise((res, rej) => { const tx = db.transaction(store, mode), q = fn(tx.objectStore(store)); tx.oncomplete = () => res(q && q.result); tx.onerror = () => rej(tx.error); }));
  const idbGet = (store, k) => idbDo(store, "readonly", (o) => o.get(k)).catch(() => null);
  const idbSet = (store, k, v) => idbDo(store, "readwrite", (o) => o.put(v, k));
  const idbDel = (store, k) => idbDo(store, "readwrite", (o) => o.delete(k)).catch(() => {});
  function shrink(file, side, type) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => {
        const k = Math.min(1, side / Math.max(im.naturalWidth, im.naturalHeight));
        const c = document.createElement("canvas"); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        if (type === "url") res(c.toDataURL("image/jpeg", 0.7)); else c.toBlob((b) => (b ? res(b) : rej(new Error("Không đọc được ảnh"))), "image/jpeg", 0.82);
      };
      im.onerror = () => { URL.revokeObjectURL(url); rej(new Error("Không đọc được ảnh")); };
      im.src = url;
    });
  }
  const blobB64 = (b) => new Promise((res) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(",")[1]); r.readAsDataURL(b); });
  let napImgs = []; // ảnh của form đang mở: [{ blob, thumb }]
  function napImgsHtml() {
    return `${napImgs.map((x, k) => `<div class="thumb"><img src="${x.thumb}" alt="Ảnh ${k + 1}"><button data-act="napimgdel" data-k="${k}" aria-label="Xóa ảnh ${k + 1}">${ic("x", 14, 2.6)}</button></div>`).join("")}
      ${napImgs.length < IMG_MAX ? `<button class="thumb add" data-act="napimgpick" aria-label="Chọn ảnh">${ic("image", 22)}<span>${napImgs.length ? "Thêm" : "Chọn ảnh"}</span></button>` : ""}`;
  }
  const napImgsPaint = () => { const el = $("#napimgs"); if (el) el.innerHTML = napImgsHtml(); const c = $("#napimgcount"); if (c) c.textContent = `${napImgs.length}/${IMG_MAX} ảnh`; };
  async function napImgsAdd(files) {
    for (const f of [...files].slice(0, IMG_MAX - napImgs.length)) {
      try { napImgs.push({ blob: await shrink(f, IMG_SIDE), thumb: await shrink(f, THUMB_SIDE, "url") }); } catch (e) { toast(e.message); }
    }
    napImgsPaint();
  }
  // Ảnh nhỏ của một mục, vẽ vào chỗ trống sau khi đọc xong kho tạm
  function paintThumbs(id) {
    idbGet("nho", id).then((th) => { const el = $("#thumbs-" + id); if (el && th && th.length) el.innerHTML = th.map((u, k) => `<div class="thumb"><img src="${u}" alt="Ảnh ${k + 1}"></div>`).join(""); });
  }
  /* ---------- Claude đánh giá Nạp ngay trong app (co-che-duyet.md mục 2d) ---------- */
  const KHUNG = D.khung || { outputs: [], plan: [], quota: [], groups: [], stages: [] };
  const KHO = D.kho || [];
  const NAP_RULES = "Bạn là Claude, làm việc trong app dưới tên Loomi: phần chữ người học đọc (tom_tat, ly_do, goi_y_nap_tiep…) xưng là Loomi, gọi người học là bạn. Bạn giúp đánh giá nội dung người học nạp vào Loomi English. Người học: BA/Product người Việt, tiếng Anh A1–A2, mục tiêu A2+, học trên iPhone, giọng mẫu Anh–Mỹ. " +
    "Làm các bước sau với mục nạp được gửi kèm. " +
    "(2) Đọc nội dung, kể cả chữ trong ảnh gửi kèm (nếu có). Không có ảnh thì chỉ dựa vào mô tả của người học. " +
    "(3) Phân loại thành các mục học: từ · cụm · câu · hội thoại · mẹo ngữ pháp · cách học. " +
    "(4) Lọc trình độ. Quá khó nếu dính ít nhất một: từ trên B1 (trừ thuật ngữ công việc người học dùng hằng ngày, luôn giữ); câu trên 15 từ hoặc hơn một mệnh đề phụ; thuộc nhóm cụm câu chưa mở ở giai đoạn hiện tại; kỹ năng chưa tới (nghe tốc độ bản xứ, đoạn dài). Ưu tiên viết lại cho vừa sức; chỉ đề xuất để sau khi viết lại làm mất nghĩa. " +
    "(5) Chuẩn hóa: câu tiếng Anh sạch, giọng Mỹ; Đọc nhanh cho từ khó dạng 'word [phiên âm kiểu Việt]'; nghĩa tiếng Việt tách riêng; câu mẫu ngắn trong ngữ cảnh công việc của người học (demo phần mềm, họp, Slack). " +
    "(6) So với kho (danh mục gửi kèm: mã, chữ, loại, đầu ra, giai đoạn): mới / trùng / gần giống / liên quan, ghi mã kho liên quan. " +
    "(6b) Đánh giá lại từng mục: ① phục vụ đầu ra nào trong 7 đầu ra (không đầu ra nào thì đề xuất bỏ); ② xếp vào: ngay, giai đoạn sau (ghi giai đoạn và khoảng lượt), để sau, hoặc bỏ; ③ lấp chỗ trống nào trong chỉ tiêu kho; ④ không bao giờ đổi mục đã có trong kho, trùng thì chỉ đề xuất thêm biến thể; ⑤ kết hợp với dữ liệu đã có: gắn vào đơn vị có sẵn, dùng chung từ cũ đang vấp, nối theo nhóm cụm câu, đi sau mục nền. " +
    "Giới hạn: tối đa 5 từ mới mỗi lượt; nội dung nạp chiếm GĐ1 ≥ 30%, GĐ2 ≥ 50%, GĐ3–4 ≥ 70%. Không đề xuất lại mục người học đã bỏ. " +
    "Làm sạch mọi chữ trả về: tên khách, tên công ty khách, tên người thật → 'a client', 'my teammate'; link nội bộ, bản prod, localhost → 'the system'; bỏ tài khoản, mật khẩu, khóa, số điện thoại, email, địa chỉ; số tiền và dữ liệu khách thật → số ví dụ; chuyện cá nhân nhạy cảm → bỏ. Liệt kê từng thay đổi ở da_lam_sach. " +
    "Không bịa tính năng sản phẩm, khách hàng hay sự việc. Phần tiếng Việt viết ngắn, lời thường, không thuật ngữ kỹ thuật.";
  const S_STR = { type: "string" };
  const SCHEMA_NAP = { type: "object", additionalProperties: false, required: ["tom_tat", "danh_gia_lai", "muc", "da_lam_sach"],
    properties: {
      tom_tat: { type: "string", description: "1–2 câu tiếng Việt: kết quả này nghĩa là gì với người học" },
      danh_gia_lai: { type: "object", additionalProperties: false, required: ["dang_o", "phuc_vu", "lap_cho_trong", "khong_dung_muc_da_hoc", "ket_hop", "goi_y_nap_tiep"],
        properties: { dang_o: S_STR, phuc_vu: S_STR, lap_cho_trong: S_STR, khong_dung_muc_da_hoc: S_STR, ket_hop: S_STR, goi_y_nap_tiep: S_STR } },
      muc: { type: "array", items: { type: "object", additionalProperties: false,
        required: ["en", "doc_nhanh", "vi", "cau_mau", "loai", "so_voi_kho", "ma_kho", "dau_ra", "xep", "ket_hop", "de_xuat", "ly_do"],
        properties: {
          en: { type: "string", description: "Mục học đã chuẩn hóa và làm sạch" }, doc_nhanh: S_STR, vi: S_STR,
          cau_mau: { type: "string", description: "Câu mẫu ngắn trong ngữ cảnh công việc, rỗng nếu không cần" },
          loai: { type: "string", enum: ["từ", "cụm", "câu", "hội thoại", "mẹo ngữ pháp", "bài nghe", "bài đọc", "tin nhắn / bài viết", "cách học"] },
          so_voi_kho: { type: "string", enum: ["mới", "trùng", "gần giống", "liên quan"] },
          ma_kho: { type: "string", description: "Mã mục kho liên quan, rỗng nếu mới" },
          dau_ra: { type: "array", items: { type: "integer" }, description: "Số đầu ra 1–7" },
          xep: { type: "object", additionalProperties: false, required: ["kieu", "giai_doan", "tu_luot", "den_luot"],
            properties: { kieu: { type: "string", enum: ["ngay", "giai_doan_sau", "de_sau", "bo"] }, giai_doan: { type: "integer" }, tu_luot: { type: "integer" }, den_luot: { type: "integer" } } },
          ket_hop: S_STR,
          de_xuat: { type: "string", enum: ["giữ", "gộp", "viết lại", "để sau", "bỏ"] },
          ly_do: S_STR } } },
      da_lam_sach: { type: "array", items: { type: "object", additionalProperties: false, required: ["goc", "doi_thanh"], properties: { goc: S_STR, doi_thanh: S_STR } } },
    } };
  const XEP = { ngay: "Học ngay", giai_doan_sau: "Giai đoạn sau", de_sau: "Để sau", bo: "Bỏ" };
  const CHOICE = { giu: "Giữ", sua: "Sửa", desau: "Để sau", bo: "Bỏ" };
  const xepText = (x) => (x.kieu === "giai_doan_sau" ? `GĐ${x.giai_doan}, lượt ${x.tu_luot}–${x.den_luot}` : XEP[x.kieu] || x.kieu);
  const decOf = (ev, k) => (ev.dec && ev.dec[k]) || null;
  const effItem = (it, d) => ({ ...it, en: (d && d.en) || it.en, vi: (d && d.vi) || it.vi, xep: (d && d.xep) || it.xep });
  const allDecided = (ev) => !!(ev && ev.result && ev.result.muc.every((_, k) => decOf(ev, k)));
  function napPrompt(n) {
    const c = luotCount();
    const vap = WORDS.filter((w) => wordSt(w) === "vap").map((w) => w.term).slice(0, 12);
    const vapQ = Object.keys(S.srs).filter((k) => k.startsWith("q:") && stOf(k) === "vap").map((k) => qOf(+k.slice(2))).filter(Boolean).map((q) => q.en).slice(0, 6);
    const bo = Object.values(S.napEval).flatMap((ev) => (ev.result ? ev.result.muc.filter((_, k) => (decOf(ev, k) || {}).c === "bo").map((m) => m.en) : []));
    const ty = napType(n.type);
    return JSON.stringify({
      muc_nap: { loai: ty.t, chu_de: n.topic || "", noi_dung: n.text || "", y_muon_noi: n.meant || "", noi_o_dau: n.where || "", ghi_chu: n.note || "", co_anh: !!(n.photo || n.imgs), anh_gui_kem: n.aiImgs || 0 },
      vi_tri_hien_tai: { luot: c, giai_doan: stageOf(c), kiem_tra_gan_nhat: "chưa có kết quả trong app", tu_dang_vap: vap, cau_hoi_dang_vap: vapQ, muc_da_bo: bo },
      khung: KHUNG, danh_muc_kho: KHO,
    });
  }
  let evalJob = null, evalTick = null;
  const EVAL_STEPS = [[0, "Đọc nội dung"], [4, "Phân loại và lọc trình độ"], [10, "So với kho"], [18, "Đánh giá lại theo lộ trình của bạn"], [28, "Soạn đề xuất"]];
  function evalBar() {
    let el = $("#evalbar");
    if (!evalJob) { if (el) el.remove(); clearInterval(evalTick); evalTick = null; return; }
    if (!el) { el = document.createElement("div"); el.id = "evalbar"; el.className = "evalbar"; el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite"); document.body.appendChild(el); }
    const j = evalJob;
    if (j.state === "busy") {
      const sec = Math.floor((Date.now() - j.t0) / 1000);
      let k = 0; EVAL_STEPS.forEach(([t], i) => { if (sec >= t) k = i; });
      el.innerHTML = `<div class="row" style="gap:10px"><span class="dot"></span><div class="grow"><b>Claude đang đánh giá: ${esc(EVAL_STEPS[k][1])}…</b>
        <div class="xs muted">Bước ${k + 1}/5 · ${sec}s · Bạn chỉ cần đợi, không cần làm gì. Có thể rời màn hình này.</div>
        <div class="evsteps">${EVAL_STEPS.map((_, i) => `<i class="${i < k ? "done" : i === k ? "on" : ""}"></i>`).join("")}</div></div></div>`;
      if (!evalTick) evalTick = setInterval(evalBar, 1000);
    } else {
      clearInterval(evalTick); evalTick = null;
      el.innerHTML = j.state === "done"
        ? `<div class="row" style="gap:10px"><span class="acc">${ic("check", 20, 2.6)}</span><div class="grow"><b>Claude đánh giá xong</b><div class="xs muted">${esc(j.msg)}</div></div><button class="sbtn" data-act="evalopen" data-id="${j.id}">Xem &amp; duyệt</button><button class="link" data-act="evalclose" aria-label="Đóng">${ic("x", 16, 2.4)}</button></div>`
        : `<div class="row" style="gap:10px;align-items:flex-start"><span style="color:var(--vap)">${ic("bell", 20)}</span><div class="grow"><b>Chưa đánh giá được</b><div class="xs muted">${esc(j.msg)}. Mục vẫn được giữ trong hàng Nạp.</div>
          <div class="row" style="gap:8px;margin-top:8px"><button class="sbtn" data-act="evalrun" data-id="${j.id}">Thử lại</button><button class="sbtn" data-act="evalcopy" data-id="${j.id}">Copy cho Claude Code</button></div></div><button class="link" data-act="evalclose" aria-label="Đóng">${ic("x", 16, 2.4)}</button></div>`;
    }
  }
  async function runNapEval(id) {
    const n = S.nap.find((x) => x.id === id);
    if (!n || (evalJob && evalJob.state === "busy")) return;
    evalJob = { id, state: "busy", t0: Date.now() }; evalBar(); render();
    try {
      const blobs = n.imgs && !n.noImgAI ? (await idbGet("anh", id)) || [] : [];
      n.aiImgs = blobs.length;
      const user = blobs.length ? [...(await Promise.all(blobs.map(blobB64))).map((data) => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } })), { type: "text", text: napPrompt(n) }] : napPrompt(n);
      const r = await claude(user, SCHEMA_NAP, { system: NAP_RULES, maxTokens: 12000, effort: "medium", timeout: 150000 });
      if (!r || !Array.isArray(r.muc)) throw new Error("Claude trả về thiếu phần");
      S.napEval[id] = { at: new Date().toISOString(), model: aiCfg().model || MODELS[0][0], result: r, dec: {}, exported: null };
      logEvent("e", id, r.muc.length); save();
      const cnt = (k) => r.muc.filter((m) => m.xep.kieu === k).length;
      evalJob = { id, state: "done", msg: `${r.muc.length} mục: ${cnt("ngay")} học ngay, ${cnt("giai_doan_sau")} xếp sau, ${cnt("de_sau") + cnt("bo")} để sau hoặc bỏ` };
    } catch (e) { evalJob = { id, state: "err", msg: e.message }; }
    evalBar(); render();
  }
  // Mục đã duyệt trong app, tới lượt học: "ngay" hoặc tới khoảng lượt của "giai đoạn sau". Mới trước, rồi mục đến hạn ôn.
  function napTemp() {
    const out = [], c = luotCount() + 1, seen = new Set();
    // Mục đã vào kho (from-lessons_tu-buoi-hoc/, build.py) trước; mục duyệt trong app cùng chữ thì không lặp
    (D.napLessons || []).forEach((m) => { const key = "n:" + m.en; if (seen.has(key)) return; seen.add(key);
      out.push({ key, en: m.en, vi: m.vi, qr: m.qr, ipa: m.ipa || "", ex: m.ex, q: m.q, kind: m.kind, when: m.when, g: m.g, rule: m.rule, official: true, ready: c >= (m.from || 0), xep: { kieu: "ngay" } }); });
    Object.entries(S.napEval).forEach(([id, ev]) => {
      if (!ev.result) return;
      ev.result.muc.forEach((m, k) => {
        const d = decOf(ev, k);
        if (!d || !["giu", "sua"].includes(d.c)) return;
        const it = effItem(m, d);
        const ready = it.xep.kieu === "ngay" || (it.xep.kieu === "giai_doan_sau" && c >= (it.xep.tu_luot || 1e9));
        if (seen.has("n:" + it.en)) return;
        seen.add("n:" + it.en);
        out.push({ key: "n:" + it.en, en: it.en, vi: it.vi, qr: it.doc_nhanh, ex: it.cau_mau, napId: id, ready, xep: it.xep });
      });
    });
    return out;
  }
  /* Loại Cấu trúc câu / Ngữ pháp của mục nạp (đề xuất cot-loai-khi-nap, duyệt 2026-12-23).
     Cấu trúc câu: nghe ví dụ, rồi nói MỘT CÂU CỦA BẠN theo khung; máy kiểm phần cố định của khung có trong câu.
     Ngữ pháp: câu sai gạch, câu đúng, vì sao; nói câu đúng; mẹo có dòng Sai thì đã thành luật sửa câu ở màn Đánh giá. */
  function khungCheck(khung, said) {
    const fixed = String(khung).split(/_{2,}|\.\.\./).map((x) => x.split(/\s+/).map(normW).filter(Boolean)).filter((x) => x.length);
    const sw = String(said || "").split(/\s+/).map(normW);
    const has = (part) => sw.some((_, i) => part.every((w, k) => sw[i + k] === w));
    const miss = fixed.filter((part) => !has(part)).map((x) => x.join(" "));
    return { ok: !miss.length, miss };
  }
  function napCardKind(L, c, na) {
    const head = `<div class="center col" style="gap:4px;margin-top:8px"><div class="lab">${S.srs[c.key] ? "Ôn lại mục bạn đã nạp" : "Mục mới bạn vừa nạp"} · ${c.kind === "khung" ? "Cấu trúc câu" : "Ngữ pháp"}</div></div>`;
    const play = (t) => `<div class="row" style="gap:8px"><button class="sbtn" data-act="saytxt" data-txt="${esc(t)}" data-r="1">${ic("vol", 16)}Nghe</button></div>`;
    let body;
    if (c.kind === "khung") {
      const rk = `c:${c.key}:khung`, r = REC[rk] || {}, chk = r.said && !r.old ? khungCheck(c.en, r.said) : null;
      body = `${head}<div class="card col center" style="padding:20px 18px;align-items:center;gap:8px">
          <div class="bigword" style="font-size:${c.en.length > 24 ? 24 : 30}px;line-height:1.25">${esc(c.en)}</div><div class="muted">${esc(c.vi)}</div>
          ${c.when ? `<div class="xs muted">Dùng khi: ${esc(c.when)}</div>` : ""}</div>
        ${c.ex ? `<div class="card col" style="gap:8px"><div class="xs muted" style="font-weight:700">VÍ DỤ</div><div style="font-size:17px;font-weight:700">${esc(c.ex)}</div>${play(c.ex)}</div>` : ""}
        <div class="lab" style="margin-top:4px">Giờ nói một câu của bạn theo khung này</div>
        ${recUI(rk, { step: "muc-nap", id: c.en, label: "Bấm rồi nói câu của bạn", hint: "Thay từ của bạn vào chỗ ___; máy kiểm bạn có giữ đúng khung không" })}
        ${chk ? `<div class="card tight small" style="${chk.ok ? "color:var(--on)" : "color:var(--vap)"}">${chk.ok ? `${ic("check", 15, 2.6)} Đúng khung. Máy nghe: “${esc(r.said)}”` : `Chưa đủ khung, thiếu: ${chk.miss.map((x) => `«${esc(x)}»`).join(", ")}. Máy nghe: “${esc(r.said)}”`}</div>` : ""}`;
    } else {
      body = `${head}<div class="card col" style="gap:10px">
          <div style="font-weight:700">${esc(c.q)}</div>
          <div class="small"><s>${esc(c.ex)}</s></div>
          <div class="row"><div class="grow" style="font-size:20px;font-weight:700">${esc(c.en)}</div><button class="mplay" data-act="saytxt" data-txt="${esc(c.en)}" aria-label="Nghe">${ic("vol", 17)}</button></div>
          ${c.vi ? `<div class="small muted">${whyHtml(c.vi)}</div>` : ""}
          ${c.rule ? `<div class="xs" style="color:var(--on)">${ic("check", 13, 2.6)} Đã thành luật sửa câu: bạn nói sai chỗ này, màn Đánh giá tự sửa.</div>` : ""}</div>
        ${recUI(`c:${c.key}:ngan`, { target: c.en, step: "muc-nap", id: c.en, label: "Bấm rồi nói câu đúng" })}`;
    }
    return lframe("Mục bạn đã nạp", body + `<div class="small muted">Bạn còn nhớ mục này không?</div>
        ${gradesHtml([["Quên", "Gặp lại ngày mai", "vap", 0], ["Nhớ", "Giãn lịch gặp lại", "on", 2]], "ncgrade", `data-k="${esc(c.key)}"`, na.g)}`,
      `<button class="btn primary big" data-act="cardnext" data-k="${esc("c:" + c.key)}">Học tiếp ${ic("arrow", 19, 2.4)}</button>`);
  }
  function napCardsFor(n) {
    const all = napTemp().filter((x) => x.ready);
    const fresh = all.filter((x) => !S.srs[x.key]);
    const due = all.filter((x) => S.srs[x.key] && S.srs[x.key].due <= today());
    return [...fresh, ...due].slice(0, n).map(({ key, en, vi, qr, ipa, ex, q, official, kind, when, g, rule }) => ({ key, en, vi, qr, ipa, ex, q, official, kind, when, g, rule }));
  }
  function napDoneText(ids) {
    const out = [`# Loomi English · Nạp đã duyệt · ${fmtDay(today())} · ${ids.length} mục nạp`,
      "> Claude Code: các mục dưới đây đã được Claude đánh giá và người học duyệt ngay trong app (co-che-duyet.md mục 2d, bước 6). Lưu bản gốc vào inbox/, ghi bản nháp đã duyệt vào cho-duyet/ (đánh dấu \"duyệt trong app\"), quét làm sạch lần nữa, đưa vào hoc-english/nap/from-lessons_tu-buoi-hoc/ kèm dòng 'Mã mục nạp: <mã>', rồi build. Giữ đúng chữ tiếng Anh của mục đã duyệt: tiến độ trên iPhone gắn theo chữ."];
    ids.forEach((id, i) => {
      const n = S.nap.find((x) => x.id === id), ev = S.napEval[id], r = ev.result, ty = napType(n.type), g = r.danh_gia_lai;
      out.push("", `## ${i + 1}. ${ty.t}${n.topic ? ` — ${n.topic}` : ""}`, `- Mã: ${n.id}`, `- Lúc nạp: ${fmtTime(n.t)} · Đánh giá: ${fmtTime(ev.at.slice(0, 19))} · Model: ${ev.model}`);
      out.push("", "### Bản gốc", n.text || "(trống)");
      if (n.meant) out.push(`Ý muốn nói: ${n.meant}`);
      if (n.where) out.push(`Nói ở đâu: ${n.where}`);
      if (n.note) out.push(`Ghi chú: ${n.note}`);
      if (n.imgFiles && n.imgFiles.length) out.push(`Ảnh: ${n.imgFiles.join(", ")}`);
      else if (n.photo || n.imgs) out.push(`Kèm ảnh: ${n.imgs || "có"}${n.via ? ` (gửi riêng qua ${n.via})` : ""}`);
      out.push("", "### Đánh giá lại", `- Bạn đang ở: ${g.dang_o}`, `- Phục vụ: ${g.phuc_vu}`, `- Lấp chỗ trống: ${g.lap_cho_trong}`, `- Không đụng mục đã học: ${g.khong_dung_muc_da_hoc}`, `- Kết hợp với dữ liệu đã có: ${g.ket_hop}`, `- Gợi ý nạp tiếp: ${g.goi_y_nap_tiep}`);
      out.push("", "| # | Mục học (EN) | Nghĩa | Loại | So với kho | Phục vụ đầu ra | Xếp vào | Kết hợp với | Claude đề xuất | Lý do | Bạn quyết |", "| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |");
      const cell = (x) => String(x ?? "").replace(/\|/g, "/").replace(/\n/g, " ");
      r.muc.forEach((m, k) => {
        const d = decOf(ev, k) || {}, it = effItem(m, d);
        const quyet = (CHOICE[d.c] || "chưa duyệt") + (d.c === "sua" ? ` (gốc: ${m.en} · ${m.vi} · ${xepText(m.xep)})` : "");
        out.push(`| ${k + 1} | ${cell(it.en)} | ${cell(it.vi)} | ${cell(m.loai)} | ${cell(m.so_voi_kho)}${m.ma_kho ? " " + cell(m.ma_kho) : ""} | ${m.dau_ra.map((x) => "#" + x).join(", ")} | ${cell(xepText(it.xep))} | ${cell(m.ket_hop)} | ${cell(m.de_xuat)} | ${cell(m.ly_do)} | ${cell(quyet)} |`);
        if (it.doc_nhanh || it.cau_mau) out.push(`|  | 🔊 ${cell(it.doc_nhanh)} · Câu mẫu: ${cell(it.cau_mau)} | | | | | | | | | |`);
      });
      if (r.da_lam_sach.length) { out.push("", "### Đã làm sạch", "| Bản gốc có | Đổi thành |", "| :--- | :--- |"); r.da_lam_sach.forEach((x) => out.push(`| ${cell(x.goc)} | ${cell(x.doi_thanh)} |`)); }
    });
    return out.join("\n");
  }
  function openEvalSheet(id) {
    closeSheet();
    const n = S.nap.find((x) => x.id === id);
    const txt = [n.topic, n.text, n.meant, n.note].filter(Boolean).join("\n");
    const warns = [];
    if (/https?:\/\/|www\.|localhost|\b\d{1,3}(\.\d{1,3}){3}\b/i.test(txt)) warns.push("Có link hoặc địa chỉ máy: nếu là link nội bộ hay bản prod thì xóa trước khi gửi (link YouTube, bài viết công khai thì giữ).");
    if (/pass(word)?|mật khẩu|\bpwd\b|token|api[ _-]?key|sk-[a-z0-9]|tài khoản\s*:/i.test(txt)) warns.push("Có chữ giống tài khoản, mật khẩu hoặc khóa: xóa trước khi gửi.");
    const el = document.createElement("div");
    el.id = "sheetwrap";
    el.innerHTML = `<div class="dim" data-act="sheetclose"></div><div class="sheet" role="dialog" aria-label="Gửi Claude đánh giá"><span class="grab"></span>
      <div class="h3" style="font-size:22px;margin-top:4px">Gửi Claude đánh giá</div>
      <div class="small muted" style="margin-top:-6px">Claude đọc mục này, so với kho và lộ trình của bạn, rồi đề xuất. Bạn duyệt từng mục. Khoảng nửa phút.</div>
      <label><span class="fl">Nội dung sẽ gửi (sửa được)</span><textarea class="fi" id="evtext" rows="5">${esc(n.text || "")}</textarea></label>
      ${warns.map((w) => `<div class="card tight small" style="color:var(--vap)">${esc(w)}</div>`).join("")}
      ${n.imgs && !n.imgFiles ? `<div class="card tight col small" style="gap:8px"><div class="row" style="justify-content:space-between"><b>Gửi kèm ${n.imgs} ảnh cho Claude</b><button class="switch ${n.noImgAI ? "" : "on"}" role="switch" aria-checked="${!n.noImgAI}" data-act="evimg" data-id="${id}" aria-label="Gửi kèm ảnh"></button></div>
        <span class="xs muted">Ảnh có mật khẩu, link nội bộ, dữ liệu khách thì tắt đi: ảnh vẫn gửi về repo riêng được. App không tự quét chữ trong ảnh.</span></div>` : ""}
      ${n.imgs && n.imgFiles ? `<div class="xs muted">Ảnh đã gửi về repo riêng nên không còn trên máy: Claude chỉ đọc phần chữ.</div>` : ""}
      <div class="xs muted">Được gửi tên người, tên khách (Anthropic không công khai; bản trả về đã làm sạch). Không gửi mật khẩu, khóa, link nội bộ hay bản prod.</div>
      <button class="btn primary" data-act="evalgo" data-id="${id}">Gửi cho Claude đánh giá ${ic("arrow", 18, 2.4)}</button></div>`;
    document.body.appendChild(el);
  }
  function viewNapReview(id) {
    const n = S.nap.find((x) => x.id === id), ev = S.napEval[id];
    if (!n || !ev || !ev.result) return viewNap();
    const r = ev.result, g = r.danh_gia_lai;
    const cnt = (k) => r.muc.filter((m) => m.xep.kieu === k).length;
    const outs = [...new Set(r.muc.flatMap((m) => m.dau_ra))].sort().map((x) => { const o = KHUNG.outputs.find((y) => +y.n === x); return `#${x}${o ? " " + o.name : ""}`; });
    const left = r.muc.filter((_, k) => !decOf(ev, k)).length;
    const openOrig = !ev.seenOrig; if (openOrig) { ev.seenOrig = today(); save(); } // mở sẵn ở lần duyệt đầu
    const items = r.muc.map((m, k) => {
      const d = decOf(ev, k), it = effItem(m, d), editing = ev.editing === k;
      const btns = Object.entries(CHOICE).map(([c, t]) => `<button class="${d && d.c === c ? "on" : ""} ${c}" data-act="napdec" data-id="${id}" data-k="${k}" data-c="${c}">${t}</button>`).join("");
      return `<div class="card col napitem" style="gap:8px">
        <div class="row" style="justify-content:space-between;gap:8px"><span class="xs muted" style="font-weight:700">MỤC ${k + 1} · ${esc(m.loai)}</span><span class="wrap">${pill(m.so_voi_kho === "mới" ? "on" : "smoke", m.so_voi_kho + (m.ma_kho ? " · " + m.ma_kho : ""))}</span></div>
        ${editing ? `<label><span class="fl">Tiếng Anh</span><input class="fi" id="ed_en" value="${esc(it.en)}"></label><label><span class="fl">Nghĩa</span><input class="fi" id="ed_vi" value="${esc(it.vi)}"></label>
          <label><span class="fl">Xếp vào</span><select class="fi inline" id="ed_xep">${["ngay", "giai_doan_sau", "de_sau"].map((x) => `<option value="${x}" ${it.xep.kieu === x ? "selected" : ""}>${XEP[x]}</option>`).join("")}</select></label>
          <div class="g2"><button class="sbtn" style="justify-content:center" data-act="napedcancel" data-id="${id}">Thôi</button><button class="btn primary" style="min-height:44px" data-act="napedsave" data-id="${id}" data-k="${k}">Lưu bản sửa</button></div>`
        : `<div class="row" style="align-items:flex-start"><button class="mplay" data-act="saytxt" data-txt="${esc(it.en)}" aria-label="Nghe">${ic("vol", 17)}</button><div class="grow"><div style="font-size:18px;font-weight:800;line-height:1.3">${esc(it.en)}</div><div class="muted">${esc(it.vi)}</div>${it.doc_nhanh ? `<div class="xs muted">Đọc nhanh: ${esc(it.doc_nhanh)}</div>` : ""}</div></div>
          ${it.cau_mau ? `<div class="small"><span class="muted">Câu mẫu:</span> ${esc(it.cau_mau)}</div>` : ""}`}
        <div class="small col" style="gap:3px"><div><span class="muted">Phục vụ:</span> ${m.dau_ra.map((x) => "#" + x).join(", ") || "không đầu ra nào"} · <span class="muted">Xếp vào:</span> <b>${esc(xepText(it.xep))}</b></div>
          ${m.ket_hop ? `<div><span class="muted">Kết hợp với:</span> ${esc(m.ket_hop)}</div>` : ""}
          <div><span class="muted">Claude đề xuất:</span> <b>${esc(m.de_xuat)}</b> · ${esc(m.ly_do)}</div></div>
        <div class="decs">${btns}</div></div>`;
    }).join("");
    return subHead("Nạp bài", "nap", "Claude đã đánh giá", `${esc(napType(n.type).t)}${n.topic ? " · " + esc(n.topic) : ""}`) +
      `<details class="card" ${openOrig ? "open" : ""}><summary class="small" style="font-weight:700">Bạn đã nạp</summary><div style="margin-top:8px">${napOrigHtml(n)}</div></details>
      <div class="card col" style="gap:8px"><div class="lab">Kết quả nghĩa là gì</div><div style="font-weight:600">${esc(r.tom_tat)}</div>
        <div class="g3">${[[cnt("ngay"), "học ngay"], [cnt("giai_doan_sau"), "xếp sau"], [cnt("de_sau") + cnt("bo"), "để sau / bỏ"]].map(([v, l], k) => `<div class="stat t${k}"><div class="n">${v}</div><div class="l">${l}</div></div>`).join("")}</div>
        <div class="small muted">Phục vụ: ${esc(outs.join(" · ") || "chưa rõ")}</div></div>
      <details class="card"><summary class="small" style="font-weight:700">Đánh giá lại so với từ trước tới giờ</summary><div class="small col" style="gap:4px;margin-top:8px">
        <div><span class="muted">Bạn đang ở:</span> ${esc(g.dang_o)}</div><div><span class="muted">Đợt này phục vụ:</span> ${esc(g.phuc_vu)}</div><div><span class="muted">Lấp chỗ trống:</span> ${esc(g.lap_cho_trong)}</div>
        <div><span class="muted">Không đụng mục đã học:</span> ${esc(g.khong_dung_muc_da_hoc)}</div><div><span class="muted">Kết hợp:</span> ${esc(g.ket_hop)}</div><div><span class="muted">Gợi ý nạp tiếp:</span> ${esc(g.goi_y_nap_tiep)}</div></div></details>
      <div class="banner" style="cursor:default">${ic("arrow", 18)}<span class="grow small"><b>Bước tiếp theo:</b> ${left ? `duyệt từng mục bên dưới (còn ${left}/${r.muc.length})` : "đã duyệt hết. Mục Giữ / Sửa vào lượt học kế tiếp."}</span></div>
      ${items}
      ${r.da_lam_sach.length ? `<div class="card"><div class="lab">Đã làm sạch</div><div class="small col" style="gap:4px;margin-top:6px">${r.da_lam_sach.map((x) => `<div><s class="muted">${esc(x.goc)}</s> → <b>${esc(x.doi_thanh)}</b></div>`).join("")}</div></div>` : ""}
      ${left ? "" : `<div class="card tight small">Đây là bản tạm trên iPhone. Lần sau ngồi máy tính: Nạp bài → <b>Copy khối Nạp đã duyệt</b> → dán cho Claude Code để lưu vào kho chính thức.</div><button class="btn primary" data-go="nap">Xong, về Nạp bài</button>`}`;
  }
  const napGuide = () => `<div class="card col guidecard" style="gap:10px"><div class="row" style="justify-content:space-between"><span class="lab">Nạp được xử lý thế nào</span><button class="link" data-act="napguide" aria-label="Đóng hướng dẫn">${ic("x", 16, 2.4)}</button></div>
    ${[["inbox", "Bạn nạp một mục: câu nói sai, ý muốn học, chữ, link, ảnh, nhật ký"], ["chat", hasGH() ? "Bấm Gửi: mục tới thẳng repo riêng. Tối 21:30 Claude tự làm bản nháp, mục hiện Có bản nháp" + (hasAI() ? ". Muốn nhanh thì bấm Claude đánh giá ngay trong app" : "") : hasAI() ? "Bấm Claude đánh giá: Claude so với kho và lộ trình của bạn, khoảng nửa phút" : "Gửi cho Claude Code (copy, dán vào chat). Kết nối GitHub ở Cài đặt thì không phải dán"], ["check", "Bạn duyệt từng mục: Giữ, Sửa, Để sau hoặc Bỏ"], ["repeat", "Mục đã duyệt tự vào lượt học kế tiếp"], ["clip", hasGH() ? "Có bản nháp thì mở Claude Code, nói: duyệt Nạp. Mục duyệt trong app thì bấm Gửi khối Nạp đã duyệt" : "Lần sau ngồi máy tính: dán khối Nạp đã duyệt cho Claude Code để lưu vào kho chính thức"]]
      .map(([i, t], k) => `<div class="row small" style="align-items:flex-start"><span class="num" style="width:24px;height:24px;font-size:12px;flex-shrink:0">${k + 1}</span><span>${t}</span></div>`).join("")}
    <button class="btn soft" data-act="napguide">Đã hiểu</button></div>`;


  /* ---------- Xem lại mục đã nạp (Q27c) + lọc + xóa mục chưa xử lý ---------- */
  // Chưa xử lý = chưa được Claude đánh giá, chưa có bản nháp, chưa thành bài: được xóa
  const napUntouched = (n) => !NAPDONE.has(n.id) && !(S.napEval[n.id] && S.napEval[n.id].result) && !ghDraft.map[n.id] && !(evalJob && evalJob.state === "busy" && evalJob.id === n.id);
  function napOrigHtml(n) {
    const row = (l, v) => (v ? `<div><span class="muted">${l}:</span> ${esc(v)}</div>` : "");
    return `<div class="small col" style="gap:6px">${row("Loại", napType(n.type).t)}${row("Chủ đề", n.topic)}
      ${n.text ? `<div class="napfull">${esc(n.text)}</div>` : ""}${row("Ý muốn nói", n.meant)}${row("Nói ở đâu", n.where)}${row("Ghi chú", n.note)}
      ${n.imgs ? `<div class="thumbs" id="thumbs-${n.id}"><span class="xs muted">${n.imgFiles ? `${n.imgs} ảnh · bản đầy đủ nằm trong repo riêng` : `${n.imgs} ảnh trên máy`}</span></div>` : n.photo ? row("Ảnh", `gửi riêng${n.via ? " qua " + n.via : ""}`) : ""}</div>`;
  }
  // Thẻ học mục này sinh ra: trong kho (napLessons) hoặc bản tạm duyệt trong app
  function napCardsOf(id) {
    const off = (D.napLessons || []).filter((m) => (m.ma || []).includes(id)).map((m) => ({ en: m.en, vi: m.vi, from: m.from, official: true }));
    if (off.length) return off;
    const ev = S.napEval[id];
    if (!ev || !ev.result) return [];
    return ev.result.muc.map((m, k) => ({ m, d: decOf(ev, k) })).filter((x) => x.d && ["giu", "sua"].includes(x.d.c)).map((x) => { const it = effItem(x.m, x.d); return { en: it.en, vi: it.vi, official: false }; });
  }
  // Phần B: tiến độ học của một mục nạp
  function napLearn(id) {
    const cs = napCardsOf(id);
    if (!cs.length) return null;
    const seen = cs.filter((c) => S.srs["n:" + c.en]).length, ok = cs.filter((c) => stOf("n:" + c.en) === "on").length;
    if (ok === cs.length) return ["on", "Đã thuộc", cs.length];
    if (seen === cs.length) return ["on", "Đã học qua", cs.length];
    if (seen) return ["hoc", `Đang học ${seen}/${cs.length} thẻ`, cs.length];
    return ["cho", "Chưa học", cs.length];
  }
  function viewNapDetail(id) {
    const n = S.nap.find((x) => x.id === id);
    if (!n) return viewNap();
    const ev = S.napEval[id], dm = ghDraft.map[id], done = NAPDONE.has(id);
    const appr = (S.log.filter((e) => e[2] === "a" && e[3] === id).slice(-1)[0] || [])[0];
    const steps = [["Đã lưu", n.t.slice(0, 10), true],
      [n.gh ? "Đã tới repo" : "Đã gửi", n.gh || n.sent, !!n.sent],
      [ev && ev.result ? "Claude đã đánh giá" : "Có bản nháp", ev && ev.result ? ev.at.slice(0, 10) : dm && dm.ngay, !!((ev && ev.result) || dm)],
      ["Đã duyệt", (dm && dm.da_duyet) || (allDecided(ev) ? appr : ""), !!((dm && dm.da_duyet) || allDecided(ev) || done)],
      ["Đã thành bài", n.doneAt, done]];
    const cur = steps.map((x) => x[2]).lastIndexOf(true);
    const nextTxt = done ? "Không cần làm gì: thẻ tự xen vào các lượt học." : cur === 0 ? (hasGH() ? "Bấm Gửi ở Nạp bài để mục tới repo riêng." : "Bấm Gửi ở Nạp bài rồi dán vào chat với Claude Code.") + (hasAI() ? " Hoặc bấm Claude đánh giá." : "")
      : cur === 1 ? (n.gh ? "Chờ 21:30: Claude tự làm bản nháp." : "Dán khối Nạp vào chat với Claude Code.") + (hasAI() ? " Muốn nhanh thì bấm Claude đánh giá." : "")
      : cur === 2 ? (ev && ev.result ? "Bấm Duyệt từng mục." : "Mở Claude Code, nói: duyệt Nạp.") : "Chờ lần cập nhật app tới (khoảng vài phút sau khi duyệt).";
    const cards = napCardsOf(id), lv = napLearn(id);
    const stName = { on: "ổn", hoc: "đang học", vap: "vấp", cho: "chưa học" };
    setTimeout(() => paintThumbs(id), 0);
    return subHead("Nạp bài", "nap", esc(napType(n.type).t), `Nạp lúc ${fmtTime(n.t)}`) +
      `<div class="card">${napOrigHtml(n)}</div>
      <div class="card col" style="gap:0"><div class="lab" style="margin-bottom:6px">Đang ở bước nào</div>
        ${steps.map(([l, d, on], k) => `<div class="nstep ${on ? "on" : ""} ${k === cur ? "cur" : ""}"><i></i><span class="grow">${l}</span><span class="xs muted">${d ? fmtDay(d).slice(0, 5) : ""}</span></div>`).join("")}
        <div class="small" style="margin-top:8px"><b>Tiếp theo:</b> ${nextTxt}</div></div>
      ${cards.length ? `<div class="card col" style="gap:0"><div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="lab">Mục học sinh ra</span>${lv ? pill(lv[0], lv[1]) : ""}</div>
        ${cards.map((c) => { const it = S.srs["n:" + c.en];
          return `<div class="row nstepc" style="align-items:flex-start"><button class="mplay" data-act="saytxt" data-txt="${esc(c.en)}" aria-label="Nghe">${ic("vol", 16)}</button><div class="grow"><div style="font-weight:700">${esc(c.en)}</div><div class="small muted">${esc(c.vi)}</div>
            <div class="xs muted">${c.official ? "" : "Bản tạm · "}${it ? `Học lần đầu${it.firstL ? ` ở lượt #${it.firstL}` : ""}${it.first ? `, ${fmtDay(it.first).slice(0, 5)}` : ""} · mức ${stName[stOf("n:" + c.en)]} · ôn lại ${it.due && it.due > today() ? fmtDay(it.due).slice(0, 5) : "lượt tới"}` : `Chưa học${c.official && c.from > 1 ? ` · hiện từ lượt #${c.from}` : " · sẽ xen vào lượt tới"}`}</div></div></div>`; }).join("")}</div>`
        : done ? `<div class="card small">Đã vào kho (không thành thẻ riêng, vd nhật ký).</div>` : ""}
      ${ev && ev.result && !done ? `<button class="btn soft" data-go="nap/duyet/${id}">${allDecided(ev) ? "Xem lại bản duyệt" : "Duyệt từng mục"}</button>` : ""}
      ${!n.sent && !(ev && ev.result) ? `<button class="btn soft" data-go="nap/sua/${id}">Sửa mục này</button>` : ""}
      ${napUntouched(n) ? `<button class="btn ghost" style="color:var(--vap)" data-act="napdel" data-id="${id}">Xóa mục này</button>` : ""}`;
  }
  async function napDelete(ids) {
    const items = S.nap.filter((n) => ids.includes(n.id) && napUntouched(n));
    if (!items.length) return;
    const inRepo = items.filter((n) => n.gh), copied = items.filter((n) => n.sent && !n.gh);
    let msg = items.length > 1 ? `Xóa ${items.length} mục chưa xử lý?` : "Xóa mục này?";
    if (inRepo.length) msg += `\n\n${inRepo.length} mục đã tới repo: app ghi thêm dấu hủy để Claude bỏ qua.`;
    if (copied.length) msg += `\n\n${copied.length} mục đã copy: nếu bạn đã dán cho Claude thì nói Claude bỏ mục đó.`;
    if (!confirm(msg)) return;
    for (const n of inRepo) {
      try { await ghPut(`${n.ghDir || GHP.inbox}/huy-${n.id}.md`, `Hủy mục nạp ${n.id}: người học đã xóa trong app ngày ${today()}. Không làm bản nháp cho mã này.\n`, `Hủy mục nạp ${n.id} từ app`); }
      catch (e) { toast(`${e.message} · chưa xóa được mục đã tới repo`); return; }
    }
    S.nap = S.nap.filter((n) => !items.includes(n));
    items.forEach((n) => { logEvent("x", n.id); idbDel("anh", n.id); idbDel("nho", n.id); });
    save(); toast(items.length > 1 ? `Đã xóa ${items.length} mục` : "Đã xóa"); go("nap");
  }
  let napAll = false, ghBusy = false, napFilter = "";
  function viewNap() {
    ghLoadDrafts();
    const pending = S.nap.filter((n) => !n.sent && !(S.napEval[n.id] && S.napEval[n.id].result) && !(evalJob && evalJob.state === "busy" && evalJob.id === n.id));
    const toExport = S.nap.filter((n) => !NAPDONE.has(n.id) && allDecided(S.napEval[n.id]) && !S.napEval[n.id].exported);
    const all = S.nap.slice().reverse();
    const groups = [];
    all.forEach((n) => { const l = napSt(n)[1], g = groups.find((x) => x[0] === l); if (g) g[1]++; else groups.push([l, 1]); });
    if (napFilter && !groups.some((g) => g[0] === napFilter)) napFilter = "";
    const list = napFilter ? all.filter((n) => napSt(n)[1] === napFilter) : all;
    const shown = napAll || napFilter ? list : list.slice(0, 5);
    const delAll = list.filter(napUntouched);
    return `${head()}<div class="row" style="justify-content:space-between;align-items:flex-end"><div><h1 class="h1">Nạp bài</h1><div class="sub">Gặp gì muốn học, nạp vào đây để thành bài.</div></div>${S.guide.nap ? `<button class="link" style="flex-shrink:0" data-act="napguideopen">Cách xử lý?</button>` : ""}</div>
      ${S.guide.nap ? "" : napGuide()}
      <div class="steps3"><div class="${pending.length || !S.nap.length ? "on" : ""}"><span>1</span>Nạp</div><div class="${!pending.length && S.nap.some((n) => n.sent && !NAPDONE.has(n.id)) ? "on" : ""}"><span>2</span>Gửi Claude</div><div><span>3</span>Duyệt, thành bài</div></div>
      <div class="g3">${NAP_TYPES.map((x) => `<button class="typebtn" data-go="nap/new/${x.k}">${ic(x.i, 20)}<span>${esc(x.short)}</span></button>`).join("")}</div>
      <div class="card" style="padding:12px 16px 16px"><div class="row" style="justify-content:space-between"><span style="font-size:16px;font-weight:800">Mục bạn đã nạp</span>${list.length > 5 && !napFilter ? `<button class="link" data-act="napall">${napAll ? "Thu gọn" : "Xem tất cả"}</button>` : ""}</div>
        ${groups.length > 1 ? `<div class="chips-x" role="group" aria-label="Lọc theo trạng thái"><button class="chip ${napFilter ? "" : "on"}" data-act="napfilter" data-v="">Tất cả · ${all.length}</button>${groups.map(([l, c]) => `<button class="chip ${napFilter === l ? "on" : ""}" data-act="napfilter" data-v="${esc(l)}">${esc(l)} · ${c}</button>`).join("")}</div>` : ""}
        ${napFilter && delAll.length > 1 && delAll.length === list.length ? `<button class="link" style="color:var(--vap);margin:4px 0" data-act="napdelall">Xóa cả ${delAll.length} mục này</button>` : ""}
        <div>${shown.map((n) => { const ty = napType(n.type), [k, l] = napSt(n), ev = S.napEval[n.id];
          const busy = evalJob && evalJob.state === "busy" && evalJob.id === n.id, err = evalJob && evalJob.state === "err" && evalJob.id === n.id;
          // Mục đã bấm Gửi (chờ Claude Code) mà chưa thành bài vẫn cho đánh giá ngay trong app
          const canEval = hasAI() && !(ev && ev.result) && !busy && !NAPDONE.has(n.id);
          return `<div class="nitem"><div class="row" style="justify-content:space-between;gap:8px"><span class="xs muted" style="font-weight:500">${esc(ty.short)} · ${fmtTime(n.t)}</span><span class="row" style="gap:6px">${pill(k, l)}${napUntouched(n) ? `<button class="link" data-act="napdel" data-id="${n.id}" aria-label="Xóa mục này">${ic("x", 15, 2.4)}</button>` : ""}</span></div>
            <button class="nlink" data-go="nap/xem/${n.id}"><span class="small" style="font-weight:500">${esc(n.topic || (n.text || "").slice(0, 90))}${n.imgs ? ` · ${n.imgs} ảnh` : ""}</span>${ic("chev", 15)}</button>
            ${NAPDONE.has(n.id) && napLearn(n.id) ? `<div class="xs" style="color:var(--${napLearn(n.id)[0] === "cho" ? "muted" : napLearn(n.id)[0] === "on" ? "on" : "hoc"})">${napLearn(n.id)[1]}</div>` : ""}
            ${err ? `<div class="xs" style="color:var(--vap)">${esc(evalJob.msg)} · mục vẫn được giữ</div>` : ""}
            ${ghDraft.map[n.id] && !NAPDONE.has(n.id) && !(ev && ev.result) ? `<div class="xs muted">${ghDraft.map[n.id].da_duyet ? "Bạn đã duyệt. Mục sẽ thành bài sau lần cập nhật app tới." : "Claude đã làm bản nháp. Mở Claude Code, nói: <b>duyệt Nạp</b>"}</div>` : ""}
            ${NAPDONE.has(n.id) ? `<div class="xs muted">Đã vào bài học: tự xen vào các lượt tới.</div>` : ""}
            ${canEval ? `<div style="margin-top:4px"><button class="sbtn" data-act="evalask" data-id="${n.id}">${ic("chat", 15)} ${err ? "Thử lại" : "Claude đánh giá"}</button></div>` : ""}
            ${ev && ev.result && !NAPDONE.has(n.id) ? `<div style="margin-top:4px"><button class="sbtn" data-go="nap/duyet/${n.id}">${allDecided(ev) ? "Xem lại" : "Duyệt từng mục"} ${ic("chev", 15)}</button></div>` : ""}</div>`; }).join("") || `<div class="small muted" style="padding:10px 0">${napFilter ? "Không có mục nào ở trạng thái này." : "Chưa có mục nào. Chọn một loại ở trên để nạp."}</div>`}</div>
        ${toExport.length ? `<div style="margin-top:10px;display:grid;gap:8px"><button class="btn soft" data-act="napexport">${hasGH() ? "Gửi" : "Copy"} khối Nạp đã duyệt (${toExport.length} mục)</button>
          <div class="small muted center">Mục đã duyệt trong app đang là bản tạm. ${hasGH() ? "Gửi vào repo riêng, lần mở Claude Code tới sẽ lưu vào kho chính thức." : "Dán khối này cho Claude Code để lưu vào kho chính thức."}</div></div>` : ""}
        ${pending.length ? `<div style="margin-top:10px;display:grid;gap:8px"><button class="btn primary" data-act="napsend" ${ghBusy ? "disabled" : ""}>${ghBusy ? "Đang gửi…" : `Gửi ${pending.length} mục chờ cho Claude`}</button>${navigator.share ? `<button class="btn ghost" data-act="napshare">Gửi qua app khác…</button>` : ""}
          <div class="small muted center">${hasGH() ? "Mục tới thẳng repo riêng. Tối 21:30 Claude tự làm bản nháp." : "Copy rồi dán vào chat với Claude (Claude Code). Kết nối GitHub ở Cài đặt thì không phải dán."}${hasAI() ? " Hoặc bấm Claude đánh giá ở từng mục để duyệt ngay." : ""}</div></div>` : ""}</div>`;
  }
  function viewNapForm(k, ed) {
    const ty = napType(k), v = (f) => esc((ed && ed[f]) || "");
    const fk = { naptext: "text", napmeant: "meant", napnote: "note", naptopic: "topic" };
    const field = (id, label, ph, rows) => `<label><span class="fl">${label}</span>${rows ? `<textarea id="${id}" class="fi" rows="${rows}" placeholder="${esc(ph)}">${v(fk[id])}</textarea>` : `<input id="${id}" class="fi" type="text" maxlength="90" placeholder="${esc(ph)}" autocomplete="off" value="${v(fk[id])}">`}</label>`;
    let body = "";
    if (k === "noisai") {
      body = field("naptext", "Câu bạn đã nói (gõ đúng như đã nói)", "The card only change color, so it hard to read.", 3) +
        field("napmeant", "Ý bạn muốn nói (tiếng Việt cũng được)", "Thẻ trước chỉ đổi màu nên khó đọc trạng thái", 3) +
        `<div><span class="fl">Nói ở đâu</span><div class="wrap" id="napwhere">${["Demo", "Họp", "Chat", "Ngoài giờ"].map((x, i) => `<button class="chip ${(ed ? ed.where === x : !i) ? "on" : ""}" data-act="napchip" data-v="${x}">${x}</button>`).join("")}</div></div>` +
        field("napnote", "Ghi chú (không bắt buộc)", "Khách hỏi lại, mình bí từ");
    } else if (k === "anh") {
      body = `<div><div class="row" style="justify-content:space-between"><span class="fl">Ảnh (thư viện hoặc chụp mới)</span><span class="xs muted" id="napimgcount">${napImgs.length}/${IMG_MAX} ảnh</span></div>
          <div class="thumbs" id="napimgs">${napImgsHtml()}</div><input type="file" id="napfile" accept="image/*" multiple hidden></div>` +
        field("naptopic", "Chủ đề", "Slide họp release tháng 12") + field("naptext", "Muốn học gì trong ảnh (không bắt buộc)", ty.ph, 3) +
        `<div class="xs muted">App thu nhỏ ảnh ngay trên máy. Ảnh chỉ về repo riêng của bạn, không bao giờ lên app công khai.</div>`;
    } else {
      body = field("naptopic", "Chủ đề ngắn", "Vd: hoàn tiền một phần") + field("naptext", k === "link" ? "Link + muốn học phần nào" : "Nội dung", ty.ph, 7);
    }
    const subs = { noisai: "Claude sẽ sửa thành bản Ngắn và Mở rộng", anh: "Chụp màn hình, slide, ghi chú tay" };
    return subHead("Nạp bài", ed ? `nap/xem/${ed.id}` : "nap", ed ? "Sửa mục chờ gửi" : esc(ty.t), ed ? esc(ty.t) : subs[k] || "Lưu trên điện thoại, chờ gửi cho Claude") + body +
      `<div class="xs muted">Không ghi tên khách, tên công ty hay link nội bộ.</div><button class="btn primary" data-act="napsave" data-k="${ty.k}" ${ed ? `data-edit="${ed.id}"` : ""}>${ed ? "Lưu bản sửa" : "Lưu vào hàng chờ"} ${ic("check", 19, 2.4)}</button>`;
  }

  /* ================= Kết nối GitHub (Nạp tự động, phần A) =================
     Token và tên repo chỉ nằm ở khóa riêng này trên iPhone: không vào S, file sao lưu, tóm tắt hay khối copy.
     App chỉ TẠO FILE MỚI trong repo riêng tư; không sửa, không xóa file có sẵn. Repo công khai thì từ chối. */
  const GHK = "loomi.english.github";
  const GHP = { inbox: "hoc-english/nap/inbox", draftMap: "hoc-english/nap/cho-duyet/tu-dong.json", choGhi: "hoc-english/ket-qua/cho-ghi", saoLuu: "hoc-english/ket-qua/sao-luu" };
  const ghCfg = () => { try { return JSON.parse(localStorage.getItem(GHK)) || {}; } catch (e) { return {}; } };
  const setGh = (c) => { try { localStorage.setItem(GHK, JSON.stringify(c)); } catch (e) { /* bỏ qua */ } };
  const hasGH = () => { const c = ghCfg(); return !!(c.token && c.repo && c.ok); };
  const stamp = () => new Date().toTimeString().slice(0, 8).replace(/:/g, "");
  const b64 = (str) => { const u = new TextEncoder().encode(str); let bin = ""; for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(bin); };
  const unb64 = (str) => { const bin = atob(str.replace(/\s/g, "")); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new TextDecoder().decode(u); };
  async function gh(path, opt) {
    const c = ghCfg();
    if (!c.token || !c.repo) throw new Error("Chưa kết nối GitHub");
    opt = opt || {};
    const headers = { accept: "application/vnd.github+json", authorization: `Bearer ${c.token}`, "x-github-api-version": "2022-11-28" };
    if (opt.body) headers["content-type"] = "application/json";
    const ac = new AbortController(), tm = setTimeout(() => ac.abort(), opt.timeout || 30000);
    let res;
    try { res = await fetch(`https://api.github.com/repos/${c.repo}${path}`, { method: opt.method || "GET", headers, body: opt.body ? JSON.stringify(opt.body) : undefined, cache: "no-store", signal: ac.signal }); }
    catch (e) { throw new Error("Mất mạng hoặc GitHub không trả lời"); }
    finally { clearTimeout(tm); }
    if (res.ok) return res.json();
    const err = (m) => Object.assign(new Error(m), { status: res.status });
    if (res.status === 401) throw err("Token sai hoặc đã hết hạn");
    if (res.status === 404) throw err(path ? "Không thấy file" : "Không thấy repo, hoặc token không có quyền vào repo này");
    if (res.status === 403) throw err("Token chưa có quyền ghi (cần Contents: Read and write)");
    if (res.status === 409 || res.status === 422) throw err("File đã có");
    throw err(`GitHub lỗi ${res.status}`);
  }
  async function ghConnect(token, repo) {
    setGh({ ...ghCfg(), token, repo, ok: false });
    const r = await gh("");
    if (!r.private) { setGh({ ...ghCfg(), ok: false }); throw new Error("Repo này công khai. Loomi chỉ ghi vào repo riêng tư"); }
    if (r.permissions && !r.permissions.push) { setGh({ ...ghCfg(), ok: false }); throw new Error("Tài khoản này không có quyền ghi vào repo"); }
    setGh({ ...ghCfg(), ok: true, branch: r.default_branch || "main", at: today() });
    return r;
  }
  // Tạo file mới; tên đã có thì thêm -2, -3… (không bao giờ ghi đè)
  const ghPut = (path, text, msg) => ghPutB64(path, b64(text), msg);
  async function ghPutB64(path, content, msg) {
    const c = ghCfg(), dot = path.lastIndexOf(".");
    for (let k = 0; k < 5; k++) {
      const p = k ? `${path.slice(0, dot)}-${k + 1}${path.slice(dot)}` : path;
      try { await gh(`/contents/${p.split("/").map(encodeURIComponent).join("/")}`, { method: "PUT", body: { message: msg, content, branch: c.branch || "main" }, timeout: 60000 }); return p; }
      catch (e) { if (e.status !== 422 && e.status !== 409) throw e; }
    }
    throw new Error("File đã có");
  }
  // Bản nháp phần B: phiên Claude Code theo lịch ghi tu-dong.json { "<mã nạp>": { "ban_nhap": "...md", "ngay": "YYYY-MM-DD" } }
  const ghDraft = { at: 0, map: {}, busy: false };
  function ghLoadDrafts(force) {
    if (!hasGH() || ghDraft.busy || !navigator.onLine || (!force && Date.now() - ghDraft.at < 180000)) return;
    ghDraft.busy = true;
    gh(`/contents/${GHP.draftMap}`).then((r) => JSON.parse(unb64(r.content || ""))).catch((e) => (e.status === 404 ? {} : null))
      .then((m) => { ghDraft.busy = false; if (!m || typeof m !== "object") return; ghDraft.at = Date.now(); const changed = JSON.stringify(m) !== JSON.stringify(ghDraft.map); ghDraft.map = m; if (changed && route.tab === "nap") render(); });
  }
  const backupJson = () => JSON.stringify({ app: "loomi-english", key: KEY, exportedAt: new Date().toISOString(), data: S });
  async function ghBackup() {
    const p = await ghPut(`${GHP.saoLuu}/loomi-english-${today()}.json`, backupJson(), `Sao lưu tự động từ app ${today()}`);
    S.backupAt = today(); save(); return p;
  }
  function ghAutoBackup() {
    if (!hasGH() || ghCfg().autoBackup === false || !navigator.onLine || !S.log.length) return;
    if (S.backupAt && daysSince(S.backupAt) < 7) return;
    ghBackup().then(() => { toast("Đã tự sao lưu tiến độ vào repo riêng"); render(); }).catch(() => { /* để lần mở sau; banner nhắc vẫn hiện */ });
  }

  /* ================= 📈 Tiến độ ================= */
  const SKILL = { demo: { Nói: 1 }, px: { Nói: 0.5, Nghe: 0.5 }, nghe: { Nghe: 1 }, viet: { Viết: 0.5, Đọc: 0.5 }, ngan: { Nói: 0.25, Nghe: 0.25 } };
  const TARGET = { 1: [50, 20, 15, 15], 2: [35, 40, 15, 10], 3: [35, 25, 20, 20], 4: [45, 35, 10, 10] };
  function viewProgress() {
    const c = luotCount(), stg = stageOf(c), [sname, s0, s1] = STAGES[stg];
    const nextCheck = Math.ceil((c + 0.01) / 72) * 72;
    // nhịp học: trung bình 14 ngày gần nhất; mới học dưới 7 ngày thì lấy gói Đầy đủ (18 lượt/tuần)
    const dl = doneLuot(), span = dl.length ? Math.min(14, daysSince(dl[0][0]) + 1) : 0;
    const recent = dl.filter((e) => daysSince(e[0]) < 14).reduce((n, e) => n + (e[4] === "ngan" ? 0.5 : 1), 0);
    const perWeek = span >= 7 && recent ? (recent / span) * 7 : 18;
    const end = new Date(); end.setDate(end.getDate() + Math.round(((470 - c) / perWeek) * 7));
    const ringDeg = Math.min(360, (c / 470) * 360);
    // tuần này: thứ Hai → Chủ nhật
    const dt = new Date(), dow = (dt.getDay() + 6) % 7, mon = addDays(today(), -dow);
    const wk = Array.from({ length: 7 }, (_, k) => addDays(mon, k));
    const perDay = wk.map((d) => doneLuot().filter((e) => e[0] === d).reduce((n, e) => n + (e[4] === "ngan" ? 0.5 : 1), 0));
    const maxD = Math.max(3, ...perDay);
    const wkTotal = perDay.reduce((a, b) => a + b, 0);
    const sk = { Nói: 0, Nghe: 0, Viết: 0, Đọc: 0 };
    doneLuot().forEach((e) => Object.entries(SKILL[e[4]] || {}).forEach(([k, v]) => { sk[k] += v; }));
    const skT = Object.values(sk).reduce((a, b) => a + b, 0) || 1;
    const weak = WORDS.filter((w) => wordSt(w) === "vap").sort((a, b) => errCount(b) - errCount(a)).slice(0, 3);
    const ok = WORDS.filter(mastered).length;
    const days = activeDays().slice(0, 10);
    return `${head()}<h1 class="h1">Tiến độ</h1>
      <div class="dash"><div class="ringo" style="background:conic-gradient(var(--gold) 0 ${ringDeg}deg, ${isDark() ? "var(--surf2)" : "#3A3A43"} ${ringDeg}deg 360deg)"><div class="ringi"><div style="font-size:28px;font-weight:800;line-height:1">${fmtN(c)}</div><div class="xs" style="opacity:.75">/470 lượt</div></div></div>
        <div class="m"><div style="font-size:16px;font-weight:800;color:inherit">Giai đoạn ${stg} · ${sname}</div><div>Lượt ${fmtN(Math.max(0, c - s0))}/${s1 - s0} của giai đoạn</div><div>Kiểm tra kế tiếp: <b>lượt ${nextCheck}</b></div><div>Dự kiến xong: <b style="color:var(--gold)">tháng ${end.getMonth() + 1}/${end.getFullYear()}</b></div></div></div>
      <div class="card"><div class="row" style="justify-content:space-between"><span class="lab">7 đầu ra</span><span class="xs muted">mốc ~235 → ~470 lượt</span></div>
        <div class="col" style="gap:0;margin-top:6px">${KHUNG.outputs.map((o) => `<div class="row small" style="justify-content:space-between;min-height:34px;border-top:1px solid var(--line)"><span><b>#${esc(o.n)}</b> ${esc(o.name)}</span><span class="muted" style="text-align:right;max-width:46%">${esc(o.m235)} → ${esc(o.m470)}</span></div>`).join("")}</div>
        <div class="xs muted" style="margin-top:8px">Đo ở bài kiểm tra mỗi 72 lượt (lần tới: lượt ${nextCheck}). Làm bài xong thì điền phiếu chấm ngay trong app.</div>
        <button class="sbtn" style="margin-top:10px" data-go="tiendo/phieu">${ic("check", 15)} ${testDue() ? "Tới lượt kiểm tra · điền phiếu chấm" : "Điền phiếu chấm"}</button></div>
      <div class="card"><div class="row" style="justify-content:space-between"><span class="lab">Tuần này</span><span class="small muted"><b style="color:var(--text);font-size:19px">${fmtN(wkTotal)}</b> lượt · gói Đầy đủ là 18</span></div>
        <div class="bars7">${wk.map((d, k) => `<div><i class="${d === today() ? "t" : perDay[k] ? "d" : ""}" style="height:${Math.max(4, (perDay[k] / maxD) * 60)}px"></i><span style="${d === today() ? "color:var(--text);font-weight:800" : ""}">${["T2", "T3", "T4", "T5", "T6", "T7", "CN"][k]}</span></div>`).join("")}</div>
        <div class="xs muted" style="margin-top:10px">Chỉ để xem. Học ít thì lộ trình tự giãn ra, không bị trễ.</div></div>
      <div class="card"><div class="lab">Kỹ năng đã luyện · vạch là mục tiêu</div><div class="skills">${["Nói", "Nghe", "Viết", "Đọc"].map((k, i) => { const v = Math.round((sk[k] / skT) * 100), t = TARGET[stg][i];
        return `<span style="font-weight:600">${k}</span><div class="tr"><i style="width:${v}%;background:${v >= t ? "var(--on-s)" : "var(--hoc-s)"}"></i><u style="left:${t}%"></u></div><span class="muted" style="text-align:right">${v}% / ${t}%</span>`; }).join("")}</div></div>
      <div class="g2"><div class="card" style="padding:14px"><div class="lab">Yếu nhất</div><div class="small col" style="gap:4px;margin-top:8px">${weak.map((w) => `<div class="row" style="justify-content:space-between"><span>${esc(w.term)}</span><b style="color:var(--vap)">${errCount(w)}</b></div>`).join("") || `<span class="muted">Chưa có từ vấp</span>`}</div></div>
        <div class="card" style="padding:14px"><div class="lab">Từ vựng</div><div style="font-size:32px;font-weight:800;line-height:1;margin-top:10px;color:var(--on)">${ok}<span class="small muted" style="font-weight:500"> /${WORDS.length} đã thuộc</span></div></div></div>
      ${scoreProgress()}
      <div class="card" style="padding:14px 16px 4px"><div class="lab">Lịch sử từng ngày</div>${days.map((d) => { const L = doneLuot().filter((e) => e[0] === d);
        return `<button class="row" style="width:100%;border:0;background:transparent;justify-content:space-between;min-height:46px;border-top:1px solid var(--line);padding:0" data-go="tiendo/ngay/${d}"><span><b>${d === today() ? "Hôm nay" : fmtDay(d).slice(0, 5)}</b> <span class="muted">· ${L.length ? `${fmtN(L.reduce((n, e) => n + (e[4] === "ngan" ? 0.5 : 1), 0))} lượt · ${[...new Set(L.map((e) => TYPES[e[4]] ? TYPES[e[4]].name : e[4]))].join(", ")}` : "có luyện"}</span></span><span class="row" style="gap:6px">${pill(...dayTag(d))}${ic("chev", 15)}</span></button>`; }).join("") || `<div class="small muted" style="padding:10px 0">Chưa có buổi nào.</div>`}</div>
      <button class="card tight row" style="width:100%;text-align:left" data-go="tiendo/kho"><span class="iconbox t1">${ic("book", 19)}</span><span class="grow"><b style="display:block">Kho theo chủ đề</b><span class="xs muted">Mỗi chủ đề 7 phần: còn bao nhiêu mục, phần nào sắp có</span></span>${ic("chev", 18)}</button>
      <button class="card tight row" style="width:100%;text-align:left" data-go="tiendo/caidat"><span class="iconbox">${ic("settings", 19)}</span><span class="grow"><b style="display:block">Cài đặt &amp; sao lưu</b><span class="xs muted">Chế độ ${isDark() ? "tối" : "sáng"} · sao lưu ${S.backupAt ? fmtDay(S.backupAt).slice(0, 5) : "chưa có"}</span></span>${ic("chev", 18)}</button>`;
  }

  // Điểm trung bình mỗi lượt (điểm cao nhất mỗi chỗ), 10 lượt gần nhất, so với mức đạt 8/10
  function scoreProgress() {
    const by = new Map();
    S.log.filter((e) => e[2] === "g").forEach((e) => { const n = e[9]; if (!by.has(n)) by.set(n, new Map()); const m = by.get(n), k = e[3] + "|" + e[4]; m.set(k, Math.max(m.get(k) || 0, +e[5] || 0)); });
    const rows = [...by.entries()].sort((a, b) => a[0] - b[0]).slice(-10).map(([n, m]) => { const v = [...m.values()]; return [n, Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10]; });
    const pl = patLearned();
    return `<div class="card"><div class="row" style="justify-content:space-between"><span class="lab">Điểm các lượt</span><span class="xs muted">vạch đứt = đạt 8/10</span></div>
      ${rows.length ? `<div class="sbars">${rows.map(([n, v]) => `<div><b>${f10(v)}</b><i class="${v >= PASS ? "ok" : ""}" style="height:${Math.round(v * 6)}px"></i><span>#${n}</span></div>`).join("")}<u></u></div>` : `<div class="small muted" style="margin-top:6px">Chưa có điểm. Nói bằng micro trong lượt học để được chấm.</div>`}
      <div class="xs muted" style="margin-top:8px">Mẫu câu đã thuộc (dùng đúng ở 3 lượt khác nhau): <b>${pl}/8 nhóm</b></div></div>`;
  }

  /* ---------- Tóm tắt ngày (dán cho Claude) ---------- */
  function dayData(day) {
    const ev = S.log.filter((e) => e[0] === day);
    const detailed = ev.length > 0;
    let steps = [], grades = [];
    if (detailed) {
      steps = ev.filter((e) => e[2] === "s").map((e) => ({ cid: e[3], i: e[4] }));
      grades = ev.filter((e) => e[2] === "w").map((e) => ({ term: e[3], ok: !!e[4] }));
    } else {
      Object.entries(S.steps).forEach(([k, d]) => { if (d === day) { const [cid, i] = k.split(":"); steps.push({ cid, i: +i }); } });
      Object.entries(S.words).forEach(([term, w]) => { if (w && w.lastDay === day) grades.push({ term, ok: w.lastWrongDay !== day }); });
    }
    const seen = new Set();
    steps = steps.filter((x) => { const k = `${x.cid}:${x.i}`; if (seen.has(k)) return false; seen.add(k); return true; });
    const times = ev.map((e) => e[1]).sort();
    return { day, ev, detailed, steps, grades, from: times[0], to: times[times.length - 1], count: ev.length };
  }
  const backupLabel = () => !S.backupAt ? "chưa sao lưu lần nào" : `${fmtDay(S.backupAt)} (${daysSince(S.backupAt) ? `${daysSince(S.backupAt)} ngày trước` : "hôm nay"})`;
  function summaryText(day) {
    const d = dayData(day);
    const out = [`# Loomi English · Tóm tắt ${fmtDay(day)}`];
    if (d.detailed) out.push(`Thời gian: ${d.from}–${d.to} · ${d.count} thao tác`);
    else out.push("Dựng lại từ tiến độ đã lưu (trước khi app ghi lịch sử), có thể thiếu.");
    out.push(`App: ${verLabel() || "chưa rõ phiên bản"}${appVer() ? ` (${appVer()})` : ""}`);
    const L = d.ev.filter((e) => e[2] === "l" && e[3] === "x");
    const n = L.reduce((a, e) => a + (e[4] === "ngan" ? 0.5 : 1), 0);
    out.push("", `## Lượt: ${n} (app tự đếm: xong một bài = 1 lượt, lượt ngắn = ½)`);
    if (!L.length) out.push("- (chưa xong lượt nào)");
    L.forEach((e) => { const b = d.ev.filter((x) => x[2] === "l" && x[3] === "b" && x[5] === e[5]).map((x) => x[1])[0]; const v2 = d.ev.some((x) => x[2] === "k" && x[3] === e[5] && typeof x[5] === "string" && x[5].startsWith("Từ vựng")); out.push(`- #${e[5]} ${TYPES[e[4]] ? TYPES[e[4]].name : e[4]}${b ? ` (${b}–${e[1]})` : ` (xong ${e[1]})`}${e[4] === "q1" || v2 ? "" : " · soạn theo cấu trúc cũ"}`); });
    const pk = d.ev.filter((e) => e[2] === "k" && typeof e[5] === "string" && e[5].startsWith("Từ vựng")); // loại k còn dùng cho Sửa trên máy, Bí từ
    if (pk.length) {
      out.push("", "## Phiếu lượt (lượt theo chủ đề)");
      pk.forEach((e) => out.push(`- #${e[3]} · Chủ đề: ${e[4]} · ${e[5]} · Lấy ngoài chủ đề: ${e[6]} · Phần thiếu: ${e[7]}${e[8] ? ` · Từ ①: ${e[8]}` : ""}`));
    }
    const qs = d.ev.filter((e) => e[2] === "q");
    if (qs.length) {
      out.push("", `## Phản xạ: ${qs.length} câu`);
      qs.forEach((e) => { const q = qOf(e[3]); out.push(`- Câu ${e[3]}${q ? ` "${q.en}"` : ""}: ${["Vấp", "Tạm ổn", "Trôi chảy"][e[4]] || "?"}${e[5] ? ` · trả lời: "${e[5]}"` : ""}`); });
    }
    const fx = d.ev.filter((e) => e[2] === "f");
    if (fx.length) {
      out.push("", `## Câu đã sửa: ${fx.length} câu (mẫu Phần B của file lượt)`);
      fx.forEach((e, k) => {
        const [, , , src, num, de, mine, fixed, why, short, long] = e;
        out.push("", `### ${k + 1}. ${src === "viet" ? "Bài viết" : "Phản xạ"} · lượt #${num}${de ? ` · ${src === "viet" ? "đề" : "câu hỏi"}: "${de}"` : ""}`,
          `* ❌ **${src === "viet" ? "Đã viết" : "Đã nói"}:** "${mine}"`, `* ✅ **Nói lại:** "${fixed}"`);
        if (short) out.push(`* Hoặc: ⚡ ${short}`);
        if (long) out.push(`* Hoặc: 🌱 ${long}`);
        if (why) out.push("* 💡 **Vì sao:**", ...why.split("; ").map((x) => `  * ${x}`));
      });
    }
    const vt = d.ev.filter((e) => e[2] === "v");
    if (vt.length) { out.push("", "## Bài viết"); vt.forEach((e) => out.push("", `- Lượt #${e[3]} · đề: ${e[4] || "?"}`, "", e[5])); }
    const dic = d.ev.filter((e) => e[2] === "d");
    if (dic.length) {
      out.push("", `## Nghe chép: ${dic.reduce((a, e) => a + e[3], 0)}/${dic.reduce((a, e) => a + e[4], 0)} từ đúng`);
      const miss = [...new Set(dic.flatMap((e) => (Array.isArray(e[5]) ? e[5] : [])))];
      if (miss.length) out.push(`- Nghe sót: ${miss.join(", ")}`);
    }
    const lam = d.ev.filter((e) => e[2] === "y");
    if (lam.length) { out.push("", "## Luyện âm"); lam.forEach((e) => out.push(`- ${e[3]}: thử tai đúng ${e[4]}/${e[5]}${Array.isArray(e[6]) && e[6].length ? ` · chữ lỡ: ${e[6].join(", ")}` : ""}`)); }
    const run = d.ev.filter((e) => e[2] === "c");
    if (run.length) out.push(`- Chạy thử demo: ${run.map((e) => `${Math.floor(e[3] / 60)}:${String(e[3] % 60).padStart(2, "0")} (${["vấp", "tạm ổn", "trôi chảy"][e[4]]})`).join(", ")}`);
    out.push("", `## Demo: ${d.steps.length} bước`);
    if (!d.steps.length) out.push("- (không luyện demo)");
    for (const c of DEMOS) { const idx = d.steps.filter((x) => x.cid === c.id).map((x) => x.i).sort((a, b) => a - b); if (idx.length) out.push(`- ${c.order ? `Chặng ${c.order} · ` : ""}${c.title}: bước ${idx.map((i) => i + 1).join(", ")}`); }
    const last = new Map(), wrongCount = new Map();
    d.grades.forEach((g) => { last.set(g.term, g.ok); if (!g.ok) wrongCount.set(g.term, (wrongCount.get(g.term) || 0) + 1); });
    const okN = d.grades.filter((g) => g.ok).length;
    out.push("", `## Phát âm: ${d.grades.length} lần chấm · đúng ${okN} · sai ${d.grades.length - okN}`);
    if (!d.grades.length) out.push("- (không luyện phát âm)");
    const bad = [], good = [];
    last.forEach((isOk, term) => { if (!isOk) bad.push(`${term}${wrongCount.get(term) > 1 ? ` (sai ${wrongCount.get(term)} lần hôm nay)` : ""}`); else good.push(term); });
    if (good.length) out.push(`- Đọc đúng: ${good.join(", ")}`);
    if (bad.length) out.push(`- Vẫn sai: ${bad.join(", ")}`);
    const pm = d.ev.filter((e) => e[2] === "p");
    if (pm.length) {
      const tot = pm.reduce((n, e) => n + (+e[5] || 0), 0), missN = pm.reduce((n, e) => n + (Array.isArray(e[6]) ? e[6].length : 0), 0);
      out.push(`- Ghi âm: ${pm.length} lần · máy nghe ra ${tot - missN}/${tot} từ`);
      const ht = pm.filter((e) => String(e[3]).startsWith("ht-"));
      if (ht.length) out.push(`- Trong đó ở Học thêm: ${ht.length} lần (${[...new Set(ht.map((e) => KLAB[String(e[3]).slice(3)] || String(e[3]).slice(3)))].join(", ")})`);
      const ws = [...new Set(pm.flatMap((e) => (Array.isArray(e[6]) ? e[6] : [])).map((w) => w.toLowerCase()))];
      if (ws.length) {
        out.push("", "## Từ máy không nghe ra");
        ws.forEach((w) => { const n = pm.filter((e) => Array.isArray(e[6]) && e[6].some((x) => x.toLowerCase() === w)).length; out.push(`- ${w}${n > 1 ? ` (${n} lần)` : ""}${WORDS.some((x) => x.term.toLowerCase() === w) ? " · đã có trong sổ lỗi, app đã đếm" : ""}`); });
      }
    }
    const gs = d.ev.filter((e) => e[2] === "g");
    if (gs.length) {
      const m = new Map();
      gs.forEach((e) => { const k = `${e[3]}|${e[4]}`; const x = m.get(k) || { kind: e[3], id: e[4], first: +e[5], best: 0 }; x.best = Math.max(x.best, +e[5]); m.set(k, x); });
      const v = [...m.values()], av = (f) => Math.round((v.reduce((a, x) => a + f(x), 0) / v.length) * 10) / 10;
      out.push("", `## Điểm: trung bình ${av((x) => x.best)}/10 (lần đầu ${av((x) => x.first)}) · đạt 8/10: ${v.filter((x) => x.best >= PASS).length}/${v.length} chỗ · ${gs.length} lần chấm`);
      const tl = gs.filter((e) => e[3] === "tu-tra-loi" && e[6] !== "");
      if (tl.length) { const a3 = (i) => Math.round((tl.reduce((n, e) => n + (+e[i] || 0), 0) / tl.length) * 10) / 10; out.push(`- Tự trả lời (${tl.length} lần): Nhanh ${a3(6)}/4 · Rõ ${a3(7)}/3 · Đúng ${a3(8)}/3`); }
      const low = v.filter((x) => x.best < PASS).sort((a, b) => a.best - b.best).slice(0, 3);
      if (low.length) out.push(`- Thấp nhất: ${low.map((x) => `${KLAB[x.kind] || x.kind} ${x.id} (${x.best})`).join(", ")}`);
    }
    if (S.patUse && Object.keys(S.patUse).length) out.push(`- Mẫu câu đã dùng đúng: ${Object.entries(S.patUse).map(([g, a]) => `nhóm ${g} (${a.length} lượt)`).join(", ")} · đã thuộc ${patLearned()}/8 nhóm`);
    const top = WORDS.filter((w) => wordSt(w) === "vap").sort((a, b) => errCount(b) - errCount(a)).slice(0, 5);
    if (top.length) { out.push("", "## Còn vấp nhiều nhất"); top.forEach((w) => out.push(`- ${w.term} — sai ${errCount(w)} lần`)); }
    const rv = d.ev.filter((e) => e[2] === "r");
    if (rv.length) {
      const KIND = { w: "từ", q: "câu hỏi", n: "mục nạp", s: "bước demo", p: "câu ngắn", m: "đọc lại từ", k: "từ khóa chặng", kq: "câu khách hỏi", kp: "câu dẫn dắt", kr: "câu cứu cánh", f: "lỗi sửa câu lặp" }, by = {};
      rv.forEach((e) => { const k = KIND[String(e[3]).split(":")[0]] || "khác"; by[k] = (by[k] || 0) + 1; });
      const nm = (key) => { const [p, ...r] = String(key).split(":"); const x = r.join(":"); if (p === "s") { const [cid, i] = r; const c = DEMOS.find((y) => y.id === cid); return `${c ? c.title : cid} bước ${+i + 1}`; } return x; };
      const other = rv.filter((e) => !/^[wq]:/.test(e[3]));
      const last = new Map(); other.forEach((e) => last.set(e[3], e[4]));
      const vap = [...last].filter(([, g]) => g === 0).map(([k]) => nm(k)), up = [...last].filter(([k, g]) => g === 2 && S.srs[k] && S.srs[k].b >= 3).map(([k]) => nm(k));
      out.push("", `## Thẻ ôn: ${rv.length} lần`, `- Theo loại: ${Object.entries(by).map(([k, n]) => `${k} ${n}`).join(" · ")}`);
      if (vap.length) out.push(`- Vấp: ${vap.join(", ")}`);
      if (up.length) out.push(`- Lên nấc Trôi chảy: ${up.join(", ")}`);
      const napR = [...new Set(rv.filter((e) => String(e[3]).startsWith("n:")).map((e) => e[3].slice(2)))];
      if (napR.length) out.push(`- Mục nạp đã học: ${napR.join(", ")}`);
    }
    // Đề xuất cham-giong-tren-may: giọng đo trên máy (log "u") và sửa câu trên máy (log "k")
    const uv = d.ev.filter((e) => e[2] === "u" && e[6] !== "");
    if (uv.length) {
      const avg = (xs) => xs.length ? (xs.reduce((n, x) => n + +x, 0) / xs.length).toFixed(1).replace(".", ",") : "–";
      const cf = uv.filter((e) => e[5] !== "").map((e) => e[5]), slow = uv.filter((e) => e[10] !== "" && +e[10] > 2).length;
      out.push("", `## Giọng (đo trên máy): ${uv.length} lần nói`, `- Trôi chảy trung bình ${avg(uv.map((e) => e[6]))}/3 · ngừng lâu ${uv.reduce((n, e) => n + (+e[7] || 0), 0)} lần · đoạn nói liền dài nhất ${Math.max(...uv.map((e) => +e[8] || 0)).toString().replace(".", ",")} giây`);
      const alt = uv.reduce((n, e) => n + (+e[12] || 0), 0);
      out.push(`- Máy nghe chắc chắn trung bình ${avg(cf)} (0–1)${slow ? ` · ${slow} lần chậm hơn 2× giọng mẫu` : ""}${alt ? ` · Loomi chọn cách nghe khớp từ đang học ${alt} lần` : ""}`);
    }
    const kv = d.ev.filter((e) => e[2] === "k");
    if (kv.length) {
      const cm = kv.filter((e) => Array.isArray(e[4])), rules = {}, miss = new Set(), olds = new Set();
      cm.forEach((e) => { e[4].forEach((id) => (rules[id] = (rules[id] || 0) + 1)); (e[7] || []).forEach((m) => miss.add(m)); (e[8] || []).forEach((m) => olds.add(m)); });
      out.push("", `## Sửa trên máy: ${cm.length} câu chốt câu đúng`);
      if (Object.keys(rules).length) out.push(`- Luật đã tự sửa: ${Object.entries(rules).map(([k, n]) => `${k}×${n}`).join(" · ")}`);
      const self = cm.reduce((n, e) => n + (+e[5] || 0), 0); if (self) out.push(`- Chỗ bạn tự sửa (Hiệu đính hoặc tự viết): ${self}`);
      const bi = kv.filter((e) => e[3] === "bi-tu"); if (bi.length) out.push(`- Bí từ đã nói: ${bi.map((e) => `${e[4]}${e[5] ? " → " + e[5] : " (chưa biết)"}`).join(" · ")}`);
      const dict = kv.filter((e) => e[3] === "tu-dien"); if (dict.length) out.push(`- Từ tự thêm: ${dict.map((e) => `${e[4]} = ${e[5]}`).join(" · ")}`);
      if (miss.size) out.push(`- Tiếng Việt Loomi chưa biết: ${[...miss].join(", ")}`);
      if (olds.size) out.push(`- Lỗi cũ gặp lại: ${[...olds].join(", ")}`);
      const bad = kv.filter((e) => e[3] === "luat-sai" || e[3] === "cap-sai"); if (bad.length) out.push(`- Bạn báo sửa sai: ${bad.map((e) => e[4]).join(", ")}${Object.keys(S.ruleOff || {}).length ? ` · luật đang tắt: ${Object.keys(S.ruleOff).join(", ")}` : ""}`);
    }
    const rd = [...new Set(d.ev.filter((e) => e[2] === "o").map((e) => e[3]))], apr = new Set(d.ev.filter((e) => e[2] === "a").map((e) => e[3]));
    const mic = (S.micLog || []).filter((e) => e[0] === day);
    if (rd.length || apr.size || mic.length) { out.push("", "## Khác"); if (mic.length) out.push(`- Micro lỗi: ${mic.map((e) => `${e[1].slice(0, 5)} ${e[2]}`).join(" · ")}`, `- Giọng đọc mẫu: ${voiceName()}`); if (rd.length) out.push(`- Bài đọc đã mở: ${rd.join(", ")}`); if (apr.size) out.push(`- Mục Nạp đã duyệt trong app: ${apr.size}`); }
    const napN = d.ev.filter((e) => e[2] === "n").length;
    if (napN) out.push("", `## Nạp: ${napN} mục · xem tab Nạp bài`);
    const stepsAll = D.demos.reduce((a, c) => a + c.steps.length, 0), stepsDone = D.demos.reduce((a, c) => a + doneCount(c), 0);
    out.push("", "## Tổng đến nay", `- Lượt: ${luotCount()}/470 · giai đoạn ${stageOf(luotCount())}`, `- Từ đã ổn: ${WORDS.filter(mastered).length}/${WORDS.length}`, `- Bước demo đã luyện: ${stepsDone}/${stepsAll}`, `- Sao lưu lần cuối: ${backupLabel()}`);
    return out.join("\n");
  }
  let curSummary = "";
  const markSent = (day) => { S.sumSent[day] = new Date().toISOString(); S.sumRetry = S.sumRetry.filter((x) => x !== day); save(); };
  const claudeWrote = (day) => (D.sessions || []).some((x) => x.date === day);
  const dayTag = (day) => (claudeWrote(day) ? ["on", "Claude đã ghi"] : S.sumSent[day] ? ["hoc", "Đã gửi"] : ["cho", "Chưa gửi"]);
  // Có token: tới Tổng kết là gửi tóm tắt cả ngày (bản đủ tới lúc đó). Lỗi mạng thì gửi lại khi mở app.
  function sendSummary(day) {
    return ghPut(`${GHP.choGhi}/${day}-tom-tat-${stamp()}.md`, summaryText(day), `Tóm tắt ngày ${day} từ app`).then(() => markSent(day));
  }
  function autoSendSummary() {
    if (!hasGH()) return;
    const day = today();
    sendSummary(day).catch(() => { if (!S.sumRetry.includes(day)) S.sumRetry.push(day); save(); });
  }
  function retrySummaries() {
    if (!hasGH() || !navigator.onLine || !S.sumRetry.length) return;
    S.sumRetry.slice().forEach((day) => sendSummary(day).catch(() => {}));
  }
  function viewSummary(day) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day || "")) return viewProgress();
    curSummary = summaryText(day);
    const L = doneLuot().filter((e) => e[0] === day);
    const mins = (() => { const t = S.log.filter((e) => e[0] === day).map((e) => e[1]).sort(); if (t.length < 2) return 0; const [a, b] = [t[0], t[t.length - 1]].map((x) => +x.slice(0, 2) * 60 + +x.slice(3)); return b - a; })();
    const wd = new Set(S.log.filter((e) => e[0] === day && (e[2] === "w" || e[2] === "r")).map((e) => e[3])).size;
    return subHead("Tiến độ", "tiendo", `Tóm tắt ${day === today() ? "hôm nay" : fmtDay(day)}`, "") +
      `<div class="g3">${[[fmtN(L.reduce((n, e) => n + (e[4] === "ngan" ? 0.5 : 1), 0)), "lượt"], [`${mins}'`, "đã học"], [wd, "mục đã luyện"]].map(([n, l], k) => `<div class="stat t${k}"><div class="n">${n}</div><div class="l">${l}</div></div>`).join("")}</div>
      <div class="card"><div class="xs muted" style="font-weight:700;margin-bottom:8px">BẢN ĐỂ DÁN CHO CLAUDE</div><pre class="sumtext">${esc(curSummary)}</pre></div>
      <div class="small muted">${hasGH() ? "Gửi vào repo riêng: lần mở Claude Code tới sẽ ghi lượt và cập nhật sổ lỗi." : "Dán vào chat Claude Code để ghi lượt và cập nhật sổ lỗi."}</div>
      ${hasGH() ? `<button class="btn primary" data-act="ghsum" data-day="${day}" ${ghBusy ? "disabled" : ""}>${ghBusy ? "Đang gửi…" : "Gửi vào repo"}</button>` : ""}
      <div class="g2"><button class="btn ${hasGH() ? "soft" : "primary"}" data-act="copysum">Copy</button>${navigator.share ? `<button class="btn soft" data-act="sharesum">Gửi…</button>` : ""}</div>`;
  }

  /* ---------- Cài đặt & sao lưu, Kết nối Claude ---------- */
  // Cài đặt → Giọng đọc (2026-12-29): chỉ giọng người thật en-US có trên iPhone này; "Tự chọn" = giọng tốt nhất Loomi tìm được
  function voiceRow() {
    if (!("speechSynthesis" in window)) return "";
    if (!voice) pickVoice();
    const vs = usVoices(), cur = S.settings.voice && vs.some((v) => v.voiceURI === S.settings.voice) ? S.settings.voice : "";
    const opts = [`<option value="">Tự chọn · ${esc(voiceName())}</option>`].concat(vs.map((v) => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === cur ? "selected" : ""}>${esc(v.name)}</option>`)).join("");
    return `<div class="li" style="flex-wrap:wrap;gap:8px"><span class="grow"><b style="display:block;font-weight:600">Giọng đọc mẫu (Anh–Mỹ)</b><span class="xs muted">${vs.length ? `${vs.length} giọng en-US trên máy · giọng có chữ Premium/Enhanced nghe tự nhiên nhất` : "Chưa thấy giọng en-US: mở lại trang này sau vài giây"}</span></span>
      <select class="fi inline" id="voicepick" style="max-width:100%">${opts}</select><button class="sbtn" data-act="sayvoice">${ic("play", 14, 1)}Nghe thử</button>
      <span class="xs muted" style="flex-basis:100%">Muốn giọng hay hơn: Cài đặt iPhone → Trợ năng → Nội dung được đọc → Giọng nói → Tiếng Anh (Mỹ) → tải giọng Ava hoặc Zoe (Premium), rồi mở lại Loomi.</span></div>`;
  }
  function viewSettings() {
    const cfg = aiCfg();
    return subHead("Tiến độ", "tiendo", "Cài đặt &amp; sao lưu", "") +
      `<div class="lab">Giao diện</div><div class="seg">${[["auto", "Theo iPhone"], ["dark", "B · Tối"], ["light", "C · Sáng"]].map(([k, t]) => `<button class="${S.settings.mode === k ? "on" : ""}" data-act="setmode" data-m="${k}">${t}</button>`).join("")}</div>
      <div class="lab">Học</div><div class="card list">
        ${voiceRow()}
        <div class="li"><span class="grow" style="font-weight:600">Hiện tiếng Việt khi học</span><button class="switch ${S.settings.vi ? "on" : ""}" role="switch" aria-checked="${!!S.settings.vi}" data-act="vi" aria-label="Hiện tiếng Việt"></button></div>
        <button class="li" data-go="tiendo/claude"><span class="grow"><b style="display:block;font-weight:600">Kết nối Claude</b><span class="xs muted">${cfg.key ? `${modelName()} · đã kết nối` : "Chưa kết nối · đang dùng bản mẫu"}</span></span>${ic("chev", 18)}</button>
        <button class="li" data-go="tiendo/github"><span class="grow"><b style="display:block;font-weight:600">Kết nối GitHub</b><span class="xs muted">${hasGH() ? "Đã kết nối · Nạp và sao lưu tự gửi" : "Chưa kết nối · đang copy rồi dán"}</span></span>${ic("chev", 18)}</button>
        <div class="li"><span class="grow"><b style="display:block;font-weight:600">Lượt đã học trước khi app tự đếm</b><span class="xs muted">Số Claude đã đếm theo cách cũ (mỗi ~20' = 1 lượt)</span></span><input class="fi inline" id="luotbase" type="number" min="0" step="1" inputmode="numeric" value="${+S.luotBase || 0}" style="width:76px;text-align:center;padding:8px"></div></div>
      <div class="lab">Sao lưu tiến độ</div><div class="card list">
        <div class="li"><span class="grow"><b style="display:block;font-weight:600">Sao lưu lần cuối</b><span class="xs muted">${S.backupAt ? `${fmtDay(S.backupAt)} · nhắc lại sau 7 ngày` : "Tiến độ chỉ nằm trên iPhone này"}</span></span>${pill(S.backupAt && daysSince(S.backupAt) < 7 ? "on" : "vap", S.backupAt ? (daysSince(S.backupAt) ? `${daysSince(S.backupAt)} ngày trước` : "hôm nay") : "chưa có")}</div>
        ${hasGH() ? `<button class="li" data-act="ghbackup"><span class="grow"><b style="display:block;font-weight:600">${ghBusy ? "Đang sao lưu…" : "Sao lưu vào repo riêng ngay"}</b><span class="xs muted">${ghCfg().autoBackup === false ? "Tự sao lưu đang tắt" : "App tự sao lưu mỗi 7 ngày khi mở app"}</span></span>${ic("chev", 18)}</button>` : ""}
        <button class="li" data-act="export"><span class="grow" style="font-weight:600">Xuất file sao lưu</span>${ic("chev", 18)}</button>
        <button class="li" data-act="import"><span class="grow" style="font-weight:600">Nhập lại từ file sao lưu</span>${ic("chev", 18)}</button></div>
      <div class="lab">Bắt đầu lại</div><div class="card list">
        <button class="li" data-act="resetall"><span class="grow"><b style="display:block;font-weight:600">Bắt đầu lại từ lượt 1</b><span class="xs muted">${S.resetAt ? `Lần reset trước: ${fmtDay(S.resetAt.slice(0, 10))} · ` : ""}Xóa tiến độ, giữ cài đặt và mục đã nạp</span></span>${ic("chev", 18)}</button>
        ${localStorage.getItem(KEY + ".truoc-reset") ? `<button class="li" data-act="undoreset"><span class="grow" style="font-weight:600">Lấy lại tiến độ trước khi reset</span>${ic("chev", 18)}</button>` : ""}</div>
      <div class="lab">Hướng dẫn</div><div class="card list"><button class="li" data-act="gopen"><span class="grow" style="font-weight:600">Xem lại cách dùng Loomi</span>${ic("chev", 18)}</button>
        <button class="li" data-act="napguideopen2"><span class="grow" style="font-weight:600">Nạp được xử lý thế nào</span>${ic("chev", 18)}</button></div>
      <div class="card list"><button class="li" data-go="tiendo/moi"><span class="grow" style="font-weight:600">Có gì mới</span>${ic("chev", 18)}</button></div>
      <div class="xs muted center">${verLabel()}</div>
      <input type="file" id="importfile" accept=".json,application/json" hidden>
      <div class="xs muted">${hasGH() ? "Đã kết nối GitHub: sao lưu tự vào repo riêng. Xuất file vẫn dùng được khi cần." : "Xuất file rồi gửi sang máy tính cho Claude cất vào bản sao lưu riêng."} File sao lưu không chứa API key hay token.</div>`;
  }
  /* Có gì mới: mỗi lần đổi app thì THÊM một mục lên đầu, dạng "{ items: [" (KHÔNG ghi v):
     deploy.py tự điền v = số bản được deploy, GitHub Actions commit lại vào loomi-src.
     Mỗi dòng: [chữ ngắn, đường dẫn trong app]; {today} = hôm nay, {lastnap} = mục nạp mới nhất. */
  const WHATS_NEW = [
    { v: "2026123004", items: [
      ["Bắt đầu lại từ lượt 1: Cài đặt → Bắt đầu lại; xóa tiến độ, giữ cài đặt và mục đã nạp, bản cũ cất để lấy lại", "tiendo/caidat"],
      ["Lượt học dở từ bản cũ: Hôm nay báo và cho chọn học tiếp hoặc bỏ để học lượt mới theo chủ đề", ""],
      ["Tóm tắt ghi số phiên bản app và đánh dấu lượt soạn theo cấu trúc cũ; sửa dòng Phiếu lượt bị ghi nhầm", "tiendo"],
    ] },
    { v: "2026123003", items: [
      ["Mẫu câu có mẹo ngữ pháp cho cả 8 nhóm, kèm câu sai → đúng; luyện thêm câu khác cùng mẹo (chọn từ điền chỗ trống)", ""],
      ["Phản xạ có thêm 20 câu khách hỏi quanh demo (chủ đề Khách hỏi); xen kẽ chủ đề Giao tiếp và Công việc", ""],
      ["Hôm nay báo trước chủ đề và 3 bậc cho mọi loại lượt; bấm Bắt đầu học đúng lượt đã báo", ""],
      ["Lượt Nghe: chép sai chữ có âm khó thì có màn Luyện âm: cách đọc, nghe cặp từ và thử tai, đọc lại; tóm tắt có dòng Luyện âm", ""],
      ["Lượt Demo, Nghe, Viết & đọc cũng học theo một chủ đề: ① 5 từ (kèm thẻ đồng nghĩa, trái nghĩa) → ② 1 mẫu câu → ③ hai kỹ năng", ""],
      ["Lượt Nghe: nghe cả hội thoại của chủ đề, bấm mới hiện chữ và nghĩa, tự chấm mức hiểu, rồi nghe chép 3 câu trong bài", ""],
      ["Lượt Viết & đọc: đọc bài cùng chủ đề, trả lời 3 câu hỏi, viết tin nhắn Slack theo ý tiếng Việt rồi so với tin nhắn mẫu", ""],
      ["Mỗi lượt 1 khung mẫu câu (trước đây lượt Phản xạ có thể 2)", ""],
    ] },
    { v: "2026123002", items: [
      ["Kho theo chủ đề có thêm Nghe (40 hội thoại), Đọc (15 bài đọc), Viết (30 tin nhắn mẫu) và 34 câu hỏi Đề 2–4 cho giai đoạn 2", "tiendo/kho"],
    ] },
    { v: "2026123001", items: [
      ["Bỏ nghe chậm 0.75: mọi nút nghe chỉ còn một nút Nghe; chưa rõ thì nghe lại", ""],
      ["Màn học gọn hơn, mỗi màn một việc: bỏ màn giới thiệu lượt; mục bạn đã nạp tách thành Nghe và hiểu → Nói; màn Nghe câu hỏi chỉ còn nghe và Hiện chữ; bản Mở rộng gập lại", ""],
      ["Lượt Viết: Loomi sửa bài ngay trên máy từng câu, không cần copy sang Claude", ""],
      ["Lượt Phản xạ học theo một chủ đề: ① Học từ (nghe rồi chọn nghĩa, thẻ từ cùng nhóm) → ② Mẫu câu (nghe điền, luyện theo mẫu) → ③ Nghe + Phản xạ, câu cuối nói dài", ""],
      ["Hôm nay báo trước lượt gồm gì: chủ đề, 3 bậc, kỹ năng của lượt này và lượt sau", ""],
      ["Lượt ngắn 10': 3 từ rồi 3 câu cùng chủ đề", ""],
      ["Tổng kết có Phiếu lượt: lượt này lấy gì từ kho, phần nào còn thiếu; tóm tắt gửi Claude có cả phiếu", "tiendo"],
      ["Tiến độ › Kho theo chủ đề: mỗi chủ đề còn bao nhiêu mục ở 7 phần, phần nào sắp có", "tiendo/kho"],
      ["Chủ đề theo danh sách 18 chủ đề (Giao tiếp, Hằng ngày, Công việc); từ, câu hỏi, mẫu câu chọn đúng chủ đề, không lặp chủ đề hai lượt liền", "tiendo/kho"],
      ["Thẻ từ có phiên âm, nút nghe và ghi âm để đọc to; mỗi lượt tối đa 3 thẻ đồng nghĩa, trái nghĩa", ""],
      ["Thẻ đồng nghĩa, trái nghĩa: trả lời xong hiện như thẻ từ chính; chạm cụm “hay đi với” để lật xem câu ví dụ", ""],
      ["Màn Đánh giá câu nói gọn hơn: câu hỏi to, có nút nghe lại; chỗ chưa đúng gạch ngay trong câu bạn nói; nút chỉ còn “Lưu”", ""],
    ] },
    { v: "2026122902", items: [
      ["Có thêm 82 câu hỏi IELTS Part 1, trả lời 3 mức theo việc BA của bạn: Học thêm → Câu hỏi giao tiếp → nút IELTS", "them/hoi"],
      ["Cuối danh sách IELTS có 36 đề nói dài Part 2–3 để xem trước (chưa vào bài học, cần B1)", "them/hoi"],
      ["Mỗi câu IELTS có mục 💼 Từ ngành (bấm để nghe); nói chen tiếng Việt bằng Bí từ thì Loomi đổi được sang các từ này", "them/hoi"],
    ] },
    { v: "2026122901", items: [
      ["Ghi âm đi ghi âm lại: Loomi giữ cả lần cuối và lần đúng nhất của mỗi câu, bấm Lần đúng nhất để nghe lại; lần bấm nhầm không còn đè mất bản cũ", "them/tu"],
      ["Nói dài, ngừng nhiều lần vẫn hiện chữ tới cuối câu; ghi xong giọng mẫu và Giọng mình phát to như thường", "them/tu"],
      ["Chọn giọng đọc mẫu Anh–Mỹ và nghe thử ở Cài đặt → Giọng đọc mẫu; Loomi không còn lỡ dùng giọng đồ chơi của iPhone", "tiendo/caidat"],
    ] },
    { v: "2026122311", items: [
      ["Nghe đúng hơn: Loomi xem vài cách iPhone nghe được và chọn cách khớp với từ bạn đang học (vd “in voice” → “invoice”); Bí từ chọn cách nghe tiếng Việt mà từ điển hiểu được", "them/tu"],
    ] },
    { v: "2026122310", items: [
      ["Trả lời lại bằng câu khác: Loomi làm câu đúng mới theo câu vừa nói, không so với câu đúng đã lưu lần trước", "them/tu"],
    ] },
    { v: "2026122309", items: [
      ["Loomi sửa trên máy ngay ở màn trả lời, trong lúc bạn nói; màn Đánh giá chỉ còn câu đã sửa để bạn chốt", "them/tu"],
      ["Ô Câu đúng có micro: nói cả câu đúng là thay chữ trong ô; nút Lưu luôn lưu đúng câu đang nằm trong ô", "them/tu"],
    ] },
    { v: "2026122308", items: [
      ["Có sẵn vài mục nạp mẫu để thử thẻ Cấu trúc câu và Ngữ pháp; khung câu bạn nạp hiện ở ô Mẫu câu kể cả khi thuộc giai đoạn sau", "them/tu"],
    ] },
    { v: "2026122307", items: [
      ["Màn Đánh giá giờ tự sửa 31 lỗi ngữ pháp quen thuộc (bộ luật đã duyệt), mỗi chỗ có lý do ngắn", "them/tu"],
      ["Mục bạn nạp chia theo Loại: Từ vựng thành thẻ từ và vào Bí từ; Cấu trúc câu thành thẻ nói câu của bạn theo khung; Ngữ pháp thành thẻ mẹo và luật sửa câu", "them/tu"],
    ] },
    { v: "2026122306", items: [
      ["Bí từ biết thêm khoảng 1.000 từ đời thường (trải qua, dài, nhiều việc, mệt lả…) và hiểu cả cách nói đệm như “bị mệt lắm rồi”", "them/tu"],
    ] },
    { v: "2026122305", items: [
      ["Dưới ô Câu trả lời: Loomi báo từ tiếng Việt nào từ điển trên máy chưa có, kèm cách đổi bằng Dịch của iPhone", "them/tu"],
    ] },
    { v: "2026122304", items: [
      ["Đang nói tiếng Anh mà bí từ: bấm 🇻🇳 Bí từ ngay trong ô micro, nói tiếng Việt, Loomi đổi sang tiếng Anh đúng chỗ rồi tự nghe tiếng Anh tiếp, không phải dừng ghi", "them/tu"],
      ["Chữ bạn nói hiện vào ô Câu trả lời ngay trong lúc nói", "them/tu"],
    ] },
    { v: "2026122303", items: [
      ["Bí từ thành nút bật/tắt như micro: nút đỏ nhấp nháy và chữ “Đang nghe” là Loomi đang nghe; nghe xong hiện “Nghe được «…» → đã chèn …”", "them/tu"],
      ["Nghe tiếng Việt xong bấm micro tiếng Anh nghe lại được ngay", "them/tu"],
    ] },
    { v: "2026122302", items: [
      ["Đánh giá câu bạn nói chạy ngay trên máy: Loomi sửa lỗi quen thuộc kèm lý do ngắn, bạn chốt câu đúng (có thể nhờ Hiệu đính của iPhone)", "them/tu"],
      ["Ô Câu trả lời có nút Xóa hết và nút 🇻🇳 Bí từ: nói tiếng Việt, Loomi đổi sang tiếng Anh", "them/tu"],
      ["Sau mỗi lần nói: dòng Trôi chảy (ngừng lâu, đoạn nói liền) và nút So với mẫu", "them/tu"],
      ["Nút Tích hợp Claude: dự kiến triển khai sau, thay cho copy dán sang app Claude", "them/tu"],
    ] },
    { v: "2026122301", items: [
      ["Ghi âm: dừng xong bấm nói lại được ngay, không còn mất lần nói mới", "them/tu"],
      ["Mọi nút nghe và Giọng mình: bấm một lần là nghe, bấm lần nữa là ngưng (bỏ thanh Ngưng nổi)", "them/tu"],
    ] },
    { v: "2026122217", items: [
      ["Nút Ngưng ở góc trên: hiện khi đang đọc mẫu, phát giọng mình hoặc ghi âm; bấm là dừng hết", "them/tu"],
    ] },
    { v: "2026122216", items: [
      ["Từ của tôi: bấm micro đọc từ và câu mẫu, Loomi gợi ý chấm", "them/tu"],
      ["Bước demo: micro dưới từng câu, chấm Vấp / Tạm ổn / Trôi chảy", "them/demo"],
      ["Nói gì ở chặng này: câu dẫn dắt, từ khóa, câu khách hỏi, cứu cánh", "them/demo/c3/kit"],
      ["Lượt Demo: Chuẩn bị 1 phút đầu lượt, 1 câu khách hỏi cuối lượt", "today"],
      ["Đúc kết nhỏ: đã làm, cần sửa, lượt sau Loomi sẽ làm gì", "them/tu"],
      ["Từ máy chưa nghe rõ được đọc lại ở đầu lượt sau", "today"],
      ["Mỗi ngày một từ lên tối đa 1 nấc; Đã ổn cần 3 ngày Trôi chảy", "them/tu"],
    ] },
    { v: "2026122214", items: [
      ["Điểm 1–10 cho mỗi lần nói và cả lượt; đạt là 8/10, chưa đạt vẫn học tiếp", "tiendo"],
      ["Tự trả lời chấm Nhanh · Rõ · Đúng; nút Luyện lại khi chưa đạt", "them/hoi"],
      ["Mẫu câu giao tiếp gợi ý khi tự trả lời; Claude chấm có dùng đúng mẫu không", "them/hoi"],
      ["Micro: bấm là phản hồi ngay, nhận giọng ổn định hơn", "them/hoi"],
    ] },
    { v: "2026122212", items: [
      ["Giữ lần ghi âm cuối của mỗi câu, từ, mục: lần sau vẫn nghe lại được", "them/hoi"],
      ["Bước mới: Đánh giá câu bạn nói (chỗ sai, vì sao, từ đọc chưa rõ), rồi mới học theo mẫu", "them/hoi"],
      ["Học theo mẫu: ghi âm bản Ngắn và Mở rộng, máy chỉ ra từ đúng và từ chưa rõ", "them/hoi"],
      ["Thẻ mục Nạp: ghi âm cả câu Nói dài hơn", "them/danap"],
    ] },
    { v: "2026122210", items: [
      ["Số phiên bản dạng Ngày.00.Lần, xem cuối Cài đặt", "tiendo/caidat"],
    ] },
    { v: "2026122209", items: [
      ["Ghi âm câu trả lời ngay trong app, nghe lại giọng mình", "them/hoi"],
      ["Nói lại theo mẫu: máy chỉ ra từ chưa nghe rõ, gợi ý mức chấm", "them/hoi"],
      ["Chưa trả lời thì hiện gợi ý trả lời theo mẫu, không phải bản sửa", "them/hoi"],
      ["Thẻ học: chọn Nhớ / Quên rồi bấm Học tiếp; nút ‹ để quay lại thẻ trước", "them/tu"],
      ["Phiên âm chuẩn (IPA) cạnh cách đọc; chạm để xem cách đọc âm khó", "them/tu"],
    ] },
    { v: "2026122206", items: [
      ["Có gì mới ghi theo số phiên bản", "tiendo/moi"],
    ] },
    { v: "2026122204", items: [
      ["Màn Có gì mới: bấm một dòng để mở đúng chỗ", "tiendo/moi"],
    ] },
    { v: "2026122203", items: [
      ["Nạp bằng ảnh: chọn ảnh ngay trong app", "nap/new/anh"],
      ["Lọc mục nạp theo trạng thái, xóa mục chưa xử lý", "nap"],
      ["Bấm vào một mục nạp để xem lại từng bước", "{lastnap}"],
      ["Mục nạp đã thành bài: xem đã học tới đâu", "nap"],
      ["Tóm tắt giữ bài viết, câu đã sửa, thẻ ôn; tự gửi", "tiendo/ngay/{today}"],
    ] },
    { v: "2026122202", items: [
      ["Mục nạp đã duyệt tự thành thẻ học", "them/danap"],
      ["Số phiên bản theo ngày, cuối Cài đặt", "tiendo/caidat"],
    ] },
  ];
  const newKey = () => WHATS_NEW[0].v || appVer() || "moi";
  const newRoute = (g) => g.replace("{today}", today()).replace("{lastnap}", S.nap.length ? "nap/xem/" + S.nap[S.nap.length - 1].id : "nap");
  function viewWhatsNew() {
    if (S.seenNew !== newKey()) { S.seenNew = newKey(); save(); }
    return subHead("Cài đặt", "tiendo/caidat", "Có gì mới", "Bấm một dòng để mở đúng chỗ đó.") +
      WHATS_NEW.slice(0, 8).map((w) => `<div class="lab">${verText(w.v || appVer())}${(w.v || appVer()) === appVer() ? " · đang dùng" : ""}</div><div class="card list">${w.items.map(([t, g]) =>
        `<button class="li" data-go="${esc(newRoute(g))}"><span class="grow" style="font-weight:600">${esc(t)}</span>${ic("chev", 18)}</button>`).join("")}</div>`).join("");
  }
  // Số phiên bản dạng YYYYMMDDNN (deploy.py tự đặt) → "Phiên bản 22.00.00"
  const appVer = () => ((((document.querySelector('script[src*="app.js"]') || {}).src || "").match(/[?&]v=(\d+)/)) || [])[1] || "";
  // Hiện dạng Ngày.00.Lần (người dùng chọn 2026-12-22): lần deploy đầu ngày 22 = 22.00.00, lần sau 22.00.01…
  const p2 = (n) => String(n).padStart(2, "0");
  const verText = (v) => !v ? "" : v.length === 10 ? `Phiên bản ${v.slice(6, 8)}.${p2(Math.floor((+v.slice(8) - 1) / 100))}.${p2((+v.slice(8) - 1) % 100)}` : `Phiên bản ${v}`;
  function verLabel() { return verText(appVer()); }
  let aiTest = "";
  function viewClaude() {
    const cfg = aiCfg();
    return subHead("Cài đặt", "tiendo/caidat", "Kết nối Claude", "Claude sửa câu ngay trong lượt học, không phải dán sang app khác.") +
      `<div class="card col" style="gap:14px">
        <label><span class="fl">API key</span>${cfg.key ? `<div class="row fi inline" style="min-height:50px"><span class="grow">sk-ant-••••••••${esc(cfg.key.slice(-4))}</span>${pill("on", "Đã lưu")}</div>`
          : `<input class="fi" id="aikey" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="sk-ant-…">`}</label>
        <label><span class="fl">Model</span><select class="fi inline" id="aimodel">${MODELS.map(([v, t]) => `<option value="${v}" ${(cfg.model || MODELS[0][0]) === v ? "selected" : ""}>${t}</option>`).join("")}</select></label>
        ${cfg.key ? `<div class="g2"><button class="sbtn" style="justify-content:center" data-act="aitest">Thử một câu</button><button class="sbtn danger" style="justify-content:center" data-act="aidel">Xóa key</button></div>`
          : `<button class="btn primary" data-act="aisave">Lưu key</button>`}
        ${aiTest ? `<div class="small">${aiTest}</div>` : ""}</div>
      <div class="card col small" style="gap:10px">
        <div class="row" style="align-items:flex-start"><span class="acc">${ic("key", 18, 2.2)}</span><span>Key chỉ lưu trên iPhone này. Không vào file sao lưu, tóm tắt hay khối Nạp bài.</span></div>
        <div class="row" style="align-items:flex-start"><span class="acc">${ic("chart", 18, 2.2)}</span><span>Ước tính ~3.600đ mỗi lượt Phản xạ với Opus 5.5. Đặt giới hạn chi tiêu trong Claude Console.</span></div>
        <div class="row" style="align-items:flex-start"><span class="acc">${ic("repeat", 18, 2.2)}</span><span>Mất mạng hoặc hết tiền: app tự hiện bản mẫu và nút Nhờ Claude sửa.</span></div>
        <div class="row" style="align-items:flex-start"><span class="acc">${ic("link", 18, 2.2)}</span><span>Tạo key ở platform.claude.com (tài khoản Console, khác gói claude.ai).</span></div></div>`;
  }

  /* ---------- Phiếu chấm kiểm tra (L000 và mỗi 72 lượt) ----------
     Chỉ có ô điền theo mẫu cuối bo-de-kiem-tra.md; đề không nằm trong app. Lưu: gửi vào repo riêng (cho-ghi/) hoặc copy. */
  const TEST_SET = { 0: 1, 72: 2, 144: 3, 216: 4, 288: 5, 360: 6, 432: 2, 470: 1 };
  const testMark = () => { const c = luotCount(); return c >= 470 ? 470 : Math.floor(c / 72) * 72; };
  const testDue = () => { const m = testMark(); return m >= 72 && !S.tests.some((x) => x.l === m); };
  const lname = (n) => `L${String(n).padStart(3, "0")}`;
  function viewPhieu() {
    const m = testMark(), done = S.tests.filter((x) => x.l === m).slice(-1)[0];
    const num = (id, ph, w) => `<input class="fi inline" id="${id}" type="number" min="0" inputmode="numeric" placeholder="${ph}" style="width:${w || 72}px;text-align:center;padding:8px">`;
    const line = (label, inner) => `<div class="row" style="justify-content:space-between;gap:8px;min-height:46px"><span class="small" style="font-weight:600">${label}</span><span class="row" style="gap:6px">${inner}</span></div>`;
    return subHead("Tiến độ", "tiendo", "Phiếu chấm kiểm tra", "Làm bài theo bộ đề trên máy tính, ghi âm cả buổi, rồi điền ngay ở đây.") +
      `${done ? `<div class="card small">${pill("on", "Đã lưu")} Phiếu ${lname(m)} đã lưu ngày ${fmtDay(done.day)}. Điền lại sẽ thành một phiếu mới.</div>` : ""}
      <div class="card col" style="gap:4px">
        ${line("Lượt kiểm tra", `<span class="small muted">L</span>${num("pl", "", 76).replace('placeholder=""', `value="${m}"`)}`)}
        ${line("Bộ đề", `<select class="fi inline" id="pbo" style="width:76px;padding:8px">${[1, 2, 3, 4, 5, 6].map((b) => `<option ${b === (TEST_SET[m] || 1) ? "selected" : ""}>${b}</option>`).join("")}</select>`)}</div>
      <div class="lab">Phần 1 · Tự giới thiệu</div><div class="card col" style="gap:4px">
        ${line("Nói liền được", `${num("p1m", "phút", 64)}<span class="xs muted">:</span>${num("p1s", "giây", 64)}`)}
        ${line("Số lần chen tiếng Việt", num("p1vi", "lần"))}</div>
      <div class="lab">Phần 2 · Demo Chặng 2</div><div class="card col" style="gap:4px">
        ${line("Tổng thời gian (phút)", num("p2m", "phút"))}
        ${line("Thời gian nhìn kịch bản (%)", num("p2p", "%"))}</div>
      <div class="lab">Phần 3 · 10 câu hỏi</div><div class="card col" style="gap:10px">
        <div class="xs muted">Bấm một lần: ✓ bắt đầu trả lời trong 5 giây. Bấm lần nữa: ✗ không kịp.</div>
        <div class="g5" style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">${Array.from({ length: 10 }, (_, k) => `<button class="chip" style="justify-content:center;min-height:46px" data-act="pqt" data-k="${k}" data-v="">${k + 1}</button>`).join("")}</div>
        <div class="small">Tổng ✓: <b id="pqsum">0</b> / 10</div>
        <label><span class="fl">Câu bí nhất</span><input class="fi" id="pbi" type="text" maxlength="60" placeholder="Vd: câu 7" autocomplete="off"></label></div>
      <label><span class="fl">Ghi chú (tự nhận xét)</span><textarea class="fi" id="pnote" rows="3" placeholder="Vd: phần demo bước 5 còn phải nhìn kịch bản nhiều"></textarea></label>
      <div class="xs muted">Không ghi tên khách, tên công ty hay link nội bộ.</div>
      <button class="btn primary" data-act="phieusave" ${ghBusy ? "disabled" : ""}>${ghBusy ? "Đang gửi…" : hasGH() ? "Lưu và gửi vào repo" : "Lưu và copy"}</button>
      <div class="small muted center">${hasGH() ? "Phiếu tới repo riêng. Lần mở Claude Code tới sẽ ghi vào log và so với các lần trước." : "Dán phiếu vào chat với Claude Code. Kết nối GitHub ở Cài đặt thì phiếu tự gửi."}</div>`;
  }
  function phieuRead() {
    const v = (id) => (($("#" + id) || {}).value || "").trim(), n = (id) => (v(id) === "" ? "__" : String(Math.max(0, +v(id) || 0)));
    const q = [...document.querySelectorAll('[data-act="pqt"]')].map((b) => b.dataset.v);
    const l = Math.max(0, +v("pl") || 0);
    return { l, bo: +v("pbo") || 1, day: today(), p1m: n("p1m"), p1s: n("p1s"), p1vi: n("p1vi"), p2m: n("p2m"), p2p: n("p2p"), q, bi: v("pbi"), note: v("pnote") };
  }
  function phieuText(p) {
    const qs = p.q.map((x, k) => `${k + 1} ${x === "ok" ? "✓" : x === "no" ? "✗" : "__"}`).join("  ");
    return [`Kiểm tra ${lname(p.l)} · Bộ ${p.bo} · ngày ${p.day}`, "", "Phần 1 · Tự giới thiệu", `- Nói liền được: ${p.p1m} phút ${p.p1s} giây (trên 2 phút)`, `- Số lần chen tiếng Việt: ${p.p1vi}`,
      "", "Phần 2 · Demo Chặng 2", `- Tổng thời gian: ${p.p2m} phút`, `- Thời gian nhìn kịch bản: khoảng ${p.p2p} %`,
      "", "Phần 3 · 10 câu hỏi (✓ = bắt đầu trả lời trong 5 giây)", qs, `- Tổng ✓: ${p.q.filter((x) => x === "ok").length} / 10`, `- Câu bí nhất: ${p.bi || "__"}`,
      "", "Ghi chú (tự nhận xét):", p.note || "", "", "(Gửi từ app Loomi English)"].join("\n");
  }

  let ghTest = "";
  function viewGithub() {
    const c = ghCfg(), ok = hasGH();
    return subHead("Cài đặt", "tiendo/caidat", "Kết nối GitHub", "Nạp, tóm tắt và sao lưu tự tới repo riêng của bạn, không phải copy rồi dán.") +
      `<div class="card col" style="gap:14px">
        <label><span class="fl">Token GitHub (fine-grained)</span>${ok ? `<div class="row fi inline" style="min-height:50px"><span class="grow">github_pat_••••${esc(c.token.slice(-4))}</span>${pill("on", "Đã kết nối")}</div>`
          : `<input class="fi" id="ghtoken" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…">`}</label>
        <label><span class="fl">Repo riêng tư</span>${ok ? `<div class="fi inline" style="min-height:50px;display:flex;align-items:center">${esc(c.repo)}</div>`
          : `<input class="fi" id="ghrepo" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="tên-tài-khoản/tên-repo" value="${esc(c.repo || "")}">`}</label>
        ${ok ? `<div class="row" style="justify-content:space-between"><span style="font-weight:600">Tự sao lưu mỗi 7 ngày</span><button class="switch ${c.autoBackup === false ? "" : "on"}" role="switch" aria-checked="${c.autoBackup !== false}" data-act="ghauto" aria-label="Tự sao lưu"></button></div>
          <div class="g2"><button class="sbtn" style="justify-content:center" data-act="ghtest">Thử kết nối</button><button class="sbtn danger" style="justify-content:center" data-act="ghdel">Xóa token</button></div>`
          : `<button class="btn primary" data-act="ghsave">Lưu và thử</button>`}
        ${ghTest ? `<div class="small">${ghTest}</div>` : ""}</div>
      <div class="card col small" style="gap:10px">
        <div class="row" style="align-items:flex-start"><span class="acc">${ic("key", 18, 2.2)}</span><span>Token chỉ lưu trên iPhone này. Không vào file sao lưu, tóm tắt hay khối copy.</span></div>
        <div class="row" style="align-items:flex-start"><span class="acc">${ic("check", 18, 2.2)}</span><span>App chỉ tạo file mới trong repo riêng tư, không sửa hay xóa gì. Repo công khai thì app từ chối.</span></div>
        <div class="row" style="align-items:flex-start"><span class="acc">${ic("link", 18, 2.2)}</span><span>Tạo token: github.com → Settings → Developer settings → Fine-grained tokens. Chọn <b>Only select repositories</b> (chỉ repo riêng), quyền <b>Contents: Read and write</b>, hạn 90 ngày.</span></div>
        <div class="row" style="align-items:flex-start"><span class="acc">${ic("repeat", 18, 2.2)}</span><span>Mất điện thoại: thu hồi token ở cùng chỗ trên GitHub. Lỗi mạng: app quay về copy rồi dán, mục vẫn được giữ.</span></div></div>`;
  }

  function exportAll() {
    const txt = backupJson();
    const name = `loomi-english-${today()}.json`;
    try {
      const file = new File([txt], name, { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: name }).then(markBackup).catch(() => {}); return; }
    } catch (e) { /* tải xuống */ }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "application/json" }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    markBackup();
  }
  function markBackup() { S.backupAt = today(); save(); toast("Đã xuất · gửi file sang máy tính cho Claude"); render(); }
  // Bắt đầu lại từ lượt 1 (người dùng chọn 2026-12-30): xóa tiến độ, giữ cài đặt và nội dung của bạn; bản cũ cất ở khóa .truoc-reset để lấy lại
  const KEEP_ON_RESET = ["settings", "nap", "napEval", "seenDone", "myDict", "fixBook", "ruleBad", "ruleOff", "guide", "seenNew", "backupAt"];
  function resetAll() {
    const warn = S.backupAt === today() ? "" : "\n\nHôm nay bạn chưa sao lưu: nên bấm Xuất file sao lưu trước.";
    if (!confirm(`Bắt đầu lại từ lượt 1?\n\nXóa: số lượt, vòng lượt, thẻ đã học và lịch ôn, điểm, lịch sử (${S.log.length} thao tác), lượt đang dở.\nGiữ: cài đặt, giọng đọc, mục bạn đã nạp, từ điển Bí từ, kết nối Claude và GitHub.\nBản cũ vẫn được cất trên máy để lấy lại.${warn}`)) return;
    if (!confirm("Chắc chắn bắt đầu lại từ lượt 1?")) return;
    try { localStorage.setItem(KEY + ".truoc-reset", JSON.stringify({ at: new Date().toISOString(), data: S })); } catch (e) { toast("Không cất được bản cũ, chưa reset"); return; }
    const keep = {}; KEEP_ON_RESET.forEach((k) => { if (S[k] !== undefined) keep[k] = S[k]; });
    S = { ...JSON.parse(JSON.stringify(DEFAULT)), ...keep, resetAt: new Date().toISOString() };
    normalize(); migrateSrs(); PREV = null; PREVL = null; BANK = null;
    save(); toast("Đã bắt đầu lại từ lượt 1"); go("");
  }
  function undoReset() {
    let b; try { b = JSON.parse(localStorage.getItem(KEY + ".truoc-reset")); } catch (e) { b = null; }
    if (!b || !b.data) { toast("Không có bản trước khi reset"); return; }
    if (!confirm(`Lấy lại tiến độ trước khi reset (${fmtDay(String(b.at).slice(0, 10))}, ${(b.data.log || []).length} thao tác)?\n\nTiến độ từ lúc reset đến giờ (${S.log.length} thao tác) sẽ được cất ở khóa dự phòng.`)) return;
    try { localStorage.setItem(KEY + ".truoc-khi-nhap", JSON.stringify(S)); } catch (e) { /* bỏ qua */ }
    S = b.data; normalize(); migrateSrs(); PREV = null; PREVL = null;
    save(); applyMode(); toast("Đã lấy lại tiến độ cũ"); render();
  }
  function importBackup(file) {
    file.text().then((txt) => {
      let b;
      try { b = JSON.parse(txt); } catch (e) { toast("File không đọc được"); return; }
      if (!b || b.app !== "loomi-english" || !b.data || typeof b.data !== "object") { toast("Không phải file sao lưu Loomi English"); return; }
      const when = typeof b.exportedAt === "string" ? fmtDay(b.exportedAt.slice(0, 10)) : "?";
      const n = Array.isArray(b.data.log) ? b.data.log.length : 0;
      if (!confirm(`Nhập bản sao lưu ngày ${when} (${n} thao tác)?\n\nTiến độ đang có trên máy (${S.log.length} thao tác) sẽ được thay bằng bản này. Bản đang có vẫn được giữ lại một bản dự phòng.`)) return;
      try { localStorage.setItem(KEY + ".truoc-khi-nhap", JSON.stringify(S)); } catch (e) { /* bỏ qua */ }
      S = b.data; normalize(); migrateSrs();
      save(); applyMode(); toast("Đã nhập lại tiến độ"); render();
    });
  }

  /* ================= Hướng dẫn lần đầu cho cả app ================= */
  const GUIDE = [
    ["home", "Hôm nay: học một lượt", "Mỗi ngày mở app, bấm Bắt đầu. Một lượt khoảng 20 phút; xong bài là tính 1 lượt. Bận thì chọn lượt ngắn 10 phút."],
    ["inbox", "Nạp bài: gặp gì thì nạp", "Ở công việc gặp câu nói sai, từ muốn học, slide, tin nhắn… thì nạp vào. Claude đánh giá, bạn duyệt từng mục."],
    ["repeat", "Mục đã duyệt tự vào lượt sau", "App xen mục mới với mục cũ đến hạn ôn. Bạn không cần ôn riêng."],
    ["chart", "Tiến độ: bạn đang ở đâu", "Xem số lượt, giai đoạn và 7 đầu ra. Học xong thì copy tóm tắt, dán cho Claude để ghi lại."],
    ["check", "Kiểm tra mỗi 72 lượt", "Một bài kiểm tra cố định để đo tiến bộ so với lần đầu. App và Claude sẽ nhắc khi tới lượt."],
    ["settings", "Sao lưu mỗi 7 ngày", "Tiến độ chỉ nằm trên iPhone. Xuất file sao lưu gửi sang máy tính để không mất lịch sử."],
  ];
  let guideStep = 0;
  function showGuide() {
    let el = $("#guide");
    if (!el) { el = document.createElement("div"); el.id = "guide"; el.className = "guide"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Cách dùng Loomi"); document.body.appendChild(el); }
    const [i, t, d] = GUIDE[guideStep], last = guideStep === GUIDE.length - 1;
    el.innerHTML = `<div class="gin"><div class="row" style="justify-content:space-between">${logo()}<button class="link" data-act="gskip">Bỏ qua</button></div>
      <div class="grow col" style="justify-content:center;gap:16px">
        <div class="lab">Cách dùng Loomi · ${guideStep + 1}/${GUIDE.length}</div>
        <span class="iconbox t${guideStep % 3}" style="width:64px;height:64px;border-radius:20px">${ic(i, 30)}</span>
        <div class="h1" style="font-size:30px">${esc(t)}</div><div style="font-size:17px;line-height:1.5" class="muted">${esc(d)}</div>
        <div class="gpath">${GUIDE.map((g, k) => `<button class="${k === guideStep ? "on" : k < guideStep ? "done" : ""}" data-act="gto" data-k="${k}" aria-label="${esc(g[1])}">${ic(g[0], 16)}</button>`).join("<i></i>")}</div></div>
      <div class="row" style="gap:8px">${guideStep ? `<button class="btn soft" style="width:56px;flex-shrink:0" data-act="gprev" aria-label="Trước">${ic("back", 20, 2.4)}</button>` : ""}
        <button class="btn primary big" data-act="${last ? "gskip" : "gnext"}">${last ? "Bắt đầu học" : "Tiếp"} ${ic("arrow", 19, 2.4)}</button></div></div>`;
    document.body.classList.add("hide-tabs");
  }
  function closeGuide() { const el = $("#guide"); if (el) el.remove(); S.guide.app = today(); save(); render(); }

  /* ================= Render ================= */
  function render() {
    route = parseHash();
    const v = $("#view");
    const p = route.parts;
    let html = "";
    const lesson = route.tab === "luot";
    if (lesson) html = viewLesson();
    else if (route.tab === "them") {
      if (p[0] === "tu") html = p[1] ? viewWord(decodeURIComponent(p[1])) : viewWords();
      else if (p[0] === "cau") html = viewFixes();
      else if (p[0] === "demo" && p[2] === "kit") html = p[3] ? (p[4] === "xong" ? viewKitDone(p[1], p[3]) : viewKitItem(p[1], p[3], parseInt(p[4] || "0", 10))) : viewKit(p[1]);
      else if (p[0] === "demo") html = p[1] ? (p[2] != null ? viewStep(p[1], parseInt(p[2], 10)) : (p[1] === "c0" ? viewStep("c0", 0) : viewChapter(p[1]))) : viewDemoHome();
      else if (p[0] === "hoi") html = p[1] ? (p[1][0] === "t" ? viewTopic(p[1].slice(1)) : p[1][0] === "c" ? viewCue(p[1].slice(1)) : viewQuestion(p[1])) : viewQA();
      else if (p[0] === "doc") html = p[1] ? viewReader(p[1], p[2]) : viewDocs();
      else if (p[0] === "danap") html = viewNapDone();
      else html = viewLibrary();
    } else if (route.tab === "nap") html = p[0] === "new" ? viewNapForm(p[1]) : p[0] === "duyet" ? viewNapReview(p[1]) : p[0] === "xem" ? viewNapDetail(p[1])
      : p[0] === "sua" ? (() => { const n = S.nap.find((x) => x.id === p[1]); return n && !n.sent ? viewNapForm(n.type, n) : viewNap(); })() : viewNap();
    else if (route.tab === "tiendo") html = p[0] === "ngay" ? viewSummary(p[1]) : p[0] === "caidat" ? viewSettings() : p[0] === "claude" ? viewClaude() : p[0] === "github" ? viewGithub() : p[0] === "phieu" ? viewPhieu() : p[0] === "kho" ? viewKho() : p[0] === "moi" ? viewWhatsNew() : viewProgress();
    else html = viewToday();
    v.innerHTML = html;
    document.body.classList.toggle("hide-tabs", lesson || !!$("#guide"));
    if (!S.guide.app && !lesson && !$("#guide")) { guideStep = 0; showGuide(); }
    evalBar();
    document.body.classList.toggle("lesson-on", lesson);
    const navTab = { luot: "today" }[route.tab] || route.tab;
    document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === navTab));
  }

  /* ================= Sự kiện ================= */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go],[data-act],[data-tab]");
    if (!t || t.disabled) return;
    if (t.dataset.tab) { go(t.dataset.tab === "today" ? "" : t.dataset.tab); return; }
    if (t.dataset.go != null && !t.dataset.act) {
      const m = t.dataset.go.match(/^them\/demo\/(c\d+)\/(-?\d+)$/);
      if (m && +m[2] < 0) return;
      go(t.dataset.go); return;
    }
    const a = t.dataset.act;
    const L = S.cur, sc = curScreen();
    if (PLAY_ACTS.test(a)) {
      if (isPlaying(t)) { stopSpeak(); stopAudio(); return; } // bấm lần nữa là ngưng
      clickPlay = { el: t, at: Date.now() };
    }
    switch (a) {
      case "togglemode": S.settings.mode = isDark() ? "light" : "dark"; save(); applyMode(); render(); break;
      case "setmode": S.settings.mode = t.dataset.m; save(); applyMode(); render(); break;
      case "rate": S.settings.rate = +t.dataset.r; save(); document.querySelectorAll('[data-act="rate"]').forEach((b) => b.classList.toggle("on", +b.dataset.r === S.settings.rate)); break;
      case "vi": S.settings.vi = !S.settings.vi; save(); render(); break;
      case "sheet": openSheet(); break;
      case "sheetclose": closeSheet(); break;
      case "lstart": startLesson(t.dataset.t, { q: +t.dataset.q }); break;
      case "lnew": if (confirm("Bỏ lượt soạn theo bản cũ và bắt đầu lượt mới? Lượt cũ sẽ không được tính.")) { S.cur = null; PREV = null; PREVL = null; startLesson(nextType()); } break;
      case "ldrop": if (confirm("Bỏ lượt đang học dở? Lượt này sẽ không được tính.")) { S.cur = null; save(); render(); } break;
      case "lexit": stopSpeak(); stopTimers(); save(); go(L && L.type === "q1" ? `them/hoi/${L.qs[0]}` : ""); break;
      case "lnext": {
        if (sc && sc.k === "eval") { const x = ansOf(sc.u); if (!x.ai && !x.goodSaved && (x.text || "").trim()) { const el = $("#lgood"); goodFresh(qOf(sc.q), x); if (!x.goodSaved) { setGood(x, el ? el.value.trim() || localFix(x.text).fixed : localFix(x.text).fixed); commitGood(qOf(sc.q), x, L); save(); } } }
        lgo(1); break;
      }
      case "lback": { if (sc && sc.k === "answer") { const el = $("#lans"); if (el) ansOf(sc.u).text = el.value; } lgo(-1); break; }
      case "cardnext": { // thẻ từ, thẻ mục Nạp: chọn Nhớ/Quên trước, bấm Học tiếp mới ghi điểm
        const k = t.dataset.k, x = ansOf(k);
        if (x.g != null && x.applied !== x.g) { const gg = capByScore(k, x.g); if (k.startsWith("w:")) gradeWord(k.slice(2), gg); else grade(k.slice(2), gg); x.applied = x.g; }
        save(); lgo(1); break;
      }
      case "rec": {
        const k = t.dataset.k, r = REC[k];
        if (recCur === k) { if (r && Date.now() - r.t0 < 500) break; recStop(); } else recStart(k);
        break;
      }
      case "recplay": case "recbest": {
        const r = a === "recbest" ? BEST[t.dataset.k] : REC[t.dataset.k];
        clickPlay = null;
        if (r && r.url) {
          stopSpeak(); stopAudio(); audioMode("playback");
          const au = curAudio = new Audio(r.url);
          markPlay(t);
          const done = () => { if (curAudio === au) curAudio = null; if (playMark && playMark.el === t) unmarkPlay(); };
          au.onended = done; au.onpause = done;
          au.play().catch(() => { done(); micNote("phat-lai:loi"); toast("Chưa phát được, thử bấm lại"); });
        }
        break;
      }
      case "sayvoice": speak("Hi, I'm your English voice. Let's practice together."); break;
      case "pmword": {
        const w = t.dataset.w, hit = WORDS.find((x) => x.term.toLowerCase() === w.toLowerCase());
        speak(w, { rate: 0.7 });
        toast(hit ? `${hit.term} · ${hit.easy}${hit.ipa ? " · " + hit.ipa : ""}` : `${w} · nghe chậm rồi đọc theo`);
        break;
      }
      case "ipahelp": toast(ipaHelp(t.dataset.ipa)); break;
      case "lnext2": lgo(2); break;
      case "lmode": L.mode = t.dataset.m; save(); render(); break;
      case "lmore": { const nt = nextType(); S.cur = null; startLesson(nt); break; }
      case "lend": S.cur = null; save(); go(t.dataset.to === "today" ? "" : t.dataset.to); break;
      case "sayq": {
        const q = qOf(+t.dataset.q), cs = curScreen();
        const onend = S.cur && cs && cs.q === q.id && ["listen", "answer"].includes(cs.k) ? () => { ansOf(cs.u).qEnd = Date.now(); } : undefined;
        speak(q.en, { rate: t.dataset.r ? +t.dataset.r : undefined, onend }); break;
      }
      case "pattoggle": S.settings.pat = S.settings.pat === false; save(); render(); break;
      case "lgoto": { const L2 = S.cur; if (L2) { L2.i = +t.dataset.i; save(); stopSpeak(); render(); window.scrollTo(0, 0); } break; }
      case "showq": { const x = ansOf(+t.dataset.u); x.show = !x.show; save(); render(); break; }
      case "saytxt": speak(t.dataset.txt, { rate: t.dataset.r ? +t.dataset.r : undefined }); break;
      case "sayword": speak(t.dataset.t, { rate: 0.9 }); break;
      case "tofix": {
        const el = $("#lans"), x = ansOf(sc.u); x.text = el ? el.value : x.text || "";
        if (x.ai && x.aiFor != null && x.aiFor !== x.text) x.ai = null; // trả lời lại: sửa theo câu mới
        goodFresh(qOf(sc.q), x); // và câu đúng cũ không dùng cho câu mới
        lgo(1);
        if (x.text.trim() && hasAI() && !x.ai) runAiFix(sc.u);
        break;
      }
      case "skipq": { const x = ansOf(sc.u); x.text = ""; let j = L.i + 1; while (L.screens[j] && L.screens[j].u === sc.u) j++; L.i = j - 1; lgo(1); break; }
      case "aistop": { const x = ansOf(+t.dataset.u); x.tok = 0; x.aiBusy = false; x.aiErr = "Đã bỏ qua bước Claude chấm"; save(); render(); break; }
      case "askclaude": { // Claude ngay trong app (cần kết nối); chưa có thì báo dự kiến (duyệt 2026-12-23: bỏ copy dán sang app Claude)
        if (hasAI()) { runAiFix(+t.dataset.u); break; }
        toast("Tích hợp Claude ngay trong app: dự kiến triển khai sau. Hiện Loomi sửa câu trên máy.");
        break;
      }
      case "clearans": { const x = ansOf(+t.dataset.u); x.text = ""; const el = $("#lans"); if (el) { el.value = ""; el.focus(); } save(); break; }
      case "cleargood": { const x = ansOf(+t.dataset.u); setGood(x, ""); x.goodSaved = false; const el = $("#lgood"); if (el) { el.value = ""; el.focus(); } save(); break; }
      case "goodsave": case "goodok": {
        const u = +t.dataset.u, x = ansOf(u), el = $("#lgood");
        setGood(x, el ? el.value.trim() : (x.good != null ? x.good : localFix(x.text).fixed).trim()); // luôn lưu câu đang nằm trong ô, không lấy câu gốc
        if (!x.good) { toast("Ô câu đúng đang trống"); break; }
        commitGood(qOf(sc.q), x, L); save(); render();
        toast(x.good === (x.text || "").trim() ? "Đã ghi: câu bạn nói đã đúng" : "Đã lưu câu đúng · giờ nói lại một lần");
        break;
      }
      case "hintapply": {
        const x = ansOf(+t.dataset.u), el = $("#lgood"), from = t.dataset.from, to = t.dataset.to;
        if (!el && $("#lans")) { const ta = $("#lans"); x.text = ta.value.replace(new RegExp(`(^|[^\\w'])${escRx(from)}(?=$|[^\\w'])`, "i"), (m, p) => p + to); ta.value = x.text; save(); viMissPaint(x.text); break; } // ở màn trả lời: sửa thẳng câu trả lời
        const cur = el ? el.value : x.good != null ? x.good : localFix(x.text).fixed;
        setGood(x, cur.replace(new RegExp(`(^|[^\\w'])${escRx(from)}(?=$|[^\\w'])`, "i"), (m, p) => p + to)); x.goodSaved = false; save(); render(); break;
      }
      case "vmsave": {
        const el = $("#vm" + t.dataset.k), en = el ? el.value.trim() : "";
        if (!en) { toast("Gõ tiếng Anh trước đã"); break; }
        S.myDict = S.myDict || {}; S.myDict[viKey(el.dataset.vi)] = en; logEvent("k", "tu-dien", el.dataset.vi, en);
        const x = ansOf(+t.dataset.u); if (!x.goodSaved) x.good = null; save(); render(); toast(`Đã nhớ: «${el.dataset.vi}» = ${en}`); break;
      }
      case "rulebad": {
        const id = t.dataset.id; S.ruleBad = S.ruleBad || {}; S.ruleBad[id] = (S.ruleBad[id] || 0) + 1; logEvent("k", "luat-sai", id);
        const hits = (S.ruleHits || {})[id] || 0;
        if (S.ruleBad[id] * 10 >= Math.max(10, hits)) { S.ruleOff = S.ruleOff || {}; S.ruleOff[id] = today(); toast(`Đã tắt luật ${id} · báo trong tóm tắt`); }
        else toast(`Đã ghi: luật ${id} sửa sai`);
        save(); render(); break;
      }
      case "bitu": biTu(+t.dataset.u); break;
      case "recvi": recViToggle(t.dataset.k); break;
      case "recvs": { // So với mẫu: nghe giọng mình rồi nghe giọng mẫu
        const r = REC[t.dataset.k], txt = t.dataset.txt;
        if (!r || !r.url) break;
        stopSpeak(); stopAudio(); audioMode("playback"); curAudio = new Audio(r.url); markPlay(t);
        const done = () => { unmarkPlay(); curAudio = null; };
        curAudio.onended = () => { done(); speak(txt, { mark: t }); };
        curAudio.onpause = () => { if (curAudio && !curAudio.ended) done(); };
        curAudio.play().catch(done); break;
      }
      case "qgrade": { const g = capByScore("q" + t.dataset.q, +t.dataset.g), x = ansOf(sc.u); grade("q:" + t.dataset.q, g); logEvent("q", +t.dataset.q, g, (x.text || "").slice(0, 160)); save(); lgo(1); break; }
      case "nacgrade": {
        const g = +t.dataset.g, x = ansOf(+t.dataset.u);
        if (g === 0) { toast("Nói lại nấc này một lần nữa"); x.vap = true; save(); break; }
        if ((x.lv || 0) < 2) { x.lv = (x.lv || 0) + 1; save(); render(); break; }
        const fin = capByScore("q" + sc.q, x.vap && g === 1 ? 1 : g);
        grade("q:" + sc.q, fin); logEvent("q", sc.q, fin, (x.text || "").slice(0, 160)); save(); lgo(1); break;
      }
      case "wpick": { // ① chọn nghĩa: lần chọn đầu tiên mới tính
        const w = L.tw[sc.w], x = ansOf("t:" + w.en);
        if (x.pick == null) { x.pick = +t.dataset.i; x.ok = w.opts[x.pick].en === w.en; grade("t:" + w.en, x.ok ? 2 : 0); }
        speak(w.opts[x.pick].en); save(); render(); break;
      }
      case "latest": { const la = laGroup(L) || { g: 1 }, lp = (D.listenPairs || []).find((x) => x.g === la.g), pr = lp ? lp.pairs[+t.dataset.k] : null; if (!pr) break;
        const x = ansOf("la"), i = Math.floor(Math.random() * pr.length); x.q = { ...(x.q || {}), [t.dataset.k]: i }; speak(pr[i].replace(/\s*\(.*?\)\s*/g, ""), { rate: 1 }); save(); render(); break; }
      case "lapick": { const x = ansOf("la"), k = t.dataset.k; x.r = { ...(x.r || {}), [k]: +t.dataset.i === (x.q || {})[k] }; save(); render(); break; }
      case "ladone": { const la = laGroup(L), x = ansOf("la"); if (la && !x.logged) { const lp = (D.listenPairs || []).find((y) => y.g === la.g) || {}; logEvent("y", lp.title || la.g, Object.values(x.r || {}).filter(Boolean).length, Math.min(3, (lp.pairs || []).length), la.words.slice(0, 5)); x.logged = 1; } save(); lgo(1); break; }
      case "saydlg": { const d = (D.dialogs || []).find((x) => x.id === L.dlg); if (d) speak(d.lines.map((x) => plain(x.en)).join(" "), { rate: 1 }); break; }
      case "hshow": { ansOf("h").show = 1; save(); render(); break; }
      case "hgrade": { const x = ansOf("h"); x.g = +t.dataset.g; grade("h:" + L.dlg, x.g); save(); render(); break; }
      case "rvi": { const x = ansOf("r"); x.vi = !x.vi; save(); render(); break; }
      case "rshow": { const x = ansOf("r"); x.sh = { ...(x.sh || {}), [t.dataset.k]: 1 }; save(); render(); break; }
      case "rgrade": { const x = ansOf("r"); x.g = +t.dataset.g; grade("r:" + L.rd, x.g); save(); render(); break; }
      case "cflip": { const w = L.tw[sc.w], x = ansOf(`t:${w.en}:r${sc.r}`); x.flip = { ...(x.flip || {}), [t.dataset.k]: 1 }; speak(t.dataset.txt); save(); render(); break; }
      case "relcheck": { // ① thẻ cùng nhóm: so câu gõ với đáp án (bỏ hoa thường, dấu câu)
        const w = L.tw[sc.w], r = w.rel[sc.r], x = ansOf(`t:${w.en}:r${sc.r}`), el = $("#relin");
        const norm = (v) => String(v || "").toLowerCase().normalize("NFC").replace(/[.,!?"“”]/g, "").trim();
        x.mine = t.dataset.skip ? "" : (el ? el.value.trim() : "");
        const want = r.dir !== "en-vi" ? r.en : r.vi;
        x.ok = !!x.mine && String(want).split("/").some((v) => norm(v) === norm(x.mine)); x.chk = 1;
        grade(`t:${w.en}:${r.en}`, x.ok ? 2 : 0); speak(r.en); save(); render(); break;
      }
      case "pfpick": { // ② nghe và điền
        const p = L.pats[sc.p], x = ansOf("p" + sc.p);
        if (x.pick == null) { x.pick = +t.dataset.i; x.ok = p.opts[x.pick] === p.blank; if (x.ok) notePatUse(L, [p.g]); }
        speak(p.en); save(); render(); break;
      }
      case "papick": { const p = L.pats[sc.p], x = ansOf("p" + sc.p + "a"); if (x.pick == null) { x.pick = +t.dataset.i; x.ok = p.alt.opts[x.pick] === p.alt.ans; } save(); render(); break; }
      case "pshow": { const p = L.pats[sc.p]; ansOf("p" + sc.p).c1 = 1; speak(p.ex2.en); save(); render(); break; }
      case "pown": { const x = ansOf("p" + sc.p), el = $("#pown"); x.own = el ? el.value.trim() : ""; x.ownFix = x.own ? localFix(x.own) : null; save(); render(); break; }
      case "wgrade": { ansOf("w:" + t.dataset.t).g = +t.dataset.g; save(); render(); break; }
      case "wcard": {
        const g = capByScore("hw:" + t.dataset.t, +t.dataset.g); gradeWord(t.dataset.t, g); save();
        toast(g === 2 ? "Giãn lịch gặp lại" : g === 1 ? "Gặp lại sau vài ngày" : "Gặp lại ngày mai"); go("them/tu");
        break;
      }
      case "sayline": { const s = L.steps[sc.u], st = findStep(s.cid, s.i); hiLine(+t.dataset.k); speak(st.en[+t.dataset.k], { onend: () => hiLine(-1) }); break; }
      case "saystep": { const s = L.steps[sc.u], st = findStep(s.cid, s.i); speakSeq(st.en, (k) => hiLine(k), () => hiLine(-1)); break; }
      case "saylinev": { const st = findStep(t.dataset.cid, +t.dataset.i); hiLine(+t.dataset.k); speak(st.en[+t.dataset.k], { onend: () => hiLine(-1) }); break; }
      case "saystepv": { const st = findStep(t.dataset.cid, +t.dataset.i); speakSeq(st.en, (k) => hiLine(k), () => hiLine(-1)); break; }
      case "dnacgrade": {
        const g = +t.dataset.g, u = +t.dataset.u, x = ansOf("d" + u);
        if (g === 0) { toast("Nói lại nấc này một lần nữa"); x.vap = true; save(); break; }
        if ((x.lv || 0) < 2) { x.lv = (x.lv || 0) + 1; save(); render(); break; }
        const s = L.steps[u];
        S.steps[stepKey(s.cid, s.i)] = S.steps[stepKey(s.cid, s.i)] || today(); logEvent("s", s.cid, s.i);
        grade(`s:${s.cid}:${s.i}`, capByScore(`ds:${s.cid}:${s.i}`, x.vap && g === 1 ? 1 : g)); S.last = { cid: s.cid, i: s.i }; save(); lgo(1); break;
      }
      case "runstop": { const x = ansOf("run"); x.stop = Math.floor((Date.now() - x.t0) / 1000); stopTimers(); save(); render(); break; }
      case "runfull": { const x = ansOf("run"); x.full = !x.full; save(); render(); break; }
      case "rungrade": { const x = ansOf("run"); x.g = +t.dataset.g; logEvent("c", x.stop, x.g); save(); lgo(1); break; }
      case "ngrade": { const g = +t.dataset.g; ansOf("n" + t.dataset.q).g = g; grade("q:" + t.dataset.q, g); save(); lgo(1); break; }
      case "saydict": speak(L.dict[+t.dataset.d]); break;
      case "dcheck": {
        const d = +t.dataset.d, x = ansOf("d" + d); x.text = ($("#ldict") || {}).value || "";
        const r = diffWords(L.dict[d], x.text); x.ok = r.ok; x.total = r.total; logEvent("d", r.ok, r.total, r.marks.filter((m) => !m.ok).map((m) => m.w.replace(/[.,!?;:"]/g, "")).slice(0, 10)); save(); lgo(1); break;
      }
      case "vsend": {
        const x = ansOf("v"); x.text = ($("#lviet") || {}).value || x.text || "";
        if (!x.text.trim()) { toast("Viết vài câu trước đã"); break; }
        if (L.msg) grade("m:" + L.msg, 1); // tin nhắn mẫu: đã lấy khi viết xong (C7)
        lgo(1); if (hasAI() && !x.ai) runAiViet();
        break;
      }
      case "vai": runAiViet(); break;
      case "vaistop": { const x = ansOf("v"); x.tok = 0; x.aiBusy = false; save(); render(); break; }
      case "vask": { const x = ansOf("v"); copyText(`Sửa bài viết tiếng Anh của tôi (A1–A2), từng câu, giải thích lỗi bằng tiếng Việt ngắn gọn. Giữ tối đa từ của tôi, câu ngắn, không thành ngữ.\nĐề: "${L.prompt[0]}"\nBài của tôi:\n${x.text}`).then((ok) => toast(ok ? "Đã copy · mở app Claude và dán vào" : "Không copy được")); break; }
      case "rplay": { const x = ansOf("v"); const s = splitSent(x.ai ? x.ai.sentences.map((y) => y.fixed).join(" ") : (x.paste || x.text || "")); if (s[x.ri || 0]) speak(s[x.ri || 0]); break; }
      case "rnext": case "rprev": { const x = ansOf("v"); const s = splitSent(x.ai ? x.ai.sentences.map((y) => y.fixed).join(" ") : (x.paste || x.text || "")); x.ri = Math.max(0, Math.min(s.length - 1, (x.ri || 0) + (a === "rnext" ? 1 : -1))); save(); render(); if (a === "rnext") speak(s[x.ri]); break; }
      case "vnap": {
        const x = ansOf("v"), now = new Date();
        S.nap.push({ id: String(now.getTime()), t: `${today()}T${now.toTimeString().slice(0, 8)}`, type: "nhatky", topic: L.prompt[0], text: x.text + (x.ai ? `\n\nBản Claude đã sửa:\n${x.ai.sentences.map((y) => y.fixed).join(" ")}` : ""), photo: false, sent: null });
        logEvent("n", "nhatky"); x.napped = true; save(); render(); toast("Đã thêm vào Nạp bài"); break;
      }
      case "seedone": S.nap.forEach((n) => { if (NAPDONE.has(n.id) && !S.seenDone.includes(n.id)) S.seenDone.push(n.id); }); save(); go("them/danap"); break;
      case "wfilter": wordFilter = t.dataset.k; render(); break;
      case "qaseg": qaSeg = t.dataset.k; render(); break;
      case "docseg": docSeg = t.dataset.k; render(); break;
      case "sayfix": speak(FIXES[+t.dataset.f].better[+t.dataset.b]); break;
      case "sayphrase": speak(PHRASES[+t.dataset.k].en); break;
      case "kshow": { const x = ansOf("kshow:" + t.dataset.k); x.on = true; save(); render(); break; }
      case "kitgrade": {
        const cid = t.dataset.cid, kind = t.dataset.kind, n = +t.dataset.n, items = kitItems(cid, kind), it = items[n], rk = `hk:${cid}:${kind}:${n}`;
        const g = capByScore(rk, +t.dataset.g), key = kitKey(cid, kind, it);
        if (key.startsWith("w:")) gradeWord(key.slice(2), g); else grade(key, g);
        save(); toast(g === 2 ? "Giãn lịch gặp lại" : g === 1 ? "Gặp lại sau vài ngày" : "Gặp lại ngày mai");
        go(`them/demo/${cid}/kit/${kind}/${n + 1 < items.length ? n + 1 : "xong"}`); break;
      }
      case "fixgrade": { const k = "f:" + t.dataset.f; grade(k, capByScore(k, +t.dataset.g)); save(); lgo(1); break; }
      case "fixoff": { const e = (S.fixBook || {})[t.dataset.f]; if (e) { e.off = today(); logEvent("k", "cap-sai", t.dataset.f); } save(); toast("Đã bỏ cặp sửa này"); lgo(1); break; }
      case "prongrade": { const k = "m:" + t.dataset.w; grade(k, capByScore(k, +t.dataset.g)); save(); lgo(1); break; }
      case "dqagrade": { const k = t.dataset.k, g = capByScore(t.dataset.rk, +t.dataset.g); if (k.startsWith("w:")) gradeWord(k.slice(2), g); else grade(k, g); save(); lgo(1); break; }
      case "stepgrade": {
        const c = DEMOS.find((x) => x.id === t.dataset.cid), i = +t.dataset.i, g = capByScore(`hs:${c.id}:${i}`, +t.dataset.g);
        S.steps[stepKey(c.id, i)] = S.steps[stepKey(c.id, i)] || today(); logEvent("s", c.id, i);
        grade(`s:${c.id}:${i}`, g); S.last = { cid: c.id, i }; save();
        if (g === 0) { toast("Gặp lại bước này ngày mai. Nói lại thêm lần nữa nhé"); render(); break; }
        if (i < c.steps.length - 1) go(`them/demo/${c.id}/${i + 1}`);
        else { const nx = DEMOS[DEMOS.indexOf(c) + 1]; toast(nx ? `Xong ${c.title}! Sang chặng tiếp theo` : "Xong toàn bộ kịch bản"); go(c.id === "c0" ? "them/demo" : `them/demo/${c.id}`); }
        break;
      }
      case "donestep": {
        const c = DEMOS.find((x) => x.id === t.dataset.cid), i = +t.dataset.i;
        S.steps[stepKey(c.id, i)] = today(); logEvent("s", c.id, i);
        if (!S.srs[`s:${c.id}:${i}`]) S.srs[`s:${c.id}:${i}`] = { b: 1, due: addDays(today(), 3), n: 1, bad: 0, g: 1, last: today() };
        save();
        if (i < c.steps.length - 1) go(`them/demo/${c.id}/${i + 1}`);
        else { const nx = DEMOS[DEMOS.indexOf(c) + 1]; toast(nx ? `Xong ${c.title}! Sang chặng tiếp theo` : "Xong toàn bộ kịch bản"); go(nx ? `them/demo/${nx.id}` : "them/demo"); }
        break;
      }
      case "dry": stopSpeak(); openDry(t.dataset.cid, +t.dataset.i); break;
      case "closedry": closeDry(); render(); break;
      case "dryvi": S.settings.vi = !S.settings.vi; save(); dry.el.querySelectorAll(".vi-dry").forEach((n) => { n.hidden = !S.settings.vi; }); break;
      case "dryplay": if (dry.playing) dryStop(); else { dry.playing = true; dryPlayFrom(dry.cur); } break;
      case "drynext": if (dry.playing) { stopSpeak(); dryPlayFrom(dry.cur + 1); } else setDryCur(dry.cur + 1); break;
      case "dryprev": if (dry.playing) { stopSpeak(); dryPlayFrom(dry.cur - 1); } else setDryCur(dry.cur - 1); break;
      case "rdpick": readCur = +t.dataset.k; render(); speak(readerLines()[readCur]); logEvent("o", `${route.parts[1]}/${route.parts[2]}`); save(); break;
      case "rdplay": speak(readerLines()[readCur]); if (!readCur) { logEvent("o", `${route.parts[1]}/${route.parts[2]}`); save(); } break;
      case "rdnext": case "rdprev": { const n = +t.dataset.n || readerLines().length; readCur = Math.max(0, Math.min(n - 1, readCur + (a === "rdnext" ? 1 : -1))); render(); if (a === "rdnext") speak(readerLines()[readCur]); break; }
      case "copysum": copyText(curSummary).then((ok) => { if (ok) markSent(route.parts[1]); toast(ok ? "Đã copy · dán vào chat với Claude" : "Không copy được, hãy bấm Gửi"); }); break;
      case "sharesum": navigator.share({ title: "Loomi English · Tóm tắt", text: curSummary }).then(() => markSent(route.parts[1])).catch(() => {}); break;
      case "export": exportAll(); break;
      case "resetall": resetAll(); break;
      case "undoreset": undoReset(); break;
      case "import": { const inp = $("#importfile"); if (inp) inp.click(); break; }
      case "napchip": t.parentElement.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === t)); break;
      case "napsave": {
        const val = (id) => (($("#" + id) || {}).value || "").trim();
        const text = val("naptext"), topic = val("naptopic"), k = t.dataset.k, edId = t.dataset.edit;
        if (!text && !topic && !(k === "anh" && napImgs.length)) { toast(k === "anh" ? "Chọn ảnh hoặc ghi chủ đề trước đã" : "Viết vài chữ trước đã"); break; }
        const chip = document.querySelector("#napwhere .chip.on");
        const now = new Date();
        const item = edId ? S.nap.find((x) => x.id === edId) : { id: String(now.getTime()), t: `${today()}T${now.toTimeString().slice(0, 8)}`, type: k, sent: null };
        if (!item || item.sent) { go("nap"); break; }
        Object.assign(item, { topic, text });
        if (k === "noisai") { item.meant = val("napmeant"); item.note = val("napnote"); item.where = chip ? chip.dataset.v : ""; }
        if (k === "anh") { item.imgs = napImgs.length; item.photo = napImgs.length > 0; delete item.via;
          if (napImgs.length) { idbSet("anh", item.id, napImgs.map((x) => x.blob)).catch(() => toast("Không lưu được ảnh trên máy")); idbSet("nho", item.id, napImgs.map((x) => x.thumb)).catch(() => {}); }
          else { idbDel("anh", item.id); idbDel("nho", item.id); } }
        if (edId) { logEvent("m", item.id); save(); toast("Đã lưu bản sửa"); go("nap/xem/" + item.id); }
        else { S.nap.push(item); logEvent("n", k); save(); toast("Đã lưu · chờ gửi cho Claude"); go("nap"); }
        napImgs = [];
        break;
      }
      case "napimgpick": { const f = $("#napfile"); if (f) f.click(); break; }
      case "napimgdel": napImgs.splice(+t.dataset.k, 1); napImgsPaint(); break;
      case "napfilter": napFilter = t.dataset.v; render(); break;
      case "napdel": napDelete([t.dataset.id]); break;
      case "napdelall": napDelete(S.nap.filter((n) => napSt(n)[1] === napFilter).map((n) => n.id)); break;
      case "evimg": { const n = S.nap.find((x) => x.id === t.dataset.id); n.noImgAI = !n.noImgAI; save(); t.classList.toggle("on", !n.noImgAI); t.setAttribute("aria-checked", String(!n.noImgAI)); break; }
      case "napall": napAll = !napAll; render(); break;
      case "napsend": case "napshare": {
        const pending = S.nap.filter((n) => !n.sent);
        let txt = napText(pending);
        const mark = () => { const d = today(); pending.forEach((n) => { n.sent = d; }); save(); render(); };
        if (a === "napsend" && hasGH()) {
          if (ghBusy) break;
          ghBusy = true; render();
          const dir = `${GHP.inbox}/${today()}-nap-${stamp()}`;
          (async () => {
            for (const n of pending.filter((x) => x.imgs)) {
              const blobs = (await idbGet("anh", n.id)) || [], names = [];
              for (let k = 0; k < blobs.length; k++) names.push((await ghPutB64(`${dir}/anh-${n.id}-${k + 1}.jpg`, await blobB64(blobs[k]), `Ảnh nạp ${n.id} (${k + 1}/${blobs.length})`)).split("/").pop());
              n.imgFiles = names;
            }
            await ghPut(`${dir}/nap.md`, napText(pending), `Nạp từ app: ${pending.length} mục`);
          })()
            .then(() => { const d = today(); pending.forEach((n) => { n.sent = d; n.gh = d; n.ghDir = dir; if (n.imgs) idbDel("anh", n.id); }); save(); toast("Đã tới repo · tối nay Claude làm bản nháp"); })
            .catch((err) => { pending.forEach((n) => { delete n.imgFiles; }); toast(`${err.message} · thử lại, hoặc Gửi qua app khác`); })
            .finally(() => { ghBusy = false; render(); });
          break;
        }
        if (a === "napshare" && pending.some((n) => n.imgs)) {
          (async () => {
            const files = [];
            for (const n of pending.filter((x) => x.imgs)) ((await idbGet("anh", n.id)) || []).forEach((b, k) => files.push(new File([b], `anh-${n.id}-${k + 1}.jpg`, { type: "image/jpeg" })));
            pending.forEach((n) => { if (n.imgs) n.imgFiles = files.filter((f) => f.name.includes(n.id)).map((f) => f.name); });
            txt = napText(pending);
            const data = navigator.canShare && navigator.canShare({ files }) ? { title: "Loomi English · Nạp", text: txt, files } : { title: "Loomi English · Nạp", text: txt };
            if (!data.files) toast("Máy không gửi được ảnh kèm, chỉ gửi chữ");
            await navigator.share(data); mark();
          })().catch(() => { pending.forEach((n) => { delete n.imgFiles; }); });
          break;
        }
        if (a === "napshare") navigator.share({ title: "Loomi English · Nạp", text: txt }).then(mark).catch(() => {});
        else copyText(txt).then((ok) => { if (ok) { mark(); toast("Đã copy · dán vào chat với Claude"); } else toast("Không copy được, hãy bấm Gửi qua app khác"); });
        break;
      }
      case "ncgrade": { ansOf("c:" + t.dataset.k).g = +t.dataset.g; save(); render(); break; }
      case "evalask": openEvalSheet(t.dataset.id); break;
      case "evalgo": {
        const n = S.nap.find((x) => x.id === t.dataset.id), v = (($("#evtext") || {}).value || "").trim();
        if (n && v !== (n.text || "").trim()) { n.text = v; save(); }
        closeSheet(); runNapEval(t.dataset.id); break;
      }
      case "evalrun": runNapEval(t.dataset.id); break;
      case "evalopen": evalJob = null; evalBar(); go("nap/duyet/" + t.dataset.id); break;
      case "evalclose": evalJob = null; evalBar(); render(); break;
      case "evalcopy": { const n = S.nap.find((x) => x.id === t.dataset.id); copyText(napText([n])).then((ok) => { if (ok) { n.sent = today(); save(); evalJob = null; evalBar(); render(); toast("Đã copy · dán vào chat với Claude Code"); } else toast("Không copy được"); }); break; }
      case "napdec": {
        const ev = S.napEval[t.dataset.id], k = +t.dataset.k, c = t.dataset.c;
        if (c === "sua") { ev.editing = k; save(); render(); break; }
        ev.dec[k] = { ...(ev.dec[k] || {}), c }; delete ev.editing; logEvent("a", t.dataset.id, k, c); save(); render();
        if (allDecided(ev)) toast("Đã duyệt hết · mục Giữ vào lượt kế tiếp");
        break;
      }
      case "napedsave": {
        const ev = S.napEval[t.dataset.id], k = +t.dataset.k, m = ev.result.muc[k];
        const en = ($("#ed_en").value || "").trim() || m.en, vi = ($("#ed_vi").value || "").trim() || m.vi, kieu = $("#ed_xep").value;
        const nx = KHUNG.stages[Math.min(3, stageOf(luotCount()))] || { gd: 0, from: 0, to: 0 };
        const xep = kieu === m.xep.kieu ? m.xep : kieu === "giai_doan_sau" ? { kieu, giai_doan: nx.gd, tu_luot: nx.from, den_luot: nx.to } : { kieu, giai_doan: 0, tu_luot: 0, den_luot: 0 };
        ev.dec[k] = { c: "sua", en, vi, xep }; delete ev.editing; logEvent("a", t.dataset.id, k, "sua"); save(); render(); break;
      }
      case "napedcancel": delete S.napEval[t.dataset.id].editing; save(); render(); break;
      case "napexport": {
        const ids = S.nap.filter((n) => !NAPDONE.has(n.id) && allDecided(S.napEval[n.id]) && !S.napEval[n.id].exported).map((n) => n.id);
        if (hasGH()) {
          ghPut(`${GHP.inbox}/${today()}-da-duyet-${stamp()}/nap-da-duyet.md`, napDoneText(ids), `Nạp đã duyệt trong app: ${ids.length} mục`)
            .then(() => { ids.forEach((id) => { S.napEval[id].exported = today(); const n = S.nap.find((x) => x.id === id); if (!n.sent) n.sent = today(); n.gh = n.gh || today(); }); save(); render(); toast("Đã gửi vào repo riêng"); })
            .catch((err) => toast(`${err.message} · thử lại sau`));
          break;
        }
        copyText(napDoneText(ids)).then((ok) => { if (ok) { ids.forEach((id) => { S.napEval[id].exported = today(); const n = S.nap.find((x) => x.id === id); if (!n.sent) n.sent = today(); }); save(); render(); toast("Đã copy · dán vào chat với Claude Code"); } else toast("Không copy được"); });
        break;
      }
      case "napguide": S.guide.nap = today(); save(); render(); break;
      case "napguideopen": S.guide.nap = null; save(); render(); break;
      case "napguideopen2": S.guide.nap = null; save(); go("nap"); break;
      case "gopen": guideStep = 0; showGuide(); break;
      case "gnext": guideStep = Math.min(GUIDE.length - 1, guideStep + 1); showGuide(); break;
      case "gprev": guideStep = Math.max(0, guideStep - 1); showGuide(); break;
      case "gto": guideStep = +t.dataset.k; showGuide(); break;
      case "gskip": closeGuide(); break;
      case "ghsave": {
        const token = (($("#ghtoken") || {}).value || "").trim(), repo = (($("#ghrepo") || {}).value || "").trim().replace(/^https?:\/\/github\.com\//, "").replace(/\.git$|\/$/g, "");
        if (!/^(github_pat_|ghp_)/.test(token)) { toast("Token phải bắt đầu bằng github_pat_"); break; }
        if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) { toast("Repo ghi dạng tên-tài-khoản/tên-repo"); break; }
        ghTest = "Đang thử…"; render();
        ghConnect(token, repo).then(() => { ghTest = `<span class="pill on">Kết nối được</span> Repo riêng tư, có quyền ghi.`; ghLoadDrafts(true); })
          .catch((err) => { ghTest = `<span class="pill vap">Lỗi</span> ${esc(err.message)}`; })
          .finally(render);
        break;
      }
      case "ghtest": { const c = ghCfg(); ghTest = "Đang thử…"; render(); ghConnect(c.token, c.repo).then(() => { ghTest = `<span class="pill on">Kết nối được</span> Repo riêng tư, có quyền ghi.`; }).catch((err) => { ghTest = `<span class="pill vap">Lỗi</span> ${esc(err.message)}`; }).finally(render); break; }
      case "ghdel": if (confirm("Xóa token GitHub khỏi iPhone này? Nhớ thu hồi token trên GitHub nếu mất máy.")) { localStorage.removeItem(GHK); ghTest = ""; ghDraft.map = {}; render(); } break;
      case "ghauto": { const c = ghCfg(); setGh({ ...c, autoBackup: c.autoBackup === false }); render(); break; }
      case "ghbackup": if (!ghBusy) { ghBusy = true; render(); ghBackup().then(() => toast("Đã sao lưu vào repo riêng")).catch((err) => toast(err.message)).finally(() => { ghBusy = false; render(); }); } break;
      case "ghsum": if (!ghBusy) { const day = t.dataset.day; ghBusy = true; render(); sendSummary(day).then(() => toast("Đã gửi tóm tắt vào repo riêng")).catch((err) => toast(err.message)).finally(() => { ghBusy = false; render(); }); } break;
      case "pqt": {
        const nx = { "": "ok", ok: "no", no: "" }[t.dataset.v];
        t.dataset.v = nx; t.classList.toggle("on", nx === "ok"); t.textContent = `${+t.dataset.k + 1}${nx === "ok" ? " ✓" : nx === "no" ? " ✗" : ""}`;
        t.style.opacity = nx === "no" ? ".6" : "";
        const sum = $("#pqsum"); if (sum) sum.textContent = document.querySelectorAll('[data-act="pqt"][data-v="ok"]').length;
        break;
      }
      case "phieusave": {
        if (ghBusy) break;
        const p = phieuRead(), txt = phieuText(p);
        const keep = () => { S.tests.push({ ...p, at: new Date().toISOString() }); save(); };
        if (hasGH()) {
          // không render() lúc đang gửi để ô đã điền còn nguyên nếu lỗi
          ghBusy = true; const label = t.textContent; t.disabled = true; t.textContent = "Đang gửi…";
          ghPut(`${GHP.choGhi}/${p.day}-phieu-cham-${lname(p.l)}.md`, txt, `Phiếu chấm ${lname(p.l)} từ app`)
            .then(() => { keep(); toast("Đã gửi phiếu chấm vào repo riêng"); ghBusy = false; go("tiendo"); })
            .catch((err) => { ghBusy = false; t.disabled = false; t.textContent = label; toast(`${err.message} · phiếu vẫn còn, thử lại hoặc copy`); });
        } else copyText(txt).then((ok) => { if (ok) { keep(); toast("Đã copy · dán vào chat với Claude Code"); go("tiendo"); } else toast("Không copy được"); });
        break;
      }
      case "aisave": {
        const key = (($("#aikey") || {}).value || "").trim();
        if (!/^sk-ant-/.test(key)) { toast("Key phải bắt đầu bằng sk-ant-"); break; }
        setAi({ key, model: ($("#aimodel") || {}).value || MODELS[0][0] }); aiTest = ""; toast("Đã lưu key trên iPhone này"); render(); break;
      }
      case "aidel": if (confirm("Xóa API key khỏi iPhone này?")) { localStorage.removeItem(AIK); aiTest = ""; render(); } break;
      case "aitest": {
        aiTest = "Đang thử…"; render();
        claude(pxPrompt({ en: "What did you do yesterday?" }, "Yesterday I go to office and check email", []), SCHEMA_PX, 2000)
          .then((r) => { aiTest = `<span class="pill on">Kết nối được</span> ${esc(r.fixed)}`; })
          .catch((err) => { aiTest = `<span class="pill vap">Lỗi</span> ${esc(err.message)}`; })
          .finally(render);
        break;
      }
    }
  });
  function hiLine(k) { document.querySelectorAll(".sline").forEach((n) => n.classList.toggle("speaking", +n.dataset.li === k)); }

  document.addEventListener("change", (e) => { if (e.target.id === "napfile" && e.target.files.length) { napImgsAdd(e.target.files); e.target.value = ""; } });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "libq") { libQ = t.value; $("#libres").innerHTML = libResults(); return; }
    if (!S.cur) return;
    if (t.id === "lans") { ansOf(+t.dataset.u).text = t.value; save(); viMissPaint(t.value); }
    if (t.id === "lgood") { const x = ansOf(+t.dataset.u); setGood(x, t.value); x.goodSaved = false; save(); }
    if (t.id === "ldict") { ansOf("d" + t.dataset.d).text = t.value; save(); }
    if (t.id === "vpaste") { ansOf("v").paste = t.value; save(); }
    if (t.id === "lviet") {
      const x = ansOf("v"); x.text = t.value; save();
      const used = S.cur.words.map((w) => ({ w, ok: new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(t.value) }));
      $("#vwords").innerHTML = `<span class="small muted">Dùng ${used.length} từ:</span>` + used.map((u) => pill(u.ok ? "on" : "cho", u.w + (u.ok ? " ✓" : ""))).join("");
      $("#vcount").textContent = `${t.value.split(/[.!?]+/).filter((s) => s.trim()).length} câu · ${t.value.split(/\s+/).filter(Boolean).length} từ`;
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "importfile" && t.files && t.files[0]) { importBackup(t.files[0]); t.value = ""; }
    if (t.id === "voicepick") { S.settings.voice = t.value; save(); pickVoice(); speak("Hi, I'm your English voice. Let's practice together.", { mark: $('[data-act="sayvoice"]') }); }
    if (t.id === "luotbase") { S.luotBase = Math.max(0, parseInt(t.value, 10) || 0); save(); toast("Đã lưu số lượt"); }
    if (t.id === "aimodel" && hasAI()) { const c = aiCfg(); c.model = t.value; setAi(c); toast("Đã đổi model"); }
  });
  document.addEventListener("click", (e) => {
    const l = e.target.closest(".dry .dl");
    if (!l || !dry) return;
    const i = +l.dataset.li;
    if (dry.playing) { stopSpeak(); dryPlayFrom(i); } else setDryCur(i);
  });

  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});

  /* ---------- Báo có bản mới ----------
     So số ?v= của app.js đang chạy với số trong index.html mới nhất trên mạng (không dùng bộ nhớ đệm).
     Kiểm tra lúc mở app và mỗi lần quay lại app; khác số thì hiện dòng "Đã có bản mới · Tải lại". */
  const myVer = ((document.querySelector('script[src*="app.js"]') || {}).src || "").match(/[?&]v=(\d+)/);
  let updShown = false;
  function checkUpdate() {
    if (!myVer || updShown || !navigator.onLine || location.protocol === "file:") return;
    fetch("index.html?check=" + Date.now(), { cache: "no-store" }).then((r) => (r.ok ? r.text() : "")).then((html) => {
      const m = html.match(/app\.js\?v=(\d+)/);
      if (!m || +m[1] <= +myVer[1] || updShown) return;
      updShown = true;
      const el = document.createElement("div");
      el.className = "updbar"; el.setAttribute("role", "status");
      el.innerHTML = `<span class="acc">${ic("bell", 18)}</span><span class="grow"><b>Đã có bản mới</b><span class="xs muted" style="display:block">Tiến độ của bạn vẫn giữ nguyên</span></span><button class="sbtn" data-act="updreload">Tải lại</button>`;
      document.body.appendChild(el);
    }).catch(() => {});
  }
  document.addEventListener("click", (e) => { if (e.target.closest('[data-act="updreload"]')) { save(); location.reload(); } });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") checkUpdate(); });
  // Rời app giữa chừng (Sửa 2026-12-29): dừng ghi (vẫn giữ phần đã nói) và dừng đọc, để micro và bộ đọc không bị treo.
  // Mở lại: gỡ bộ đọc nếu iPhone để nó kẹt ở "tạm dừng", tìm lại giọng.
  function appHidden() { if (recCur) recStop(); if (biSR || biState) biEnd(""); stopSpeak(); stopAudio(); }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") appHidden();
    else if ("speechSynthesis" in window) { if (speechSynthesis.paused || speechSynthesis.speaking) speechSynthesis.cancel(); if (!voice) pickVoice(); }
  });
  window.addEventListener("pagehide", appHidden);
  setTimeout(checkUpdate, 3000);
  setTimeout(() => { ghAutoBackup(); ghLoadDrafts(); retrySummaries(); }, 4000);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") ghLoadDrafts(); });
  render();
})();
