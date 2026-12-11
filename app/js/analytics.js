/* Insights helpers derived from saved sessions: completions, streaks, achievements, house stages. */
"use strict";
/* ----- analytics helpers (all derived from saved sessions; nothing manual) ----- */
function completions() {
  const r = [];
  S.tasks.forEach((tk) =>
    tk.occs.forEach((oc) => {
      const ss = S.sessions.filter((x) => x.occId === oc.id).sort((a, b) => a.at - b.at);
      let c = 0;
      for (const x of ss) {
        c += x.sec;
        if (c >= tk.targetMin * 60) {
          r.push({ at: x.at, tk, oc });
          break;
        }
      }
    }),
  );
  return r;
}
function bestStreak() {
  const ds = [...new Set(S.sessions.map((x) => sod(x.at)))].sort((a, b) => a - b);
  let best = 0,
    cur = 0,
    prev = 0;
  for (const d of ds) {
    cur = prev && Math.round((d - prev) / 864e5) === 1 ? cur + 1 : 1;
    best = Math.max(best, cur);
    prev = d;
  }
  return best;
}
function achievements() {
  const ss = S.sessions,
    tot = sum(ss, (x) => x.sec),
    b = Math.floor(tot / BRICK),
    bs = bestStreak(),
    dn = completions().length;
  return [
    ["a_first", ss.length >= 1],
    ["a_s10", ss.length >= 10],
    ["a_s50", ss.length >= 50],
    ["a_h10", tot >= 36000],
    ["a_h50", tot >= 180000],
    ["a_st3", bs >= 3],
    ["a_st7", bs >= 7],
    ["a_st30", bs >= 30],
    ["a_t1", dn >= 1],
    ["a_t10", dn >= 10],
    ["a_b100", b >= 100],
    ["a_house", b >= TOTAL],
  ];
}
function stageKey(n) {
  const p = n / TOTAL;
  return p < 0.03
    ? "stg_found"
    : p < 0.55
      ? "stg_walls"
      : p < 0.68
        ? "stg_gable"
        : p < 0.95
          ? "stg_roof"
          : p < 1
            ? "stg_finish"
            : "stg_done";
}
