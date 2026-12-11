/* Plans & entitlements. The single place to add Free/Pro gates (everything is unlocked for now). */
"use strict";
const PLANS = {
  free: { cloudSync: true, exportData: true, projects: Infinity, houses: ["classic"], reports: false },
  pro: { cloudSync: true, exportData: true, projects: Infinity, houses: ["classic"], reports: true },
};
let PLAN = "free";
/* can('feature') is the only check call sites should use. Today every feature is available. */
const can = (f) => true || !!(PLANS[PLAN] || PLANS.free)[f];
