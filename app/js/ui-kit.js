/* Toast, bottom sheet, confirm dialog. */
"use strict";
/* ---------- toast / sheet ---------- */
let toastT;
function toast(m) {
  const e = $("#toast");
  e.textContent = m;
  e.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => e.classList.remove("show"), 2400);
}
let sheetCb = null;
function fitSheet() {
  const v = window.visualViewport,
    b = $("#sheetBack");
  if (!v || !b) return;
  b.style.top = v.offsetTop + "px";
  b.style.height = v.height + "px";
  b.style.bottom = "auto";
}
if (window.visualViewport) {
  visualViewport.addEventListener("resize", fitSheet);
  visualViewport.addEventListener("scroll", fitSheet);
}
function openSheet(html) {
  if (sheetCb) {
    const c = sheetCb;
    sheetCb = null;
    c(false);
  }
  ui.sheetLock = false;
  $("#sheet").innerHTML = html;
  $("#sheetBack").hidden = false;
  fitSheet();
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    const f = $("#sheet [autofocus]") || $("#sheet input,#sheet button");
    f && f.focus();
  }, 40);
}
function closeSheet(v, force) {
  if (ui.sheetLock && !force) return;
  ui.sheetLock = false;
  $("#sheetBack").hidden = true;
  document.body.style.overflow = "";
  const c = sheetCb;
  sheetCb = null;
  if (c) c(v);
}
function confirmBox(title, msg, ok, danger = true) {
  return new Promise((res) => {
    openSheet(
      `<h2>${esc(title)}</h2><p>${esc(msg)}</p><div class="acts"><button class="btn" data-act="sheet-x">${esc(t("cancel"))}</button><button class="btn ${danger ? "danger" : "pri"}" data-act="sheet-ok" autofocus>${esc(ok)}</button></div>`,
    );
    sheetCb = res;
  });
}
