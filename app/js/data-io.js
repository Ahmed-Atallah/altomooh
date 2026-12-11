/* Backup export/import and CSV export. */
"use strict";
/* ---------- data io ---------- */
function download(name, text, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 500);
}
function exportCSV() {
  const q = (v) => '"' + String(v).replace(/"/g, '""') + '"';
  const rows = [["date", "project", "task", "seconds", "minutes", "bricks"]].concat(
    S.sessions.map((s) => {
      const p = proj(s.projectId),
        k = task(s.taskId);
      return [
        new Date(s.at).toISOString(),
        p ? p.name : s.pn,
        k ? k.title : s.tn,
        s.sec,
        Math.round((s.sec / 60) * 10) / 10,
        Math.floor(s.sec / BRICK),
      ];
    }),
  );
  download("altomooh-sessions.csv", "﻿" + rows.map((r) => r.map(q).join(",")).join("\n"), "text/csv");
}
const BACKUP_FMT = "altomooh-backup",
  BACKUP_OLD = "altomooh-rc16-backup";
const exportData = () => ({
  format: BACKUP_FMT,
  formatVersion: 1,
  app: "ALTOMOOH",
  exportedAt: new Date().toISOString(),
  data: S,
});
function restoreFrom(o) {
  if (!o || typeof o !== "object" || (o.format !== BACKUP_FMT && o.format !== BACKUP_OLD) || o.formatVersion !== 1)
    return ["imp_fmt", ""];
  const e = check(o.data);
  if (e) return e;
  lsSet(KEY + ".prerestore", JSON.stringify(S));
  S = norm(o.data).S;
  save();
  return null;
}
function importFile() {
  const i = document.createElement("input");
  i.type = "file";
  i.accept = "application/json,.json";
  i.onchange = () => {
    const f = i.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = async () => {
      let o;
      try {
        o = JSON.parse(r.result);
      } catch (e) {
        toast(t("bad_file"));
        return;
      }
      if (!o || (o.format !== BACKUP_FMT && o.format !== BACKUP_OLD) || o.formatVersion !== 1) {
        toast(t("imp_fmt"));
        return;
      }
      const e = check(o.data);
      if (e) {
        toast(t(e[0], e[1]));
        return;
      }
      if (!(await confirmBox(t("imp_t"), t("imp_s"), t("import"), false))) return;
      if (run) endRun();
      const er = restoreFrom(o);
      if (er) {
        toast(t(er[0], er[1]));
        return;
      }
      applyLang();
      render();
      toast(t("imported"));
    };
    r.readAsText(f);
  };
  i.click();
}
