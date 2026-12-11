/* Accounts and cloud sync: sign-in, register, reset, conflict handling. */
"use strict";
/* ---------- sync / auth ---------- */
const sy = { user: null, token: null, lastAt: 0, dirty: false, timer: 0 };
try {
  const a = JSON.parse(lsGet(AUTHK) || "null");
  if (a) Object.assign(sy, a);
} catch (e) {}
function sySave() {
  lsSet(AUTHK, JSON.stringify({ user: sy.user, token: sy.token, lastAt: sy.lastAt, dirty: sy.dirty }));
}
const apiBase = () => (window.ALTOMOOH_API != null ? window.ALTOMOOH_API : lsGet(APIK) || "").replace(/\/+$/, "");
async function req(method, path, body) {
  const base = apiBase(),
    cross = !!base && base !== location.origin,
    h = { "X-Requested-With": "altomooh" };
  if (body) h["Content-Type"] = "application/json";
  if (sy.token) h.Authorization = "Bearer " + sy.token;
  try {
    const r = await fetch(base + path, {
      method,
      headers: h,
      body: body ? JSON.stringify(body) : undefined,
      credentials: cross ? "omit" : "include",
    });
    let j = {};
    try {
      j = await r.json();
    } catch (e) {}
    return { ok: r.ok, status: r.status, j: j || {}, cross };
  } catch (e) {
    return { ok: false, status: 0, j: { error: "no_server" } };
  }
}
function setSync(s) {
  ui.sync = s;
  const l = $("#syLbl");
  if (l) {
    l.textContent = syLabel();
    l.className = "sync " + (s === "busy" ? "busy" : s === "err" ? "err" : sy.user ? "ok" : "");
  }
}
function schedulePush() {
  if (!CLOUD || !sy.user) return;
  clearTimeout(sy.timer);
  sy.timer = setTimeout(() => push(), 2000);
}
async function push(force) {
  if (!CLOUD || !sy.user) return;
  setSync("busy");
  const r = await req("PUT", "/api/data", { data: S, updatedAt: S.updatedAt, force: !!force });
  if (r.ok) {
    sy.lastAt = r.j.updatedAt || S.updatedAt;
    sy.dirty = false;
    sySave();
    setSync("ok");
  } else if (r.status === 409) {
    setSync("err");
    conflict(r.j.data, r.j.updatedAt);
  } else if (r.status === 401) {
    sy.user = null;
    sy.token = null;
    sySave();
    setSync("off");
    paintAvatar();
    toast(t("signed_out"));
  } else setSync("err");
}
const meaningful = () => S.sessions.length || S.projects.length || S.tasks.length;
function adopt(data, at) {
  lsSet(KEY + ".backup", JSON.stringify(S));
  S = norm(data).S;
  lsSet(KEY, JSON.stringify(S));
  sy.lastAt = at || S.updatedAt;
  sy.dirty = false;
  sySave();
  applyLang();
  if (!run) render();
  setSync("ok");
}
function conflict(cloud, at) {
  openSheet(
    `<h2>${esc(t("conf_t"))}</h2><p>${esc(t("conf_s"))}</p><div class="acts"><button class="btn" data-act="keeplocal">${esc(t("keep_local"))}</button><button class="btn pri" data-act="usecloud">${esc(t("use_cloud"))}</button></div>`,
  );
  ui.cloud = { data: cloud, at };
}
async function pull(first) {
  if (!CLOUD || !sy.user) return;
  setSync("busy");
  const r = await req("GET", "/api/data");
  if (r.status === 401) {
    sy.user = null;
    sy.token = null;
    sySave();
    setSync("off");
    paintAvatar();
    return;
  }
  if (!r.ok) {
    setSync("err");
    return;
  }
  const cd = r.j.data,
    at = r.j.updatedAt || 0;
  if (!cd) {
    await push(true);
    return;
  }
  if (first && meaningful() && sy.lastAt !== at && JSON.stringify(norm(cd).sessions) !== JSON.stringify(S.sessions)) {
    setSync("ok");
    conflict(cd, at);
    return;
  }
  if (at > sy.lastAt && !sy.dirty) adopt(cd, at);
  else if (sy.dirty) {
    await push();
  } else setSync("ok");
}
function authSheet(mode) {
  if (!CLOUD) {
    toast(t("cloud_soon"));
    return;
  }
  ui.authMode = mode;
  const reg = mode === "register";
  openSheet(`<h2>${esc(reg ? t("auth_reg") : t("auth_login"))}</h2><div class="seg" style="justify-self:start"><button class="${reg ? "" : "on"}" data-act="authtab" data-v="login">${esc(t("auth_login"))}</button><button class="${reg ? "on" : ""}" data-act="authtab" data-v="register">${esc(t("auth_reg"))}</button></div>
  <form class="stack" novalidate data-form="auth">${reg ? `<div class="field"><label>${esc(t("name"))}</label><input class="input" name="name" maxlength="40" autocomplete="name"></div>` : ""}
  <div class="field"><label>${esc(t("email"))}</label><input class="input" type="email" name="email" required autocomplete="email" dir="ltr" autofocus></div>
  <div class="field"><label>${esc(t("password"))}</label><input class="input" type="password" name="password" required minlength="8" autocomplete="${reg ? "new-password" : "current-password"}" dir="ltr">${reg ? `<small class="dim">${esc(t("pw_hint"))}</small>` : ""}</div>
  ${reg ? "" : `<button type="button" class="btn ghost sm" data-act="forgot" style="justify-self:start;min-height:32px;padding:0 6px;color:var(--au2)">${esc(t("forgot"))}</button>`}<div class="err" id="authErr"></div><button class="btn pri block" type="submit">${esc(reg ? t("auth_reg") : t("auth_login"))}</button><button type="button" class="btn ghost block" data-act="sheet-x">${esc(t("guest_cont"))}</button></form>`);
}
async function doAuth(f) {
  const fd = new FormData(f),
    b = { email: fd.get("email"), password: fd.get("password") },
    reg = ui.authMode === "register";
  if (reg) b.name = fd.get("name") || "";
  const em = String(b.email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
    $("#authErr").textContent = t("err_email");
    return;
  }
  if (reg && String(b.password || "").length < 8) {
    $("#authErr").textContent = t("pw_hint");
    return;
  }
  if (!b.password) {
    $("#authErr").textContent = t("err_pw");
    return;
  }
  b.email = em;
  const btn = $("button[type=submit]", f);
  btn.disabled = true;
  const r = await req("POST", reg ? "/api/auth/register" : "/api/auth/login", b);
  btn.disabled = false;
  if (!r.ok) {
    $("#authErr").textContent = etext(r);
    return;
  }
  sy.user = r.j.user;
  sy.token = r.cross ? r.j.token : null;
  sy.lastAt = 0;
  sy.dirty = false;
  sySave();
  closeSheet();
  paintAvatar();
  toast(t("welcome", sy.user.name || ""));
  await pull(true);
  if (ui.page === "settings" || ui.page === "home") render();
}
async function signOut() {
  await req("POST", "/api/auth/logout");
  sy.user = null;
  sy.token = null;
  sy.lastAt = 0;
  sySave();
  setSync("off");
  paintAvatar();
  toast(t("signed_out"));
  render();
}

