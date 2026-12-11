/* First-run welcome (3 steps). */
"use strict";
const OB = { n: 0, name: "", pj: "", tk: "", tm: "" };
function obSheet(err) {
  const n = OB.n,
    dots = [0, 1, 2].map((i) => `<i class="${i === n ? "on" : i < n ? "ok" : ""}"></i>`).join("");
  const ttl = [t("ob_h0"), t("ob_h1"), t("ob_h2")][n],
    sub = [t("ob_s0"), t("ob_s1"), t("ob_s2")][n];
  const body =
    n === 0
      ? `<input class="input" id="ob1" maxlength="40" value="${esc(OB.name)}" placeholder="${esc(t("name_ph"))}" autocomplete="off" enterkeyhint="next">`
      : n === 1
        ? `<input class="input" id="ob1" maxlength="60" value="${esc(OB.pj)}" placeholder="${esc(t("ob_pj_ph"))}" autocomplete="off" enterkeyhint="next">`
        : `<input class="input" id="ob1" maxlength="140" value="${esc(OB.tk)}" placeholder="${esc(t("task_ph"))}" autocomplete="off" enterkeyhint="next"><input class="input" id="ob2" type="number" inputmode="numeric" min="1" max="1440" value="${esc(OB.tm)}" placeholder="${esc(t("mins_ph"))}" enterkeyhint="done">`;
  openSheet(`<div class="ob stack"><div class="obdots">${dots}</div><h2>${esc(ttl)}</h2><p class="muted">${esc(sub)}</p>${body}<div class="err" id="obErr" role="alert">${err ? esc(t(err)) : ""}</div>
  <div class="acts">${n ? `<button class="btn" data-act="obback">${esc(t("back"))}</button>` : `<button class="btn" data-act="obskip">${esc(t("ob_skip"))}</button>`}<button class="btn pri" data-act="obnext">${esc(n === 2 ? t("ob_done") : t("ob_next"))}</button></div></div>`);
  ui.sheetLock = true;
  const i = $("#ob1");
  i && i.focus();
}
function obFinish() {
  S.ob = true;
  save();
  ui.sheetLock = false;
  closeSheet(true, true);
}
function obStep() {
  const a = ($("#ob1") || {}).value || "",
    b = ($("#ob2") || {}).value || "";
  if (OB.n === 0) {
    OB.name = cleanName(a).slice(0, 40);
    S.name = OB.name;
    save();
    paintAvatar();
    OB.n = 1;
    return obSheet();
  }
  if (OB.n === 1) {
    OB.pj = cleanName(a).slice(0, 60);
    if (!OB.pj) return obSheet("err_empty");
    if (projDup(OB.pj)) return obSheet("err_dup_pj");
    OB.n = 2;
    return obSheet();
  }
  OB.tk = cleanName(a).slice(0, 140);
  OB.tm = b;
  const tm = Math.round(+b);
  if (!OB.tk) return obSheet("err_empty");
  if (!(tm >= 1 && tm <= 1440)) return obSheet("err_target");
  const p = { id: uid(), name: OB.pj, color: "#E6BD72" };
  S.projects.push(p);
  const tk = {
    id: uid(),
    projectId: p.id,
    title: OB.tk,
    targetMin: tm,
    rec: "none",
    anchor: sod(Date.now()),
    anchorDay: new Date().getDate(),
    occs: [],
  };
  tk.occs.push({ id: tk.id + "#0", n: 0, startAt: tk.anchor });
  S.tasks.push(tk);
  ui.fpid = p.id;
  ui.fInit = 1;
  selTask(tk.id + "#0");
  obFinish();
  go("focus");
}
