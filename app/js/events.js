/* Global event handlers (click, submit, change, input, keyboard, lifecycle). */
"use strict";
/* ---------- events ---------- */
document.addEventListener("click", async (e) => {
  const g = e.target.closest("[data-go]");
  if (g && !e.target.closest("[data-act]:not([data-go])")) {
    if (g.dataset.go === "settings") toggleSettings();
    else go(g.dataset.go);
  }
  const a = e.target.closest("[data-act]");
  if (!a) {
    if (e.target.id === "sheetBack") closeSheet(false);
    return;
  }
  const v = a.dataset.v,
    id = a.dataset.id;
  switch (a.dataset.act) {
    case "sheet-ok":
      closeSheet(true);
      break;
    case "sheet-x":
      closeSheet(false);
      break;
    case "lang":
    case "setlang":
      S.lang = a.dataset.act === "setlang" ? v : S.lang === "ar" ? "en" : "ar";
      save();
      applyLang();
      render();
      break;
    case "install":
      if (ui.install) {
        ui.install.prompt();
        ui.install = null;
        $("#installTop").hidden = true;
      }
      break;
    case "account":
      sy.user ? go("settings") : authSheet("login");
      break;
    case "authtab":
      authSheet(v);
      break;
    case "forgot":
      forgotSheet();
      break;
    case "chpw":
      chpwSheet();
      break;
    case "resendv": {
      const r = await req("POST", "/api/auth/resend");
      toast(r.ok ? t("resend_sent") : etext(r));
      break;
    }
    case "signout":
      signOut();
      break;
    case "syncnow":
      await pull(false);
      if (!sy.dirty) await push();
      render();
      break;
    case "keeplocal": {
      const c = ui.cloud;
      closeSheet();
      await push(true);
      break;
    }
    case "usecloud": {
      const c = ui.cloud;
      closeSheet();
      if (c) adopt(c.data, c.at);
      break;
    }
    case "start":
      startSession();
      break;
    case "pause":
      pauseSession();
      break;
    case "resume":
      resumeSession();
      break;
    case "stop":
      stopSession();
      break;
    case "togcustom":
      ui.fcustom = !ui.fcustom;
      renderFocus();
      break;
    case "cap":
      if (run) break;
      S.settings.cap = [60, 120, 180].includes(+v) ? +v : 120;
      save();
      renderFocus();
      break;
    case "dur":
      if (run) break;
      S.settings.open = v === "open";
      save();
      renderFocus();
      break;
    case "durstep": {
      if (run) break;
      const d = +v;
      let n = S.settings.dur;
      n = d > 0 ? (n < 5 ? 5 : n + 5) : n <= 5 ? 1 : n - 5;
      S.settings.dur = clamp(n, 1, 240);
      S.settings.open = false;
      save();
      break;
    }
    case "snd": {
      const same = S.settings.sound === v;
      S.settings.sound = same ? "" : v;
      save();
      if (run && run.state === "run") Snd.play(S.settings.sound);
      else {
        clearTimeout(Snd.prev);
        if (S.settings.sound) {
          Snd.play(v);
          Snd.prev = setTimeout(() => {
            if (!run) Snd.stop();
          }, 3500);
        } else Snd.stop();
      }
      renderFocus();
      break;
    }
    case "newproj":
      projectSheet();
      break;
    case "editproj":
      projectSheet(id);
      break;
    case "pcolor":
      $$(".colors button").forEach((b) => b.classList.toggle("on", b === a));
      $("#sheet [name=color]").value = v;
      break;
    case "openproj":
      ui.pid = id;
      go("projects", true);
      break;
    case "backproj":
      ui.pid = null;
      render();
      break;
    case "delproj": {
      const p = proj(id);
      if (!p) break;
      if (run && run.pid === id) {
        toast(t("busy_pj"));
        break;
      }
      if (await confirmBox(t("del_pj_t"), t("del_pj_s", p.name), t("delete"))) {
        if (run && run.pid === id) {
          toast(t("busy_pj"));
          break;
        }
        S.tasks = S.tasks.filter((x) => x.projectId !== id);
        S.projects = S.projects.filter((x) => x.id !== id);
        if (ui.fpid === id) {
          ui.fpid = "";
          ui.ftid = "";
        }
        ui.pid = null;
        save();
        render();
        toast(t("deleted"));
      }
      break;
    }
    case "deltask": {
      const k = task(id);
      if (!k) break;
      if (run && run.tid === id) {
        toast(t("busy_tk"));
        break;
      }
      if (await confirmBox(t("del_tk_t"), t("del_tk_s", k.title), t("delete"))) {
        if (run && run.tid === id) {
          toast(t("busy_tk"));
          break;
        }
        S.tasks = S.tasks.filter((x) => x.id !== id);
        ui.ftid = "";
        save();
        render();
        toast(t("deleted"));
      }
      break;
    }
    case "edittask":
      taskSheet(id);
      break;
    case "newtask":
      taskSheet("", ui.pid);
      break;
    case "obnext":
      obStep();
      break;
    case "obskip":
      obFinish();
      break;
    case "obback":
      OB.n = Math.max(0, OB.n - 1);
      obSheet();
      break;
    case "rec-full": {
      closeSheet(true, true);
      afterRun(completeRun(elapsedAt(Date.now())));
      break;
    }
    case "rec-hb": {
      closeSheet(true, true);
      afterRun(completeRun(elapsedAt(run ? run.hb || run.start : 0)));
      break;
    }
    case "rec-drop": {
      closeSheet(true, true);
      endRun();
      render();
      break;
    }
    case "focustask": {
      const f = findOcc(id);
      if (!f) break;
      if (run) {
        toast(t("st_run"));
        break;
      }
      ui.fpid = f.task.projectId;
      ui.fInit = 1;
      selTask(id);
      ui.err = "";
      go("focus");
      break;
    }
    case "hauto":
      ui.noAuto = !ui.noAuto;
      ui.hv && ui.hv.setAuto(!ui.noAuto);
      a.classList.toggle("on", !ui.noAuto);
      break;
    case "hreset":
      ui.hv && ui.hv.reset();
      break;
    case "hprev":
      ui.prev = !ui.prev;
      ui.hv && ui.hv.setPreview(ui.prev);
      a.classList.toggle("on", ui.prev);
      break;
    case "hsel":
      ui.hsel = +v;
      ui.prev = false;
      render();
      break;
    case "closesettings":
      toggleSettings();
      break;
    case "starttask": {
      const f = findOcc(id);
      if (f && !run) {
        ui.fpid = f.task.projectId;
        ui.fInit = 1;
        selTask(id);
        go("focus");
      }
      break;
    }
    case "range":
      ui.range = v;
      renderInsights();
      break;
    case "export":
      download("altomooh-backup.json", JSON.stringify(exportData(), null, 2), "application/json");
      break;
    case "csv":
      exportCSV();
      break;
    case "import":
      importFile();
      break;
    case "reset":
      if (await confirmBox(t("reset_t"), t("reset_s"), t("reset"))) {
        if (run) endRun();
        S = norm({ lang: S.lang }).S;
        save();
        ui.pid = null;
        paintAvatar();
        render();
        toast(t("deleted"));
      }
      break;
    case "delacct":
      if (await confirmBox(t("del_acct_t"), t("del_acct_s"), t("delete"))) {
        const r = await req("DELETE", "/api/account");
        if (r.ok) {
          sy.user = null;
          sy.token = null;
          sy.lastAt = 0;
          sySave();
          paintAvatar();
          toast(t("deleted"));
          render();
        } else toast(t("e_generic"));
      }
      break;
  }
});
document.addEventListener("submit", (e) => {
  const f = e.target.closest("[data-form]");
  if (!f) return;
  e.preventDefault();
  const fd = new FormData(f),
    kind = f.dataset.form,
    say = (id, k) => {
      const x = $("#" + id);
      if (x) x.textContent = t(k);
      f.classList.remove("shake");
      void f.offsetWidth;
      f.classList.add("shake");
      toast(t(k));
    };
  if (kind === "project") {
    const name = cleanName(fd.get("name")).slice(0, 60),
      id = f.dataset.id;
    if (!name) return say("pjErr", "err_empty");
    if (projDup(name, id)) return say("pjErr", "err_dup_pj");
    if (id) {
      const p = proj(id);
      if (!p) return;
      p.name = name;
      p.color = fd.get("color");
    } else {
      const p = { id: uid(), name, color: fd.get("color") };
      S.projects.push(p);
      ui.pid = p.id;
      if (ui.pjFrom === "focus") {
        ui.fpid = p.id;
        ui.ftid = "";
      }
    }
    save();
    closeSheet();
    if (!id && ui.pjFrom === "focus") {
      ui.pjFrom = "";
      go("focus", true);
    } else go("projects", true);
  } else if (kind === "task") {
    const pid = f.dataset.pid,
      title = cleanName(fd.get("title")).slice(0, 140),
      tm = Math.round(+fd.get("target")),
      rec = REC.includes(fd.get("rec")) ? fd.get("rec") : "none";
    if (!proj(pid)) return;
    if (!title) return say("taskEditErr", "err_empty");
    if (!(tm >= 1 && tm <= 1440)) return say("taskEditErr", "err_target");
    if (taskDup(pid, title)) return say("taskEditErr", "err_dup_tk");
    const tk = {
      id: uid(),
      projectId: pid,
      title,
      targetMin: tm,
      rec,
      anchor: sod(Date.now()),
      anchorDay: new Date().getDate(),
      occs: [],
    };
    tk.occs.push({ id: tk.id + "#0", n: 0, startAt: tk.anchor });
    S.tasks.push(tk);
    save();
    closeSheet(true);
    if (ui.tkFrom === "focus") {
      ui.tkFrom = "";
      ui.fpid = pid;
      selTask(tk.id + "#0");
      go("focus", true);
    } else render();
  } else if (kind === "taskedit") {
    const x = task(f.dataset.id);
    if (!x) return;
    const title = cleanName(fd.get("title")).slice(0, 140),
      tm = Math.round(+fd.get("target")),
      rec = REC.includes(fd.get("rec")) ? fd.get("rec") : "none";
    if (!title) return say("taskEditErr", "err_empty");
    if (!(tm >= 1 && tm <= 1440)) return say("taskEditErr", "err_target");
    if (taskDup(x.projectId, title, x.id)) return say("taskEditErr", "err_dup_tk");
    x.title = title;
    x.targetMin = tm;
    x.rec = rec;
    save();
    genOccs();
    closeSheet(true);
    render();
  } else if (kind === "auth") doAuth(f);
  else if (kind === "forgot") doForgot(f);
  else if (kind === "reset") doReset(f);
  else if (kind === "chpw") doChpw(f);
});
document.addEventListener("change", (e) => {
  const b = e.target.dataset.bind;
  if (!b) return;
  const v = e.target;
  switch (b) {
    case "fpid":
      if (run) {
        renderFocus();
        break;
      }
      if (v.value === "__new") {
        renderFocus();
        projectSheet("", true);
        break;
      }
      ui.fpid = v.value;
      ui.ftid = "";
      ui.err = "";
      renderFocus();
      break;
    case "ftid":
      if (run) {
        renderFocus();
        break;
      }
      if (v.value === "__newtask") {
        renderFocus();
        taskSheet("", ui.fpid, true);
        break;
      }
      ui.ftid = v.value;
      ui.err = "";
      renderFocus();
      break;
    case "goal":
      S.goalMin = +v.value;
      save();
      break;
    case "name":
      S.name = v.value.trim().slice(0, 40);
      save();
      paintAvatar();
      if (CLOUD && sy.user)
        req("PUT", "/api/profile", { name: S.name }).then((r) => {
          if (r.ok) {
            sy.user.name = S.name;
            sySave();
          }
        });
      break;
    case "chime":
    case "vib":
    case "speak":
      S.settings[b] = v.checked;
      save();
      if (b === "chime" && v.checked) Snd.chime();
      if (b === "speak" && v.checked) speak(S.name ? t("n_task_nm", S.name) : t("n_task"));
      break;
    case "notify":
      S.settings.notify = v.checked;
      save();
      if (v.checked && "Notification" in window && Notification.permission === "default")
        Notification.requestPermission();
      break;
    case "api": {
      const x = v.value.trim();
      x ? lsSet(APIK, x) : lsDel(APIK);
      break;
    }
  }
});
document.addEventListener("input", (e) => {
  if (e.target.dataset.bind === "vol") {
    S.settings.vol = e.target.value / 100;
    Snd.vol(S.settings.vol);
    clearTimeout(ui.vt);
    ui.vt = setTimeout(save, 400);
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#sheetBack").hidden) closeSheet(false);
});
setInterval(() => {
  if (!document.hidden && genOccs()) render();
}, 60000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    if (genOccs()) render();
    tick();
    if (run && run.state === "run") lockScreen(true);
    if (sy.user && !sy.dirty) pull(false);
  }
});
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  ui.install = e;
  $("#installTop").hidden = false;
});
window.addEventListener("appinstalled", () => {
  ui.install = null;
  $("#installTop").hidden = true;
});
window.addEventListener("online", () => {
  if (sy.user && sy.dirty) push();
});
window.addEventListener("hashchange", () => {
  const p = location.hash.slice(1);
  if (R[p] && p !== ui.page) go(p);
});
