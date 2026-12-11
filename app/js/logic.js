/* Derived values (totals, streaks, house progress), number formatting, recurrence and occurrence status. */
"use strict";
/* ---------- derived ---------- */
const totalSec = () => sum(S.sessions, (s) => s.sec);
const secSince = (ts) =>
  sum(
    S.sessions.filter((s) => s.at >= ts),
    (s) => s.sec,
  );
const todaySec = () => secSince(sod(Date.now()));
const weekSec = () => secSince(sod(Date.now()) - 6 * 864e5);
function houseInfo() {
  const sec = totalSec(),
    b = Math.floor(sec / BRICK),
    idx = Math.floor(b / TOTAL);
  return { sec, bricks: b, idx, built: b % TOTAL, toNext: BRICK - (sec % BRICK), perHouse: TOTAL * BRICK };
}
function streak() {
  const days = new Set(S.sessions.map((s) => dkey(s.at)));
  let n = 0,
    d = sod(Date.now());
  if (!days.has(dkey(d))) d -= 864e5;
  while (days.has(dkey(d))) {
    n++;
    d -= 864e5;
  }
  return n;
}
const proj = (id) => S.projects.find((p) => p.id === id);
const task = (id) => S.tasks.find((x) => x.id === id);
const pjSec = (id) =>
  sum(
    S.sessions.filter((s) => s.projectId === id),
    (s) => s.sec,
  );
function fmt(sec, sp) {
  sec = Math.floor(Math.max(0, Math.round(sec)) / 60) * 60;
  const h = Math.floor(sec / 3600),
    m = Math.floor((sec % 3600) / 60),
    x = sec % 60,
    g = (sp === undefined ? S.lang === "ar" : sp) ? "\u00a0" : "";
  if (!sec) return "0" + g + t("u_min");
  if (!h) {
    if (!m) return x + g + t("u_s");
    if (sec < 600 && x) return m + g + t("u_min") + " " + x + g + t("u_s");
    return m + g + t("u_min");
  }
  if (m) return h + g + t("u_h") + " " + m + g + t("u_min");
  return h + g + t("u_h");
}
/* display variant: big number + small muted unit (clean in Arabic and English) */
function fmtW(sec) {
  sec = Math.floor(Math.max(0, Math.round(sec)) / 60) * 60;
  const h = Math.floor(sec / 3600),
    m = Math.floor((sec % 3600) / 60),
    g = "\u00a0";
  return h ? (m ? h + g + t("u_h_w") + " " + m + g + t("u_min_w") : h + g + t("u_h_w")) : m + g + t("u_min_w");
}
function fmtH(sec) {
  sec = Math.floor(Math.max(0, Math.round(sec)) / 60) * 60;
  const h = Math.floor(sec / 3600),
    m = Math.floor((sec % 3600) / 60),
    x = sec % 60,
    p = (n, u) => `<span class="n">${n}</span><span class="u">${esc(t(u + "_w"))}</span>`;
  if (!sec) return p(0, "u_min");
  if (!h) {
    if (!m) return p(x, "u_s");
    if (sec < 600 && x) return p(m, "u_min") + " " + p(x, "u_s");
    return p(m, "u_min");
  }
  return p(h, "u_h") + (m ? " " + p(m, "u_min") : "");
}
const fmtM = (m) => fmt(m * 60);
const fmtDate = (ts) =>
  new Date(ts).toLocaleDateString(S.lang === "en" ? "en" : "ar", { day: "numeric", month: "short" });
/* ----- recurrence & occurrences (status is always DERIVED from saved sessions; nothing can be marked done manually) ----- */
function dueDate(tk, n) {
  const a = new Date(tk.anchor);
  if (tk.rec === "daily") return new Date(a.getFullYear(), a.getMonth(), a.getDate() + n).getTime();
  if (tk.rec === "weekly") return new Date(a.getFullYear(), a.getMonth(), a.getDate() + 7 * n).getTime();
  if (tk.rec === "monthly") {
    const y = a.getFullYear(),
      m = a.getMonth() + n,
      dim = new Date(y, m + 1, 0).getDate();
    return new Date(y, m, Math.min(tk.anchorDay, dim)).getTime();
  }
  return null;
}
function genOccs() {
  const today = sod(Date.now());
  let ch = false;
  S.tasks.forEach((tk) => {
    if (tk.rec === "none") return;
    const last = Math.max(...tk.occs.map((o) => o.n));
    let best = null;
    for (let n = last + 1, g = 0; g < 4000; n++, g++) {
      const d = dueDate(tk, n);
      if (d > today) break;
      best = n;
    }
    if (best != null && !tk.occs.some((o) => o.n === best)) {
      tk.occs.push({ id: tk.id + "#" + best, n: best, startAt: dueDate(tk, best) });
      ch = true;
    }
  });
  if (ch) save();
  return ch;
}
const occSec = (oid) =>
  sum(
    S.sessions.filter((s) => s.occId === oid),
    (s) => s.sec,
  );
function allOccs(missed) {
  const r = [];
  S.tasks.forEach((tk) => {
    const mx = Math.max(...tk.occs.map((o) => o.n));
    tk.occs
      .slice()
      .sort((a, b) => b.n - a.n)
      .forEach((oc) => {
        const sec = occSec(oc.id),
          tg = tk.targetMin * 60,
          done = sec >= tg,
          ms = !done && oc.n < mx;
        if (ms === !!missed) r.push({ task: tk, oc, st: { sec, tg, done } });
      });
  });
  return r;
}
const missedOccs = () => allOccs(true).sort((a, b) => b.oc.startAt - a.oc.startAt);
const findOcc = (oid) => allOccs().find((o) => o.oc.id === oid) || null;
const projDup = (name, except) => S.projects.some((p) => p.id !== except && nk(p.name) === nk(name));
const taskDup = (pid, title, except) =>
  S.tasks.some((x) => x.projectId === pid && x.id !== except && nk(x.title) === nk(title));
function clock(sec) {
  sec = Math.max(0, Math.ceil(sec));
  const h = Math.floor(sec / 3600),
    m = Math.floor((sec % 3600) / 60),
    s = sec % 60,
    p = (n) => String(n).padStart(2, "0");
  return (h ? h + ":" : "") + p(m) + ":" + p(s);
}
