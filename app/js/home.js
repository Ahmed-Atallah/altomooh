/* Home page. */
"use strict";
function occRow(o) {
  const p = proj(o.task.projectId),
    pc = clamp((o.st.sec / o.st.tg) * 100, 0, 100);
  return `<div class="orow"><span class="dot" style="color:${p ? p.color : "#888"};background:${p ? p.color : "#888"}"></span><div class="mid"><b>${esc(o.task.title)}</b><small>${esc(p ? p.name : "")}</small><div class="meta"><div class="bar"><i style="width:${pc}%"></i></div><span>${fmtW(o.st.sec)} / ${fmtW(o.st.tg)}</span></div></div><button class="btn sm pri play" data-act="starttask" data-id="${o.oc.id}" aria-label="${esc(t("start_task"))}">${ic("play", "sm fill")}</button></div>`;
}
function dailyLine() {
  const q = T.quotes[S.lang === "en" ? 1 : 0],
    d = new Date(),
    n = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 0)) / 864e5);
  return q[n % q.length];
}
const dayGoal = () => S.goalMin * 60;
function renderHome() {
  const el = pageEl("home"),
    td = todaySec(),
    goal = dayGoal(),
    pct = clamp((td / goal) * 100, 0, 100),
    hr = new Date().getHours(),
    gr = hr < 12 ? t("g_m") : hr < 17 ? t("g_a") : t("g_e"),
    nm = S.name ? S.name : "",
    rem = Math.max(0, goal - td),
    hi = houseInfo(),
    left = allOccs()
      .filter((o) => !o.st.done && o.oc.startAt <= Date.now() + 864e5)
      .sort((a, b) => (b.st.sec > 0) - (a.st.sec > 0) || a.oc.startAt - b.oc.startAt);
  el.innerHTML = `<div class="homecol">
  <div class="homehead"><div class="greet">${esc(gr)}${nm ? `<b>${esc(nm)}</b>` : ""}</div></div>
  <div class="card goalcard"><p class="homeq">${esc(dailyLine())}</p><div class="goalmain">${ringHTML(pct, Math.round(pct) + '<span class="u">%</span>', t("s_today"))}
    <div class="goaltxt"><small>${esc(t("goal_t"))}</small><div class="big">${fmtH(td)}</div><div class="of">${esc(t("goal_of_w"))} ${fmtH(goal)}</div></div></div>
    <button class="btn pri block go" data-go="focus">${ic("play", "sm fill")} ${esc(t("start_focus"))}</button></div>
  <div class="sec"><h2>${esc(t("left_h"))}</h2>${left.length > 3 ? `<button class="lnk" data-go="projects">${esc(t("all"))}</button>` : ""}</div>
  ${left.length ? `<div class="olist">${left.slice(0, 3).map(occRow).join("")}</div>` : `<div class="empty"><b>${esc(t("all_clear"))}</b><button class="btn" data-go="projects">${esc(S.projects.length ? t("projects") : t("new_pj"))}</button></div>`}
  <button class="card housemini" data-go="house" aria-label="${esc(t("nav_house"))}"><canvas id="homeH"></canvas><span class="pill" dir="ltr">${ic("brick", "sm")}<b>${hi.built}</b> / ${TOTAL}</span></button>
  </div>`;
  houseCanvas($("#homeH"), { interactive: false, auto: true }, hi.built, false, hi.idx % 5);
}
