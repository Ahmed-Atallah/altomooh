/* Persisted data model: defaults, normalisation, strict import check, load/save. */
"use strict";
/* ---------- state ---------- */
const REC = ["none", "daily", "weekly", "monthly"],
  SOUNDS = ["rain", "waves", "noise", "fire"];
const cleanName = (s) =>
  String(s == null ? "" : s)
    .normalize("NFKC")
    .replace(/\s+/g, " ")
    .trim();
const nk = (s) => cleanName(s).toLowerCase();
function def() {
  return {
    schema: "altomooh-app",
    v: 1,
    lang: "ar",
    name: "",
    goalMin: 120,
    ob: false,
    projects: [],
    tasks: [],
    sessions: [],
    settings: {
      dur: 25,
      open: false,
      sound: "rain",
      vol: 0.6,
      chime: true,
      vib: true,
      notify: true,
      speak: false,
      cap: 120,
      last: "",
    },
    updatedAt: 0,
  };
}
function norm(o) {
  let dropped = 0;
  o = o && typeof o === "object" && !Array.isArray(o) ? o : {};
  const r = def();
  r.lang = o.lang === "en" ? "en" : "ar";
  r.name = cleanName(o.name).slice(0, 40);
  r.goalMin = clamp(Math.round((+o.goalMin || 120) / 60) * 60, 60, 360);
  r.ob =
    !!o.ob ||
    (Array.isArray(o.projects) && o.projects.length > 0) ||
    (Array.isArray(o.sessions) && o.sessions.length > 0);
  r.updatedAt = +o.updatedAt || 0;
  const so = o.settings && typeof o.settings === "object" ? o.settings : {};
  r.settings = {
    dur: clamp(Math.round(+so.dur) || 25, 1, 240),
    open: !!so.open,
    sound: so.sound === undefined ? "rain" : SOUNDS.includes(so.sound) ? so.sound : "",
    vol: clamp(isFinite(+so.vol) && so.vol !== "" && so.vol != null ? +so.vol : 0.6, 0, 1),
    chime: so.chime !== false,
    vib: so.vib !== false,
    notify: so.notify !== false,
    speak: !!so.speak,
    cap: [60, 120, 180].includes(+so.cap) ? +so.cap : 120,
    last: String(so.last || "").slice(0, 40),
  };
  const pid = new Set();
  r.projects = (Array.isArray(o.projects) ? o.projects : [])
    .filter((p) => {
      const ok = p && p.id && cleanName(p.name) && !pid.has(String(p.id));
      if (!ok) dropped++;
      else pid.add(String(p.id));
      return ok;
    })
    .map((p) => ({
      id: String(p.id),
      name: cleanName(p.name).slice(0, 60),
      color: /^#[0-9a-f]{6}$/i.test(p.color) ? p.color : COLORS[0],
    }));
  const tid = new Set();
  r.tasks = (Array.isArray(o.tasks) ? o.tasks : [])
    .filter((x) => {
      const ok = x && x.id && cleanName(x.title) && pid.has(String(x.projectId)) && !tid.has(String(x.id));
      if (!ok) dropped++;
      else tid.add(String(x.id));
      return ok;
    })
    .map((x) => {
      const tk = {
        id: String(x.id),
        projectId: String(x.projectId),
        title: cleanName(x.title).slice(0, 140),
        targetMin: clamp(Math.round(+x.targetMin) || 30, 1, 1440),
        rec: REC.includes(x.rec) ? x.rec : "none",
        anchor: +x.anchor > 0 ? sod(+x.anchor) : sod(Date.now()),
        anchorDay: 1,
      };
      tk.anchorDay = new Date(tk.anchor).getDate();
      const seen = new Set();
      tk.occs = (Array.isArray(x.occs) ? x.occs : [])
        .filter((c) => c && Number.isInteger(+c.n) && +c.n >= 0 && !seen.has(+c.n) && seen.add(+c.n))
        .map((c) => ({ id: tk.id + "#" + +c.n, n: +c.n, startAt: +c.startAt > 0 ? +c.startAt : tk.anchor }))
        .sort((a, b) => a.n - b.n);
      if (!tk.occs.length) tk.occs.push({ id: tk.id + "#0", n: 0, startAt: tk.anchor });
      return tk;
    });
  const sid = new Set();
  r.sessions = (Array.isArray(o.sessions) ? o.sessions : [])
    .filter((s) => {
      const ok =
        s &&
        s.id &&
        !sid.has(String(s.id)) &&
        isFinite(+s.sec) &&
        Math.floor(+s.sec) >= MINS &&
        Math.floor(+s.sec) <= 172800 &&
        +s.at > 0;
      if (!ok) dropped++;
      else sid.add(String(s.id));
      return ok;
    })
    .map((s) => ({
      id: String(s.id),
      at: +s.at,
      sec: Math.floor(+s.sec),
      projectId: s.projectId ? String(s.projectId) : null,
      taskId: s.taskId ? String(s.taskId) : null,
      occId: s.occId ? String(s.occId) : null,
      pn: cleanName(s.pn).slice(0, 60),
      tn: cleanName(s.tn).slice(0, 140),
      open: !!s.open,
    }));
  return { S: r, dropped };
}
/* strict validation used for explicit imports: returns null or [messageKey, detail] */
function check(d) {
  if (!d || typeof d !== "object" || Array.isArray(d)) return ["imp_inv", "data"];
  for (const k of ["projects", "tasks", "sessions"]) if (!Array.isArray(d[k])) return ["imp_inv", k];
  const pn = new Set(),
    pids = new Set();
  for (const p of d.projects) {
    if (!p || !p.id || !cleanName(p.name)) return ["imp_inv", "project"];
    const k = nk(p.name);
    if (pn.has(k)) return ["imp_dup_pj", cleanName(p.name)];
    pn.add(k);
    if (pids.has(String(p.id))) return ["imp_inv", "project id"];
    pids.add(String(p.id));
  }
  const tn = new Set(),
    tids = new Set();
  for (const x of d.tasks) {
    if (!x || !x.id || !cleanName(x.title)) return ["imp_inv", "task"];
    if (!pids.has(String(x.projectId))) return ["imp_inv", "task project"];
    if (!(+x.targetMin >= 1 && +x.targetMin <= 1440)) return ["imp_inv", "target"];
    const k = String(x.projectId) + "|" + nk(x.title);
    if (tn.has(k)) return ["imp_dup_tk", cleanName(x.title)];
    tn.add(k);
    if (tids.has(String(x.id))) return ["imp_inv", "task id"];
    tids.add(String(x.id));
  }
  const sids = new Set();
  for (const s of d.sessions) {
    if (!s || !s.id || sids.has(String(s.id)) || !isFinite(+s.sec) || +s.sec < MINS || !(+s.at > 0))
      return ["imp_inv", "session"];
    sids.add(String(s.id));
  }
  return null;
}
function load() {
  const raw = lsGet(KEY);
  let o = null;
  if (raw) {
    try {
      o = JSON.parse(raw);
    } catch (e) {
      o = null;
    }
    if (!o || typeof o !== "object" || Array.isArray(o)) {
      lsSet(KEY + ".corrupt." + Date.now(), raw);
      ui.notice = "n_corrupt";
      o = null;
    }
  }
  const r = norm(o);
  if (o && r.dropped) {
    lsSet(KEY + ".quarantine." + Date.now(), raw);
    ui.notice = "n_dropped";
  }
  return r.S;
}
function save() {
  S.updatedAt = Date.now();
  lsSet(KEY, JSON.stringify(S));
  sy.dirty = true;
  sySave();
  schedulePush();
}
S = load();
