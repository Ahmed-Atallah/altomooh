/* Boot: first render, recovery, links, service worker. */
"use strict";
function boot() {
  $("#brandMark").innerHTML = mark(40);
  const sp = document.createElement("div");
  sp.className = "splash";
  sp.innerHTML = mark(84, true) + "<b>ALTOMOOH</b><small>THE ARCHITECTURE OF PROGRESS</small>";
  document.body.appendChild(sp);
  setTimeout(() => {
    sp.classList.add("hide");
    setTimeout(() => sp.remove(), 600);
  }, 850);
  applyLang();
  const q = new URLSearchParams(location.search).get("go"),
    h = location.hash.slice(1);
  go(R[q] ? q : R[h] ? h : "home");
  genOccs();
  if (ui.notice) toast(t(ui.notice));
  recover();
  if (!S.ob && !run && (!DEV || lsGet(NS + "dev.ob") === "1")) setTimeout(() => obSheet(), 950);
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol))
    navigator.serviceWorker.register("sw.js").catch(() => {});
  if (CLOUD && sy.user) {
    setSync("ok");
    pull(true);
    req("GET", "/api/me").then((r) => {
      if (r.ok) {
        sy.user = r.j.user;
        sySave();
        paintAvatar();
        if (ui.page === "settings") render();
      }
    });
  }
  handleLinks();
  window.addEventListener("error", (e) => {
    try {
      toast("\u26A0 " + String(e.message || "error").slice(0, 90));
    } catch (_) {}
  });
  window.addEventListener("unhandledrejection", (e) => {
    try {
      toast("\u26A0 " + String((e.reason && e.reason.message) || e.reason || "error").slice(0, 90));
    } catch (_) {}
  });
  if (DEV)
    window.__alt = {
      S: () => S,
      ui,
      run: () => run,
      houseInfo,
      finish: finishSession,
      sy,
      genOccs,
      occSec,
      allOccs,
      startSession,
      KEY,
      SESS,
      check,
      norm,
      cleanName,
      dueDate,
      elapsed,
      completeRun,
      validateStart,
    };
}
boot();
