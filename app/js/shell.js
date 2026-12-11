/* Navigation shell: avatar, page router, language, settings toggle. */
"use strict";
function avatarLetter() {
  const n = sy.user ? sy.user.name || sy.user.email : S.name;
  return n ? [...n.trim()][0].toUpperCase() : "؟";
}
function paintAvatar() {
  const a = $("#avatarBtn");
  const n = sy.user ? sy.user.name || sy.user.email : S.name;
  if (n) a.textContent = avatarLetter();
  else a.innerHTML = ic("user", "sm");
  a.classList.toggle("guest", !sy.user);
}
const R = {
  home: renderHome,
  focus: renderFocus,
  projects: renderProjects,
  house: renderHouse,
  insights: renderInsights,
  settings: renderSettings,
};
function render() {
  killViews();
  R[ui.page]();
}
function applyLang() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
  $$("[data-i]").forEach((e) => (e.textContent = t(e.dataset.i)));
  $("#langBtn").textContent = S.lang === "ar" ? "EN" : "ع";
  paintAvatar();
}
function toggleSettings() {
  if (ui.page === "settings") go(ui.prevPage && ui.prevPage !== "settings" ? ui.prevPage : "home", true);
  else {
    ui.prevPage = ui.page;
    go("settings");
  }
}
function go(p, keep) {
  if (!R[p]) p = "home";
  if (p !== "projects" && !keep) ui.pid = ui.pid;
  ui.page = p;
  $$("[data-go=settings].iconbtn").forEach((b) => {
    b.classList.toggle("on", p === "settings");
    b.setAttribute("aria-pressed", p === "settings");
  });
  $$(".page").forEach((x) => x.classList.toggle("active", x.id === "page-" + p));
  $$(".dock button").forEach((b) => b.classList.toggle("on", b.dataset.go === p));
  render();
  window.scrollTo(0, 0);
  try {
    history.replaceState(null, "", "#" + p);
  } catch (e) {}
}
