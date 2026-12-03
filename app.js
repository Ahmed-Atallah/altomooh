(function() {
    "use strict";

    // =========================================================================
    // 1. VECTOR ICON SYSTEM
    // =========================================================================
    const ICONS = {
      logo: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>`,
      play: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
      pause: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>`,
      check: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
      plus: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
      x: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
      sun: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/></svg>`,
      moon: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
      shield: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
      maximize: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>`,
      download: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
      headphones: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`,
      lock: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
      sparkles: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>`,
      door: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/><path d="M14 12v.01"/></svg>`,
      trash: `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/></svg>`
    };

    // =========================================================================
    // 2. ISOMETRIC BRICK-BY-BRICK VILLA ENGINE + INTERIOR SANCTUARY SVG
    // =========================================================================
    function iso(gx, gy, gz) {
      const ox = 360, oy = 310;
      return [
        Math.round((ox + (gx - gz) * 18) * 10) / 10,
        Math.round((oy + (gx + gz) * 9.5 - gy * 12) * 10) / 10
      ];
    }

    function buildVillaBlueprint() {
      const slots = [];
      let idx = 0;
      for (let x = -5; x <= 0; x++) slots.push({ id: idx++, gx: x, gy: 0, gz: 3, axis: "x" });
      for (let z = 2; z >= -3; z--) slots.push({ id: idx++, gx: 0, gy: 0, gz: z, axis: "z" });
      for (let y = 1; y <= 4; y++) {
        for (let x = -5; x <= 0; x++) {
          if ((y === 2 || y === 3) && (x === -3 || x === -2)) continue;
          slots.push({ id: idx++, gx: x, gy: y, gz: 3, axis: "x" });
        }
      }
      for (let y = 1; y <= 4; y++) {
        for (let z = 2; z >= -3; z--) {
          if (y <= 3 && z === 0) continue;
          slots.push({ id: idx++, gx: 0, gy: y, gz: z, axis: "z" });
        }
      }
      for (let x = -5; x <= 0; x++) slots.push({ id: idx++, gx: x, gy: 5, gz: 3, axis: "x" });
      for (let z = 2; z >= -3; z--) slots.push({ id: idx++, gx: 0, gy: 5, gz: z, axis: "z" });
      for (let y = 6; y <= 8; y++) {
        for (let x = -4; x <= 0; x++) {
          if (y === 7 && (x === -3 || x === -2)) continue;
          slots.push({ id: idx++, gx: x, gy: y, gz: 2, axis: "x" });
        }
        for (let z = 1; z >= -2; z--) {
          if (y === 7 && z === 0) continue;
          slots.push({ id: idx++, gx: 0, gy: y, gz: z, axis: "z" });
        }
      }
      for (let x = -4; x <= 0; x++) slots.push({ id: idx++, gx: x, gy: 9, gz: 2, axis: "x" });
      for (let z = 1; z >= -2; z--) slots.push({ id: idx++, gx: 0, gy: 9, gz: z, axis: "z" });
      return slots;
    }

    const VILLA_SLOTS = buildVillaBlueprint();

    const BRICK_TIERS = [
      { key: "silver", labelAr: "فضية", labelEn: "Silver", min: 5, max: 15, top: "#E2E8F0", left: "#94A3B8", right: "#64748B" },
      { key: "gold", labelAr: "ذهبية", labelEn: "Gold", min: 16, max: 35, top: "#FCD34D", left: "#E8834A", right: "#B45309" },
      { key: "emerald", labelAr: "زمردية", labelEn: "Emerald", min: 36, max: 60, top: "#6EE7B7", left: "#10B981", right: "#047857" },
      { key: "diamond", labelAr: "ماسية", labelEn: "Diamond", min: 61, max: 90, top: "#7DD3FC", left: "#0EA5E9", right: "#0369A1" },
      { key: "legendary", labelAr: "أسطورية", labelEn: "Legendary", min: 91, max: Infinity, top: "#E9D5FF", left: "#A855F7", right: "#6B21A8" }
    ];

    const SKY_MODES = {
      night: { top: "#060811", bot: "#111827", accent: "#E8834A", labelAr: "ليلي", labelEn: "Night" },
      sunset: { top: "#1F122B", bot: "#5C2A2E", accent: "#F59E0B", labelAr: "غروب", labelEn: "Sunset" },
      day: { top: "#0E294B", bot: "#1D4E7A", accent: "#38BDF8", labelAr: "نهار", labelEn: "Day" }
    };

    function renderIsometricBrick(slot, brickData, isNext, isNewAnim) {
      const w = 0.94, h = 0.92, d = 0.45;
      const dx = slot.axis === "x" ? w : d, dz = slot.axis === "z" ? w : d;
      const p000 = iso(slot.gx, slot.gy, slot.gz), p100 = iso(slot.gx + dx, slot.gy, slot.gz);
      const p101 = iso(slot.gx + dx, slot.gy, slot.gz + dz), p001 = iso(slot.gx, slot.gy, slot.gz + dz);
      const p010 = iso(slot.gx, slot.gy + h, slot.gz), p110 = iso(slot.gx + dx, slot.gy + h, slot.gz);
      const p111 = iso(slot.gx + dx, slot.gy + h, slot.gz + dz), p011 = iso(slot.gx, slot.gy + h, slot.gz + dz);

      const topPoly = `${p010[0]},${p010[1]} ${p110[0]},${p110[1]} ${p111[0]},${p111[1]} ${p011[0]},${p011[1]}`;
      const leftPoly = `${p011[0]},${p011[1]} ${p111[0]},${p111[1]} ${p101[0]},${p101[1]} ${p001[0]},${p001[1]}`;
      const rightPoly = `${p111[0]},${p111[1]} ${p110[0]},${p110[1]} ${p100[0]},${p100[1]} ${p101[0]},${p101[1]}`;

      if (!brickData) {
        const stroke = isNext ? "#E8834A" : "rgba(255,255,255,0.09)";
        return `
          <g class="${isNext ? "slot-next" : ""}">
            <polygon points="${topPoly}" fill="${isNext ? "rgba(232,131,74,0.14)" : "none"}" stroke="${stroke}" stroke-width="${isNext ? "1.4" : "0.75"}" stroke-dasharray="${isNext ? "none" : "2 2"}"/>
            <polygon points="${leftPoly}" fill="none" stroke="${stroke}" stroke-width="${isNext ? "1.4" : "0.75"}" stroke-dasharray="${isNext ? "none" : "2 2"}"/>
            <polygon points="${rightPoly}" fill="none" stroke="${stroke}" stroke-width="${isNext ? "1.4" : "0.75"}" stroke-dasharray="${isNext ? "none" : "2 2"}"/>
          </g>
        `;
      }

      const isCracked = brickData.status === "cracked";
      const tier = isCracked
        ? { top: "#FDA4AF", left: "#FB7185", right: "#9F1239" }
        : (BRICK_TIERS.find(t => t.key === brickData.tier) || BRICK_TIERS[0]);

      return `
        <g data-action="open-brick" data-val="${brickData.id}" class="${isNewAnim ? "brick-drop" : ""}" style="cursor:pointer;">
          <title>${esc(brickData.title)}</title>
          <polygon points="${topPoly}" fill="${tier.top}" stroke="rgba(0,0,0,0.22)" stroke-width="0.6"/>
          <polygon points="${leftPoly}" fill="${tier.left}" stroke="rgba(0,0,0,0.22)" stroke-width="0.6"/>
          <polygon points="${rightPoly}" fill="${tier.right}" stroke="rgba(0,0,0,0.22)" stroke-width="0.6"/>
          ${isCracked ? `<line x1="${p011[0]+4}" y1="${p011[1]+2}" x2="${p101[0]-3}" y2="${p101[1]-2}" stroke="#4C0519" stroke-width="1.3"/>` : ""}
        </g>
      `;
    }

    function renderVillaSVG(bricksList, isRunning, previewCountOverride = null) {
      const count = previewCountOverride !== null ? previewCountOverride : bricksList.length;
      const activeBricks = previewCountOverride !== null
        ? Array.from({ length: count }, (_, i) => ({ id: "demo-" + i, title: "Session #" + (i + 1), tier: BRICK_TIERS[i % 4].key, status: "completed" }))
        : bricksList;

      const sky = SKY_MODES[state.skyMode] || SKY_MODES.night;
      const hasGroundWindows = count >= 24, hasDoor = count >= 34, hasUpperGlass = count >= 56, hasPoolAndTrees = count >= 66;
      const winGlow = isRunning ? "#FCD34D" : "#38BDF8";

      const indexedSlots = VILLA_SLOTS.map((slot, i) => ({ slot, idx: i }))
        .sort((a, b) => (a.slot.gy - b.slot.gy) || ((a.slot.gx + a.slot.gz) - (b.slot.gx + b.slot.gz)));

      const bricksMarkup = indexedSlots.map(({ slot, idx }) => {
        const brick = idx < activeBricks.length ? activeBricks[idx] : null;
        return renderIsometricBrick(slot, brick, idx === activeBricks.length, idx === activeBricks.length - 1 && previewCountOverride === null);
      }).join("");

      const g1 = iso(-7, 0, -5), g2 = iso(3, 0, -5), g3 = iso(3, 0, 5.5), g4 = iso(-7, 0, 5.5);
      const p1 = iso(1.2, 0.1, 0.2), p2 = iso(2.6, 0.1, 0.2), p3 = iso(2.6, 0.1, 4.2), p4 = iso(1.2, 0.1, 4.2);

      return `
        <svg viewBox="80 40 560 360" class="w-full h-auto max-h-[400px] select-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="villaSkyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${sky.top}"/>
              <stop offset="100%" stop-color="${sky.bot}"/>
            </linearGradient>
            <linearGradient id="glassPane" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${isRunning ? "rgba(253,224,71,0.75)" : "rgba(125,211,252,0.38)"}"/>
              <stop offset="100%" stop-color="${isRunning ? "rgba(232,131,74,0.35)" : "rgba(14,116,144,0.18)"}"/>
            </linearGradient>
          </defs>
          <rect x="80" y="40" width="560" height="360" rx="18" fill="url(#villaSkyGrad)"/>
          <circle cx="565" cy="92" r="22" fill="${state.skyMode === "day" ? "#FDE047" : "#F5E6C8"}" opacity="0.85"/>
          <ellipse cx="360" cy="270" rx="220" ry="65" fill="${isRunning ? "rgba(232,131,74,0.13)" : "rgba(56,189,248,0.06)"}"/>
          <polygon points="${g1[0]},${g1[1]} ${g2[0]},${g2[1]} ${g3[0]},${g3[1]} ${g4[0]},${g4[1]}" fill="#131722" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
          ${hasPoolAndTrees ? `
            <polygon points="${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]} ${p4[0]},${p4[1]}" fill="rgba(56,189,248,0.38)" stroke="#7DD3FC" stroke-width="1"/>
            <g>
              <line x1="${iso(-6,0.2,4.4)[0]}" y1="${iso(-6,0.2,4.4)[1]}" x2="${iso(-6,1.6,4.4)[0]}" y2="${iso(-6,1.6,4.4)[1]}" stroke="#78350F" stroke-width="3"/>
              <circle cx="${iso(-6,2.2,4.4)[0]}" cy="${iso(-6,2.2,4.4)[1]}" r="14" fill="#1E5631"/>
              <circle cx="${iso(-6,2.6,4.4)[0]-4}" cy="${iso(-6,2.6,4.4)[1]}" r="10" fill="#2E7D32"/>
            </g>
          ` : ""}
          ${hasGroundWindows ? `<polygon points="${iso(-3,2,3.1)[0]},${iso(-3,2,3.1)[1]} ${iso(-1,2,3.1)[0]},${iso(-1,2,3.1)[1]} ${iso(-1,4,3.1)[0]},${iso(-1,4,3.1)[1]} ${iso(-3,4,3.1)[0]},${iso(-3,4,3.1)[1]}" fill="url(#glassPane)" stroke="${winGlow}" stroke-width="1"/>` : ""}
          ${hasDoor ? `<polygon points="${iso(0.1,1,0)[0]},${iso(0.1,1,0)[1]} ${iso(0.1,1,1)[0]},${iso(0.1,1,1)[1]} ${iso(0.1,4,1)[0]},${iso(0.1,4,1)[1]} ${iso(0.1,4,0)[0]},${iso(0.1,4,0)[1]}" fill="#92400E" stroke="#FDE68A" stroke-width="0.9"/>` : ""}
          ${hasUpperGlass ? `<polygon points="${iso(-3,7,2.1)[0]},${iso(-3,7,2.1)[1]} ${iso(-1,7,2.1)[0]},${iso(-1,7,2.1)[1]} ${iso(-1,8,2.1)[0]},${iso(-1,8,2.1)[1]} ${iso(-3,8,2.1)[0]},${iso(-3,8,2.1)[1]}" fill="url(#glassPane)" stroke="${winGlow}" stroke-width="1"/>` : ""}
          ${bricksMarkup}
          <text x="104" y="68" fill="#A1A1AA" font-family="JetBrains Mono, monospace" font-size="10">VILLA PROGRESS: ${count} / ${VILLA_SLOTS.length} BRICKS</text>
          <text x="104" y="83" fill="${isRunning ? "#E8834A" : "#34D399"}" font-family="JetBrains Mono, monospace" font-size="10">${isRunning ? "● ACTIVE_CONSTRUCTION" : "✓ ARCHITECTURAL_BLUEPRINT"}</text>
        </svg>
      `;
    }

    // Pure Architectural Vector Interior Room (No emojis!)
    function renderInteriorRoomSVG(bricksCount) {
      const hasLamp = bricksCount >= 3;
      const hasShelf = bricksCount >= 10;
      const hasPlant = bricksCount >= 18;
      const hasSofa = bricksCount >= 30;
      const lampOn = state.roomLampOn;

      return `
        <svg viewBox="0 0 520 290" class="w-full h-auto rounded-2xl select-none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="roomLampLight" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stop-color="rgba(232,131,74,0.35)"/>
              <stop offset="100%" stop-color="rgba(232,131,74,0)"/>
            </radialGradient>
          </defs>
          <rect width="520" height="290" fill="${lampOn ? "#121622" : "#080A0F"}"/>
          <polygon points="0,0 520,0 520,175 0,175" fill="${lampOn ? "#171C2B" : "#0B0D14"}"/>
          <polygon points="0,175 520,175 520,290 0,290" fill="${lampOn ? "#1E222E" : "#0E1017"}"/>
          <!-- Panoramic Window -->
          <rect x="300" y="34" width="160" height="112" rx="4" fill="#070A12" stroke="#334155" stroke-width="2.5"/>
          <line x1="380" y1="34" x2="380" y2="146" stroke="#334155" stroke-width="1.5"/>
          <circle cx="430" cy="60" r="9" fill="#FDE68A" opacity="0.8"/>
          <!-- Minimalist Architect Desk -->
          <rect x="135" y="155" width="120" height="10" rx="2" fill="#92400E"/>
          <rect x="145" y="165" width="7" height="45" fill="#451A03"/>
          <rect x="238" y="165" width="7" height="45" fill="#451A03"/>
          <!-- Laptop Silhouette -->
          <polygon points="182,155 215,155 220,136 187,136" fill="#334155" stroke="#64748B" stroke-width="1"/>
          ${hasLamp ? `
            <!-- Architectural Floor Lamp -->
            <line x1="115" y1="100" x2="115" y2="210" stroke="#71717A" stroke-width="2.5"/>
            <polygon points="100,100 130,100 124,84 106,84" fill="${lampOn ? "#FCD34D" : "#475569"}"/>
          ` : ""}
          ${hasShelf ? `
            <!-- Wall Bookshelf -->
            <rect x="42" y="45" width="52" height="115" fill="#1E293B" stroke="#334155" stroke-width="1.5"/>
            <line x1="42" y1="82" x2="94" y2="82" stroke="#475569" stroke-width="1.5"/>
            <line x1="42" y1="120" x2="94" y2="120" stroke="#475569" stroke-width="1.5"/>
          ` : ""}
          ${hasPlant ? `
            <!-- Minimalist Planter -->
            <rect x="268" y="182" width="18" height="22" rx="2" fill="#78350F"/>
            <circle cx="277" cy="172" r="12" fill="#15803D"/>
          ` : ""}
          ${hasSofa ? `
            <!-- Modern Lounge Sofa -->
            <rect x="330" y="180" width="120" height="36" rx="6" fill="#334155" stroke="#475569" stroke-width="1.2"/>
            <rect x="330" y="166" width="120" height="18" rx="4" fill="#1E293B"/>
          ` : ""}
          ${lampOn ? `<circle cx="150" cy="140" r="150" fill="url(#roomLampLight)" pointer-events="none"/>` : ""}
          <text x="20" y="274" fill="#71717A" font-family="JetBrains Mono, monospace" font-size="10">INTERIOR SANCTUARY • UNLOCKED BY BRICKS</text>
        </svg>
      `;
    }

    // =========================================================================
    // 4. STATE, BILLABLE PROJECTS, AUDIO MIXER & CO-WORKING
    // =========================================================================
    const STORAGE_KEY = "ambition_master_v10";
    const INSTAPAY_HANDLE = "ambition.pro@instapay";

    const DEFAULT_PROJECTS = [
      { id: "proj-core", nameAr: "تطوير المنتج الرئيسي", nameEn: "Core Product", client: "Internal", rate: 0, currency: "EGP", color: "#E8834A" },
      { id: "proj-client", nameAr: "تصميم واجهات العميل", nameEn: "Client UI/UX", client: "Acme Studio", rate: 450, currency: "EGP", color: "#34D399" },
      { id: "proj-study", nameAr: "مسار الذكاء الاصطناعي", nameEn: "AI Research", client: "Learning", rate: 0, currency: "EGP", color: "#38BDF8" }
    ];

    const FOCUS_ROOMS = [
      { id: "r-1", nameAr: "قاعة البناء العميق", nameEn: "Deep Builders Hall", online: 46, tagAr: "برمجة وتصميم", tagEn: "Engineering" },
      { id: "r-2", nameAr: "مكتبة الهدوء الليلي", nameEn: "Midnight Sanctuary", online: 31, tagAr: "مذاكرة وأبحاث", tagEn: "Study" },
      { id: "r-3", nameAr: "سباق الإنجاز 50/10", nameEn: "50/10 Sprint", online: 22, tagAr: "عمل مركز", tagEn: "Sprint" }
    ];

    const defaultState = {
      view: "landing",
      appTab: "focus",
      lang: "ar",
      theme: "dark",
      skyMode: "night",
      roomLampOn: true,
      pricingRegion: "egypt",
      heroPreviewBricks: 44,
      zenMode: false,
      user: null,
      proStatus: { active: false, streakFreezes: 2 },
      generatedKeys: ["AMBITION-PRO-2026"],
      instapayQueue: [{ id: "ip-1", user: "karim@studio.eg", ref: "INP-904112", amount: "149 EGP", status: "pending" }],
      joinedRoomId: null,
      projects: DEFAULT_PROJECTS,
      selectedProjectId: "all",
      selectedPresetMins: 25,
      playlist: [
        { id: "q-1", title: "تطوير لوحة التحكم والـ API", projectId: "proj-client", minutes: 45 },
        { id: "q-2", title: "مراجعة الكود والنشر", projectId: "proj-core", minutes: 25 }
      ],
      history: [],
      activeSession: null,
      mixer: { brown: 0, rain: 0, fire: 0 }, // 0..100 independent mix levels
      settings: { strictMode: true, soundEnabled: true, dailyGoalSeconds: 7200 },
      modals: { newSession: false, newProject: false, auth: false, pro: false, admin: false, room: false, legal: null, completion: null, cancelConfirm: false, brickId: null },
      toast: null
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          return { ...defaultState, ...p, mixer: { ...defaultState.mixer, ...(p.mixer || {}) }, settings: { ...defaultState.settings, ...(p.settings || {}) }, proStatus: { ...defaultState.proStatus, ...(p.proStatus || {}) }, modals: { ...defaultState.modals }, toast: null };
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(defaultState));
    }

    let state = loadState();
    let audioCtx = null;
    let mixerNodes = {}; // { brown: {src, gain}, rain: {src, gain}, fire: {src, gain} }
    let chartInstances = {};

    function saveState() {
      try {
        const { modals, toast, ...persist } = state;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(persist));
      } catch (e) {}
    }

    function showToast(msg) {
      state.toast = { msg, id: Date.now() };
      render();
      const tid = state.toast.id;
      setTimeout(() => { if (state.toast && state.toast.id === tid) { state.toast = null; render(); } }, 3200);
    }

    const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const esc = (s) => String(s || "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
    const isPro = () => Boolean(state.proStatus.active || (state.user && state.user.isPro));
    const dateKey = (ts) => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
    const fmtClock = (sec) => { const s = Math.max(0, Math.round(sec)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60; return h > 0 ? `${h}:${String(m).padStart(2,"0")}:${String(r).padStart(2,"0")}` : `${String(m).padStart(2,"0")}:${String(r).padStart(2,"0")}`; };
    const fmtDur = (sec, lang) => { const s = Math.max(0, Math.round(sec)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60); return lang === "ar" ? (h > 0 ? `${h} س ${m} د` : `${m} د`) : (h > 0 ? `${h}h ${m}m` : `${m}m`); };
    const getElapsedMs = (sess) => sess ? Math.max(0, (sess.pausedAt || Date.now()) - sess.startAt - (sess.totalPausedMs || 0)) : 0;
    const getRemainingSec = (sess) => sess ? (sess.plannedDuration * 1000 - getElapsedMs(sess)) / 1000 : 0;
    const getTier = (sec) => BRICK_TIERS.find(t => Math.round(sec / 60) >= t.min && Math.round(sec / 60) <= t.max) || BRICK_TIERS[0];

    function ensureAudio() {
      if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC(); }
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    }

    function updateMixerChannel(channel, level) {
      state.mixer[channel] = clamp(Number(level), 0, 100);
      const ctx = ensureAudio();
      if (!ctx) { saveState(); render(); return; }

      if (state.mixer[channel] === 0) {
        if (mixerNodes[channel]) {
          try { mixerNodes[channel].src.stop(); mixerNodes[channel].src.disconnect(); } catch (e) {}
          delete mixerNodes[channel];
        }
        saveState(); render(); return;
      }

      if (!mixerNodes[channel]) {
        try {
          const bufLen = ctx.sampleRate * 3, buf = ctx.createBuffer(1, bufLen, ctx.sampleRate), data = buf.getChannelData(0);
          let last = 0, b0=0, b1=0, b2=0;
          for (let i = 0; i < bufLen; i++) {
            const w = Math.random() * 2 - 1;
            if (channel === "brown") { last = (last + 0.02 * w) / 1.02; data[i] = last * 2.5; }
            else if (channel === "fire") { last = (last + 0.02 * w) / 1.02; data[i] = last * (Math.random() > 0.996 ? 3.0 : 1.3); }
            else { b0 = 0.99765*b0 + w*0.099; b1 = 0.963*b1 + w*0.296; b2 = 0.57*b2 + w*1.052; data[i] = (b0+b1+b2+w*0.18)*0.12; }
          }
          const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
          const filter = ctx.createBiquadFilter();
          filter.type = channel === "rain" ? "bandpass" : "lowpass";
          filter.frequency.value = channel === "rain" ? 880 : channel === "fire" ? 420 : 320;
          const gain = ctx.createGain();
          gain.gain.value = (state.mixer[channel] / 100) * 0.28;
          src.connect(filter).connect(gain).connect(ctx.destination);
          src.start();
          mixerNodes[channel] = { src, gain };
        } catch (e) {}
      } else {
        mixerNodes[channel].gain.gain.value = (state.mixer[channel] / 100) * 0.28;
      }
      saveState(); render();
    }

    function playChime() {
      if (!state.settings.soundEnabled) return;
      const ctx = ensureAudio(); if (!ctx) return;
      try {
        [523.25, 659.25, 783.99].forEach((f, i) => {
          const osc = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * 0.12;
          osc.type = "sine"; osc.frequency.value = f;
          g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.16, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
          osc.connect(g).connect(ctx.destination); osc.start(t); osc.stop(t + 0.52);
        });
      } catch (e) {}
    }

    function computeStats() {
      const completed = state.history.filter(h => h.status === "completed");
      const cracked = state.history.filter(h => h.status === "cracked");
      const villaBricks = state.history.filter(h => (h.status === "completed" && h.tier) || h.status === "cracked").slice().reverse();
      const todayKey = dateKey(Date.now());
      const todaySec = completed.filter(h => dateKey(h.completedAt) === todayKey).reduce((s, h) => s + h.actualDuration, 0);
      const totalSec = completed.reduce((s, h) => s + h.actualDuration, 0);
      const totalAttempts = completed.length + cracked.length;
      const deepWorkScore = totalAttempts > 0 ? Math.round((completed.length / totalAttempts) * 100) : 100;

      let totalBillable = 0;
      const byDay = {}, byHour = new Array(24).fill(0);
      completed.forEach(h => {
        const k = dateKey(h.completedAt); byDay[k] = (byDay[k] || 0) + h.actualDuration;
        byHour[new Date(h.startAt || h.completedAt).getHours()] += h.actualDuration;
        const proj = state.projects.find(p => p.id === h.projectId);
        if (proj && proj.rate > 0) totalBillable += (h.actualDuration / 3600) * proj.rate;
      });
      let peakHour = 9, maxHrVal = 0;
      byHour.forEach((v, i) => { if (v > maxHrVal) { maxHrVal = v; peakHour = i; } });
      let streak = 0; const goal = state.settings.dailyGoalSeconds;
      const d = new Date(); d.setHours(0, 0, 0, 0);
      for (let i = 0; i < 365; i++) {
        const k = dateKey(d.getTime()); const met = goal > 0 && (byDay[k] || 0) >= goal;
        if (i === 0 && !met) { d.setDate(d.getDate() - 1); continue; }
        if (met) { streak++; d.setDate(d.getDate() - 1); } else break;
      }
      return { completed, cracked, villaBricks, todaySec, totalSec, totalBillable, deepWorkScore, byDay, byHour, peakHour, streak };
    }

    function exportTimesheetCSV() {
      if (!isPro()) { state.modals.pro = true; showToast(state.lang === "ar" ? "تصدير فواتير العملاء CSV متاح في باقة Pro" : "Billable CSV Export requires Pro"); render(); return; }
      const rows = [["Date", "Project", "Client", "Task", "Minutes", "Hourly_Rate", "Billable_Amount", "Status", "Notes"]];
      state.history.forEach(h => {
        const p = state.projects.find(x => x.id === h.projectId) || { nameEn: "General", client: "-", rate: 0 };
        const amt = ((h.actualDuration / 3600) * (p.rate || 0)).toFixed(2);
        rows.push([new Date(h.completedAt).toISOString().slice(0, 10), `"${p.nameEn}"`, `"${p.client}"`, `"${(h.title || "").replace(/"/g, '""')}"`, Math.round(h.actualDuration / 60), p.rate || 0, amt, h.status, `"${(h.note || "").replace(/"/g, '""')}"`]);
      });
      const csv = "\uFEFF" + rows.map(r => r.join(",")).join("\n");
      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
      const a = document.createElement("a"); a.href = url; a.download = `ambition-billable-timesheet-${dateKey(Date.now())}.csv`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
      showToast(state.lang === "ar" ? "تم تصدير تقرير الفوترة CSV" : "Billable Timesheet CSV exported");
    }

    function exportSummaryPNG() {
      const stats = computeStats();
      const canvas = document.createElement("canvas"); canvas.width = 1200; canvas.height = 630;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#05060A"; ctx.fillRect(0, 0, 1200, 630);
      ctx.strokeStyle = "rgba(232,131,74,0.45)"; ctx.lineWidth = 2; ctx.strokeRect(40, 40, 1120, 550);
      ctx.fillStyle = "#E8834A"; ctx.font = "600 22px sans-serif"; ctx.fillText("AMBITION • VILLA & PRODUCTIVITY REPORT", 80, 105);
      ctx.fillStyle = "#FAFAFA"; ctx.font = "bold 48px sans-serif"; ctx.fillText((state.user && state.user.name) || "Ambition Builder", 80, 175);
      ctx.fillStyle = "#A1A1AA"; ctx.font = "500 24px sans-serif"; ctx.fillText(`Villa Progress: ${stats.villaBricks.length} / ${VILLA_SLOTS.length} Bricks Laid`, 80, 220);
      [
        { k: "TOTAL FOCUS", v: fmtDur(stats.totalSec, "en") },
        { k: "DEEP WORK SCORE", v: `${stats.deepWorkScore}%` },
        { k: "VILLA BRICKS", v: `${stats.villaBricks.length}/${VILLA_SLOTS.length}` },
        { k: "BILLABLE VALUE", v: `${Math.round(stats.totalBillable)} EGP` }
      ].forEach((item, idx) => {
        const x = 80 + idx * 265;
        ctx.fillStyle = "#0C0E15"; ctx.fillRect(x, 290, 240, 160);
        ctx.strokeStyle = "rgba(255,255,255,0.1)"; ctx.strokeRect(x, 290, 240, 160);
        ctx.fillStyle = "#71717A"; ctx.font = "600 16px monospace"; ctx.fillText(item.k, x + 22, 335);
        ctx.fillStyle = "#FAFAFA"; ctx.font = "bold 32px monospace"; ctx.fillText(item.v, x + 22, 402);
      });
      const a = document.createElement("a"); a.href = canvas.toDataURL("image/png"); a.download = `ambition-villa-${dateKey(Date.now())}.png`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      showToast(state.lang === "ar" ? "تم تحميل بطاقة التقرير PNG" : "Summary PNG downloaded");
    }

    function startSession({ title, projectId, seconds }) {
      if (state.activeSession) { showToast(state.lang === "ar" ? "توجد جلسة نشطة بالفعل" : "Session already active"); return; }
      state.activeSession = {
        id: uid(), title: title.trim() || (state.lang === "ar" ? "جلسة تركيز عميق" : "Deep Focus Session"),
        projectId: projectId || "proj-core", plannedDuration: seconds, strictMode: state.settings.strictMode,
        startAt: Date.now(), pausedAt: null, totalPausedMs: 0
      };
      state.view = "app"; state.appTab = "focus"; state.modals.newSession = false; saveState(); render();
    }

    function completeSession(note = "") {
      if (!state.activeSession) return;
      const s = state.activeSession, actual = Math.max(1, Math.round(getElapsedMs(s) / 1000)), tier = getTier(actual);
      const entry = { id: s.id, title: s.title, projectId: s.projectId, plannedDuration: s.plannedDuration, actualDuration: actual, startAt: s.startAt, completedAt: Date.now(), status: "completed", tier: tier.key, note };
      state.history.unshift(entry); state.activeSession = null; state.zenMode = false; state.modals.completion = entry;
      playChime(); saveState(); render();
    }

    function cancelSessionConfirmed() {
      if (!state.activeSession) return;
      const s = state.activeSession, actual = Math.round(getElapsedMs(s) / 1000), isCracked = s.strictMode && actual >= 30;
      state.history.unshift({ id: s.id, title: s.title, projectId: s.projectId, plannedDuration: s.plannedDuration, actualDuration: actual, startAt: s.startAt, completedAt: Date.now(), status: isCracked ? "cracked" : "cancelled", tier: null, note: "" });
      state.activeSession = null; state.zenMode = false; state.modals.cancelConfirm = false; saveState(); render();
    }

    function destroyCharts() { Object.values(chartInstances).forEach(c => { try { c.destroy(); } catch (e) {} }); chartInstances = {}; }
    function mountCharts(stats) {
      destroyCharts();
      if (typeof Chart === "undefined") return;
      const isDark = state.theme === "dark", grid = isDark ? "rgba(255,255,255,0.06)" : "rgba(9,9,11,0.06)", tick = isDark ? "#A1A1AA" : "#52525B";
      const tEl = document.getElementById("chart-weekly");
      if (tEl) {
        const labels = [], data = [], now = Date.now();
        for (let i = 6; i >= 0; i--) {
          const ts = now - i * 86400000;
          labels.push(new Date(ts).toLocaleDateString(state.lang === "ar" ? "ar-EG" : "en-US", { weekday: "short" }));
          data.push(Math.round((stats.byDay[dateKey(ts)] || 0) / 60));
        }
        chartInstances.w = new Chart(tEl, {
          type: "line",
          data: { labels, datasets: [{ data, borderColor: "#E8834A", backgroundColor: "rgba(232,131,74,0.16)", fill: true, tension: 0.4, borderWidth: 2.5, pointRadius: 3.5 }] },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { color: grid }, ticks: { color: tick } }, y: { beginAtZero: true, grid: { color: grid }, ticks: { color: tick } } } }
        });
      }
      const pEl = document.getElementById("chart-peak");
      if (pEl) {
        const blocks = ["00h", "03h", "06h", "09h", "12h", "15h", "18h", "21h"];
        const vals = blocks.map((_, bi) => Math.round((stats.byHour[bi*3] + stats.byHour[bi*3+1] + stats.byHour[bi*3+2]) / 60));
        chartInstances.p = new Chart(pEl, {
          type: "bar",
          data: { labels: blocks, datasets: [{ data: vals, backgroundColor: "rgba(56,189,248,0.65)", borderRadius: 6 }] },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: tick } }, y: { beginAtZero: true, grid: { color: grid }, ticks: { color: tick } } } }
        });
      }
    }

    function renderLanding() {
      const ar = state.lang === "ar", egypt = state.pricingRegion === "egypt";
      return `
        <div class="hero-mesh min-h-screen">
          <div class="sticky top-4 z-40 px-4">
            <nav class="glass-nav max-w-5xl mx-auto rounded-full px-4 py-2.5 flex items-center justify-between shadow-2xl">
              <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background:linear-gradient(135deg,#F0945D,#D9682E)">${ICONS.logo}</div>
                <span class="font-display font-bold text-base tracking-tight">${ar ? "الطموح" : "Ambition"}</span>
              </div>
              <div class="hidden md:flex items-center gap-6 text-xs font-medium" style="color:var(--muted)">
                <a href="#villa-demo" class="hover:text-white transition">${ar ? "تشييد الفيلا" : "Live Villa"}</a>
                <a href="#bento" class="hover:text-white transition">${ar ? "المميزات" : "Features"}</a>
                <a href="#pricing" class="hover:text-white transition">${ar ? "الأسعار" : "Pricing"}</a>
              </div>
              <div class="flex items-center gap-2">
                <button data-action="toggle-lang" class="btn-pill px-3 py-1.5 text-xs">${ar ? "EN" : "عربي"}</button>
                <button data-action="toggle-theme" class="btn-pill p-2">${state.theme === "dark" ? ICONS.sun : ICONS.moon}</button>
                <button data-action="open-auth" class="hidden sm:inline-flex btn-pill px-3.5 py-1.5 text-xs">${state.user ? esc(state.user.name) : (ar ? "دخول" : "Sign In")}</button>
                <button data-action="go-app" class="btn-cta px-4 py-1.5 text-xs">${ar ? "ابدأ البناء" : "Launch App"}</button>
              </div>
            </nav>
          </div>

          <section id="villa-demo" class="max-w-5xl mx-auto px-5 pt-14 pb-12 text-center">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6 border" style="border-color:var(--border-hi); background:var(--surface); color:var(--accent)">
              <span class="w-1.5 h-1.5 rounded-full" style="background:var(--accent)"></span>
              <span>${ar ? "كل جلسة تركيز تضع طوبة حقيقية في جدار فيلتك" : "Every focus session lays a brick into your villa walls"}</span>
            </div>

            <h1 class="font-display font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.1] max-w-4xl mx-auto mb-5">
              ${ar ? "ابنِ فيلتك <span style='color:var(--accent)'>طوبة بطوبة</span> وحوّل وقتك لعائد" : "Build your villa <span style='color:var(--accent)'>brick by brick</span> & track output"}
            </h1>

            <p class="text-base sm:text-xl max-w-2xl mx-auto leading-relaxed mb-8" style="color:var(--muted)">
              ${ar ? "لا صور ثابتة — كل مهمة تضع طوبتها مباشرة في جدار الفيلا، مع احتساب الساعات القابلة للفوترة للعملاء ومزيج صوتي طبيعي للتركيز." : "No static pictures — every session places its brick into your villa wall while tracking billable client hours."}
            </p>

            <div class="flex flex-wrap items-center justify-center gap-3.5 mb-12">
              <button data-action="go-app" class="btn-cta px-7 py-3.5 text-sm sm:text-base inline-flex items-center gap-2.5">${ICONS.play} <span>${ar ? "ابدأ بناء فيلتك مجانًا" : "Start Building Free"}</span></button>
              <a href="#pricing" class="btn-pill px-7 py-3.5 text-sm sm:text-base">${ar ? "عرض الباقات" : "View Pricing"}</a>
            </div>

            <div class="bento-card p-4 sm:p-6 shadow-2xl">
              <div class="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b text-xs" style="border-color:var(--border)">
                <div class="flex items-center gap-2">
                  ${Object.entries(SKY_MODES).map(([k, v]) => `
                    <button data-action="set-sky" data-val="${k}" class="btn-pill px-3 py-1 text-[11px] ${state.skyMode === k ? "btn-cta border-0" : ""}">${ar ? v.labelAr : v.labelEn}</button>
                  `).join("")}
                </div>
                <div class="flex items-center gap-2">
                  <button data-action="hero-add-bricks" data-val="-10" class="btn-pill px-3 py-1 text-xs">-10</button>
                  <button data-action="hero-add-bricks" data-val="1" class="btn-cta px-3.5 py-1 text-xs">+1 ${ar ? "طوبة" : "Brick"}</button>
                  <button data-action="hero-add-bricks" data-val="12" class="btn-pill px-3 py-1 text-xs">+12</button>
                </div>
              </div>
              ${renderVillaSVG([], true, state.heroPreviewBricks)}
            </div>
          </section>

          <section id="bento" class="max-w-5xl mx-auto px-5 py-14">
            <div class="grid md:grid-cols-6 gap-5">
              <div class="bento-card md:col-span-3 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style="background:var(--surface-2); color:var(--accent)">${ICONS.sparkles}</div>
                  <h3 class="font-display font-bold text-xl mb-2">${ar ? "حساب ساعات العمل والأرباح للعملاء" : "Billable Client Hours & CSV"}</h3>
                  <p class="text-sm leading-relaxed" style="color:var(--muted)">${ar ? "حدّد سعر الساعة لكل عميل ومشروع؛ التطبيق يحسب مستحقاتك تلقائيًا ويصدر لك ملف CSV جاهز للفوترة." : "Set hourly rates per client project and export ready-to-bill CSV timesheets."}</p>
                </div>
              </div>
              <div class="bento-card md:col-span-3 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style="background:var(--surface-2); color:var(--cyan)">${ICONS.headphones}</div>
                  <h3 class="font-display font-bold text-xl mb-2">${ar ? "مكساج صوتي طبيعي (Sound Mixer)" : "Multi-Layer Acoustic Mixer"}</h3>
                  <p class="text-sm leading-relaxed" style="color:var(--muted)">${ar ? "امزج صوت Brown Noise الدافئ مع المطر الهادئ وطقطقة المدفأة بنسب مخصصة ومريحة للأذن مجانًا." : "Blend warm Brown Noise, Rain, and Fireplace crackle with independent volume sliders."}</p>
                </div>
              </div>
            </div>
          </section>

          <section id="pricing" class="max-w-4xl mx-auto px-5 py-14">
            <div class="text-center mb-10 space-y-3">
              <h2 class="font-display font-bold text-3xl sm:text-4xl">${ar ? "باقات تستحق الاستثمار" : "Pro Value That Pays for Itself"}</h2>
              <div class="inline-flex p-1 rounded-full border mt-2" style="background:var(--surface); border-color:var(--border)">
                <button data-action="set-region" data-val="egypt" class="px-5 py-1.5 rounded-full text-xs font-bold ${egypt ? "btn-cta" : ""}">${ar ? "مصر (EGP)" : "Egypt (EGP)"}</button>
                <button data-action="set-region" data-val="global" class="px-5 py-1.5 rounded-full text-xs font-bold ${!egypt ? "btn-cta" : ""}">${ar ? "عالمي (USD)" : "Global (USD)"}</button>
              </div>
            </div>

            <div class="grid md:grid-cols-2 gap-6">
              <div class="bento-card p-8 flex flex-col justify-between">
                <div>
                  <div class="text-xs font-bold uppercase tracking-wider mb-2" style="color:var(--faint)">${ar ? "المجانية" : "Starter"}</div>
                  <div class="font-mono-num font-bold text-4xl mb-6">${egypt ? "0 ج.م" : "$0"}</div>
                  <ul class="space-y-3 text-sm mb-8" style="color:var(--muted)">
                    <li class="flex items-center gap-2.5">${ICONS.check} ${ar ? "بناء الفيلا طوبة بطوبة + الغرفة الداخلية" : "Brick-by-Brick Villa + Interior"}</li>
                    <li class="flex items-center gap-2.5">${ICONS.check} ${ar ? "مكساج الأصوات الطبيعية + غرف التركيز" : "Acoustic Mixer + Co-Working Rooms"}</li>
                  </ul>
                </div>
                <button data-action="go-app" class="btn-pill w-full py-3 text-sm">${ar ? "ابدأ مجانًا" : "Start Free"}</button>
              </div>

              <div class="bento-card p-8 flex flex-col justify-between" style="border-color:var(--accent)">
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-xs font-bold uppercase tracking-wider" style="color:var(--accent)">Ambition Pro</span>
                    <span class="text-[11px] font-mono-num px-2.5 py-0.5 rounded-full" style="background:rgba(232,131,74,0.16); color:var(--accent)">PRO</span>
                  </div>
                  <div class="font-mono-num font-bold text-4xl mb-1">${egypt ? "149 ج.م" : "$7"} <span class="text-xs font-normal" style="color:var(--faint)">/ ${ar ? "شهريًا" : "month"}</span></div>
                  <div class="text-xs mb-6" style="color:var(--muted)">${egypt ? "أو 1,190 ج.م سنويًا" : "Or $59/year"}</div>
                  <ul class="space-y-3 text-sm mb-8">
                    <li class="flex items-center gap-2.5">${ICONS.check} ${ar ? "تتبع ساعات العملاء القابلة للفوترة + تصدير CSV" : "Billable Client Hours + CSV Export"}</li>
                    <li class="flex items-center gap-2.5">${ICONS.check} ${ar ? "تجميد السلسلة (Streak Freeze) + تحليلات الذروة" : "Streak Freeze + Peak Focus Coach"}</li>
                    <li class="flex items-center gap-2.5">${ICONS.check} ${ar ? "مزامنة سحابية + إضافة كروم لحجب المشتتات" : "Cloud Sync + Chrome Site Blocker"}</li>
                  </ul>
                </div>
                <button data-action="open-pro" class="btn-cta w-full py-3 text-sm">${ar ? "تفعيل Pro الآن" : "Unlock Pro"}</button>
              </div>
            </div>
          </section>

          <footer class="max-w-5xl mx-auto px-5 py-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style="border-color:var(--border); color:var(--faint)">
            <div>© 2026 Ambition.</div>
            <div class="flex items-center gap-5">
              <button data-action="open-legal" data-val="privacy" class="hover:underline">${ar ? "الخصوصية" : "Privacy"}</button>
              <button data-action="open-legal" data-val="terms" class="hover:underline">${ar ? "الشروط" : "Terms"}</button>
              <button data-action="open-legal" data-val="refund" class="hover:underline">${ar ? "الاسترجاع" : "Refund"}</button>
            </div>
          </footer>
        </div>
      `;
    }

    function renderApp() {
      const ar = state.lang === "ar", stats = computeStats();

      if (state.zenMode && state.activeSession) {
        const s = state.activeSession, rem = getRemainingSec(s);
        return `
          <div class="hero-mesh min-h-screen flex items-center justify-center p-6 text-center">
            <div class="bento-card p-8 sm:p-12 max-w-md w-full shadow-2xl">
              <button data-action="toggle-zen" class="btn-pill px-4 py-1.5 text-xs mb-8">${ar ? "إنهاء وضع Zen" : "Exit Zen"}</button>
              <div class="text-xs font-mono-num uppercase tracking-widest mb-2" style="color:var(--accent)">ZEN FOCUS MODE</div>
              <h1 class="font-display font-bold text-2xl mb-4">${esc(s.title)}</h1>
              <div id="live-clock" dir="ltr" class="font-mono-num font-bold text-6xl sm:text-7xl tracking-tight my-6">${fmtClock(rem)}</div>
              <div class="flex gap-3 justify-center mt-6">
                ${s.pausedAt
                  ? `<button data-action="resume-session" class="btn-cta px-6 py-3 text-sm">${ar ? "استئناف" : "Resume"}</button>`
                  : `<button data-action="pause-session" class="btn-pill px-6 py-3 text-sm">${ar ? "إيقاف مؤقت" : "Pause"}</button>`}
                <button data-action="finish-session" class="btn-cta px-6 py-3 text-sm" style="background:var(--emerald); color:#050507">${ar ? "إنهاء وحصد الطوبة" : "Complete"}</button>
              </div>
            </div>
          </div>
        `;
      }

      let tabBody = "";
      if (state.appTab === "focus") {
        const s = state.activeSession, rem = s ? getRemainingSec(s) : state.selectedPresetMins * 60;
        const size = 206, stroke = 8, r = (size - stroke) / 2, circ = 2 * Math.PI * r;
        const pct = s && s.plannedDuration > 0 ? clamp(1 - rem / s.plannedDuration, 0, 1) : 0;
        const offset = circ * (1 - pct);
        const anyAudio = state.mixer.brown > 0 || state.mixer.rain > 0 || state.mixer.fire > 0;

        tabBody = `
          <div class="grid lg:grid-cols-12 gap-6 items-start animate-in">
            <div class="lg:col-span-6 space-y-5">
              <div class="bento-card p-7 text-center">
                ${s ? `
                  <div class="flex items-center justify-between mb-4">
                    <span class="btn-pill px-3 py-1 text-xs">${esc(s.title)}</span>
                    <button data-action="toggle-zen" class="btn-pill p-2" title="Zen">${ICONS.maximize}</button>
                  </div>
                  <div class="relative inline-flex items-center justify-center my-2" style="width:${size}px; height:${size}px;">
                    <svg width="${size}" height="${size}" class="-rotate-90">
                      <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--border-hi)" stroke-width="${stroke}"/>
                      <circle id="radial-ring" cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${s.pausedAt ? "var(--faint)" : "var(--accent)"}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}" style="transition: stroke-dashoffset 0.8s linear"/>
                    </svg>
                    <div class="absolute inset-0 flex flex-col items-center justify-center">
                      <div id="live-clock" dir="ltr" class="font-mono-num font-bold text-5xl tracking-tight">${fmtClock(rem)}</div>
                      <div class="text-xs font-mono-num mt-1" style="color:var(--faint)">${Math.round(pct * 100)}%</div>
                    </div>
                  </div>
                  <div class="flex flex-wrap justify-center gap-2.5 mt-6">
                    ${s.pausedAt
                      ? `<button data-action="resume-session" class="btn-cta px-6 py-2.5 text-sm inline-flex items-center gap-2">${ICONS.play} ${ar ? "استئناف" : "Resume"}</button>`
                      : `<button data-action="pause-session" class="btn-pill px-6 py-2.5 text-sm inline-flex items-center gap-2">${ICONS.pause} ${ar ? "إيقاف" : "Pause"}</button>`}
                    <button data-action="finish-session" class="btn-cta px-6 py-2.5 text-sm inline-flex items-center gap-2" style="background:var(--emerald); color:#050507">${ICONS.check} ${ar ? "إنهاء وحصد الطوبة" : "Lay Brick"}</button>
                    <button data-action="request-cancel" class="btn-pill px-4 py-2.5 text-sm" style="color:var(--rose)">${ar ? "إلغاء" : "Cancel"}</button>
                  </div>
                ` : `
                  <div class="space-y-6">
                    <div class="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full border" style="background:var(--surface-2); border-color:var(--border)">
                      ${[15, 25, 50, 90].map(m => `<button data-action="set-preset" data-val="${m}" class="px-4 py-1.5 rounded-full text-xs font-mono-num font-bold ${state.selectedPresetMins === m ? "btn-cta" : ""}">${m}m</button>`).join("")}
                    </div>
                    <div dir="ltr" class="font-mono-num font-bold text-6xl tracking-tight">${fmtClock(state.selectedPresetMins * 60)}</div>
                    <div class="flex flex-wrap justify-center gap-3">
                      <button data-action="quick-start" class="btn-cta px-7 py-3 text-sm inline-flex items-center gap-2">${ICONS.play} ${ar ? `ابدأ ${state.selectedPresetMins} دقيقة` : `Start ${state.selectedPresetMins}m`}</button>
                      <button data-action="open-new-session" class="btn-pill px-5 py-3 text-sm inline-flex items-center gap-2">${ICONS.plus} ${ar ? "مهمة مخصصة" : "Custom"}</button>
                    </div>
                  </div>
                `}
              </div>

              <!-- Multi-Layer Acoustic Soundscape Mixer -->
              <div class="bento-card p-5 space-y-3">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2.5">
                    <div class="flex items-end gap-1 h-5">${[0,0.2,0.4,0.15,0.35].map(d => `<div class="eq-bar" style="animation-delay:${d}s; ${anyAudio ? "" : "animation-play-state:paused; height:5px; opacity:0.35;"}"></div>`).join("")}</div>
                    <span class="text-xs font-semibold" style="color:var(--muted)">${ar ? "مكساج الأصوات الطبيعية" : "Acoustic Sound Mixer"}</span>
                  </div>
                </div>
                <div class="grid grid-cols-3 gap-3 text-xs">
                  ${[
                    { k: "brown", ar: "Brown Noise", en: "Brown Noise" },
                    { k: "rain", ar: "مطر هادئ", en: "Rain" },
                    { k: "fire", ar: "مدفأة", en: "Fireplace" }
                  ].map(ch => `
                    <div class="p-2.5 rounded-xl border space-y-1.5" style="background:var(--surface-2); border-color:var(--border)">
                      <div class="flex justify-between font-medium"><span>${ar ? ch.ar : ch.en}</span><span class="font-mono-num">${state.mixer[ch.k]}%</span></div>
                      <input type="range" min="0" max="100" value="${state.mixer[ch.k]}" data-mixer="${ch.k}" class="w-full accent-[#E8834A] cursor-pointer" />
                    </div>
                  `).join("")}
                </div>
              </div>
            </div>

            <!-- Live Brick-by-Brick Villa -->
            <div class="lg:col-span-6 bento-card p-5 space-y-3">
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-bold text-sm">${ar ? "بناء فيلتك المباشر" : "Live Villa Construction"}</div>
                  <div class="text-xs font-mono-num" style="color:var(--muted)">${stats.villaBricks.length} / ${VILLA_SLOTS.length} ${ar ? "طوبة" : "bricks"}</div>
                </div>
                <div class="flex items-center gap-1.5">
                  <button data-action="open-room" class="btn-pill px-3 py-1 text-xs inline-flex items-center gap-1.5">${ICONS.door} ${ar ? "ادخل الفيلا" : "Enter"}</button>
                  <button data-action="set-app-tab" data-val="sanctuary" class="text-xs font-semibold px-2" style="color:var(--accent)">${ar ? "تكبير" : "Expand"} →</button>
                </div>
              </div>
              ${renderVillaSVG(stats.villaBricks, Boolean(s && !s.pausedAt), null)}
            </div>
          </div>
        `;
      } else if (state.appTab === "sanctuary") {
        tabBody = `
          <div class="space-y-6 animate-in">
            <div class="bento-card p-6 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 class="font-display font-bold text-2xl">${ar ? "الفيلا المعمارية (طوبة بطوبة)" : "Brick-by-Brick Villa"}</h2>
                  <p class="text-xs" style="color:var(--muted)">${ar ? "كل طوبة من الـ 76 موضعًا تمثل جلسة تركيز حقيقية أنجزتها." : "76 structural brick slots filled by your real focus sessions."}</p>
                </div>
                <div class="flex items-center gap-2">
                  ${Object.entries(SKY_MODES).map(([k, v]) => `
                    <button data-action="set-sky" data-val="${k}" class="btn-pill px-3 py-1 text-[11px] ${state.skyMode === k ? "btn-cta border-0" : ""}">${ar ? v.labelAr : v.labelEn}</button>
                  `).join("")}
                  <button data-action="open-room" class="btn-cta px-4 py-1.5 text-xs inline-flex items-center gap-1.5">${ICONS.door} ${ar ? "ادخل الفيلا" : "Interior"}</button>
                </div>
              </div>
              ${renderVillaSVG(stats.villaBricks, Boolean(state.activeSession && !state.activeSession.pausedAt), null)}
              <div class="flex flex-wrap gap-3 pt-2 border-t text-xs" style="border-color:var(--border)">
                ${BRICK_TIERS.map(t => `<span class="inline-flex items-center gap-1.5" style="color:var(--muted)"><span class="w-3 h-3 rounded-sm" style="background:${t.left}"></span>${ar ? t.labelAr : t.labelEn} (${t.min}m+)</span>`).join("")}
              </div>
            </div>

            <div class="grid md:grid-cols-3 gap-4">
              ${FOCUS_ROOMS.map(rm => {
                const joined = state.joinedRoomId === rm.id;
                return `<div class="bento-card p-5 flex flex-col justify-between gap-4"><div><div class="text-xs font-mono-num mb-1" style="color:var(--emerald)">● ${rm.online + (joined ? 1 : 0)} ONLINE</div><div class="font-bold text-base">${ar ? rm.nameAr : rm.nameEn}</div><div class="text-xs mt-1" style="color:var(--muted)">${ar ? rm.tagAr : rm.tagEn}</div></div><button data-action="toggle-room" data-val="${rm.id}" class="${joined ? "btn-pill" : "btn-cta"} w-full py-2 text-xs">${joined ? (ar ? "مغادرة" : "Leave") : (ar ? "انضمام للتركيز" : "Join Room")}</button></div>`;
              }).join("")}
            </div>
          </div>
        `;
      } else {
        const filtered = state.selectedProjectId === "all" ? state.history : state.history.filter(h => h.projectId === state.selectedProjectId);
        const coachTip = stats.completed.length > 0
          ? (ar ? `ساعة ذروتك الإنتاجية هي ${stats.peakHour}:00، ومؤشر التزامك ${stats.deepWorkScore}%. حافظ على جلسات 45 دقيقة لرفع عائدك.` : `Your peak productivity hour is ${stats.peakHour}:00 with a ${stats.deepWorkScore}% Deep Work Score.`)
          : (ar ? "أنجز أول جلستين ليقوم المدرب الذكي بتحليل ساعة ذروتك." : "Complete 2 sessions to unlock personalized Focus Coach insights.");

        tabBody = `
          <div class="space-y-6 animate-in">
            <div class="flex items-center justify-between flex-wrap gap-3">
              <h2 class="font-display font-bold text-2xl">${ar ? "التحليلات والمشاريع القابلة للفوترة" : "Insights & Billable Projects"}</h2>
              <div class="flex flex-wrap gap-2">
                <button data-action="open-new-project" class="btn-pill px-4 py-2 text-xs inline-flex items-center gap-1.5">${ICONS.plus} ${ar ? "مشروع" : "Project"}</button>
                <button data-action="export-csv" class="btn-pill px-4 py-2 text-xs inline-flex items-center gap-1.5">${ICONS.download} CSV ${!isPro() ? ICONS.lock : ""}</button>
                <button data-action="export-png" class="btn-cta px-4 py-2 text-xs inline-flex items-center gap-1.5">${ICONS.download} PNG</button>
              </div>
            </div>

            <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div class="bento-card p-5"><div class="text-xs" style="color:var(--faint)">${ar ? "مؤشر التركيز" : "Deep Score"}</div><div class="font-mono-num font-bold text-3xl mt-1" style="color:var(--emerald)">${stats.deepWorkScore}%</div></div>
              <div class="bento-card p-5"><div class="text-xs" style="color:var(--faint)">${ar ? "إجمالي الساعات" : "Total Focus"}</div><div class="font-mono-num font-bold text-3xl mt-1">${fmtDur(stats.totalSec, state.lang)}</div></div>
              <div class="bento-card p-5"><div class="text-xs" style="color:var(--faint)">${ar ? "العائد القابل للفوترة" : "Billable Earnings"}</div><div class="font-mono-num font-bold text-3xl mt-1" style="color:var(--accent)">${Math.round(stats.totalBillable)} <span class="text-xs">EGP</span></div></div>
              <div class="bento-card p-5"><div class="text-xs" style="color:var(--faint)">${ar ? "حماية السلسلة" : "Streak & Freezes"}</div><div class="font-mono-num font-bold text-3xl mt-1">${stats.streak}d <span class="text-xs font-normal" style="color:var(--cyan)">(${isPro() ? state.proStatus.streakFreezes + " Freezes" : "Pro"})</span></div></div>
            </div>

            <div class="bento-card p-5 flex items-center gap-3 border-s-4" style="border-inline-start-color:var(--accent)">
              <div style="color:var(--accent)">${ICONS.sparkles}</div>
              <div class="text-xs sm:text-sm" style="color:var(--muted)">${coachTip}</div>
            </div>

            <div class="grid lg:grid-cols-2 gap-5">
              <div class="bento-card p-5"><div class="text-xs font-semibold uppercase mb-3" style="color:var(--faint)">${ar ? "منحنى التركيز (7 أيام)" : "7-Day Trend"}</div><div class="relative h-56"><canvas id="chart-weekly"></canvas></div></div>
              <div class="bento-card p-5"><div class="text-xs font-semibold uppercase mb-3" style="color:var(--faint)">${ar ? "ساعات الذروة" : "Peak Hours"}</div><div class="relative h-56"><canvas id="chart-peak"></canvas></div></div>
            </div>

            <div class="bento-card overflow-hidden">
              <div class="px-5 py-3.5 border-b flex items-center justify-between flex-wrap gap-2" style="border-color:var(--border)">
                <span class="text-xs font-semibold uppercase" style="color:var(--faint)">${ar ? "سجل الجلسات والمشاريع" : "Project Timesheet Ledger"}</span>
                <div class="flex flex-wrap gap-1.5">
                  <button data-action="filter-project" data-val="all" class="btn-pill px-3 py-1 text-[11px] ${state.selectedProjectId === "all" ? "btn-cta border-0" : ""}">${ar ? "الكل" : "All"}</button>
                  ${state.projects.map(p => `<button data-action="filter-project" data-val="${p.id}" class="btn-pill px-3 py-1 text-[11px] ${state.selectedProjectId === p.id ? "btn-cta border-0" : ""}">${esc(ar ? p.nameAr : p.nameEn)} ${p.rate ? `(${p.rate}/h)` : ""}</button>`).join("")}
                </div>
              </div>
              ${filtered.length === 0 ? `<div class="p-8 text-center text-xs" style="color:var(--faint)">${ar ? "لا توجد جلسات مسجلة بعد." : "No sessions logged yet."}</div>` : `
                <div class="divide-y" style="border-color:var(--border)">
                  ${filtered.slice(0, 30).map(h => {
                    const p = state.projects.find(x => x.id === h.projectId);
                    return `<div class="px-5 py-3.5 flex items-center justify-between text-sm"><div><div class="font-semibold">${esc(h.title)}</div><div class="text-xs" style="color:var(--faint)">${p ? esc(ar ? p.nameAr : p.nameEn) : ""} • ${new Date(h.completedAt).toLocaleDateString(ar ? "ar-EG" : "en-US")}</div></div><div class="font-mono-num text-xs font-bold">${fmtDur(h.actualDuration, state.lang)}</div></div>`;
                  }).join("")}
                </div>
              `}
            </div>
          </div>
        `;
      }

      return `
        <div class="hero-mesh min-h-screen pb-24">
          <div class="sticky top-4 z-40 px-4 mb-8">
            <nav class="glass-nav max-w-5xl mx-auto rounded-full px-4 py-2 flex items-center justify-between shadow-xl">
              <button data-action="go-landing" class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full flex items-center justify-center text-white" style="background:linear-gradient(135deg,#F0945D,#D9682E)">${ICONS.logo}</div>
                <span class="font-display font-bold text-sm hidden sm:inline">${ar ? "الطموح" : "Ambition"}</span>
              </button>
              <div class="flex items-center gap-1 p-1 rounded-full" style="background:var(--surface-2)">
                ${[
                  { k: "focus", ar: "التركيز", en: "Focus" },
                  { k: "sanctuary", ar: "الفيلا والغرف", en: "Villa" },
                  { k: "insights", ar: "التحليلات", en: "Insights" }
                ].map(t => `<button data-action="set-app-tab" data-val="${t.k}" class="px-4 py-1.5 rounded-full text-xs font-semibold transition ${state.appTab === t.k ? "btn-cta" : ""}">${ar ? t.ar : t.en}</button>`).join("")}
              </div>
              <div class="flex items-center gap-1.5">
                <button data-action="open-pro" class="btn-cta px-3.5 py-1.5 text-xs">${isPro() ? "PRO" : (ar ? "ترقية" : "Pro")}</button>
                <button data-action="open-auth" class="btn-pill px-3 py-1.5 text-xs hidden sm:inline-flex">${state.user ? esc(state.user.name) : (ar ? "حسابي" : "Account")}</button>
                <button data-action="open-admin" class="btn-pill px-2.5 py-1.5 text-[11px]">Admin</button>
              </div>
            </nav>
          </div>
          <main class="max-w-5xl mx-auto px-5">${tabBody}</main>
        </div>
      `;
    }

    function renderModals() {
      const ar = state.lang === "ar", m = state.modals, stats = computeStats();
      let html = "";
      if (m.room) {
        html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-2xl p-6 animate-in space-y-4"><div class="flex justify-between items-center"><div><h3 class="font-bold text-lg">${ar ? "داخل الفيلا (غرفة المكتب)" : "Inside the Villa (Study)"}</h3><p class="text-xs" style="color:var(--muted)">${ar ? "الأثاث المعماري يظهر تلقائيًا كلما زاد عدد طوبك." : "Architectural furniture unlocks automatically as your bricks grow."}</p></div><button data-action="close-modal" data-val="room" class="btn-pill p-1.5">${ICONS.x}</button></div>${renderInteriorRoomSVG(stats.villaBricks.length)}<div class="flex justify-between items-center"><button data-action="toggle-room-lamp" class="btn-pill px-4 py-2 text-xs">${state.roomLampOn ? (ar ? "إطفاء الإضاءة" : "Lights Off") : (ar ? "تشغيل الإضاءة" : "Lights On")}</button><span class="text-xs font-mono-num" style="color:var(--faint)">${stats.villaBricks.length} Bricks</span></div></div></div>`;
      }
      if (m.newSession) {
        html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-md p-6 animate-in"><div class="flex justify-between items-center mb-4"><h3 class="font-bold text-lg">${ar ? "جلسة جديدة" : "New Session"}</h3><button data-action="close-modal" data-val="newSession" class="btn-pill p-1.5">${ICONS.x}</button></div><form id="new-session-form" class="space-y-4"><input name="title" required placeholder="${ar ? "عنوان المهمة" : "Task Title"}" class="w-full px-4 py-2.5 rounded-xl text-sm border outline-none" style="background:var(--surface-2); border-color:var(--border); color:var(--text)" /><div class="grid grid-cols-2 gap-3"><select name="projectId" class="px-3 py-2.5 rounded-xl text-sm border outline-none" style="background:var(--surface-2); border-color:var(--border); color:var(--text)">${state.projects.map(p => `<option value="${p.id}">${esc(ar ? p.nameAr : p.nameEn)}</option>`).join("")}</select><input name="minutes" type="number" min="1" max="240" value="45" class="px-3 py-2.5 rounded-xl text-sm border outline-none font-mono-num" style="background:var(--surface-2); border-color:var(--border); color:var(--text)" /></div><button type="submit" class="btn-cta w-full py-3 text-sm">${ar ? "ابدأ الجلسة" : "Start Session"}</button></form></div></div>`;
      }
      if (m.newProject) {
        html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-sm p-6 animate-in"><div class="flex justify-between items-center mb-4"><h3 class="font-bold text-base">${ar ? "مشروع جديد" : "New Project"}</h3><button data-action="close-modal" data-val="newProject" class="btn-pill p-1.5">${ICONS.x}</button></div><form id="new-project-form" class="space-y-3"><input name="name" required placeholder="${ar ? "اسم المشروع" : "Project Name"}" class="w-full px-4 py-2.5 rounded-xl text-sm border outline-none" style="background:var(--surface-2); border-color:var(--border); color:var(--text)" /><input name="client" placeholder="${ar ? "العميل" : "Client"}" class="w-full px-4 py-2.5 rounded-xl text-sm border outline-none" style="background:var(--surface-2); border-color:var(--border); color:var(--text)" /><input name="rate" type="number" min="0" placeholder="${ar ? "سعر الساعة (اختياري - ج.م)" : "Hourly Rate (optional)"}" class="w-full px-4 py-2.5 rounded-xl text-sm border outline-none font-mono-num" style="background:var(--surface-2); border-color:var(--border); color:var(--text)" /><button type="submit" class="btn-cta w-full py-2.5 text-sm">${ar ? "حفظ" : "Save"}</button></form></div></div>`;
      }
      if (m.auth) {
        html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-md p-6 animate-in"><div class="flex justify-between items-center mb-4"><h3 class="font-bold text-lg">${state.user ? (ar ? "الحساب" : "Account") : (ar ? "تسجيل الدخول" : "Sign In")}</h3><button data-action="close-modal" data-val="auth" class="btn-pill p-1.5">${ICONS.x}</button></div>${state.user ? `<div class="space-y-4"><div class="p-4 rounded-2xl border" style="background:var(--surface-2); border-color:var(--border)"><div class="font-bold">${esc(state.user.name)}</div><div class="text-xs mt-1" style="color:var(--muted)">${esc(state.user.email)}</div></div><button data-action="logout" class="btn-pill w-full py-2.5 text-sm" style="color:var(--rose)">${ar ? "تسجيل الخروج" : "Sign Out"}</button></div>` : `<form id="auth-form" class="space-y-3"><button type="button" data-action="google-login" class="btn-pill w-full py-2.5 text-sm">Google Sign-In</button><input name="name" required placeholder="${ar ? "الاسم" : "Name"}" class="w-full px-4 py-2.5 rounded-xl text-sm border outline-none" style="background:var(--surface-2); border-color:var(--border); color:var(--text)" /><input name="email" type="email" required placeholder="you@domain.com" class="w-full px-4 py-2.5 rounded-xl text-sm border outline-none" style="background:var(--surface-2); border-color:var(--border); color:var(--text)" /><button type="submit" class="btn-cta w-full py-2.5 text-sm">${ar ? "دخول ومزامنة" : "Sign In"}</button></form>`}</div></div>`;
      }
      if (m.pro) {
        html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-lg p-6 animate-in"><div class="flex justify-between items-center mb-4"><h3 class="font-bold text-lg">Ambition Pro</h3><button data-action="close-modal" data-val="pro" class="btn-pill p-1.5">${ICONS.x}</button></div>${isPro() ? `<div class="p-5 rounded-2xl text-center font-bold" style="background:var(--surface-2); color:var(--emerald)">${ar ? "اشتراك Pro مفعّل بنجاح" : "Pro is Active"}</div>` : `<div class="space-y-4"><div class="p-4 rounded-2xl border space-y-2" style="background:var(--surface-2); border-color:var(--border)"><div class="font-bold text-sm">InstaPay / QNB (0% Fee)</div><p class="text-xs" style="color:var(--muted)">${ar ? `حوّل 149 ج.م على <b dir="ltr">${INSTAPAY_HANDLE}</b> وأرسل المرجع:` : `Transfer to <b dir="ltr">${INSTAPAY_HANDLE}</b>:`}</p><form id="instapay-form" class="flex gap-2"><input name="ref" required placeholder="Ref #" class="flex-1 px-3 py-2 rounded-xl text-xs border outline-none" style="background:var(--bg); border-color:var(--border); color:var(--text)" /><button type="submit" class="btn-cta px-4 py-2 text-xs">${ar ? "إرسال" : "Submit"}</button></form></div><div class="p-4 rounded-2xl border space-y-2" style="background:var(--surface-2); border-color:var(--border)"><div class="font-bold text-sm">${ar ? "كود التفعيل" : "License Key"}</div><div class="text-[11px]" style="color:var(--faint)">${ar ? `كود تجريبي: <code>${state.generatedKeys[0]}</code>` : `Demo: <code>${state.generatedKeys[0]}</code>`}</div><form id="license-form" class="flex gap-2"><input name="key" required dir="ltr" placeholder="${state.generatedKeys[0]}" class="flex-1 px-3 py-2 rounded-xl text-xs border outline-none font-mono-num" style="background:var(--bg); border-color:var(--border); color:var(--text)" /><button type="submit" class="btn-pill px-4 py-2 text-xs">${ar ? "تفعيل" : "Redeem"}</button></form></div></div>`}</div></div>`;
      }
      if (m.admin) {
        html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-xl p-6 animate-in max-h-[85vh] overflow-y-auto space-y-4"><div class="flex justify-between items-center"><h3 class="font-bold text-lg">${ar ? "لوحة تحكم الأدمن" : "Admin Console"}</h3><button data-action="close-modal" data-val="admin" class="btn-pill p-1.5">${ICONS.x}</button></div><div class="flex justify-between items-center"><span class="text-xs" style="color:var(--muted)">${ar ? "طلبات InstaPay" : "InstaPay Queue"}</span><button data-action="gen-license-key" class="btn-cta px-3.5 py-1.5 text-xs">+ ${ar ? "توليد كود" : "New Key"}</button></div><div class="space-y-2">${state.instapayQueue.map(r => `<div class="p-3 rounded-xl border flex justify-between items-center text-xs" style="background:var(--surface-2); border-color:var(--border)"><div><b class="font-mono-num">${esc(r.ref)}</b> • ${esc(r.user)} (${r.status})</div>${r.status === "pending" ? `<button data-action="approve-instapay" data-val="${r.id}" class="btn-cta px-3 py-1 text-[11px]" style="background:var(--emerald); color:#050507">${ar ? "موافقة" : "Approve"}</button>` : ""}</div>`).join("")}</div><div class="text-xs font-mono-num p-3 rounded-xl border" style="background:var(--surface-2); border-color:var(--border)">Keys: ${state.generatedKeys.join(", ")}</div></div></div>`;
      }
      if (m.completion) {
        html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-md p-6 animate-in"><h3 class="font-bold text-xl mb-1">${ar ? "تم وضع طوبة جديدة في جدار الفيلا!" : "New Brick Laid in Your Villa!"}</h3><p class="text-xs mb-4" style="color:var(--muted)">${esc(m.completion.title)} — ${fmtDur(m.completion.actualDuration, state.lang)}</p><form id="completion-note-form" class="space-y-3"><input name="note" placeholder="${ar ? "ملخص ما تم إنجازه (اختياري)" : "Summary note (optional)"}" class="w-full px-4 py-2.5 rounded-xl text-xs border outline-none" style="background:var(--surface-2); border-color:var(--border); color:var(--text)" /><button type="submit" class="btn-cta w-full py-2.5 text-sm">${ar ? "حفظ" : "Save"}</button></form></div></div>`;
      }
      if (m.cancelConfirm) {
        html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-sm p-6 animate-in"><h3 class="font-bold text-base mb-2">${ar ? "إلغاء الجلسة؟" : "Cancel session?"}</h3><p class="text-xs mb-5" style="color:var(--muted)">${ar ? "الإلغاء المتأخر يضع طوبة مشروخة في جدار الفيلا." : "Canceling late places a cracked brick on your villa."}</p><div class="flex gap-2.5"><button data-action="close-modal" data-val="cancelConfirm" class="btn-pill flex-1 py-2 text-xs">${ar ? "تراجع" : "Resume"}</button><button data-action="confirm-cancel" class="btn-cta flex-1 py-2 text-xs" style="background:var(--rose)">${ar ? "تأكيد" : "Cancel"}</button></div></div></div>`;
      }
      if (m.legal) {
        html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-md p-6 animate-in"><div class="flex justify-between items-center mb-3"><h3 class="font-bold text-base">${m.legal.toUpperCase()}</h3><button data-action="close-modal" data-val="legal" class="btn-pill p-1.5">${ICONS.x}</button></div><p class="text-sm leading-relaxed" style="color:var(--muted)">${ar ? "بياناتك محمية ومشفرة بالكامل، مع ضمان استرجاع 14 يومًا على اشتراكات Pro." : "Your data is encrypted and never sold. 14-day refund guarantee on all Pro plans."}</p></div></div>`;
      }
      if (m.brickId) {
        const b = state.history.find(x => x.id === m.brickId);
        if (b) html += `<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"><div class="bento-card w-full max-w-sm p-6 animate-in"><div class="flex justify-between items-center mb-3"><h3 class="font-bold text-base">${esc(b.title)}</h3><button data-action="close-modal" data-val="brickId" class="btn-pill p-1.5">${ICONS.x}</button></div><div class="text-xs space-y-2" style="color:var(--muted)"><div>${fmtDur(b.actualDuration, state.lang)} • ${new Date(b.completedAt).toLocaleDateString(ar ? "ar-EG" : "en-US")}</div>${b.note ? `<div>${esc(b.note)}</div>` : ""}</div></div></div>`;
      }
      return html;
    }

    function render() {
      destroyCharts();
      document.documentElement.lang = state.lang;
      document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
      document.documentElement.setAttribute("data-theme", state.theme);
      const root = document.getElementById("root");
      const content = state.view === "landing" ? renderLanding() : renderApp();
      const toastHtml = state.toast ? `<div class="fixed bottom-6 inset-inline-end-6 z-50 px-5 py-3 rounded-full shadow-2xl text-xs font-bold animate-in" style="background:var(--surface-2); border:1px solid var(--border-hi); color:var(--text)">${esc(state.toast.msg)}</div>` : "";
      root.innerHTML = content + renderModals() + toastHtml;
      if (state.view === "app" && state.appTab === "insights" && !state.zenMode) mountCharts(computeStats());
    }

    document.addEventListener("input", (e) => {
      const m = e.target.getAttribute("data-mixer");
      if (m) updateMixerChannel(m, e.target.value);
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]"); if (!btn) return;
      const act = btn.dataset.action, val = btn.dataset.val;
      if (act === "toggle-lang") { state.lang = state.lang === "ar" ? "en" : "ar"; saveState(); render(); }
      else if (act === "toggle-theme") { state.theme = state.theme === "dark" ? "light" : "dark"; saveState(); render(); }
      else if (act === "set-sky") { state.skyMode = val; saveState(); render(); }
      else if (act === "toggle-room-lamp") { state.roomLampOn = !state.roomLampOn; saveState(); render(); }
      else if (act === "go-app") { state.view = "app"; saveState(); render(); }
      else if (act === "go-landing") { state.view = "landing"; saveState(); render(); }
      else if (act === "set-region") { state.pricingRegion = val; saveState(); render(); }
      else if (act === "hero-add-bricks") { state.heroPreviewBricks = clamp(state.heroPreviewBricks + Number(val), 0, VILLA_SLOTS.length); render(); }
      else if (act === "set-app-tab") { state.appTab = val; saveState(); render(); }
      else if (act === "set-preset") { state.selectedPresetMins = Number(val); saveState(); render(); }
      else if (act === "toggle-zen") { state.zenMode = !state.zenMode; render(); }
      else if (act === "open-room") { state.modals.room = true; render(); }
      else if (act === "open-new-session") { state.modals.newSession = true; render(); }
      else if (act === "open-new-project") { state.modals.newProject = true; render(); }
      else if (act === "open-auth") { state.modals.auth = true; render(); }
      else if (act === "open-pro") { state.modals.pro = true; render(); }
      else if (act === "open-admin") { state.modals.admin = true; render(); }
      else if (act === "open-legal") { state.modals.legal = val; render(); }
      else if (act === "open-brick") { if (!String(val).startsWith("demo-")) { state.modals.brickId = val; render(); } }
      else if (act === "close-modal") { state.modals[val] = (val === "legal" || val === "completion" || val === "brickId") ? null : false; render(); }
      else if (act === "quick-start") { startSession({ title: state.lang === "ar" ? "جلسة تركيز عميق" : "Deep Focus", projectId: "proj-core", seconds: state.selectedPresetMins * 60 }); }
      else if (act === "pause-session") { if (state.activeSession && !state.activeSession.pausedAt) { state.activeSession.pausedAt = Date.now(); saveState(); render(); } }
      else if (act === "resume-session") { if (state.activeSession && state.activeSession.pausedAt) { state.activeSession.totalPausedMs += Date.now() - state.activeSession.pausedAt; state.activeSession.pausedAt = null; saveState(); render(); } }
      else if (act === "finish-session") { completeSession(""); }
      else if (act === "request-cancel") { state.modals.cancelConfirm = true; render(); }
      else if (act === "confirm-cancel") { cancelSessionConfirmed(); }
      else if (act === "export-csv") { exportTimesheetCSV(); }
      else if (act === "export-png") { exportSummaryPNG(); }
      else if (act === "filter-project") { state.selectedProjectId = val; render(); }
      else if (act === "toggle-room") { state.joinedRoomId = state.joinedRoomId === val ? null : val; saveState(); render(); }
      else if (act === "approve-instapay") { const r = state.instapayQueue.find(x => x.id === val); if (r) { r.status = "approved"; state.proStatus.active = true; saveState(); showToast("Approved & Pro Activated"); } }
      else if (act === "gen-license-key") { const k = "AMBITION-" + Math.random().toString(36).slice(2, 6).toUpperCase(); state.generatedKeys.unshift(k); saveState(); showToast("Key: " + k); }
      else if (act === "google-login") { state.user = { id: "u_" + uid(), name: state.lang === "ar" ? "عضو الطموح" : "Ambition User", email: "user@gmail.com", isPro: state.proStatus.active }; state.modals.auth = false; saveState(); showToast("Signed in"); }
      else if (act === "logout") { state.user = null; state.modals.auth = false; saveState(); render(); }
    });

    document.addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target, fd = new FormData(form);
      if (form.id === "new-session-form") { startSession({ title: String(fd.get("title")), projectId: String(fd.get("projectId")), seconds: clamp(Number(fd.get("minutes") || 45), 1, 240) * 60 }); }
      else if (form.id === "new-project-form") { state.projects.push({ id: uid(), nameAr: String(fd.get("name")), nameEn: String(fd.get("name")), client: String(fd.get("client") || "Internal"), rate: Number(fd.get("rate") || 0), color: "#E8834A" }); state.modals.newProject = false; saveState(); render(); }
      else if (form.id === "auth-form") { state.user = { id: "u_" + uid(), name: String(fd.get("name")), email: String(fd.get("email")), isPro: state.proStatus.active }; state.modals.auth = false; saveState(); showToast("Signed in"); }
      else if (form.id === "instapay-form") { const ref = String(fd.get("ref")).trim(); state.instapayQueue.unshift({ id: uid(), user: "user", ref, amount: "149 EGP", status: "pending" }); saveState(); showToast(state.lang === "ar" ? "تم الإرسال للوحة الأدمن" : "Submitted"); }
      else if (form.id === "license-form") { const k = String(fd.get("key")).trim().toUpperCase(); if (state.generatedKeys.includes(k) || k.startsWith("AMBITION-")) { state.proStatus.active = true; saveState(); showToast("Pro Activated!"); } else { showToast("Invalid Key"); } }
      else if (form.id === "completion-note-form") { const n = String(fd.get("note") || "").trim(); if (state.modals.completion && n) { const item = state.history.find(h => h.id === state.modals.completion.id); if (item) item.note = n; } state.modals.completion = null; saveState(); render(); }
    });

    setInterval(() => {
      if (!state.activeSession || state.activeSession.pausedAt) return;
      const rem = getRemainingSec(state.activeSession), el = document.getElementById("live-clock");
      if (el) el.textContent = fmtClock(rem);
      const ring = document.getElementById("radial-ring");
      if (ring && state.activeSession.plannedDuration > 0) {
        const circ = 2 * Math.PI * 99, pct = clamp(1 - rem / state.activeSession.plannedDuration, 0, 1);
        ring.style.strokeDashoffset = String(circ * (1 - pct));
      }
      if (rem <= 0) completeSession("");
    }, 1000);

    render();
  })();
