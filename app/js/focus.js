/* Focus page. */
"use strict";
function sndBtn(k, i) {
  return `<button class="snd ${S.settings.sound === k ? "on" : ""}" data-act="snd" data-v="${k}">${ic(i)}<span>${esc(t("s_" + k))}</span></button>`;
}
function renderFocus() {
  const el = pageEl("focus"),
    live = !!run,
    sd = S.settings,
    open = live ? run.open : sd.open,
    el_ = elapsed(),
    dur = live ? run.dur : 0,
    capS = live ? run.cap || OPENCAP : sd.cap * 60;
  if (!ui.fInit) {
    ui.fInit = 1;
    if (!ui.fpid && sd.last && proj(sd.last)) ui.fpid = sd.last;
  }
  if (!proj(ui.fpid)) ui.fpid = "";
  const occs = ui.fpid ? allOccs().filter((o) => o.task.projectId === ui.fpid && !o.st.done) : [];
  if (!occs.some((o) => o.oc.id === ui.ftid)) ui.ftid = "";
  const sel = ui.ftid ? occs.find((o) => o.oc.id === ui.ftid) : null,
    tdur = sel ? remSec(sel) : 0;
  const shown = live ? (run.dur > 0 ? dur - el_ : Math.floor(el_)) : open ? 0 : tdur,
    prog = live ? (run.dur > 0 ? el_ / dur : el_ / capS) : 0;
  const st = !live ? t("st_ready") : run.state === "pause" ? t("st_pause") : t("st_run"),
    lbl = (o) => o.task.title;
  const sub = live
    ? t("next_brick", clock(BRICK - ((totalSec() + el_) % BRICK)))
    : open
      ? t("open_auto", fmt(capS, 1))
      : t("next_brick", clock(BRICK - (totalSec() % BRICK)));
  el.innerHTML = `
  <div class="card focuscard ${live ? "live" : ""}">
    <span class="state ${live && run.state === "run" ? "run" : ""}">${esc(st)}</span>
    <div class="dial ${live ? "live" : ""} ${live && run.state === "pause" ? "paused" : ""}"><svg viewBox="0 0 100 100"><circle class="t" cx="50" cy="50" r="46" pathLength="100"/><circle class="k" cx="50" cy="50" r="46" pathLength="100"/><circle class="v" id="dialV" cx="50" cy="50" r="46" pathLength="100" stroke="#E6BD72" style="stroke-dashoffset:${100 * (1 - prog)}"/></svg>
      <div class="c"><div class="clock" id="clock">${clock(shown)}</div><div class="sub" id="nextB">${esc(sub)}</div></div></div>
    <div class="seg mode" role="tablist"><button class="${!sd.open ? "on" : ""}" data-act="dur" data-v="fixed" ${live ? "disabled" : ""}>${esc(t("mode_task"))}</button><button class="${sd.open ? "on" : ""}" data-act="dur" data-v="open" ${live ? "disabled" : ""}>${esc(t("mode_open"))}</button></div>
    <div class="caprow" ${sd.open ? "" : "hidden"}><span>${esc(t("cap_t"))}</span><div class="seg">${[60, 120, 180].map((m) => `<button class="${sd.cap === m ? "on" : ""}" data-act="cap" data-v="${m}" ${live ? "disabled" : ""}>${m / 60}<small>${esc(t("u_h"))}</small></button>`).join("")}</div></div>
    <div class="pickers"><div class="field"><label>${esc(t("project"))}</label><select class="select" data-bind="fpid" ${ui.err === "project" ? 'style="border-color:var(--bad)"' : ""}><option value="">${esc(open ? t("no_project") : t("pick_project"))}</option>${S.projects.map((p) => `<option value="${p.id}" ${p.id === ui.fpid ? "selected" : ""}>${esc(p.name)}</option>`).join("")}<option value="__new">${esc(t("new_pj_opt"))}</option></select></div>
    ${open ? "" : `<div class="field"><label>${esc(t("task"))}</label><select class="select" data-bind="ftid" ${ui.err === "task" ? 'style="border-color:var(--bad)"' : ""}><option value="">${esc(t("pick_task"))}</option>${occs.map((o) => `<option value="${o.oc.id}" ${o.oc.id === ui.ftid ? "selected" : ""}>${esc(lbl(o))}</option>`).join("")}${ui.fpid ? `<option value="__newtask">${esc(t("new_task_opt"))}</option>` : ""}</select></div>`}</div>
    <div class="insess"><small>${esc(t("focusing_on"))}</small><b>${esc(live && run.tn ? run.tn : t("free_focus"))}</b><span>${esc(live && run.pn ? run.pn : t("no_project"))}</span></div>
    <div class="actions">${
      !live
        ? `<button class="btn pri go" data-act="start">${ic("play", "sm fill")} ${esc(t("begin"))}</button>`
        : `${run.state === "run" ? `<button class="btn" data-act="pause">${ic("pause", "sm")} ${esc(t("pause"))}</button>` : `<button class="btn pri" data-act="resume">${ic("play", "sm fill")} ${esc(t("resume"))}</button>`}<button class="btn danger" data-act="stop">${esc(t("stop"))}</button>`
    }</div>
    
    <details class="sounds"><summary>${ic("noise", "sm")} ${esc(t("sound"))}</summary><div class="sndrow">${sndBtn("rain", "rain")}${sndBtn("waves", "waves")}${sndBtn("noise", "noise")}${sndBtn("fire", "fire")}</div>
      <div class="vol">${ic("noise", "sm")}<input type="range" min="0" max="100" value="${Math.round(sd.vol * 100)}" data-bind="vol" aria-label="${esc(t("volume"))}"></div></details>
  </div>`;
}
