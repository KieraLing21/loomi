/* Loomi English — bản mẫu mobile (Demo + Logs) */
(function () {
  "use strict";

  const D = window.DATA;
  const DEMOS = [
    { id: "c0", order: 0, title: "Mở đầu buổi Demo", minutes: 1, steps: [D.opening].filter(Boolean) },
    ...D.demos,
  ];
  const WORDS = D.sessions.flatMap((s) => s.words);
  const FIXES = D.sessions.flatMap((s) => s.fixes.map((f) => ({ ...f, session: s.date })));
  const PHRASES = D.sessions.flatMap((s) => s.phrases);
  const GROUPS = D.errorGroups;

  /* ---------------- Lưu tiến độ trên máy ---------------- */
  const KEY = "loomi.english.v1";
  const DEFAULT = { words: {}, steps: {}, last: null, log: [], nap: [], backupAt: null, settings: { vi: false, qr: true, rate: 0.9 } };
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
  S = { ...DEFAULT, ...S, settings: { ...DEFAULT.settings, ...(S.settings || {}) } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const today = () => new Date().toLocaleDateString("sv-SE");
  if (!Array.isArray(S.log)) S.log = [];
  if (!Array.isArray(S.nap)) S.nap = [];

  /* Lịch sử học: mỗi dòng [ngày, giờ, loại, ...]
     "s" = xong bước demo [cid, i] · "w" = chấm từ [từ, 1 đúng | 0 sai] */
  const nowTime = () => new Date().toTimeString().slice(0, 5);
  const logEvent = (...e) => { S.log.push([today(), nowTime(), ...e]); };

  /* Sao lưu: nhắc khi đã có lịch sử mà quá 7 ngày chưa xuất file */
  const BACKUP_DAYS = 7;
  const daysSince = (d) => Math.round((new Date(today()) - new Date(d)) / 86400000);
  const backupDue = () => S.log.length > 0 && (!S.backupAt || daysSince(S.backupAt) >= BACKUP_DAYS);
  const backupLabel = () => !S.backupAt ? "chưa sao lưu lần nào"
    : `${S.backupAt.split("-").reverse().join("/")} (${daysSince(S.backupAt) ? `${daysSince(S.backupAt)} ngày trước` : "hôm nay"})`;

  /* ---------------- Tiện ích ---------------- */
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function md(s, opts = {}) {
    let h = esc(s);
    h = h.replace(/`([^`]+)`/g, "<code>$1</code>");
    h = h.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    if (opts.noItalic) h = h.replace(/\*/g, "");
    else h = h.replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/\*/g, "");
    return h;
  }
  const plain = (s) => String(s || "")
    .replace(/[`*]/g, "")
    .replace(/[—–]/g, ", ")
    .replace(/\(\s*[^\x00-\x7F]+\s*\)/g, "")
    .replace(/[^\x00-\x7F\u00C0-\u024F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const shortTitle = (t) => t.replace(/\s*\(([^)]*)\)\s*$/, "").replace(/^[\d.&\s]+\.?\s*/, "").replace(/^Bước \d+:\s*/, "");

  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 1800);
  }

  /* ---------------- Đọc mẫu (giọng có sẵn của máy) ---------------- */
  let voice = null;
  let speakToken = 0;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    const vs = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
    voice = vs.find((v) => /Samantha|Ava|Google US English|Aria|Jenny/i.test(v.name))
      || vs.find((v) => /en[-_]US/i.test(v.lang)) || vs[0] || null;
  }
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function stopSpeak() { speakToken++; if ("speechSynthesis" in window) speechSynthesis.cancel(); }
  function speak(text, { rate, onend } = {}) {
    if (!("speechSynthesis" in window)) { toast("Máy này chưa hỗ trợ đọc mẫu"); return; }
    stopSpeak();
    const my = speakToken;
    const u = new SpeechSynthesisUtterance(plain(text));
    u.lang = "en-US";
    if (voice) u.voice = voice;
    u.rate = rate || S.settings.rate;
    u.onend = () => { if (my === speakToken && onend) onend(); };
    speechSynthesis.speak(u);
  }
  function speakSeq(texts, onEach, onDone) {
    // Mỗi speak() mới sẽ huỷ chuỗi cũ (token đổi) nên chạm chỗ khác là dừng.
    let i = 0;
    const next = () => {
      if (i >= texts.length) { onDone && onDone(); return; }
      onEach && onEach(i);
      speak(texts[i++], { onend: next });
    };
    next();
  }

  /* ---------------- Router (hash) ---------------- */
  let route = { tab: "today", parts: [] };
  function parseHash() {
    const h = location.hash.replace(/^#\/?/, "");
    const parts = h ? h.split("/") : [];
    return { tab: parts[0] || "today", parts: parts.slice(1) };
  }
  const go = (h) => { location.hash = h; };
  window.addEventListener("hashchange", () => { stopSpeak(); closeDry(); render(); });

  /* ================= DEMO ================= */
  const stepKey = (cid, i) => `${cid}:${i}`;
  const doneCount = (c) => c.steps.reduce((n, _, i) => n + (S.steps[stepKey(c.id, i)] ? 1 : 0), 0);

  function viewDemoHome() {
    const last = S.last && DEMOS.find((c) => c.id === S.last.cid);
    const totalSteps = D.demos.reduce((n, c) => n + c.steps.length, 0);
    const totalDone = D.demos.reduce((n, c) => n + doneCount(c), 0);
    const totalMin = D.demos.reduce((n, c) => n + c.minutes, 0);
    let h = `<header class="brand"><button class="backlink" data-go="lib">‹ Thư viện</button><h1>Kịch bản demo</h1>
      <p>Luyện nói demo cho khách · ${totalMin} phút · ${D.demos.length} chặng</p></header>`;

    h += `<section class="hero">`;
    if (last) {
      const st = last.steps[S.last.i] || last.steps[0];
      h += `<div class="k">Đang luyện dở</div>
        <div class="h">${esc(last.order ? `Chặng ${last.order} · ` : "")}${esc(last.title)}</div>
        <div class="s">Bước ${S.last.i + 1}/${last.steps.length}: ${md(shortTitle(st.title), { noItalic: true })}</div>
        <button class="btn" data-go="demo/${last.id}/${S.last.i}">Luyện tiếp →</button>`;
    } else {
      h += `<div class="k">Bắt đầu</div><div class="h">Luyện từ phần Mở đầu</div>
        <div class="s">Mỗi bước: đọc thao tác, nói to từng câu, bấm 🔊 để nghe mẫu.</div>
        <button class="btn" data-go="demo/c0/0">Bắt đầu →</button>`;
    }
    h += `<div class="formula"><span>Before…</span><span>→ Now…</span><span>→ Look here / When I click…</span></div></section>`;

    h += `<div class="section-title">Tiến độ: ${totalDone}/${totalSteps} bước đã luyện</div>`;
    for (const c of DEMOS) {
      const dn = doneCount(c);
      const pct = c.steps.length ? Math.round((dn / c.steps.length) * 100) : 0;
      const all = dn === c.steps.length && dn > 0;
      h += `<button class="card tapcard" data-go="demo/${c.id}/0"><div class="chang">
        <div class="num ${all ? "done" : ""}">${all ? "✓" : c.order || "▶"}</div>
        <div class="grow"><div class="name">${esc(c.title)}</div>
          <div class="meta">${c.order ? `⏱ ${c.minutes} phút · ` : ""}${c.steps.length} bước · đã luyện ${dn}</div>
          <div class="bar"><i style="width:${pct}%"></i></div></div></div></button>`;
    }
    return h;
  }

  function viewStep(cid, i) {
    const c = DEMOS.find((x) => x.id === cid);
    if (!c) return viewDemoHome();
    i = Math.max(0, Math.min(c.steps.length - 1, i | 0));
    S.last = { cid, i }; save();
    const st = c.steps[i];
    const done = !!S.steps[stepKey(cid, i)];

    let h = `<div class="subbar">
      <button class="iconbtn" data-go="demo" aria-label="Quay lại">‹</button>
      <div class="t">${esc(c.title)}<small>${c.order ? `Chặng ${c.order} · ` : ""}Bước ${i + 1}/${c.steps.length}</small></div>
      <button class="pillbtn" data-act="dry" data-cid="${cid}" data-i="${i}">▶ Dry-run</button></div>`;

    if (c.steps.length > 1) {
      h += `<div class="stepnav">` + c.steps.map((_, k) =>
        `<button class="${k === i ? "on" : ""} ${S.steps[stepKey(cid, k)] ? "done" : ""}" data-go="demo/${cid}/${k}">${k + 1}</button>`).join("") + `</div>`;
    }
    if (st.group && st.group !== st.title && st.group !== "Mở đầu") h += `<div class="group-label">${md(shortTitle(st.group))}</div>`;
    else h += `<div style="height:14px"></div>`;
    h += `<h2 class="step-title">${md(st.title)}</h2>`;

    if (st.action) {
      h += `<button class="action collapsed tapcard" data-act="expand"><span class="ic">🖱️</span><span class="tx">${md(st.action)}</span></button>`;
    }

    h += `<div class="toolbar">
      <button class="chip ${S.settings.qr ? "on" : ""}" data-act="toggle" data-k="qr">🔊 Đọc nhanh</button>
      <button class="chip" data-act="rate">Tốc độ ${S.settings.rate}x</button>
      <button class="chip" data-act="playall">▶ Nghe cả bước</button></div>`;

    h += `<div class="card say">` + st.en.map((t, k) =>
      `<button class="line" data-act="say" data-k="${k}"><span class="spk">🔊</span><span>${md(t)}</span></button>`).join("");
    if (st.quickRead && S.settings.qr) h += `<div class="qr"><span class="k">🔊 Đọc nhanh:</span> ${md(st.quickRead, { noItalic: true })}</div>`;
    h += `</div>`;

    if (st.vi && st.vi.length) {
      h += `<button class="vi-toggle" data-act="toggle" data-k="vi"><span>🇻🇳 Nghĩa tiếng Việt</span><span>${S.settings.vi ? "Ẩn ▴" : "Hiện ▾"}</span></button>`;
      if (S.settings.vi) h += `<div class="vi">` + st.vi.map((p) => `<p>${md(p, { noItalic: true })}</p>`).join("") + `</div>`;
    }

    const last = i === c.steps.length - 1;
    h += `<div class="dock"><div class="in">
      <button class="btn ghost sq" data-go="demo/${cid}/${i - 1}" ${i === 0 ? "disabled style='opacity:.35'" : ""}>‹</button>
      <button class="btn ${done ? "ok" : "primary"}" data-act="donestep" data-cid="${cid}" data-i="${i}">
        ${done ? "✓ Đã luyện" : "Đã nói xong"}${last ? "" : " · Tiếp →"}</button></div></div>`;
    return h;
  }

  /* ---------- Dry-run (teleprompter) ---------- */
  let dry = null;
  function openDry(cid, startStep) {
    const c = DEMOS.find((x) => x.id === cid);
    const lines = [];
    let html = "";
    c.steps.forEach((st, si) => {
      html += `<div class="sh">${si + 1}. ${md(shortTitle(st.title), { noItalic: true })}${st.action ? `<span class="ac">🖱️ ${md(st.action, { noItalic: true })}</span>` : ""}</div>`;
      st.en.forEach((t) => {
        html += `<button class="dl" data-li="${lines.length}">${md(t)}</button>`;
        lines.push({ text: t, si });
      });
      if (st.vi && st.vi.length) html += `<div class="dv vi-dry" ${S.settings.vi ? "" : "hidden"}>${st.vi.map((p) => md(p, { noItalic: true })).join("<br>")}</div>`;
    });
    const el = document.createElement("div");
    el.className = "dry";
    el.innerHTML = `<div class="top"><button class="iconbtn" data-act="closedry">✕</button>
      <div class="t"><div class="a">Dry-run · nói to thành tiếng</div><div class="b">${esc(c.title)}</div></div>
      <div class="timer" id="drytimer">0:00 / ${c.minutes}:00</div></div>
      <div class="scroll" id="dryscroll"><div class="pad"></div>${html}<div class="pad"></div></div>
      <div class="ctrl"><div class="opts">
        <button class="chip ${S.settings.vi ? "on" : ""}" data-act="dryvi">🇻🇳 Nghĩa</button>
        <button class="chip" data-act="rate">Tốc độ ${S.settings.rate}x</button></div>
        <div class="main"><button data-act="dryprev">⏮</button><button class="play" data-act="dryplay" id="dryplay">▶</button><button data-act="drynext">⏭</button></div>
        <div class="hint">▶ = nghe mẫu tự chạy · ⏭ = tự nói xong thì sang câu · chạm 1 câu để nhảy tới</div></div>`;
    document.body.appendChild(el);
    document.body.classList.add("hide-tabs");
    const startLine = Math.max(0, lines.findIndex((l) => l.si === (startStep | 0)));
    dry = { c, lines, el, cur: -1, playing: false, t0: Date.now(), timer: null };
    dry.timer = setInterval(tickDry, 500);
    setDryCur(startLine, true);
  }
  function tickDry() {
    if (!dry) return;
    const s = Math.floor((Date.now() - dry.t0) / 1000);
    const t = $("#drytimer");
    t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} / ${dry.c.minutes}:00`;
    t.classList.toggle("over", s > dry.c.minutes * 60);
  }
  function setDryCur(i, instant) {
    if (!dry) return;
    i = Math.max(0, Math.min(dry.lines.length - 1, i));
    const prev = dry.el.querySelector(".dl.cur");
    if (prev) prev.classList.remove("cur");
    const node = dry.el.querySelector(`.dl[data-li="${i}"]`);
    node.classList.add("cur");
    const box = dry.el.querySelector(".scroll");
    box.scrollTo({ top: node.offsetTop - box.offsetTop - box.clientHeight / 2 + node.offsetHeight / 2, behavior: instant ? "auto" : "smooth" });
    dry.cur = i;
  }
  function dryPlayFrom(i) {
    if (!dry) return;
    if (i >= dry.lines.length) { dryStop(); toast("Xong cả chặng 🎉"); return; }
    setDryCur(i);
    speak(dry.lines[i].text, { onend: () => { if (dry && dry.playing) setTimeout(() => dry && dry.playing && dryPlayFrom(dry.cur + 1), 350); } });
  }
  function dryStop() { if (!dry) return; dry.playing = false; stopSpeak(); $("#dryplay").textContent = "▶"; }
  function closeDry() {
    if (!dry) return;
    stopSpeak(); clearInterval(dry.timer); dry.el.remove(); dry = null;
    document.body.classList.remove("hide-tabs");
  }

  /* ================= LOGS ================= */
  const wstate = (term) => S.words[term] || { extra: 0, streak: 0, lastDay: null, lastWrongDay: null };
  const errCount = (w) => w.errorCount + (wstate(w.term).extra || 0);
  const mastered = (w) => (wstate(w.term).streak || 0) >= 3;

  function mark(term, ok) {
    const st = { ...wstate(term) };
    const d = today();
    if (ok) {
      if (st.lastDay !== d) { st.streak = (st.streak || 0) + 1; st.lastDay = d; }
    } else {
      st.streak = 0; st.lastDay = d;
      if (st.lastWrongDay !== d) { st.extra = (st.extra || 0) + 1; st.lastWrongDay = d; }
    }
    S.words[term] = st; logEvent("w", term, ok ? 1 : 0); save();
    return st;
  }

  function syllables(w) {
    const groups = w.groups || [];
    const words = w.easy.split(/\s+/).filter(Boolean);
    const out = [];
    words.forEach((wd, wi) => {
      if (wi) out.push({ gap: true });
      const parts = wd.split("-").filter(Boolean);
      parts.forEach((p, pi) => {
        const letters = p.replace(/[^A-Za-zÀ-ỹĐđ]/g, "");
        const stressed = parts.length > 1 && letters && letters === letters.toUpperCase() && /[A-ZÀ-ỸĐ]/.test(letters);
        let role = parts.length === 1 ? "1 âm" : stressed ? "nhấn ở đây" : "đọc nhẹ";
        const isEnd = pi === parts.length - 1;
        let end = false;
        if (isEnd && groups.includes(1) && wi === words.length - 1) { role = "bật âm cuối"; end = true; }
        if (isEnd && groups.includes(5) && /ed\b/i.test(w.term.split(/\s+/)[wi] || "")) { role = "đuôi -ed"; end = true; }
        if (groups.includes(3) && /th/i.test(p)) role = "lưỡi giữa răng";
        out.push({ text: p, stressed, role, end });
      });
    });
    return out;
  }

  let logsSeg = "practice";
  let listFilter = "all";
  let deck = null;

  function buildDeck(filter, all) {
    let ws = WORDS.filter((w) => !mastered(w));
    if (filter && filter !== "all") ws = ws.filter((w) => w.groups.includes(+filter));
    ws.sort((a, b) => errCount(b) - errCount(a) || (wstate(a.term).streak || 0) - (wstate(b.term).streak || 0)
      || String(wstate(a.term).lastDay || "").localeCompare(String(wstate(b.term).lastDay || "")));
    return { words: all ? ws : ws.slice(0, 10), i: 0, revealed: false, ok: 0, bad: 0, filter };
  }

  function viewLogs() {
    const totalErr = WORDS.filter((w) => errCount(w) >= 2 && !mastered(w)).length;
    const mast = WORDS.filter(mastered).length;
    let h = `<header class="brand"><button class="backlink" data-go="lib">‹ Thư viện</button><h1>Sổ lỗi phát âm</h1><p>Từ đọc sai &amp; câu cần sửa · buổi ${D.sessions.map((s) => s.date.split("-").reverse().slice(0, 2).join("/")).join(", ")}</p></header>`;
    h += `<div class="seg">
      <button class="${logsSeg === "practice" ? "on" : ""}" data-act="seg" data-k="practice">Luyện từ</button>
      <button class="${logsSeg === "fixes" ? "on" : ""}" data-act="seg" data-k="fixes">Câu cần sửa</button>
      <button class="${logsSeg === "list" ? "on" : ""}" data-act="seg" data-k="list">Sổ từ</button></div>`;

    if (logsSeg === "practice") {
      h += `<div class="stats">
        <div class="stat"><div class="n">${WORDS.length}</div><div class="l">từ trong sổ</div></div>
        <div class="stat rose"><div class="n">${totalErr}</div><div class="l">sai ≥ 2 lần</div></div>
        <div class="stat teal"><div class="n">${mast}</div><div class="l">đã ổn ✅</div></div></div>`;
      h += `<div class="section-title">Chọn nhóm lỗi để luyện</div><div class="chips">
        <button class="chip ${listFilter === "all" ? "on" : ""}" data-act="filter" data-k="all">Tất cả</button>` +
        GROUPS.map((g) => `<button class="chip ${listFilter === String(g.id) ? "on" : ""}" data-act="filter" data-k="${g.id}">${g.id}. ${esc(g.title)}</button>`).join("") + `</div>`;
      const left = WORDS.filter((w) => !mastered(w) && (listFilter === "all" || w.groups.includes(+listFilter))).length;
      h += `<div class="card" style="margin-top:8px">
        <div class="row"><div class="grow"><div style="font-weight:700;font-size:17px">Lượt luyện hôm nay</div>
        <div class="muted small">${Math.min(10, left)} từ, ưu tiên từ sai nhiều nhất · còn ${left} từ chưa ổn</div></div></div>
        <div style="display:grid;gap:8px;margin-top:14px">
          <button class="btn primary" data-act="start">Bắt đầu luyện 10 từ →</button>
          <button class="btn ghost" data-act="start" data-all="1">Luyện hết ${left} từ</button></div></div>`;
      h += `<div class="section-title">5 lỗi hay gặp — đọc lại trước buổi demo</div>`;
      h += GROUPS.map((g) => `<div class="card err-group"><div class="gnum">${g.id}</div><div class="grow">
        <div class="gt">${esc(g.title)}</div><div class="gf">${md(g.fix)}</div>
        <div class="small muted" style="margin-top:6px">${g.words.map(esc).join(" · ")}</div></div></div>`).join("");
      h += `<p class="small muted" style="margin:16px 4px 0">Quy tắc: đọc sai thì tăng số lần <b>Sai</b> (tối đa 1 lần/ngày). Đọc đúng <b>3 buổi liên tiếp</b> thì thành ✅ Đã ổn.</p>`;
    } else if (logsSeg === "fixes") {
      h += FIXES.map((f, fi) => `<div class="card fix">
        <div class="code">${esc(f.code)} · ${esc(f.session.split("-").reverse().join("/"))}</div>
        <div class="tt">${esc(f.title)}</div>
        <div class="said"><span class="lb">❌ ĐÃ NÓI</span>${md(f.said, { noItalic: true })}</div>
        <div class="better"><span class="lb">✅ NÓI LẠI</span>` +
          f.better.map((b, bi) => `<button class="bl" data-act="sayfix" data-f="${fi}" data-b="${bi}"><span class="spk">🔊</span><span>${md(b, { noItalic: true })}</span></button>`).join("") +
          f.alt.map((a) => `<div class="alt">Hoặc: ${md(a, { noItalic: true })}</div>`).join("") + `</div>
        <ul class="why">${f.why.map((w) => `<li>${md(w)}</li>`).join("")}</ul>
        ${f.quickRead ? `<div class="qr" style="margin:10px 0 0"><span class="k">🔊 Đọc nhanh:</span> ${md(f.quickRead, { noItalic: true })}</div>` : ""}</div>`).join("");
      if (PHRASES.length) {
        h += `<div class="section-title">Câu ngắn dùng lại được</div><div class="card">` +
          PHRASES.map((p, pi) => `<button class="line" data-act="sayphrase" data-k="${pi}"><span class="spk">🔊</span><span>${md(p.en)}<br><span class="small muted">${esc(p.vi)}</span></span></button>`).join("") + `</div>`;
      }
    } else {
      h += `<div class="chips" style="margin-top:12px">` +
        [["all", "Tất cả"], ["prio", "Sai ≥ 2"], ["ok", "Đã ổn"], ...GROUPS.map((g) => [String(g.id), `${g.id}. ${g.title}`])]
          .map(([k, l]) => `<button class="chip ${listFilter === k ? "on" : ""}" data-act="filter" data-k="${k}">${esc(l)}</button>`).join("") + `</div>`;
      let ws = WORDS.slice();
      if (listFilter === "prio") ws = ws.filter((w) => errCount(w) >= 2 && !mastered(w));
      else if (listFilter === "ok") ws = ws.filter(mastered);
      else if (listFilter !== "all") ws = ws.filter((w) => w.groups.includes(+listFilter));
      ws.sort((a, b) => errCount(b) - errCount(a));
      h += `<div class="card" style="padding:4px 14px;margin-top:8px">` + (ws.length ? ws.map((w) => {
        const st = wstate(w.term);
        const e = errCount(w);
        return `<button class="wordrow" data-act="openword" data-t="${esc(w.term)}"><div class="grow">
          <div class="w">${esc(w.term)}</div><div class="e">${esc(w.easy)} · ${esc(w.ipa)}</div></div>
          ${mastered(w) ? `<span class="badge teal">✅ Đã ổn</span>` : `<div class="dots">${[0, 1, 2].map((k) => `<i class="${k < (st.streak || 0) ? "on" : ""}"></i>`).join("")}</div>
          <span class="badge ${e >= 2 ? "rose" : "grey"}">Sai ${e}</span>`}</button>`;
      }).join("") : `<p class="muted" style="padding:14px 0">Chưa có từ nào ở mục này.</p>`) + `</div>`;
    }
    return h;
  }

  function viewPractice() {
    if (!deck) deck = buildDeck("all");
    if (!deck.words.length) {
      return `<div class="subbar"><button class="iconbtn" data-go="logs">‹</button><div class="t">Luyện từ</div></div>
        <div class="done-screen"><div class="big">🎉</div><h2>Không còn từ nào cần luyện</h2>
        <p class="muted">Tất cả từ ở nhóm này đã ổn.</p><button class="btn primary" data-go="logs">Về Logs</button></div>`;
    }
    if (deck.i >= deck.words.length) {
      return `<div class="subbar"><button class="iconbtn" data-go="logs">‹</button><div class="t">Xong lượt luyện</div></div>
        <div class="done-screen"><div class="big">${deck.bad ? "💪" : "🎉"}</div><h2>Xong ${deck.words.length} từ!</h2>
        <p class="muted">✅ Đúng ${deck.ok} · 😕 Còn sai ${deck.bad}</p>
        <div style="display:grid;gap:8px;margin-top:20px">
        <button class="btn primary" data-act="start">Luyện lượt nữa</button>
        <button class="btn ghost" data-go="prog/day/${today()}">📋 Tóm tắt hôm nay</button>
        <button class="btn ghost" data-go="logs">Về Logs</button></div></div>`;
    }
    const w = deck.words[deck.i];
    const st = wstate(w.term);
    const pct = Math.round((deck.i / deck.words.length) * 100);
    const groupNames = w.groups.map((g) => GROUPS.find((x) => x.id === g)).filter(Boolean);
    let h = `<div class="subbar"><button class="iconbtn" data-go="logs">‹</button>
      <div class="t">Luyện phát âm<small>Từ ${deck.i + 1}/${deck.words.length}</small></div>
      <span class="badge ${errCount(w) >= 2 ? "rose" : "grey"}">Sai ${errCount(w)}</span></div>
      <div class="pc-top"><div class="grow bar"><i style="width:${pct}%"></i></div><span>${pct}%</span></div>
      <div class="pc"><div class="row"><span class="lab grow">${deck.revealed ? "Giải phẫu âm tiết" : "Thử thách · tự đọc trước"}</span>
      <div class="dots">${[0, 1, 2].map((k) => `<i class="${k < (st.streak || 0) ? "on" : ""}"></i>`).join("")}</div></div>
      <div class="word">${esc(w.term)}</div>
      <div class="ex">${md(w.example)}</div>`;

    if (!deck.revealed) {
      h += `<div class="ask">🗣️ <b>Đọc to từ này 2 lần.</b><br>Từ này có mấy âm tiết? Nhấn ở âm nào?` +
        (groupNames.length ? `<br><span class="small">Bạn hay mắc: ${groupNames.map((g) => `<b>${esc(g.title)}</b>`).join(", ")}</span>` : "") + `</div>
        <div class="spacer"></div>
        <button class="btn primary" style="margin-top:18px" data-act="reveal">Xem cách đọc chuẩn</button></div>`;
    } else {
      const syl = syllables(w);
      h += `<div class="syl">` + syl.map((s) => s.gap ? `<span class="gap"></span>` :
        `<div class="c ${s.stressed ? "st" : ""} ${s.end ? "end" : ""}"><div class="x">${esc(s.text)}</div><div class="r">${esc(s.role)}</div></div>`).join("") + `</div>
        <div class="tipbox"><span class="k">💡 Lưu ý:</span> ${md(w.tip)}<br><span class="k">Nhấn:</span> ${esc(w.stress)}</div>
        <div class="spacer"></div>
        <div class="std"><div class="grow"><div class="k">ĐỌC CHUẨN</div><div class="v">${esc(w.ipa)}</div></div>
          <button data-act="sayword" data-r="0.6">🐢 Chậm</button><button data-act="sayword" data-r="0.95">🔊</button></div>
        <button class="btn ghost" style="margin-top:10px;height:44px;font-size:14px" data-act="sayex">🔊 Nghe câu mẫu</button></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px">
          <button class="btn bad" data-act="grade" data-ok="0">😕 Vẫn sai</button>
          <button class="btn ok" data-act="grade" data-ok="1">✅ Đọc đúng</button></div>`;
    }
    return h;
  }

  /* ================= Thêm: tóm tắt buổi học & sao lưu ================= */
  const fmtDay = (d) => d.split("-").reverse().join("/");
  const chapLabel = (c) => (c.order ? `Chặng ${c.order} · ${c.title}` : c.title);

  function activeDays() {
    const set = new Set(S.log.map((e) => e[0]));
    Object.values(S.steps).forEach((d) => { if (d) set.add(d); });
    Object.values(S.words).forEach((w) => { if (w && w.lastDay) set.add(w.lastDay); });
    return [...set].sort().reverse();
  }

  // Gom hoạt động của một ngày. Ngày chưa có lịch sử chi tiết thì dựng lại từ tiến độ đã lưu.
  function dayData(day) {
    const ev = S.log.filter((e) => e[0] === day);
    const detailed = ev.length > 0;
    let steps = [], grades = [];
    if (detailed) {
      steps = ev.filter((e) => e[2] === "s").map((e) => ({ cid: e[3], i: e[4] }));
      grades = ev.filter((e) => e[2] === "w").map((e) => ({ term: e[3], ok: !!e[4] }));
    } else {
      Object.entries(S.steps).forEach(([k, d]) => {
        if (d !== day) return;
        const [cid, i] = k.split(":");
        steps.push({ cid, i: +i });
      });
      Object.entries(S.words).forEach(([term, w]) => {
        if (w && w.lastDay === day) grades.push({ term, ok: w.lastWrongDay !== day });
      });
    }
    const seen = new Set();
    steps = steps.filter((x) => { const k = `${x.cid}:${x.i}`; if (seen.has(k)) return false; seen.add(k); return true; });
    const times = ev.map((e) => e[1]).sort();
    return { day, detailed, steps, grades, from: times[0], to: times[times.length - 1], count: ev.length };
  }

  function summaryText(day) {
    const d = dayData(day);
    const out = [`# Loomi English · Tóm tắt ${fmtDay(day)}`];
    if (d.detailed) out.push(`Thời gian: ${d.from}–${d.to} · ${d.count} thao tác`);
    else out.push("⚠️ Dựng lại từ tiến độ đã lưu (trước khi app ghi lịch sử), có thể thiếu.");

    out.push("", `## 🎙️ Demo: ${d.steps.length} bước`);
    if (!d.steps.length) out.push("- (không luyện demo)");
    for (const c of DEMOS) {
      const idx = d.steps.filter((x) => x.cid === c.id).map((x) => x.i).sort((a, b) => a - b);
      if (idx.length) out.push(`- ${chapLabel(c)}: bước ${idx.map((i) => i + 1).join(", ")}`);
    }

    const last = new Map(), wrongCount = new Map();
    d.grades.forEach((g) => { last.set(g.term, g.ok); if (!g.ok) wrongCount.set(g.term, (wrongCount.get(g.term) || 0) + 1); });
    const okN = d.grades.filter((g) => g.ok).length;
    out.push("", `## 🔊 Phát âm: ${d.grades.length} lần chấm · ✅ ${okN} · 😕 ${d.grades.length - okN}`);
    if (!d.grades.length) out.push("- (không luyện phát âm)");
    const nowOk = [], ok = [], bad = [];
    last.forEach((isOk, term) => {
      const st = wstate(term);
      if (!isOk) bad.push(`${term}${wrongCount.get(term) > 1 ? ` (sai ${wrongCount.get(term)} lần hôm nay)` : ""}`);
      else if ((st.streak || 0) >= 3) nowOk.push(term);
      else ok.push(`${term} (${st.streak || 0}/3)`);
    });
    if (nowOk.length) out.push(`- 🎉 Đã ổn (đúng 3/3 buổi): ${nowOk.join(", ")}`);
    if (ok.length) out.push(`- ✅ Đọc đúng: ${ok.join(", ")}`);
    if (bad.length) out.push(`- 😕 Vẫn sai: ${bad.join(", ")}`);

    const top = WORDS.filter((w) => !mastered(w) && errCount(w) >= 2)
      .sort((a, b) => errCount(b) - errCount(a)).slice(0, 5);
    if (top.length) {
      out.push("", "## 📌 Còn vấp nhiều nhất");
      top.forEach((w) => out.push(`- ${w.term} — sai ${errCount(w)} lần`));
    }

    const napN = S.log.filter((e) => e[0] === day && e[2] === "n").length;
    if (napN) out.push("", `## ➕ Nạp: ${napN} mục (gửi riêng qua tab Nạp)`);

    const stepsAll = D.demos.reduce((n, c) => n + c.steps.length, 0);
    const stepsDone = D.demos.reduce((n, c) => n + doneCount(c), 0);
    out.push("", "## Tổng đến nay",
      `- Từ đã ổn: ${WORDS.filter(mastered).length}/${WORDS.length}`,
      `- Bước demo đã luyện: ${stepsDone}/${stepsAll}`,
      `- Sao lưu lần cuối: ${backupLabel()}`);
    return out.join("\n");
  }

  function viewProgress() {
    const days = activeDays();
    const stepsAll = D.demos.reduce((n, c) => n + c.steps.length, 0);
    const stepsDone = D.demos.reduce((n, c) => n + doneCount(c), 0);
    let h = `<header class="brand"><h1>Tiến độ</h1><p>Tóm tắt từng buổi &amp; sao lưu</p></header>
      <div class="stats">
        <div class="stat"><div class="n">${days.length}</div><div class="l">ngày đã học</div></div>
        <div class="stat teal"><div class="n">${WORDS.filter(mastered).length}/${WORDS.length}</div><div class="l">từ đã ổn</div></div>
        <div class="stat"><div class="n">${stepsDone}/${stepsAll}</div><div class="l">bước demo</div></div></div>
      <div class="section-title">📋 Tóm tắt buổi học</div>`;
    if (!days.length) h += `<p class="muted">Chưa có buổi nào. Học xong một buổi, tóm tắt sẽ hiện ở đây.</p>`;
    for (const day of days.slice(0, 30)) {
      const d = dayData(day);
      h += `<button class="card tapcard" data-go="prog/day/${day}"><div class="grow">
        <div class="name">${fmtDay(day)}${day === today() ? " · Hôm nay" : ""}</div>
        <div class="meta">${d.steps.length} bước demo · ${d.grades.length} lần chấm từ${d.detailed ? "" : " · dựng lại"}</div></div></button>`;
    }
    const first = S.log.length ? S.log[0][0] : null;
    h += `<div class="section-title">💾 Sao lưu</div>
      <div class="card"><p class="small muted" style="margin:0 0 10px">Xuất toàn bộ tiến độ và lịch sử ra file, rồi gửi sang máy tính cho Claude cất vào bản sao lưu riêng. Nên làm mỗi ${BACKUP_DAYS} ngày.
      ${first ? `Lịch sử chi tiết có từ ${fmtDay(first)}.` : "Lịch sử chi tiết bắt đầu ghi từ buổi học tới."}</p>
      <p class="small" style="margin:0 0 10px">Sao lưu lần cuối: <b>${backupLabel()}</b></p>
      <button class="btn ghost" data-act="export">⬇︎ Xuất toàn bộ lịch sử</button>
      <button class="btn ghost" data-act="import" style="margin-top:8px">⬆︎ Nhập lại từ file sao lưu</button>
      <input type="file" id="importfile" accept=".json,application/json" hidden></div>
      <p class="small muted" style="margin:16px 4px 0">Sắp có: lịch sử từng lượt, so với mốc đầu ra, bản ghi âm theo tháng.</p>`;
    return h;
  }

  let curSummary = "";
  function viewSummary(day) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day || "")) return viewProgress();
    curSummary = summaryText(day);
    return `<div class="subbar"><button class="iconbtn" data-go="prog" aria-label="Quay lại">‹</button>
      <div class="t">Tóm tắt ${fmtDay(day)}<small>Copy rồi dán vào chat với Claude</small></div></div>
      <pre class="sumtext">${esc(curSummary)}</pre>
      <div style="display:grid;grid-template-columns:${navigator.share ? "1fr 1fr" : "1fr"};gap:8px">
        <button class="btn primary" data-act="copysum">📋 Copy</button>
        ${navigator.share ? `<button class="btn ghost" data-act="sharesum">↗︎ Gửi</button>` : ""}</div>`;
  }

  async function copyText(txt) {
    try { await navigator.clipboard.writeText(txt); return true; } catch (e) { /* thử cách cũ */ }
    const ta = document.createElement("textarea");
    ta.value = txt; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;opacity:0";
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length);
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove(); return ok;
  }

  function exportAll() {
    const txt = JSON.stringify({ app: "loomi-english", key: KEY, exportedAt: new Date().toISOString(), data: S });
    const name = `loomi-english-${today()}.json`;
    try {
      const file = new File([txt], name, { type: "application/json" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: name }).then(markBackup).catch(() => {});
        return;
      }
    } catch (e) { /* tải xuống */ }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([txt], { type: "application/json" }));
    a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    markBackup();
  }
  function markBackup() { S.backupAt = today(); save(); toast("Đã xuất · gửi file sang máy tính cho Claude"); rerender(); }

  /* Nhập lại: thay tiến độ bằng file sao lưu; bản hiện tại giữ một bản dự phòng trên máy */
  function importBackup(file) {
    file.text().then((txt) => {
      let b;
      try { b = JSON.parse(txt); } catch (e) { toast("File không đọc được"); return; }
      if (!b || b.app !== "loomi-english" || !b.data || typeof b.data !== "object") { toast("Không phải file sao lưu Loomi English"); return; }
      const when = typeof b.exportedAt === "string" ? b.exportedAt.slice(0, 10).split("-").reverse().join("/") : "?";
      const n = Array.isArray(b.data.log) ? b.data.log.length : 0;
      if (!confirm(`Nhập bản sao lưu ngày ${when} (${n} thao tác)?\n\nTiến độ đang có trên máy (${S.log.length} thao tác) sẽ được thay bằng bản này. Bản đang có vẫn được giữ lại một bản dự phòng.`)) return;
      try { localStorage.setItem(KEY + ".truoc-khi-nhap", JSON.stringify(S)); } catch (e) { /* bỏ qua */ }
      const d = b.data;
      S = { ...DEFAULT, ...d, settings: { ...DEFAULT.settings, ...(d.settings || {}) } };
      if (!Array.isArray(S.log)) S.log = [];
      if (!Array.isArray(S.nap)) S.nap = [];
      save(); toast("Đã nhập lại tiến độ"); render();
    });
  }

  /* ================= 🏠 Hôm nay ================= */
  function viewToday() {
    const t = today();
    const last = S.last && DEMOS.find((c) => c.id === S.last.cid);
    const ev = S.log.filter((e) => e[0] === t).length;
    const pending = S.nap.filter((n) => !n.sent).length;
    const left = WORDS.filter((w) => !mastered(w)).length;
    let h = `<header class="brand"><h1>Loomi English</h1>
      <p>Hôm nay ${fmtDay(t)}${ev ? ` · đã có ${ev} thao tác` : ""}</p></header>`;
    if (backupDue()) h += `<div class="card" style="margin-bottom:12px"><p class="small" style="margin:0 0 10px">💾 <b>Nên sao lưu tiến độ:</b> ${backupLabel()}. Tiến độ chỉ nằm trên iPhone này; mất máy là mất.</p>
      <button class="btn ghost" data-act="export">⬇︎ Sao lưu ngay</button></div>`;

    h += `<section class="hero">`;
    if (last) {
      const st = last.steps[S.last.i] || last.steps[0];
      h += `<div class="k">🎙️ Demo · đang luyện dở</div>
        <div class="h">${esc(last.order ? `Chặng ${last.order} · ` : "")}${esc(last.title)}</div>
        <div class="s">Bước ${S.last.i + 1}/${last.steps.length}: ${md(shortTitle(st.title), { noItalic: true })}</div>
        <button class="btn" data-go="demo/${last.id}/${S.last.i}">Luyện tiếp →</button>`;
    } else {
      h += `<div class="k">🎙️ Demo · bắt đầu</div><div class="h">Luyện từ phần Mở đầu</div>
        <div class="s">Đọc thao tác, nói to từng câu, bấm 🔊 để nghe mẫu.</div>
        <button class="btn" data-go="demo/c0/0">Bắt đầu →</button>`;
    }
    h += `</section>`;

    h += `<div class="card" style="margin-top:12px"><div class="row"><div class="grow">
      <div style="font-weight:700;font-size:17px">🔊 Luyện phát âm</div>
      <div class="muted small">${Math.min(10, left)} từ, ưu tiên từ sai nhiều nhất · còn ${left} từ chưa ổn</div></div></div>
      <button class="btn primary" style="margin-top:12px" data-act="start">Luyện 10 từ →</button></div>`;

    const top = WORDS.filter((w) => !mastered(w) && errCount(w) >= 2).sort((a, b) => errCount(b) - errCount(a)).slice(0, 5);
    if (top.length) {
      h += `<div class="section-title">📌 Còn vấp nhiều nhất</div><div class="card" style="padding:4px 14px">` +
        top.map((w) => `<button class="wordrow" data-act="openword" data-t="${esc(w.term)}"><div class="grow">
          <div class="w">${esc(w.term)}</div><div class="e">${esc(w.easy)}</div></div>
          <span class="badge rose">Sai ${errCount(w)}</span></button>`).join("") + `</div>`;
    }

    h += `<div class="section-title">➕ Nạp nhanh</div>
      <div class="typegrid">${NAP_TYPES.slice(0, 4).map((x) => `<button class="typebtn" data-go="nap/new/${x.k}"><span>${x.i}</span>${esc(x.short)}</button>`).join("")}</div>
      ${pending ? `<button class="btn ghost" style="margin-top:10px" data-go="nap">📋 ${pending} mục chờ gửi cho Claude</button>` : ""}`;

    if (ev) h += `<button class="btn ghost" style="margin-top:10px" data-go="prog/day/${t}">📋 Tóm tắt hôm nay</button>`;
    h += `<p class="small muted" style="margin:18px 4px 0">Sắp có: đếm lượt, vòng 6 lượt theo lộ trình và cài từ cũ vào bài mới.</p>`;
    return h;
  }

  /* ================= 📚 Thư viện ================= */
  function viewLibrary() {
    const stepsAll = D.demos.reduce((n, c) => n + c.steps.length, 0);
    const stepsDone = D.demos.reduce((n, c) => n + doneCount(c), 0);
    const items = [
      { go: "demo", i: "🎙️", t: "Kịch bản demo", m: `${D.demos.length} chặng · đã luyện ${stepsDone}/${stepsAll} bước` },
      { go: "logs", i: "🔊", t: "Sổ lỗi phát âm", m: `${WORDS.length} từ · ${WORDS.filter(mastered).length} đã ổn · ${FIXES.length} câu cần sửa` },
      { i: "💬", t: "Hỏi đáp", m: "Bộ 40 câu cá nhân hóa, ngân hàng Đề 2–6, 7 chủ đề giao tiếp" },
      { i: "📔", t: "Nhật ký song ngữ", m: "4 entry, luyện kiểu Shadowing" },
      { i: "📖", t: "Bài đọc", m: "ADLC và bài đọc nạp vào" },
      { i: "📚", t: "Động từ bất quy tắc", m: "360 động từ V1 / V2 / V3" },
    ];
    return `<header class="brand"><h1>Thư viện</h1><p>Toàn bộ nội dung học</p></header>` +
      items.map((x) => x.go
        ? `<button class="card tapcard libcard" data-go="${x.go}"><span class="li">${x.i}</span><div class="grow"><div class="name">${esc(x.t)}</div><div class="meta">${esc(x.m)}</div></div><span class="chev">›</span></button>`
        : `<div class="card libcard dim"><span class="li">${x.i}</span><div class="grow"><div class="name">${esc(x.t)} <span class="badge grey">Sắp có</span></div><div class="meta">${esc(x.m)}</div></div></div>`).join("");
  }

  /* ================= ➕ Nạp ================= */
  const NAP_TYPES = [
    { k: "noisai", i: "🗣️", short: "Câu nói sai", t: "Câu nói sai / bí từ", ph: "Vd: Hôm nay demo không biết nói \"hoàn tiền một phần\". Mình đã nói: \"we return some money\"." },
    { k: "muonhoc", i: "💭", short: "Muốn học", t: "Ý muốn học", ph: "Vd: Muốn học cách xin dời lịch họp." },
    { k: "chu", i: "📋", short: "Dán chữ", t: "Chữ dán vào", ph: "Dán đoạn hội thoại, list từ, ghi chú sau buổi họp / demo thật…" },
    { k: "link", i: "🔗", short: "Link", t: "Link", ph: "Dán link video YouTube hoặc bài viết, ghi thêm muốn học phần nào." },
    { k: "anh", i: "📸", short: "Ảnh", t: "Ảnh chụp", ph: "Ảnh nói về gì, muốn học phần nào. Ảnh gửi riêng sang máy tính." },
    { k: "nhatky", i: "✍️", short: "Nhật ký", t: "Nhật ký", ph: "Viết ý gốc tiếng Việt về hôm nay / tuần này. Claude sẽ làm bản song ngữ." },
  ];
  const napType = (k) => NAP_TYPES.find((x) => x.k === k) || NAP_TYPES[2];
  const fmtTime = (iso) => { const [d, tm] = iso.split("T"); return `${fmtDay(d)} ${tm.slice(0, 5)}`; };

  function napText(items) {
    const out = [`# Loomi English · Nạp · ${fmtDay(today())} · ${items.length} mục`,
      "> Claude: xử lý theo quy trình Nạp."];
    items.forEach((n, k) => {
      const ty = napType(n.type);
      out.push("", `## ${k + 1}. ${ty.i} ${ty.t}${n.topic ? ` — ${n.topic}` : ""}`, `- Lúc: ${fmtTime(n.t)}`);
      if (n.photo) out.push("- Kèm ảnh: có, gửi riêng");
      out.push("", n.text || "(trống)");
    });
    return out.join("\n");
  }

  function viewNap() {
    const pending = S.nap.filter((n) => !n.sent);
    const sent = S.nap.filter((n) => n.sent).slice(-10).reverse();
    let h = `<header class="brand"><h1>Nạp</h1><p>Thứ bạn muốn học: gom ở đây, rồi Copy dán vào chat với Claude</p></header>
      <div class="typegrid six">${NAP_TYPES.map((x) => `<button class="typebtn" data-go="nap/new/${x.k}"><span>${x.i}</span>${esc(x.short)}</button>`).join("")}</div>`;
    h += `<div class="section-title">📋 Chờ gửi (${pending.length})</div>`;
    if (!pending.length) h += `<p class="muted small" style="margin:0 4px">Chưa có mục nào. Chọn một loại ở trên để nạp.</p>`;
    h += pending.map((n) => napCard(n, true)).join("");
    if (pending.length) {
      curNap = napText(pending);
      h += `<div style="display:grid;grid-template-columns:${navigator.share ? "1fr 1fr" : "1fr"};gap:8px;margin-top:12px">
        <button class="btn primary" data-act="copynap">📋 Copy ${pending.length} mục</button>
        ${navigator.share ? `<button class="btn ghost" data-act="sharenap">↗︎ Gửi</button>` : ""}</div>
        <button class="btn ghost" style="margin-top:8px" data-act="napsent">✓ Đã dán vào chat · đánh dấu đã gửi</button>
        <p class="small muted" style="margin:10px 4px 0">Claude lưu bản gốc vào thư mục riêng trên máy (không lên GitHub), rồi gửi lại bản nháp để bạn duyệt từng mục.</p>`;
    }
    if (sent.length) h += `<div class="section-title">✓ Đã gửi gần đây</div>` + sent.map((n) => napCard(n, false)).join("");
    return h;
  }

  function napCard(n, canDel) {
    const ty = napType(n.type);
    const prev = (n.text || "").replace(/\s+/g, " ").slice(0, 110);
    return `<div class="card napitem ${n.sent ? "dim" : ""}"><div class="row"><span class="li">${ty.i}</span><div class="grow">
      <div class="name">${esc(n.topic || ty.t)}</div>
      <div class="meta">${esc(ty.t)} · ${fmtTime(n.t)}${n.photo ? " · 📸 gửi riêng" : ""}${n.sent ? ` · đã gửi ${fmtDay(n.sent)}` : ""}</div></div>
      ${canDel ? `<button class="iconbtn" data-act="napdel" data-id="${n.id}" aria-label="Xóa">✕</button>` : ""}</div>
      ${prev ? `<div class="small" style="margin-top:8px">${esc(prev)}${(n.text || "").length > 110 ? "…" : ""}</div>` : ""}</div>`;
  }

  function viewNapForm(k) {
    const ty = napType(k);
    return `<div class="subbar"><button class="iconbtn" data-go="nap" aria-label="Quay lại">‹</button>
      <div class="t">${ty.i} ${esc(ty.t)}<small>Lưu trên điện thoại, chờ gửi cho Claude</small></div></div>
      <label class="fl">Chủ đề ngắn</label>
      <input id="naptopic" class="fi" type="text" maxlength="80" placeholder="Vd: hoàn tiền một phần" autocomplete="off">
      <label class="fl">${k === "link" ? "Link + muốn học phần nào" : "Nội dung"}</label>
      <textarea id="naptext" class="fi" rows="7" placeholder="${esc(ty.ph)}"></textarea>
      ${k === "anh" ? `<label class="fcheck"><input id="napphoto" type="checkbox" checked> Có ảnh, sẽ gửi riêng sang máy tính</label>` : ""}
      <button class="btn primary" style="margin-top:16px" data-act="napsave" data-k="${ty.k}">Lưu vào hàng chờ</button>`;
  }
  let curNap = "";

  /* ================= Tab sắp có ================= */
  function viewSoon(name, icon, desc) {
    return `<header class="brand"><h1>${esc(name)}</h1></header><div class="soon"><div class="big">${icon}</div>
      <h3>Sắp có</h3><p>${esc(desc)}</p></div>`;
  }

  /* ================= Render ================= */
  function render() {
    route = parseHash();
    const v = $("#view");
    let html = "";
    const p = route.parts;
    if (route.tab === "demo") html = p[0] ? viewStep(p[0], parseInt(p[1] || "0", 10)) : viewDemoHome();
    else if (route.tab === "logs") html = p[0] === "practice" ? viewPractice() : viewLogs();
    else if (route.tab === "nap") html = p[0] === "new" ? viewNapForm(p[1]) : viewNap();
    else if (route.tab === "prog" || route.tab === "more") html = p[0] === "day" ? viewSummary(p[1]) : viewProgress();
    else if (["lib", "qa", "journal"].includes(route.tab)) html = viewLibrary();
    else html = viewToday();
    v.innerHTML = html;
    v.classList.toggle("has-subbar", !!v.querySelector(".subbar"));
    document.body.classList.toggle("hide-tabs", !!v.querySelector(".dock") || (route.tab === "logs" && p[0] === "practice"));
    const navTab = { demo: "lib", logs: "lib", qa: "lib", journal: "lib", more: "prog" }[route.tab] || route.tab;
    document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === navTab));
  }
  const rerender = () => { const y = window.scrollY; render(); window.scrollTo(0, y); };

  /* ================= Sự kiện ================= */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-go],[data-act],[data-tab]");
    if (!t || t.disabled) return;
    if (t.dataset.tab) { go(t.dataset.tab); window.scrollTo(0, 0); return; }
    if (t.dataset.go) {
      const g = t.dataset.go;
      const m = g.match(/^demo\/(c\d+)\/(-?\d+)$/);
      if (m && (+m[2] < 0)) return;
      go(g); window.scrollTo(0, 0); return;
    }
    const a = t.dataset.act;
    const cur = route.parts;
    switch (a) {
      case "expand": t.classList.toggle("collapsed"); break;
      case "toggle": S.settings[t.dataset.k] = !S.settings[t.dataset.k]; save(); rerender(); break;
      case "rate": {
        const rates = [0.75, 0.9, 1];
        S.settings.rate = rates[(rates.indexOf(S.settings.rate) + 1) % rates.length]; save();
        document.querySelectorAll('[data-act="rate"]').forEach((b) => { b.textContent = `Tốc độ ${S.settings.rate}x`; });
        break;
      }
      case "say": {
        const st = DEMOS.find((c) => c.id === cur[0]).steps[parseInt(cur[1] || "0", 10)];
        document.querySelectorAll(".line.speaking").forEach((n) => n.classList.remove("speaking"));
        t.classList.add("speaking");
        speak(st.en[+t.dataset.k], { onend: () => t.classList.remove("speaking") });
        break;
      }
      case "playall": {
        const st = DEMOS.find((c) => c.id === cur[0]).steps[parseInt(cur[1] || "0", 10)];
        const nodes = document.querySelectorAll(".say .line");
        speakSeq(st.en, (k) => { nodes.forEach((n) => n.classList.remove("speaking")); nodes[k].classList.add("speaking"); nodes[k].scrollIntoView({ block: "center", behavior: "smooth" }); },
          () => nodes.forEach((n) => n.classList.remove("speaking")));
        break;
      }
      case "donestep": {
        const c = DEMOS.find((x) => x.id === t.dataset.cid);
        const i = +t.dataset.i;
        S.steps[stepKey(c.id, i)] = today(); logEvent("s", c.id, i); save();
        if (i < c.steps.length - 1) { go(`demo/${c.id}/${i + 1}`); window.scrollTo(0, 0); }
        else {
          const nx = DEMOS[DEMOS.indexOf(c) + 1];
          toast(nx ? `Xong ${c.title}! Sang chặng tiếp theo` : "Xong toàn bộ kịch bản 🎉");
          go(nx ? `demo/${nx.id}/0` : "demo"); window.scrollTo(0, 0);
        }
        break;
      }
      case "dry": stopSpeak(); openDry(t.dataset.cid, +t.dataset.i); break;
      case "closedry": closeDry(); rerender(); break;
      case "dryvi":
        S.settings.vi = !S.settings.vi; save();
        t.classList.toggle("on", S.settings.vi);
        dry.el.querySelectorAll(".vi-dry").forEach((n) => { n.hidden = !S.settings.vi; });
        break;
      case "dryplay":
        if (dry.playing) dryStop();
        else { dry.playing = true; t.textContent = "⏸"; dryPlayFrom(dry.cur); }
        break;
      case "drynext": if (dry.playing) { stopSpeak(); dryPlayFrom(dry.cur + 1); } else setDryCur(dry.cur + 1); break;
      case "dryprev": if (dry.playing) { stopSpeak(); dryPlayFrom(dry.cur - 1); } else setDryCur(dry.cur - 1); break;
      case "seg": logsSeg = t.dataset.k; listFilter = "all"; rerender(); break;
      case "filter": listFilter = t.dataset.k; rerender(); break;
      case "start": {
        const f = ["all", "1", "2", "3", "4", "5"].includes(listFilter) ? listFilter : "all";
        deck = buildDeck(f, t.dataset.all === "1");
        go("logs/practice"); if (location.hash === "#logs/practice") render(); window.scrollTo(0, 0);
        break;
      }
      case "openword": {
        const w = WORDS.find((x) => x.term === t.dataset.t);
        deck = { words: [w], i: 0, revealed: true, ok: 0, bad: 0, filter: "all" };
        go("logs/practice"); window.scrollTo(0, 0);
        break;
      }
      case "reveal": deck.revealed = true; rerender(); speak(deck.words[deck.i].term, { rate: 0.8 }); break;
      case "sayword": speak(deck.words[deck.i].term, { rate: +t.dataset.r }); break;
      case "sayex": speak(deck.words[deck.i].example); break;
      case "grade": {
        const ok = t.dataset.ok === "1";
        const w = deck.words[deck.i];
        const st = mark(w.term, ok);
        if (ok) deck.ok++; else deck.bad++;
        if (ok && st.streak >= 3) toast(`✅ ${w.term} — đã ổn!`);
        else if (ok) toast(`Đúng ${st.streak}/3 buổi`);
        deck.i++; deck.revealed = false; stopSpeak(); render(); window.scrollTo(0, 0);
        break;
      }
      case "copysum": copyText(curSummary).then((ok) => toast(ok ? "Đã copy · dán vào chat với Claude" : "Không copy được, hãy bấm Gửi")); break;
      case "sharesum": navigator.share({ title: "Loomi English · Tóm tắt", text: curSummary }).catch(() => {}); break;
      case "export": exportAll(); break;
      case "import": { const inp = $("#importfile"); if (inp) inp.click(); break; }
      case "napsave": {
        const text = ($("#naptext").value || "").trim();
        const topic = ($("#naptopic").value || "").trim();
        if (!text && !topic) { toast("Viết vài chữ trước đã"); break; }
        const photo = !!($("#napphoto") && $("#napphoto").checked);
        const now = new Date();
        S.nap.push({ id: String(now.getTime()), t: `${today()}T${now.toTimeString().slice(0, 8)}`, type: t.dataset.k, topic, text, photo, sent: null });
        logEvent("n", t.dataset.k); save();
        toast("Đã lưu · chờ gửi cho Claude"); go("nap"); window.scrollTo(0, 0);
        break;
      }
      case "napdel":
        if (confirm("Xóa mục này?")) { S.nap = S.nap.filter((n) => n.id !== t.dataset.id); save(); rerender(); }
        break;
      case "copynap": copyText(curNap).then((ok) => toast(ok ? "Đã copy · dán vào chat với Claude" : "Không copy được, hãy bấm Gửi")); break;
      case "sharenap": navigator.share({ title: "Loomi English · Nạp", text: curNap }).catch(() => {}); break;
      case "napsent": {
        const d = today();
        S.nap.forEach((n) => { if (!n.sent) n.sent = d; }); save();
        toast("Đã đánh dấu đã gửi"); rerender();
        break;
      }
      case "sayfix": speak(FIXES[+t.dataset.f].better[+t.dataset.b]); break;
      case "sayphrase": speak(PHRASES[+t.dataset.k].en); break;
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id !== "importfile" || !e.target.files || !e.target.files[0]) return;
    importBackup(e.target.files[0]); e.target.value = "";
  });

  document.addEventListener("click", (e) => {
    const l = e.target.closest(".dry .dl");
    if (!l || !dry) return;
    const i = +l.dataset.li;
    if (dry.playing) { stopSpeak(); dryPlayFrom(i); } else setDryCur(i);
  });

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  render();
})();
