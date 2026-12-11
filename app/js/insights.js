/* Insights page. */
"use strict";
function renderInsights() {
  const el = pageEl("insights"),
    r = ui.range,
    now = sod(Date.now()),
    d0 = new Date(now),
    cut =
      r === "d"
        ? now
        : r === "7"
          ? now - 6 * 864e5
          : r === "m"
            ? new Date(d0.getFullYear(), d0.getMonth(), 1).getTime()
            : 0,
    ss = S.sessions.filter((s) => s.at >= cut),
    tot = sum(ss, (s) => s.sec),
    len = r === "a" ? 0 : now + 864e5 - cut,
    prv = len
      ? sum(
          S.sessions.filter((s) => s.at >= cut - len && s.at < cut),
          (s) => s.sec,
        )
      : 0,
    dl = len && prv ? Math.round(((tot - prv) / prv) * 100) : null;
  const by = {},
    nm = {};
  ss.forEach((s) => {
    const k = s.projectId || "";
    by[k] = (by[k] || 0) + s.sec;
    if (!nm[k]) nm[k] = s.pn;
  });
  const ids = Object.keys(by)
      .sort((a, b) => by[b] - by[a])
      .slice(0, 5),
    mx = Math.max(1, ...ids.map((i) => by[i]));
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = now - i * 864e5;
    days.push({
      d,
      sec: sum(
        S.sessions.filter((s) => s.at >= d && s.at < d + 864e5),
        (s) => s.sec,
      ),
    });
  }
  const dm = Math.max(1, ...days.map((d) => d.sec)),
    dn = (d) => new Date(d).toLocaleDateString(S.lang === "en" ? "en" : "ar", { weekday: "short" });
  const hrs = Array(24).fill(0);
  S.sessions.forEach((x) => {
    hrs[new Date(x.at - x.sec * 1000).getHours()] += x.sec;
  });
  const pk = hrs.indexOf(Math.max(...hrs)),
    has = S.sessions.length > 0;
  const cp = completions().filter((c) => c.at >= cut).length,
    ac = achievements(),
    earned = ac.filter((a) => a[1]),
    nxt = ac.find((a) => !a[1]);
  el.innerHTML = `<div class="pagehead"><div><h1>${esc(t("insights"))}</h1></div><div class="seg">${[
    ["d", "r_today"],
    ["7", "r7"],
    ["m", "r_month"],
    ["a", "rall"],
  ]
    .map(([v, k]) => `<button class="${r === v ? "on" : ""}" data-act="range" data-v="${v}">${esc(t(k))}</button>`)
    .join("")}</div></div>
  <div class="stats3"><div class="stat"><small>${esc(t("focus_time"))}</small><b>${fmtH(tot)}</b>${dl === null ? "" : `<span class="delta ${dl >= 0 ? "up" : "down"}">${dl >= 0 ? "\u25B2" : "\u25BC"} ${Math.abs(dl)}%</span>`}</div>
    <div class="stat"><small>${esc(t("done_tasks"))}</small><b>${cp}</b></div>
    <div class="stat"><small>${esc(t("streak_lbl"))}</small><b>${streak()}<span class="u">${esc(t("days_u"))}</span></b></div></div>
  <div class="two" style="margin-top:12px"><div class="card"><div class="sec" style="margin-top:0"><h2>${esc(t("last7"))}</h2></div><div class="week" style="margin-bottom:34px">${days.map((d) => `<div><i style="height:${d.sec ? Math.max(4, (d.sec / dm) * 100) : 0}%" title="${esc(fmt(d.sec))}"></i><span>${esc(dn(d.d))}</span></div>`).join("")}</div>${has ? `<div class="insight">${esc(t("peak_line", String(pk).padStart(2, "0") + ":00"))}</div>` : ""}</div>
  <div class="card"><div class="sec" style="margin-top:0"><h2>${esc(t("by_pj"))}</h2></div>${
    ids.length
      ? `<div class="hrow">${ids
          .map((i) => {
            const p = proj(i),
              name = p ? p.name : nm[i] ? nm[i] + " " + t("deleted_tag") : t("no_project");
            return `<div class="hbar"><div class="row sp"><span>${esc(name)}</span><small>${esc(fmt(by[i]))}</small></div><div class="bar"><i style="width:${(by[i] / mx) * 100}%;${p ? `background:${p.color}` : ""}"></i></div></div>`;
          })
          .join("")}</div>`
      : `<div class="muted">${esc(t("no_act"))}</div>`
  }</div></div>
  <div class="card" style="margin-top:12px"><div class="sec" style="margin-top:0"><h2>${esc(t("ach_t"))}</h2><span class="muted" style="font-size:12px">${earned.length}/${ac.length}</span></div><div class="achs">${earned.map(([k]) => `<div class="ach on"><span>\u2605</span><b>${esc(t(k))}</b></div>`).join("")}${nxt ? `<div class="ach"><span>\u25CB</span><b>${esc(t(nxt[0]))}</b></div>` : ""}</div>${earned.length ? "" : `<div class="muted" style="font-size:12.5px">${esc(t("ach_empty"))}</div>`}</div>
  ${(() => {
    const m = missedOccs().slice(0, 8);
    return m.length
      ? `<div class="card" style="margin-top:12px"><div class="sec" style="margin-top:0"><h2>${esc(t("missed_t"))}</h2><span class="muted" style="font-size:12px">${missedOccs().length}</span></div><div class="stack" style="gap:8px">${m
          .map((o) => {
            const p = proj(o.task.projectId);
            return `<div class="mrow"><b>${esc(o.task.title)}</b><small>${esc(p ? p.name : "")} · ${esc(fmtDate(o.oc.startAt))}</small></div>`;
          })
          .join("")}</div></div>`
      : "";
  })()}`;
}
