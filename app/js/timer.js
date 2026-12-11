/* Focus session engine: start/pause/stop, recovery, idempotent record(), notifications and speech. */
"use strict";
/* ---------- timer ---------- */
const OPENCAP = 12 * 3600,
  GRACE = 90000;
let run = null,
  tickI = 0,
  wake = null,
  finalizing = false,
  stopping = false;
try {
  const raw = lsGet(SESS);
  if (raw) {
    const r = JSON.parse(raw);
    if (r && typeof r === "object" && r.id && isFinite(r.start) && isFinite(r.dur)) run = r;
    else lsSet(NS + "session.corrupt." + Date.now(), raw);
  }
} catch (e) {
  lsSet(NS + "session.corrupt." + Date.now(), lsGet(SESS) || "");
}
const saveRun = () => (run ? lsSet(SESS, JSON.stringify(run)) : lsDel(SESS));
function elapsedAt(now) {
  if (!run) return 0;
  return clamp(((now - run.start - run.pTot) / 1000) * TS, 0, run.dur > 0 ? run.dur : run.cap || OPENCAP);
}
const elapsed = () => (run ? elapsedAt(run.state === "pause" ? run.pAt : Date.now()) : 0);
async function lockScreen(on) {
  try {
    if (on && "wakeLock" in navigator) {
      wake = await navigator.wakeLock.request("screen");
    } else if (wake) {
      await wake.release();
      wake = null;
    }
  } catch (e) {}
}
/* business rules, enforced here (not only in the UI) */
function validateStart(open, pid, tid) {
  if (!open && !proj(pid)) return "need_project";
  if (!open && !tid) return "need_task";
  if (tid) {
    const f = findOcc(tid);
    if (!f || !pid || f.task.projectId !== pid || f.st.done) return "bad_task";
  } else if (pid && !proj(pid)) return "need_project";
  return null;
}
function selTask(oid) {
  const f = oid ? findOcc(oid) : null;
  ui.ftid = f ? oid : "";
  if (f && S.settings.open) {
    S.settings.open = false;
    save();
  }
}
const remSec = (f) => (f ? Math.max(MINS, Math.ceil(f.st.tg - f.st.sec)) : 0);
function startSession() {
  if (run) return;
  const sd = S.settings,
    open = !!sd.open,
    pid = ui.fpid || "",
    tid = ui.ftid || "";
  const bad = validateStart(open, pid, tid);
  if (bad) {
    toast(t(bad));
    if (bad === "need_project") ui.err = "project";
    if (bad === "need_task") ui.err = "task";
    renderFocus();
    return;
  }
  const f = tid && !open ? findOcc(tid) : null,
    p = proj(pid);
  ui.err = "";
  if (pid) {
    S.settings.last = pid;
    save();
  }
  run = {
    id: uid(),
    start: Date.now(),
    dur: open ? 0 : remSec(f),
    cap: open ? (sd.cap || 120) * 60 : 0,
    pAt: 0,
    pTot: 0,
    state: "run",
    pid: pid || "",
    tid: f ? f.task.id : "",
    oid: f ? f.oc.id : "",
    pn: p ? p.name : "",
    tn: f ? f.task.title : "",
    open,
    hb: Date.now(),
  };
  saveRun();
  if (S.settings.sound) {
    Snd.play(S.settings.sound);
  } else Snd.init();
  lockScreen(true);
  if (S.settings.notify && "Notification" in window && Notification.permission === "default")
    Notification.requestPermission();
  tickI = setInterval(tick, 250);
  renderFocus();
  tick();
}
function pauseSession() {
  if (!run || run.state !== "run") return;
  run.state = "pause";
  run.pAt = Date.now();
  run.hb = run.pAt;
  saveRun();
  Snd.stop();
  renderFocus();
}
function resumeSession() {
  if (!run || run.state !== "pause") return;
  run.pTot += Date.now() - run.pAt;
  run.state = "run";
  run.pAt = 0;
  run.hb = Date.now();
  saveRun();
  if (S.settings.sound) Snd.play(S.settings.sound);
  renderFocus();
}
/* single, idempotent write path for a finished session */
function record(r, sec, end) {
  sec = Math.floor(sec);
  if (!isFinite(sec) || sec < MINS) return null;
  if (S.sessions.some((x) => x.id === r.id)) return { dup: true };
  try {
    const cur = JSON.parse(lsGet(KEY) || "null");
    if (cur && Array.isArray(cur.sessions) && cur.sessions.some((x) => x && x.id === r.id)) return { dup: true };
  } catch (e) {}
  const before = houseInfo().bricks,
    tk = r.tid && task(r.tid),
    p = r.pid && proj(r.pid),
    oc = tk && tk.occs.find((o) => o.id === r.oid),
    was = oc ? occSec(oc.id) >= tk.targetMin * 60 : false;
  S.sessions.push({
    id: r.id,
    at: end || Date.now(),
    sec,
    projectId: r.pid || null,
    taskId: r.tid || null,
    occId: r.oid || null,
    pn: p ? p.name : r.pn || "",
    tn: tk ? tk.title : r.tn || "",
    open: !!r.open,
  });
  save();
  return {
    sec,
    gained: houseInfo().bricks - before,
    completed: oc && !was && occSec(oc.id) >= tk.targetMin * 60 ? tk.title : null,
  };
}
function speak(txt) {
  try {
    const y = window.speechSynthesis;
    if (!y) return;
    const lg = S.lang === "en" ? "en" : "ar",
      vs = y.getVoices();
    if (vs.length && !vs.some((v) => v.lang.toLowerCase().startsWith(lg))) return;
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = lg === "en" ? "en-US" : "ar-SA";
    u.rate = 0.95;
    y.cancel();
    setTimeout(() => y.speak(u), 600);
  } catch (e) {}
}
function endRun() {
  clearInterval(tickI);
  tickI = 0;
  run = null;
  saveRun();
  Snd.stop();
  lockScreen(false);
  document.title = "ALTOMOOH | الطموح";
}
function completeRun(sec) {
  if (!run || finalizing) return undefined;
  finalizing = true;
  let r;
  try {
    r = record(run, sec, Date.now());
  } finally {
    endRun();
    finalizing = false;
  }
  return r;
}
function afterRun(r) {
  if (r === undefined) return;
  if (r === null) {
    toast(t("too_short"));
    render();
    return;
  }
  if (r.dup) {
    render();
    return;
  }
  if (S.settings.chime) Snd.chime();
  if (S.settings.vib && navigator.vibrate) navigator.vibrate([180, 80, 180, 80, 320]);
  const nm = S.name ? S.name : "",
    msg = r.completed ? (nm ? t("n_task_nm", nm) : t("n_task")) : nm ? t("n_sess_nm", nm) : t("n_sess");
  if (S.settings.notify && "Notification" in window && Notification.permission === "granted" && document.hidden) {
    try {
      navigator.serviceWorker.ready.then((g) =>
        g.showNotification("ALTOMOOH", {
          body: msg + (r.completed ? " \u00b7 " + r.completed : ""),
          icon: "icons/icon-192.png",
          tag: "done",
          renotify: true,
          vibrate: [180, 80, 180, 80, 320],
        }),
      );
    } catch (e) {}
  }
  if (S.settings.speak) speak(msg);
  ui.drop = r.gained;
  render();
  doneSheet(r);
}
function finishSession() {
  if (!run) return;
  const capHit = run.dur === 0 && run.cap > 0;
  afterRun(completeRun(run.dur > 0 ? run.dur : elapsed()));
  if (capHit) toast(t("cap_hit"));
}
async function stopSession() {
  if (!run || stopping) return;
  stopping = true;
  const was = run.state;
  if (was === "run") pauseSession();
  const el = elapsed(),
    ok = el >= MINS,
    gain = Math.floor((totalSec() + el) / BRICK) - houseInfo().bricks;
  const go = await confirmBox(
    t("stop_t"),
    ok ? t("stop_save", fmt(el), nBricks(gain)) : t("stop_no"),
    t("end_now"),
    !ok,
  );
  stopping = false;
  if (!run) return;
  if (!go) {
    if (was === "run" && run.state === "pause") resumeSession();
    return;
  }
  afterRun(completeRun(elapsed()));
}
function doneSheet(r) {
  const nb = houseInfo();
  openSheet(`<div class="done stack"><div class="big">${ic("check")}</div><div><h2>${esc(t("done_t"))}</h2><p>${esc(r.gained > 0 ? t("done_s", nBricks(r.gained)) : t("done_s0", clock(nb.toNext)))}</p>${r.completed ? `<p style="color:var(--au2);margin-top:6px">${esc(t("completed_task", r.completed))}</p>` : ""}</div>
  <div class="stats"><div class="stat"><small>${esc(t("focus_time"))}</small><b>${fmtH(r.sec)}</b></div><div class="stat"><small>${esc(t("today"))}</small><b>${fmtH(todaySec())}</b></div></div>
  <div class="acts" style="width:100%"><button class="btn" data-go="focus" data-act="sheet-x">${esc(t("again"))}</button><button class="btn pri" data-go="house" data-act="sheet-x">${ic("house", "sm")} ${esc(t("view_house"))}</button></div></div>`);
}
function tick() {
  if (!run || (ui.sheetLock && !tickI)) return;
  const el = elapsed();
  if (run.state === "run") {
    if (run.dur > 0 && el >= run.dur) {
      finishSession();
      return;
    }
    if (run.dur === 0 && el >= (run.cap || OPENCAP)) {
      finishSession();
      return;
    }
    if (Date.now() - run.hb > 4000) {
      run.hb = Date.now();
      saveRun();
    }
  }
  const shown = run.dur > 0 ? run.dur - el : Math.floor(el);
  document.title = clock(shown) + " · ALTOMOOH";
  const c = $("#clock");
  if (!c) return;
  c.textContent = clock(shown);
  $("#dialV").style.strokeDashoffset = 100 * (1 - (run.dur > 0 ? el / run.dur : el / (run.cap || OPENCAP)));
  const nb = $("#nextB");
  if (nb) {
    const sec = totalSec() + el;
    nb.textContent = t("next_brick", clock(BRICK - (sec % BRICK)));
  }
}
/* recovery after the page/browser was closed during a session */
function recover() {
  if (!run) return;
  if (S.sessions.some((x) => x.id === run.id)) {
    endRun();
    return;
  }
  if (run.state === "pause") {
    tickI = setInterval(tick, 250);
    return;
  }
  const gap = Date.now() - (run.hb || run.start);
  if (gap <= GRACE) {
    if (run.dur > 0 && elapsed() >= run.dur) {
      finishSession();
    } else {
      tickI = setInterval(tick, 250);
      lockScreen(true);
    }
    return;
  }
  const full = elapsedAt(Date.now()),
    upto = elapsedAt(run.hb || run.start);
  openSheet(
    `<h2>${esc(t("rec_t"))}</h2><p>${esc(t("rec_s", fmt(gap / 1000)))}</p><div class="stack" style="gap:10px"><button class="btn pri block" data-act="rec-full">${esc(t("rec_full", fmt(full)))}</button><button class="btn block" data-act="rec-hb">${esc(t("rec_hb", fmt(upto)))}</button><button class="btn ghost danger block" data-act="rec-drop">${esc(t("rec_drop"))}</button></div>`,
  );
  ui.sheetLock = true;
}
