/* Projects page, project detail, project and task sheets. */
"use strict";
function pjItem(p) {
  const tk = S.tasks.filter((x) => x.projectId === p.id),
    oo = allOccs().filter((o) => o.task.projectId === p.id),
    pc = oo.length ? (oo.filter((o) => o.st.done).length / oo.length) * 100 : 0;
  return `<button class="pitem" data-act="openproj" data-id="${p.id}"><span class="dot" style="color:${p.color};background:${p.color}"></span><span class="mid"><b>${esc(p.name)}</b><small>${esc(t("tasks_n", tk.length))} · ${esc(fmt(pjSec(p.id)))}</small><div class="bar"><i style="width:${pc}%"></i></div></span>${ic("chev", "chev")}</button>`;
}
function renderProjects() {
  const el = pageEl("projects");
  if (ui.pid && !proj(ui.pid)) ui.pid = null;
  if (!ui.pid) {
    el.innerHTML = `<div class="pagehead"><div><div class="eyebrow">${esc(t("nav_projects"))}</div><h1>${esc(t("pj_t"))}</h1><p>${esc(t("pj_s"))}</p></div><button class="btn pri sm" data-act="newproj">${ic("plus", "sm")} ${esc(t("new_pj"))}</button></div>
    ${
      S.projects.length
        ? `<div class="pgrid">${S.projects
            .map((p) => {
              const oc = allOccs().filter((o) => o.task.projectId === p.id),
                d = oc.filter((o) => o.st.done).length;
              return `<button class="pcard" data-act="openproj" data-id="${p.id}"><div class="row"><span class="dot" style="color:${p.color};background:${p.color}"></span><h3>${esc(p.name)}</h3></div>
      <div class="bar"><i style="width:${oc.length ? (d / oc.length) * 100 : 0}%"></i></div><div class="meta"><span>${ic("check")}${esc(t("tasks_n", oc.length))}</span><span>${esc(t("done_n", d))}</span><span>${ic("timer")}${esc(fmt(pjSec(p.id)))}</span></div></button>`;
            })
            .join("")}</div>`
        : `<div class="empty"><b>${esc(t("no_pj_t"))}</b>${esc(t("no_pj_s"))}<br><button class="btn pri" data-act="newproj">${ic("plus", "sm")} ${esc(t("new_pj"))}</button></div>`
    }`;
    return;
  }
  const p = proj(ui.pid),
    oc = allOccs().filter((o) => o.task.projectId === p.id),
    open = oc.filter((o) => !o.st.done),
    done = oc.filter((o) => o.st.done),
    ps = S.sessions.filter((s) => s.projectId === p.id);
  const row = (o) => {
    const x = o.task,
      st = o.st,
      pct = clamp((st.sec / st.tg) * 100, 0, 100);
    return `<div class="task ${st.done ? "done" : ""}"><span class="tick static" aria-hidden="true">${ic("check")}</span><div class="mid"><span class="tt">${esc(x.title)}</span>
    <small>${fmtW(st.sec)} / ${fmtW(st.tg)}${x.rec !== "none" ? " · " + esc(t("rec_" + x.rec)) : ""}</small><div class="bar" style="margin-top:6px"><i style="width:${pct}%"></i></div></div>
    <button class="iconbtn sm" data-act="edittask" data-id="${x.id}" aria-label="${esc(t("edit_task"))}">${ic("edit", "sm")}</button>${st.done ? "" : `<button class="btn sm pri play" data-act="focustask" data-id="${o.oc.id}" aria-label="${esc(t("begin"))}">${ic("play", "sm fill")}</button>`}</div>`;
  };
  el.innerHTML = `<div class="dhead"><button class="iconbtn" data-act="backproj" aria-label="${esc(t("back"))}">${ic("back", "flip")}</button><span class="dot" style="color:${p.color};background:${p.color}"></span><h1>${esc(p.name)}</h1>
    <button class="iconbtn" data-act="editproj" data-id="${p.id}" aria-label="${esc(t("edit_pj"))}">${ic("edit", "sm")}</button><button class="iconbtn" data-act="delproj" data-id="${p.id}" aria-label="${esc(t("delete"))}">${ic("trash", "sm")}</button></div>
  <div class="stats stats3"><div class="stat"><small>${esc(t("focus_time"))}</small><b>${fmtH(sum(ps, (s) => s.sec))}</b></div><div class="stat"><small>${esc(t("tasks_done"))}</small><b>${done.length}</b></div><div class="stat"><small>${esc(t("remain_n"))}</small><b>${open.length}</b></div></div>
  <div class="sec"><h2>${esc(t("open_tasks"))}</h2><button class="btn pri sm" data-act="newtask">${ic("plus", "sm")} ${esc(t("new_task"))}</button></div>
  <div class="stack" style="gap:10px">${open.length ? open.map(row).join("") : `<div class="empty">${esc(t("no_tasks"))}</div>`}</div>
  ${done.length ? `<div class="sec"><h2>${esc(t("done_tasks"))}</h2><span class="muted">${done.length}</span></div><div class="stack" style="gap:10px">${done.map(row).join("")}</div>` : ""}`;
}

