/* Brand mark, page helpers, canvas house views, progress ring. */
"use strict";
/* ---------- brand ---------- */
const mark = (sz, anim) =>
  `<svg width="${sz}" height="${sz}" viewBox="0 0 48 48" fill="none"><rect x=".75" y=".75" width="46.5" height="46.5" rx="13" fill="#0F131B" stroke="#E6BD72" stroke-opacity=".4" stroke-width="1.5"/><path class="${anim ? "arch" : ""}" d="M13 36V23a11 11 0 0 1 22 0v13" stroke="#E6BD72" stroke-width="2.6" stroke-linecap="round"/><path d="M19.5 36v-4M24 36v-8M28.5 36v-13" stroke="#F8E2AD" stroke-width="2.6" stroke-linecap="round"/></svg>`;

/* ---------- pages ---------- */
const pageEl = (p) => $("#page-" + p);
let views = [];
function killViews() {
  views.forEach((v) => v.destroy());
  views = [];
}
function houseCanvas(cv, o, built, animate, style) {
  const v = HouseView(cv, o);
  views.push(v);
  style != null && v.setStyle(style);
  if (animate && ui.drop > 0) {
    v.setBuilt(Math.max(0, built - 1), false);
    setTimeout(() => v.setBuilt(built, true), 500);
  } else v.setBuilt(built, false);
  return v;
}

function ringHTML(pct, main, sub) {
  return `<div class="ring"><svg viewBox="0 0 100 100"><circle class="t" cx="50" cy="50" r="46" pathLength="100"/><circle class="v" cx="50" cy="50" r="46" pathLength="100" stroke="#E6BD72" style="stroke-dashoffset:${100 - pct}"/></svg><div class="c"><b class="num">${main}</b><small>${esc(sub)}</small></div></div>`;
}
