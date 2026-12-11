/* Settings page. */
"use strict";
function syLabel() {
  return sy.user ? { ok: t("sy_ok"), busy: t("sy_busy"), err: t("sy_err") }[ui.sync] || t("sy_ok") : t("sy_off");
}
function renderSettings() {
  const el = pageEl("settings"),
    sd = S.settings,
    u = sy.user,
    showApi = CLOUD && (location.protocol === "file:" || DEV || !!lsGet(APIK));
  const sw = (k, l) =>
    `<div class="setrow"><div><b>${esc(t(l))}</b></div><label class="switch"><input type="checkbox" data-bind="${k}" ${sd[k] ? "checked" : ""}><span></span></label></div>`;
  el.innerHTML = `<div class="pagehead"><div><h1>${esc(t("settings"))}</h1></div><button class="iconbtn" data-act="closesettings" aria-label="${esc(t("close"))}">${ic("close")}</button></div>
  <div class="stack"><div class="card"><div class="acct"><div class="avatar ${u ? "" : "guest"}">${u || S.name ? esc(avatarLetter()) : ic("user")}</div><div style="flex:1;min-width:0"><b>${esc(u ? u.name || u.email : S.name || t("guest"))}</b><small>${u ? esc(u.email) : ""}</small><div class="sync ${ui.sync === "busy" ? "busy" : ui.sync === "err" ? "err" : u ? "ok" : ""}" id="syLbl" style="margin-top:4px">${esc(syLabel())}</div>${u ? `<div class="sync ${u.verified ? "ok" : ""}" style="margin-top:2px">${esc(u.verified ? t("verified") : t("unverified"))}</div>` : ""}</div></div>
    <div class="row wrap" style="margin-top:16px">${u ? `<button class="btn sm" data-act="syncnow">${esc(t("sync_now"))}</button>${u.verified ? "" : `<button class="btn sm" data-act="resendv">${esc(t("resend"))}</button>`}<button class="btn sm" data-act="chpw">${esc(t("chpw"))}</button><button class="btn sm" data-act="signout">${esc(t("signout"))}</button>` : `<button class="btn pri sm" data-act="account">${esc(t("signin"))}</button>`}</div></div>
  <div class="card setgrp"><div class="setrow"><div><b>${esc(t("lang"))}</b></div><div class="seg"><button class="${S.lang === "ar" ? "on" : ""}" data-act="setlang" data-v="ar">العربية</button><button class="${S.lang === "en" ? "on" : ""}" data-act="setlang" data-v="en">English</button></div></div>
    <div class="setrow"><div><b>${esc(t("name"))}</b></div><div class="ctl"><input class="input" data-bind="name" maxlength="40" value="${esc(S.name)}" placeholder="${esc(t("name_ph"))}"></div></div>
    <div class="setrow"><div><b>${esc(t("daily_goal"))}</b></div><div class="ctl"><select class="select" data-bind="goal">${GOALS.map((g) => `<option value="${g}" ${g === S.goalMin ? "selected" : ""}>${esc(fmtW(g * 60))}</option>`).join("")}</select></div></div></div>
  <div class="card setgrp"><div class="eyebrow" style="margin-bottom:6px">${esc(t("alerts"))}</div>${sw("chime", "a_chime")}${sw("vib", "a_vib")}${sw("notify", "a_notify")}</div>
  <div class="card setgrp"><div class="eyebrow" style="margin-bottom:6px">${esc(t("contact_t"))}</div><p class="muted" style="margin:0 0 12px">${esc(t("contact_s"))}</p><div class="row wrap"><a class="btn sm" href="mailto:ahmed.atallah.ib@gmail.com" dir="ltr">${esc(t("c_mail"))}</a><a class="btn sm" href="https://wa.me/201221338462" target="_blank" rel="noopener" dir="ltr">${esc(t("c_wa"))}</a></div></div>
  <div class="card setgrp" id="instRow" ${ui.install || /iphone|ipad/i.test(navigator.userAgent) ? "" : "hidden"}><div class="setrow"><div><b>${esc(t("install"))}</b><small>${esc(ui.install ? t("install_s") : t("ios_hint"))}</small></div>${ui.install ? `<button class="btn pri sm" data-act="install">${esc(t("install"))}</button>` : ""}</div></div>
  <div class="card setgrp"><div class="eyebrow" style="margin-bottom:6px">${esc(t("data"))}</div><div class="row wrap"><button class="btn sm" data-act="export">${ic("down", "sm")} ${esc(t("export"))}</button><button class="btn sm" data-act="csv">${esc(t("csv"))}</button><button class="btn sm" data-act="import">${esc(t("import"))}</button><button class="btn sm danger" data-act="reset">${ic("trash", "sm")} ${esc(t("reset"))}</button>${u ? `<button class="btn sm danger" data-act="delacct">${esc(t("del_acct"))}</button>` : ""}</div>
    ${showApi ? `<div class="field" style="margin-top:16px"><label>${esc(t("server"))}</label><input class="input" data-bind="api" placeholder="http://localhost:8787" value="${esc(lsGet(APIK) || "")}" dir="ltr"></div>` : ""}</div></div><footer class="foot"><p><b>ALTOMOOH</b><span>Build Your Life, One Focused Step at a Time.</span></p><p><span>© 2026 ALTOMOOH. All Rights Reserved.</span><span>Owned &amp; Developed by Ahmed Atallah</span></p></footer>`;
}
