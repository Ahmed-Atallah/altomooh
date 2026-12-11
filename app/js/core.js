/* Constants, tiny DOM/storage helpers, shared UI state, i18n lookup. */
"use strict";
const NS = "altomooh.app.v1.",
  KEY = NS + "data",
  SESS = NS + "session",
  AUTHK = NS + "auth",
  APIK = NS + "api";
const BRICK = 300,
  MINS = 60,
  TOTAL = HouseView.TOTAL,
  PRESETS = [15, 30, 45, 60],
  GOALS = [60, 120, 180, 240, 300, 360];
const COLORS = ["#E6BD72", "#7FD6AD", "#8AB4FF", "#FF8D8D", "#C79BFF", "#FFB27A"];
const TS = Math.max(1, +(lsGet(NS + "dev.ts") || 1));
const DEV = !!lsGet(NS + "dev");
const CLOUD = (window.ALT_CONFIG || {}).cloud !== false;

/* ---------- utils ---------- */
function lsGet(k) {
  try {
    return localStorage.getItem(k);
  } catch (e) {
    return null;
  }
}
function lsSet(k, v) {
  try {
    localStorage.setItem(k, v);
    return true;
  } catch (e) {
    return false;
  }
}
function lsDel(k) {
  try {
    localStorage.removeItem(k);
  } catch (e) {}
}
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) =>
  String(s == null ? "" : s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const ic = (n, c = "") => `<svg class="ic ${c}"><use href="#i-${n}"/></svg>`;
const dkey = (ts) => {
  const d = new Date(ts);
  return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();
};
const sod = (ts) => {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};
const sum = (a, f) => a.reduce((s, x) => s + f(x), 0);

/* ---------- i18n ---------- */
const T = window.ALT_I18N;
const ui = {
  page: "home",
  pid: null,
  fpid: "",
  ftid: "",
  hsel: null,
  prev: false,
  range: "d",
  err: "",
  sheetLock: false,
  notice: "",
  drop: 0,
  sync: "off",
  install: null,
  authMode: "login",
};
let S;
const L = () => (S.lang === "en" ? 1 : 0);
const t = (k, ...a) => {
  const v = (T[k] || [k, k])[L()];
  return v.replace(/\{(\d)\}/g, (m, i) => (a[i] != null ? a[i] : ""));
};
const nBricks = (n) => n + " " + (S.lang === "en" ? (n === 1 ? T.brick1[1] : T.brickN[1]) : T.brick1[0]);