function projectSheet(id, fromFocus) {
  ui.pjFrom = fromFocus ? "focus" : "";
  const p = id ? proj(id) : null,
    col = p ? p.color : COLORS[S.projects.length % COLORS.length];
  openSheet(`<h2>${esc(p ? t("edit_pj") : t("new_pj"))}</h2><form class="stack" novalidate data-form="project" data-id="${p ? p.id : ""}"><div class="field"><label>${esc(t("pj_name"))}</label><input class="input" name="name" maxlength="60" value="${esc(p ? p.name : "")}" required autofocus autocomplete="off" enterkeyhint="done"><div class="err" id="pjErr" role="alert"></div></div>
  <div class="field"><label>${esc(t("color"))}</label><div class="colors">${COLORS.map((c) => `<button type="button" style="background:${c}" class="${c === col ? "on" : ""}" data-act="pcolor" data-v="${c}" aria-label="${c}"></button>`).join("")}</div><input type="hidden" name="color" value="${col}"></div>
  <div class="acts"><button type="button" class="btn" data-act="sheet-x">${esc(t("cancel"))}</button><button class="btn pri" type="submit">${esc(p ? t("save") : t("create"))}</button></div></form>`);
}
function taskSheet(id, pid, fromFocus) {
  const x = id ? task(id) : null;
  if (id && !x) return;
  ui.tkFrom = fromFocus ? "focus" : "";
  openSheet(`<h2>${esc(x ? t("edit_task") : t("new_task"))}</h2><form class="stack" novalidate data-form="${x ? "taskedit" : "task"}" data-id="${x ? x.id : ""}" data-pid="${esc(x ? x.projectId : pid || "")}"><div class="field"><label>${esc(t("task"))}</label><input class="input" name="title" maxlength="140" value="${esc(x ? x.title : "")}" placeholder="${esc(t("task_ph"))}" required autofocus autocomplete="off" enterkeyhint="next"></div>
  <div class="grid2"><div class="field"><label>${esc(t("time_lbl"))}</label><input class="input" name="target" type="number" inputmode="numeric" min="1" max="1440" value="${x ? x.targetMin : ""}" placeholder="${esc(t("mins_ph"))}" required enterkeyhint="done"></div>
  <div class="field"><label>${esc(t("rec_lbl"))}</label><select class="select" name="rec">${REC.map((r) => `<option value="${r}" ${x && r === x.rec ? "selected" : ""}>${esc(t("rec_" + r))}</option>`).join("")}</select></div></div>
  <div class="err" id="taskEditErr" role="alert"></div><div class="acts">${x ? `<button type="button" class="btn danger" data-act="deltask" data-id="${x.id}">${esc(t("delete"))}</button>` : `<button type="button" class="btn" data-act="sheet-x">${esc(t("cancel"))}</button>`}<button class="btn pri" type="submit">${esc(x ? t("save") : t("create"))}</button></div></form>`);
}
