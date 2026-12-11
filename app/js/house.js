/* House page. */
"use strict";
function renderHouse() {
  const el = pageEl("house"),
    h = houseInfo(),
    sel = ui.hsel != null && ui.hsel < h.idx ? ui.hsel : null,
    idx = sel != null ? sel : h.idx,
    built = sel != null ? TOTAL : h.built;
  const homes = [];
  for (let i = 0; i <= h.idx + 1; i++) homes.push(i);
  el.innerHTML = `<div class="pagehead"><div><div class="eyebrow">${esc(t("nav_house"))}</div><h1>${esc(t("house_t"))}</h1><p>${esc(t("house_s"))}</p></div></div>
  <div class="card flush"><div class="houseview"><canvas id="bigH"></canvas>
    <div class="htitle"><span class="pill"><b>${esc(t("house_n", idx + 1))}</b> · ${esc(t("pal" + (idx % 5)))}</span></div>
    <div class="hctl"><button data-act="hauto" id="hAuto" class="on" aria-label="${esc(t("auto"))}" title="${esc(t("auto"))}">${ic("rotate")}</button><button data-act="hreset" aria-label="${esc(t("reset_v"))}" title="${esc(t("reset_v"))}">${ic("home")}</button><button data-act="hprev" id="hPrev" class="${ui.prev ? "on" : ""}" aria-label="${esc(t("preview"))}" title="${esc(t("preview"))}">${ic("eye")}</button></div>
    <div class="overlay"><span class="pill">${ic("brick", "sm")}<b>${built}</b> / ${TOTAL}</span><span class="pill">${esc(t("drag"))}</span></div></div></div>
  <div class="stats" style="margin-top:14px"><div class="stat"><small>${esc(t("built"))}</small><b>${built}<span class="dim" style="font-size:14px"> / ${TOTAL}</span></b><div class="bar" style="margin-top:8px"><i style="width:${(built / TOTAL) * 100}%"></i></div></div>
    <div class="stat"><small>${esc(t("next_in"))}</small><b class="num">${sel != null ? "—" : esc(clock(h.toNext))}</b></div>
    <div class="stat"><small>${esc(t("left"))}</small><b>${fmtH((TOTAL - built) * BRICK)}</b></div><div class="stat"><small>${esc(t("houses_done"))}</small><b>${h.idx}</b></div></div>
  <div class="sec"><h2>${esc(S.lang === "en" ? "Your homes" : "بيوتك")}</h2></div>
  <div class="homes">${homes
    .map((i) => {
      const st = i < h.idx ? t("complete") : i === h.idx ? t("building") : t("locked");
      return `<button class="home ${i === idx ? "on" : ""} ${i > h.idx ? "lock" : ""}" ${i > h.idx ? "disabled" : `data-act="hsel" data-v="${i}"`}><b>${i > h.idx ? ic("lock", "sm") + " " : ""}${esc(t("house_n", i + 1))}</b><small>${esc(t("pal" + (i % 5)))} · ${esc(st)}</small></button>`;
    })
    .join("")}</div>
  <div class="rule" style="margin-top:16px">${ic("brick")}<span>${esc(t("h_sub"))} ${esc(t("rule"))}</span></div>`;
  const v = houseCanvas($("#bigH"), { interactive: true, auto: true }, built, sel == null, idx % 5);
  if (ui.prev) {
    v.setPreview(true);
  }
  ui.drop = 0;
  ui.hv = v;
  v.setAuto && v.setAuto(!ui.noAuto);
  $("#hAuto").classList.toggle("on", !ui.noAuto);
}