const etext = (r) => {
  const k = "e_" + (r.j.error || "generic");
  return T[k] ? t(k) : t("e_generic");
};
const pwField = (n, l, ac) =>
  `<div class="field"><label>${esc(t(l))}</label><input class="input" type="password" name="${n}" required minlength="8" autocomplete="${ac}" dir="ltr"><small class="dim">${esc(t("pw_hint"))}</small></div>`;
function forgotSheet() {
  openSheet(
    `<h2>${esc(t("forgot"))}</h2><p>${esc(t("forgot_s"))}</p><form class="stack" novalidate data-form="forgot"><div class="field"><label>${esc(t("email"))}</label><input class="input" type="email" name="email" required dir="ltr" autofocus autocomplete="email"></div><div class="err" id="fgErr"></div><button class="btn pri block" type="submit">${esc(t("send_link"))}</button><button type="button" class="btn ghost block" data-act="authtab" data-v="login">${esc(t("back"))}</button></form>`,
  );
}
async function doForgot(f) {
  const btn = $("button[type=submit]", f);
  btn.disabled = true;
  const r = await req("POST", "/api/auth/forgot", { email: new FormData(f).get("email") });
  btn.disabled = false;
  if (!r.ok) {
    $("#fgErr").textContent = etext(r);
    return;
  }
  closeSheet();
  toast(t("forgot_sent"));
}
function resetSheet(tok) {
  ui.resetTok = tok;
  openSheet(
    `<h2>${esc(t("reset_t"))}</h2><form class="stack" novalidate data-form="reset">${pwField("password", "new_pw", "new-password")}<div class="err" id="rsErr"></div><button class="btn pri block" type="submit">${esc(t("save"))}</button></form>`,
  );
}
async function doReset(f) {
  const btn = $("button[type=submit]", f);
  btn.disabled = true;
  const r = await req("POST", "/api/auth/reset", { token: ui.resetTok, password: new FormData(f).get("password") });
  btn.disabled = false;
  if (!r.ok) {
    $("#rsErr").textContent = etext(r);
    return;
  }
  sy.user = null;
  sy.token = null;
  sySave();
  paintAvatar();
  toast(t("pw_reset_ok"));
  authSheet("login");
}
function chpwSheet() {
  openSheet(
    `<h2>${esc(t("chpw"))}</h2><form class="stack" novalidate data-form="chpw"><div class="field"><label>${esc(t("cur_pw"))}</label><input class="input" type="password" name="current" required autocomplete="current-password" dir="ltr" autofocus></div>${pwField("next", "new_pw", "new-password")}<div class="err" id="cpErr"></div><div class="acts"><button type="button" class="btn" data-act="sheet-x">${esc(t("cancel"))}</button><button class="btn pri" type="submit">${esc(t("save"))}</button></div></form>`,
  );
}
async function doChpw(f) {
  const fd = new FormData(f),
    btn = $("button[type=submit]", f);
  btn.disabled = true;
  const r = await req("POST", "/api/auth/password", { current: fd.get("current"), next: fd.get("next") });
  btn.disabled = false;
  if (!r.ok) {
    $("#cpErr").textContent = etext(r);
    return;
  }
  closeSheet();
  toast(t("pw_changed"));
}
function handleLinks() {
  const q = new URLSearchParams(location.search),
    rs = q.get("reset"),
    vf = q.get("verify");
  if (!rs && !vf) return;
  history.replaceState(null, "", location.pathname + location.hash);
  if (rs) resetSheet(rs);
  else
    req("POST", "/api/auth/verify", { token: vf }).then((r) => {
      if (r.ok) {
        if (sy.user) {
          sy.user.verified = true;
          sySave();
          paintAvatar();
        }
        toast(t("verified_ok"));
        if (ui.page === "settings") render();
      } else toast(t("e_bad_token"));
    });
}
