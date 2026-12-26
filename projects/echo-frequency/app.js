/**
 * 《回声频段 // ECHO: FREQUENCY》16:9 游戏 UI 交互控制器
 * 支持：自适应 1920×1080 舞台、键鼠/Xbox/PS5 映射切换、实机战斗 HUD 模拟、
 * 特工升级与雷达图、6 槽黑胶驱动盘属性对比、委托地图与合成电子音效。
 */
(function () {
  "use strict";

  const G = window.ECHO_GAME_DATA;
  if (!G) return;

  const state = {
    screen: "lobby",
    inputMode: "pc", // 'pc' | 'xbox' | 'ps'
    safeZones: false,
    sfx: true,
    // Combat State
    activeAgentIdx: 0,
    bossHp: 82400,
    bossMaxHp: 100000,
    bossDaze: 68,
    combo: 42,
    ultDb: 3000,
    chainOpen: false,
    // Roster State
    rosterAgentId: "kira",
    rosterTab: "stats", // 'stats' | 'skills'
    // Loadout State
    loadoutAgentId: "kira",
    activeSlot: 1,
    rarityFilter: "ALL",
    selectedDiscId: "disc-01",
    // Missions State
    activeMissionId: "m-01",
    difficulty: "normal" // 'normal' | 'extreme'
  };

  // Clone live HP/energy per agent for combat interactivity
  const combatSquad = G.agents.map((a) => ({
    ...a,
    liveHp: a.hp,
    liveEnergy: a.energy
  }));

  const ROMAN = ["", "I", "II", "III", "IV", "V", "VI"];

  const els = {
    stageViewport: document.getElementById("stage-viewport"),
    gameStage: document.getElementById("game-stage"),
    slashTransition: document.getElementById("slash-transition"),
    safeZoneOverlay: document.getElementById("safe-zone-overlay"),
    inputModeBtn: document.getElementById("input-mode-btn"),
    inputModeLabel: document.getElementById("input-mode-label"),
    safeZoneBtn: document.getElementById("safe-zone-btn"),
    sfxBtn: document.getElementById("sfx-btn"),
    fullscreenBtn: document.getElementById("fullscreen-btn"),
    gameToast: document.getElementById("game-toast"),
    // Combat
    hudSquad: document.getElementById("hud-squad"),
    bossHpFill: document.getElementById("boss-hp-fill"),
    bossHpGhost: document.getElementById("boss-hp-ghost"),
    bossHpText: document.getElementById("boss-hp-text"),
    bossDazeFill: document.getElementById("boss-daze-fill"),
    bossDazeText: document.getElementById("boss-daze-text"),
    comboPanel: document.getElementById("combo-panel"),
    comboRank: document.getElementById("combo-rank"),
    comboCount: document.getElementById("combo-count"),
    comboSub: document.getElementById("combo-sub"),
    ultRingFg: document.getElementById("ult-ring-fg"),
    ultDbText: document.getElementById("ult-db-text"),
    btnUlt: document.getElementById("btn-ult"),
    damageFlash: document.getElementById("damage-flash"),
    damageLayer: document.getElementById("damage-numbers-layer"),
    chainOverlay: document.getElementById("chain-overlay"),
    chainChoices: document.getElementById("chain-choices"),
    // Agents
    agentRail: document.getElementById("agent-rail"),
    agentWatermark: document.getElementById("agent-watermark"),
    agentAccentSlash: document.getElementById("agent-accent-slash"),
    agentPortrait: document.getElementById("agent-portrait"),
    agentRarity: document.getElementById("agent-rarity"),
    agentDisplayName: document.getElementById("agent-display-name"),
    agentDisplayCn: document.getElementById("agent-display-cn"),
    agentQuote: document.getElementById("agent-quote"),
    agentInspector: document.getElementById("agent-inspector"),
    // Loadout
    loadoutAgentName: document.getElementById("loadout-agent-name"),
    loadoutAgentSwitcher: document.getElementById("loadout-agent-switcher"),
    vinylCenterAvatar: document.getElementById("vinyl-center-avatar"),
    activeSlotRoman: document.getElementById("active-slot-roman"),
    vinylSlots: document.getElementById("vinyl-slots"),
    setBonusPanel: document.getElementById("set-bonus-panel"),
    invSlotTitle: document.getElementById("inv-slot-title"),
    discGrid: document.getElementById("disc-grid"),
    discCompareBox: document.getElementById("disc-compare-box"),
    // Missions
    mapNodes: document.getElementById("map-nodes"),
    missionBriefCard: document.getElementById("mission-brief-card"),
    // UI Kit
    kitTokens: document.getElementById("kit-tokens")
  };

  /* ------------------------------------------------------------------------
     Web Audio Street-Pop Click Synth (Zero external audio files)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  function playSfx(type) {
    if (!state.sfx) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "click") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(1180, now + 0.05);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === "slash") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(920, now + 0.11);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.start(now);
        osc.stop(now + 0.14);
      } else if (type === "hit") {
        osc.type = "square";
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(52, now + 0.14);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.16);
      } else if (type === "ult") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(1400, now + 0.24);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.start(now);
        osc.stop(now + 0.3);
      }
    } catch (_) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    els.gameToast.textContent = msg;
    els.gameToast.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.gameToast.classList.remove("is-show"), 1900);
  }

  /* ------------------------------------------------------------------------
     16:9 Stage Auto-Scale
     ------------------------------------------------------------------------ */
  function fitStage() {
    const vw = els.stageViewport.clientWidth;
    const vh = els.stageViewport.clientHeight;
    const scale = Math.min(vw / 1920, vh / 1080);
    els.gameStage.style.transform = `scale(${scale})`;
  }

  /* ------------------------------------------------------------------------
     Screen Routing with Slash Transition
     ------------------------------------------------------------------------ */
  function switchScreen(target, useSlash) {
    if (!target) return;
    if (useSlash && target !== state.screen) {
      playSfx("slash");
      els.slashTransition.classList.remove("is-running");
      void els.slashTransition.offsetWidth;
      els.slashTransition.classList.add("is-running");
      setTimeout(() => activateScreen(target), 155);
    } else {
      playSfx("click");
      activateScreen(target);
    }
  }

  function activateScreen(target) {
    state.screen = target;
    document.querySelectorAll("[data-screen-panel]").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.screenPanel === target);
    });
    document.querySelectorAll(".dock-tab").forEach((t) => {
      t.classList.toggle("is-active", t.dataset.screen === target);
    });
    updateKeyPrompts();
  }

  /* ------------------------------------------------------------------------
     Input Mode Prompts (PC / Xbox / PS5)
     ------------------------------------------------------------------------ */
  function updateKeyPrompts() {
    const map = G.inputHints[state.inputMode];
    els.inputModeLabel.textContent = map.label;
    document.querySelectorAll("[data-bind-key]").forEach((el) => {
      const k = el.dataset.bindKey;
      if (map[k]) el.textContent = map[k];
    });
  }

  /* ------------------------------------------------------------------------
     SCREEN 02: COMBAT HUD LOGIC
     ------------------------------------------------------------------------ */
  function getComboRank(hits) {
    if (hits >= 80) return { rank: "MAX!!", sub: "FREQUENCY OVERLOAD" };
    if (hits >= 55) return { rank: "SS", sub: "HYPER GROOVE" };
    if (hits >= 35) return { rank: "S", sub: "STYLE OVERDRIVE" };
    if (hits >= 20) return { rank: "A", sub: "SLICK RHYTHM" };
    if (hits >= 10) return { rank: "B", sub: "BEAT SYNCED" };
    return { rank: "C", sub: "WARMING UP" };
  }

  function renderCombatHud() {
    const active = combatSquad[state.activeAgentIdx];
    const others = combatSquad
      .map((a, idx) => ({ ...a, idx }))
      .filter((a) => a.idx !== state.activeAgentIdx);

    const activeHpPct = Math.max(0, (active.liveHp / active.maxHp) * 100);
    const activeEnPct = Math.min(100, active.liveEnergy);
    const keyMap = G.inputHints[state.inputMode];

    els.hudSquad.innerHTML = `
      <div class="squad-main" style="border-color: ${active.elementColor};">
        <div class="squad-avatar"><img src="${active.portrait}" alt="${active.name}" /></div>
        <div class="squad-bars">
          <div class="squad-name-row">
            <span class="squad-name" style="color: ${active.elementColor};">${active.name}</span>
            <span class="squad-hp-val">${Math.round(active.liveHp).toLocaleString()} / ${active.maxHp.toLocaleString()}</span>
          </div>
          <div class="bar-track">
            <div class="bar-ghost" style="width: ${activeHpPct}%;"></div>
            <div class="bar-fill" style="width: ${activeHpPct}%; background: ${active.elementColor};"></div>
          </div>
          <div class="energy-track">
            <div class="energy-fill" style="width: ${activeEnPct}%;"></div>
          </div>
        </div>
      </div>

      <div class="squad-subs">
        ${others
          .map(
            (m, i) => `
          <button type="button" class="squad-sub-card" data-swap-idx="${m.idx}">
            <div class="sub-avatar"><img src="${m.portrait}" alt="${m.name}" /></div>
            <div class="sub-info">
              <div class="sub-top">
                <span>${m.name}</span>
                <kbd class="keycap xs">${i === 0 ? keyMap.swapNext : keyMap.swapThird}</kbd>
              </div>
              <div class="bar-track" style="height: 8px; margin-top: 5px;">
                <div class="bar-fill" style="width: ${(m.liveHp / m.maxHp) * 100}%; background: ${m.elementColor};"></div>
              </div>
            </div>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    const bossPct = Math.max(0, (state.bossHp / state.bossMaxHp) * 100);
    els.bossHpFill.style.width = `${bossPct}%`;
    setTimeout(() => {
      els.bossHpGhost.style.width = `${bossPct}%`;
    }, 240);
    els.bossHpText.textContent = `${Math.max(0, Math.round(state.bossHp)).toLocaleString()} / ${state.bossMaxHp.toLocaleString()}`;

    els.bossDazeFill.style.width = `${Math.min(100, state.bossDaze)}%`;
    els.bossDazeText.textContent = `${Math.min(100, Math.round(state.bossDaze))}%`;

    const r = getComboRank(state.combo);
    els.comboRank.textContent = r.rank;
    els.comboCount.textContent = state.combo;
    els.comboSub.textContent = r.sub;

    const circ = 276.46;
    const ultPct = Math.min(1, state.ultDb / 3000);
    els.ultRingFg.style.strokeDashoffset = String(circ * (1 - ultPct));
    els.ultDbText.textContent = Math.round(state.ultDb);
    els.btnUlt.classList.toggle("is-ready", state.ultDb >= 3000);
  }

  function spawnDamageNumber(val, isCrit) {
    const el = document.createElement("div");
    el.className = `dmg-pop ${isCrit ? "is-crit" : ""}`;
    el.textContent = isCrit ? `${val.toLocaleString()}!!` : val.toLocaleString();
    el.style.left = `${720 + Math.random() * 440}px`;
    el.style.top = `${320 + Math.random() * 220}px`;
    els.damageLayer.appendChild(el);
    setTimeout(() => el.remove(), 840);
  }

  function triggerCombatAction(kind) {
    const active = combatSquad[state.activeAgentIdx];
    let dmg = 0;
    let dazeAdd = 0;
    let isCrit = false;

    if (kind === "attack") {
      playSfx("click");
      isCrit = Math.random() < active.critRate / 100;
      dmg = Math.round(active.atk * (isCrit ? 1.65 : 0.95) * (0.9 + Math.random() * 0.25));
      dazeAdd = 6;
      active.liveEnergy = Math.min(100, active.liveEnergy + 12);
      state.ultDb = Math.min(3000, state.ultDb + 180);
      state.combo += 3;
    } else if (kind === "dodge") {
      playSfx("slash");
      state.combo += 1;
      active.liveEnergy = Math.min(100, active.liveEnergy + 18);
      showToast("⚡ 极限闪避触发：频率滞缓 1.2s！");
      renderCombatHud();
      return;
    } else if (kind === "special") {
      if (active.liveEnergy < 45) {
        showToast("声波能量不足（需 45 EN），请先普攻充能");
        return;
      }
      playSfx("slash");
      active.liveEnergy -= 45;
      isCrit = true;
      dmg = Math.round(active.atk * 3.4);
      dazeAdd = 22;
      state.ultDb = Math.min(3000, state.ultDb + 420);
      state.combo += 7;
    } else if (kind === "ult") {
      if (state.ultDb < 3000) {
        showToast(`终结技充能中 (${Math.round(state.ultDb)} / 3000 dB)`);
        return;
      }
      playSfx("ult");
      state.ultDb = 0;
      isCrit = true;
      dmg = Math.round(active.atk * 6.8);
      dazeAdd = 34;
      state.combo += 16;
      showToast(`★ ${active.name} 释放终结技：超频断章！`);
    }

    state.bossHp = Math.max(0, state.bossHp - dmg);
    state.bossDaze = Math.min(100, state.bossDaze + dazeAdd);
    spawnDamageNumber(dmg, isCrit);

    els.comboPanel.classList.remove("is-bump");
    void els.comboPanel.offsetWidth;
    els.comboPanel.classList.add("is-bump");

    if (state.bossHp <= 0) {
      state.bossHp = state.bossMaxHp;
      showToast("BOSS 阶段击破！已刷新下一波演练目标");
    }

    renderCombatHud();

    if (state.bossDaze >= 100 && !state.chainOpen) {
      openChainAttack();
    }
  }

  function openChainAttack() {
    state.chainOpen = true;
    playSfx("ult");
    const candidates = combatSquad
      .map((a, idx) => ({ ...a, idx }))
      .filter((a) => a.idx !== state.activeAgentIdx);

    els.chainChoices.innerHTML = candidates
      .map(
        (c, i) => `
      <button type="button" class="chain-choice-card" data-chain-pick="${c.idx}" style="border-color: ${c.elementColor};">
        <img src="${c.portrait}" alt="${c.name}" />
        <div class="chain-choice-meta">
          <kbd class="keycap">${i === 0 ? G.inputHints[state.inputMode].swapPrev : G.inputHints[state.inputMode].swapNext}</kbd>
          <h3 style="color: ${c.elementColor};">${c.name}</h3>
          <div>${c.nameCn}</div>
          <div style="margin-top: 6px; font-family: var(--font-mono); font-size: 12px; color: var(--volt);">CHAIN // 爆发连携 +18,500 DMG</div>
        </div>
      </button>
    `
      )
      .join("");

    els.chainOverlay.classList.remove("is-hidden");
  }

  function closeChainAttack(pickedIdx) {
    state.chainOpen = false;
    els.chainOverlay.classList.add("is-hidden");
    state.bossDaze = 0;
    if (typeof pickedIdx === "number") {
      state.activeAgentIdx = pickedIdx;
      const dmg = 18500 + Math.round(Math.random() * 4200);
      state.bossHp = Math.max(4000, state.bossHp - dmg);
      state.combo += 12;
      spawnDamageNumber(dmg, true);
      showToast(`⚡ 连携爆发：${combatSquad[pickedIdx].name} 切入战场！`);
    }
    renderCombatHud();
  }

  /* ------------------------------------------------------------------------
     SCREEN 03: AGENT ROSTER + SVG 6-AXIS RADAR
     ------------------------------------------------------------------------ */
  function buildRadarSvg(values, color) {
    const labels = ["爆发", "机动", "失衡", "生存", "暴击", "异常"];
    const cx = 140;
    const cy = 122;
    const maxR = 86;
    const rings = [0.33, 0.66, 1].map((scale) => {
      const pts = labels
        .map((_, i) => {
          const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
          return `${cx + Math.cos(ang) * maxR * scale},${cy + Math.sin(ang) * maxR * scale}`;
        })
        .join(" ");
      return `<polygon points="${pts}" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" />`;
    });

    const dataPts = values
      .map((v, i) => {
        const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
        const r = (v / 100) * maxR;
        return `${cx + Math.cos(ang) * r},${cy + Math.sin(ang) * r}`;
      })
      .join(" ");

    const labelNodes = labels.map((lbl, i) => {
      const ang = (Math.PI * 2 * i) / 6 - Math.PI / 2;
      const lx = cx + Math.cos(ang) * (maxR + 24);
      const ly = cy + Math.sin(ang) * (maxR + 18) + 4;
      return `<text x="${lx}" y="${ly}" text-anchor="middle" fill="#9BA3B8" font-size="13" font-weight="700">${lbl}</text>`;
    });

    return `
      <svg width="280" height="244" viewBox="0 0 280 244">
        ${rings.join("")}
        <polygon points="${dataPts}" fill="${color}" fill-opacity="0.24" stroke="${color}" stroke-width="3" />
        ${labelNodes.join("")}
      </svg>
    `;
  }

  function getAgentTotals(agent) {
    let atk = agent.atk;
    let critRate = agent.critRate;
    let critDmg = agent.critDmg;
    Object.values(agent.equippedDiscs).forEach((discId) => {
      const d = G.discs.find((x) => x.id === discId);
      if (d) {
        atk += d.bonusAtk;
        critRate += d.bonusCrit * 0.25;
        critDmg += d.bonusCritDmg * 0.3;
      }
    });
    return {
      atk: Math.round(atk),
      critRate: critRate.toFixed(1),
      critDmg: critDmg.toFixed(1)
    };
  }

  function renderAgentRoster() {
    const ag = G.agents.find((a) => a.id === state.rosterAgentId) || G.agents[0];
    const totals = getAgentTotals(ag);

    els.agentRail.innerHTML = G.agents
      .map(
        (a) => `
      <button type="button" class="agent-rail-card ${a.id === ag.id ? "is-active" : ""}" data-select-agent="${a.id}">
        <img src="${a.portrait}" alt="${a.name}" />
        <div class="rail-meta">
          <div class="rail-name" style="color: ${a.elementColor};">${a.name}</div>
          <div class="rail-sub">${a.role} · LV.${a.level}</div>
          <div class="rail-sub" style="color: var(--paper);">${a.element}</div>
        </div>
      </button>
    `
      )
      .join("");

    els.agentWatermark.textContent = ag.name;
    els.agentAccentSlash.style.background = ag.elementColor;
    els.agentAccentSlash.style.borderColor = ag.elementColor;
    els.agentPortrait.src = ag.portrait;
    els.agentRarity.textContent = ag.rarity;
    els.agentDisplayName.textContent = ag.name;
    els.agentDisplayCn.textContent = `${ag.nameCn}  ·  ${ag.faction}`;
    els.agentQuote.textContent = ag.quote;
    els.agentQuote.style.borderLeftColor = ag.elementColor;

    document.querySelectorAll("[data-agent-tab]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.agentTab === state.rosterTab);
    });

    if (state.rosterTab === "stats") {
      els.agentInspector.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:14px;">
            <span class="sub-kicker">COMBAT TELEMETRY</span>
            <span style="font-family:var(--font-mono); font-size:22px; font-weight:700; color:${ag.elementColor};">LV.${ag.level} / ${ag.maxLevel}</span>
          </div>
          <div class="stat-grid-2">
            <div class="stat-row-box" style="border-left-color:${ag.elementColor};"><span>生命 HP</span><strong>${ag.maxHp.toLocaleString()}</strong></div>
            <div class="stat-row-box" style="border-left-color:${ag.elementColor};"><span>攻击 ATK</span><strong>${totals.atk.toLocaleString()}</strong></div>
            <div class="stat-row-box"><span>暴击率 CRIT</span><strong>${totals.critRate}%</strong></div>
            <div class="stat-row-box"><span>暴击伤害 CDMG</span><strong>${totals.critDmg}%</strong></div>
            <div class="stat-row-box"><span>冲击力 IMPACT</span><strong>${ag.impact}</strong></div>
            <div class="stat-row-box"><span>异常精通 ANOMALY</span><strong>${ag.anomaly}</strong></div>
          </div>
        </div>

        <div class="radar-wrap">${buildRadarSvg(ag.radar, ag.elementColor)}</div>

        <div class="upgrade-bar">
          <button type="button" class="cta-volt" id="btn-level-up">
            <span class="unskew" style="display:inline-block;">⚡ 强化突破 LEVEL UP +1</span>
          </button>
        </div>
      `;
    } else {
      els.agentInspector.innerHTML = `
        <div class="skill-list">
          ${ag.skills
            .map(
              (sk) => `
            <div class="skill-card">
              <div class="skill-card-head">
                <span class="skill-card-name">${sk.name}</span>
                <span class="skill-card-mult">${sk.mult}</span>
              </div>
              <div style="margin-top:4px; font-family:var(--font-mono); font-size:11px; color:var(--cyan);">${sk.tag}</div>
              <div class="skill-card-desc">${sk.desc}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     SCREEN 04: VINYL DRIVE LOADOUT (6-SLOT + REAL-TIME DIFF)
     ------------------------------------------------------------------------ */
  function renderLoadout() {
    const ag = G.agents.find((a) => a.id === state.loadoutAgentId) || G.agents[0];
    els.loadoutAgentName.textContent = `${ag.name} · ${ag.nameCn}`;
    els.vinylCenterAvatar.src = ag.portrait;
    els.activeSlotRoman.textContent = ROMAN[state.activeSlot];
    els.invSlotTitle.textContent = ROMAN[state.activeSlot];

    els.loadoutAgentSwitcher.innerHTML = G.agents
      .map(
        (a) => `
      <button type="button" class="sub-tab ${a.id === ag.id ? "is-active" : ""}" data-loadout-agent="${a.id}">${a.name}</button>
    `
      )
      .join("");

    // Position 6 slots mathematically around center of vinyl-ring-stage
    const radius = 212;
    els.vinylSlots.innerHTML = [1, 2, 3, 4, 5, 6]
      .map((slot) => {
        const ang = ((slot - 1) * 60 - 90) * (Math.PI / 180);
        const dx = Math.round(Math.cos(ang) * radius);
        const dy = Math.round(Math.sin(ang) * radius);
        const eqDisc = G.discs.find((d) => d.id === ag.equippedDiscs[slot]);
        const setInfo = eqDisc ? G.discSets[eqDisc.set] : null;
        return `
          <button type="button" class="vinyl-slot-btn ${slot === state.activeSlot ? "is-active" : ""}" style="left:calc(50% + ${dx}px); top:calc(50% + ${dy}px);" data-vinyl-slot="${slot}">
            <span class="slot-num" style="color:${setInfo ? setInfo.color : "#fff"};">${ROMAN[slot]}</span>
            <span class="slot-set">${setInfo ? setInfo.name : "空槽"}</span>
            <span class="slot-lv">${eqDisc ? `+${eqDisc.level} · ${eqDisc.rarity}` : "—"}</span>
          </button>
        `;
      })
      .join("");

    // Calculate set bonuses
    const counts = {};
    Object.values(ag.equippedDiscs).forEach((id) => {
      const d = G.discs.find((x) => x.id === id);
      if (d) counts[d.set] = (counts[d.set] || 0) + 1;
    });
    els.setBonusPanel.innerHTML = Object.entries(counts)
      .map(([setKey, cnt]) => {
        const s = G.discSets[setKey];
        const twoOn = cnt >= 2;
        const fourOn = cnt >= 4;
        return `
          <div class="set-bonus-item" style="border-left-color: ${s.color}; opacity: ${twoOn ? 1 : 0.45};">
            <div>
              <strong style="color:${s.color};">${s.name} (${cnt} 件)</strong>
              <div style="font-size:12.5px; color:rgba(245,247,250,0.82); margin-top:3px;">
                [2件] ${s.twoPc} ${fourOn ? ` · <strong style="color:var(--volt);">[4件已激活] ${s.fourPc}</strong>` : ""}
              </div>
            </div>
            <span class="keycap xs ${fourOn ? "volt" : ""}">${fourOn ? "4PC" : twoOn ? "2PC" : "1PC"}</span>
          </div>
        `;
      })
      .join("");

    // Filter inventory for current slot (or show matching + cross-slot options cleanly)
    const slotDiscs = G.discs.filter((d) => {
      const matchRarity = state.rarityFilter === "ALL" || d.rarity === state.rarityFilter;
      return matchRarity && (d.slot === state.activeSlot || state.rarityFilter !== "ALL");
    });

    if (!slotDiscs.some((d) => d.id === state.selectedDiscId) && slotDiscs.length > 0) {
      state.selectedDiscId = ag.equippedDiscs[state.activeSlot] || slotDiscs[0].id;
    }

    els.discGrid.innerHTML = slotDiscs
      .map((d) => {
        const isEquipped = ag.equippedDiscs[state.activeSlot] === d.id;
        const setInfo = G.discSets[d.set];
        return `
          <button type="button" class="disc-card r-${d.rarity} ${d.id === state.selectedDiscId ? "is-selected" : ""}" data-select-disc="${d.id}">
            <div class="disc-card-top">
              <span style="color:${setInfo.color};">${setInfo.name}</span>
              <span>[${ROMAN[d.slot]}] +${d.level}</span>
            </div>
            <div class="disc-card-name">${d.name}</div>
            <div class="disc-card-main">${d.mainStat} ${d.mainVal}</div>
            ${isEquipped ? `<span class="equipped-pill">已装配</span>` : ""}
          </button>
        `;
      })
      .join("");

    // Render comparison box
    const currentDisc = G.discs.find((d) => d.id === ag.equippedDiscs[state.activeSlot]);
    const targetDisc = G.discs.find((d) => d.id === state.selectedDiscId) || currentDisc;
    const dAtk = targetDisc && currentDisc ? targetDisc.bonusAtk - currentDisc.bonusAtk : 0;
    const dCrit = targetDisc && currentDisc ? (targetDisc.bonusCrit - currentDisc.bonusCrit).toFixed(1) : "0.0";
    const dCdmg = targetDisc && currentDisc ? (targetDisc.bonusCritDmg - currentDisc.bonusCritDmg).toFixed(1) : "0.0";
    const same = currentDisc && targetDisc && currentDisc.id === targetDisc.id;

    const fmtDiff = (n, suffix) => {
      const v = Number(n);
      if (v > 0) return `<span class="delta-up">▲ +${n}${suffix}</span>`;
      if (v < 0) return `<span class="delta-down">▼ ${n}${suffix}</span>`;
      return `<span style="color:var(--muted);">— 0${suffix}</span>`;
    };

    els.discCompareBox.innerHTML = targetDisc
      ? `
      <div>
        <div class="sub-kicker">${G.discSets[targetDisc.set].name} · ${targetDisc.rarity} 级 · 槽位 ${ROMAN[targetDisc.slot]}</div>
        <div style="font-size:20px; font-weight:900; margin-top:4px;">${targetDisc.name}</div>
        <div style="margin-top:8px; font-size:13px; color:rgba(245,247,250,0.78);">${targetDisc.subs.join(" · ")}</div>
      </div>
      <div style="font-family:var(--font-mono); font-size:13.5px; display:flex; flex-direction:column; gap:6px;">
        <div>攻击对比：${fmtDiff(dAtk, "")}</div>
        <div>暴击对比：${fmtDiff(dCrit, "%")}</div>
        <div>暴伤对比：${fmtDiff(dCdmg, "%")}</div>
      </div>
      <button type="button" class="cta-volt" id="btn-equip-disc" ${same ? "disabled style='opacity:0.45; cursor:default;'" : ""}>
        <span class="unskew" style="display:inline-block;">${same ? "当前已装配" : "替换装配 EQUIP"}</span>
      </button>
    `
      : "";
  }

  /* ------------------------------------------------------------------------
     SCREEN 05: MISSIONS MAP
     ------------------------------------------------------------------------ */
  function renderMissions() {
    const m = G.missions.find((x) => x.id === state.activeMissionId) || G.missions[0];
    const mult = state.difficulty === "extreme" ? 1.5 : 1;

    els.mapNodes.innerHTML = G.missions
      .map(
        (node) => `
      <button type="button" class="map-node-btn ${node.id === m.id ? "is-active" : ""}" style="left:${node.x}%; top:${node.y}%;" data-select-mission="${node.id}">
        <div class="map-pin" style="border-color:${node.riskColor};"><span>${node.code.slice(-2)}</span></div>
        <div class="map-node-label">${node.title}</div>
      </button>
    `
      )
      .join("");

    els.missionBriefCard.innerHTML = `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="sub-kicker">${m.code} // ${m.district}</span>
          <span class="sticker-tag" style="background:${m.riskColor}; color:${m.riskColor === "#D9FF00" ? "#000" : "#fff"}; font-size:12px;">${m.risk}</span>
        </div>
        <h3 style="margin:14px 0 8px; font-size:32px; font-weight:900;">${m.title}</h3>
        <p style="margin:0; font-size:15px; line-height:1.65; color:rgba(245,247,250,0.82);">${m.summary}</p>
      </div>

      <div class="stat-grid-2">
        <div class="stat-row-box"><span>推荐等级</span><strong>LV.${Math.round(m.recLevel + (state.difficulty === "extreme" ? 5 : 0))}</strong></div>
        <div class="stat-row-box"><span>奖励倍率</span><strong style="color:var(--volt);">×${mult.toFixed(1)}</strong></div>
      </div>

      <div>
        <div class="sub-kicker" style="margin-bottom:8px;">TARGET BOSS &amp; WEAKNESS</div>
        <div style="padding:12px 16px; background:var(--elevated); border-left:4px solid var(--crimson); font-weight:700;">
          ${m.boss} · 推荐属性：${m.recElements.join(" / ")}
        </div>
      </div>

      <div>
        <div class="sub-kicker" style="margin-bottom:10px;">DROP REWARDS</div>
        <div class="reward-chips">
          ${m.rewards.map((r) => `<div class="reward-chip r-${r.rarity}">${r.name} <span style="color:var(--volt);">${r.qty}</span></div>`).join("")}
        </div>
      </div>

      <button type="button" class="cta-volt" id="btn-deploy-mission">
        <span class="unskew" style="display:inline-block;">▶ 立即部署出击 DEPLOY</span>
      </button>
    `;
  }

  /* ------------------------------------------------------------------------
     SCREEN 06: UI KIT TOKENS
     ------------------------------------------------------------------------ */
  function renderUiKit() {
    els.kitTokens.innerHTML = G.tokens
      .map(
        (t) => `
      <button type="button" class="token-tile" data-copy-hex="${t.hex}" title="${t.role}">
        <div class="token-swatch" style="background:${t.hex};"></div>
        <div class="token-name">${t.name}</div>
        <div class="token-hex">${t.hex}</div>
      </button>
    `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Event Bindings
     ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener("resize", fitStage);

    // Dock navigation
    document.querySelectorAll(".dock-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchScreen(btn.dataset.screen, true));
    });

    // Global click delegation
    document.addEventListener("click", (e) => {
      const goto = e.target.closest("[data-goto-screen]");
      if (goto) {
        switchScreen(goto.dataset.gotoScreen, true);
        return;
      }

      const swap = e.target.closest("[data-swap-idx]");
      if (swap) {
        playSfx("slash");
        state.activeAgentIdx = Number(swap.dataset.swapIdx);
        renderCombatHud();
        showToast(`切换主控特工 → ${combatSquad[state.activeAgentIdx].name}`);
        return;
      }

      const chainPick = e.target.closest("[data-chain-pick]");
      if (chainPick) {
        closeChainAttack(Number(chainPick.dataset.chainPick));
        return;
      }

      const selAgent = e.target.closest("[data-select-agent]");
      if (selAgent) {
        playSfx("click");
        state.rosterAgentId = selAgent.dataset.selectAgent;
        renderAgentRoster();
        return;
      }

      const agentTab = e.target.closest("[data-agent-tab]");
      if (agentTab) {
        playSfx("click");
        state.rosterTab = agentTab.dataset.agentTab;
        renderAgentRoster();
        return;
      }

      if (e.target.closest("#btn-level-up")) {
        const ag = G.agents.find((a) => a.id === state.rosterAgentId);
        if (ag) {
          playSfx("ult");
          ag.level = Math.min(ag.maxLevel + 10, ag.level + 1);
          ag.atk += 48;
          ag.maxHp += 180;
          renderAgentRoster();
          showToast(`⚡ ${ag.name} 强化至 LV.${ag.level}（ATK +48 / HP +180）`);
        }
        return;
      }

      const loadAgent = e.target.closest("[data-loadout-agent]");
      if (loadAgent) {
        playSfx("click");
        state.loadoutAgentId = loadAgent.dataset.loadoutAgent;
        renderLoadout();
        return;
      }

      const vSlot = e.target.closest("[data-vinyl-slot]");
      if (vSlot) {
        playSfx("click");
        state.activeSlot = Number(vSlot.dataset.vinylSlot);
        const ag = G.agents.find((a) => a.id === state.loadoutAgentId);
        if (ag) state.selectedDiscId = ag.equippedDiscs[state.activeSlot];
        renderLoadout();
        return;
      }

      const rFilter = e.target.closest("[data-rarity]");
      if (rFilter) {
        playSfx("click");
        state.rarityFilter = rFilter.dataset.rarity;
        document.querySelectorAll("[data-rarity]").forEach((b) => b.classList.toggle("is-active", b === rFilter));
        renderLoadout();
        return;
      }

      const selDisc = e.target.closest("[data-select-disc]");
      if (selDisc) {
        playSfx("click");
        state.selectedDiscId = selDisc.dataset.selectDisc;
        renderLoadout();
        return;
      }

      if (e.target.closest("#btn-equip-disc")) {
        const ag = G.agents.find((a) => a.id === state.loadoutAgentId);
        const disc = G.discs.find((d) => d.id === state.selectedDiscId);
        if (ag && disc) {
          playSfx("slash");
          ag.equippedDiscs[state.activeSlot] = disc.id;
          renderLoadout();
          renderAgentRoster();
          showToast(`已为 ${ag.name} 槽位 ${ROMAN[state.activeSlot]} 装配「${disc.name}」`);
        }
        return;
      }

      const selMission = e.target.closest("[data-select-mission]");
      if (selMission) {
        playSfx("click");
        state.activeMissionId = selMission.dataset.selectMission;
        renderMissions();
        return;
      }

      const diffBtn = e.target.closest("[data-diff]");
      if (diffBtn) {
        playSfx("click");
        state.difficulty = diffBtn.dataset.diff;
        document.querySelectorAll("[data-diff]").forEach((b) => b.classList.toggle("is-active", b === diffBtn));
        renderMissions();
        return;
      }

      if (e.target.closest("#btn-deploy-mission")) {
        const m = G.missions.find((x) => x.id === state.activeMissionId);
        if (m) {
          document.getElementById("boss-name").textContent = m.boss;
        }
        switchScreen("combat", true);
        showToast("信号同步完成 — 已空降目标空洞！");
        return;
      }

      const copyHex = e.target.closest("[data-copy-hex]");
      if (copyHex) {
        playSfx("click");
        const hex = copyHex.dataset.copyHex;
        navigator.clipboard?.writeText(hex).catch(() => {});
        showToast(`已复制 Color Token：${hex}`);
      }
    });

    // Combat buttons
    document.getElementById("btn-attack").addEventListener("click", () => triggerCombatAction("attack"));
    document.getElementById("btn-dodge").addEventListener("click", () => triggerCombatAction("dodge"));
    document.getElementById("btn-special").addEventListener("click", () => triggerCombatAction("special"));
    document.getElementById("btn-ult").addEventListener("click", () => triggerCombatAction("ult"));

    document.getElementById("sim-hit-btn").addEventListener("click", () => {
      playSfx("hit");
      const active = combatSquad[state.activeAgentIdx];
      active.liveHp = Math.max(1200, active.liveHp - 1850);
      els.damageFlash.classList.remove("is-hit");
      void els.damageFlash.offsetWidth;
      els.damageFlash.classList.add("is-hit");
      renderCombatHud();
      showToast(`⚠ ${active.name} 受到重击 -1,850 HP（已触发残影血条与红屏反馈）`);
    });

    document.getElementById("sim-chain-btn").addEventListener("click", () => {
      state.bossDaze = 100;
      renderCombatHud();
      openChainAttack();
    });

    document.getElementById("sim-reset-btn").addEventListener("click", () => {
      playSfx("click");
      state.bossHp = state.bossMaxHp;
      state.bossDaze = 45;
      state.combo = 12;
      state.ultDb = 3000;
      combatSquad.forEach((c) => {
        c.liveHp = c.maxHp;
        c.liveEnergy = 85;
      });
      renderCombatHud();
      showToast("已重置实机演练状态");
    });

    document.getElementById("chain-cancel-btn").addEventListener("click", () => closeChainAttack());

    // Dock utility toggles
    els.inputModeBtn.addEventListener("click", () => {
      playSfx("click");
      const order = ["pc", "xbox", "ps"];
      state.inputMode = order[(order.indexOf(state.inputMode) + 1) % order.length];
      updateKeyPrompts();
      renderCombatHud();
      showToast(`已切换输入提示图标 → ${G.inputHints[state.inputMode].label}`);
    });

    els.safeZoneBtn.addEventListener("click", () => {
      playSfx("click");
      state.safeZones = !state.safeZones;
      els.safeZoneOverlay.classList.toggle("is-hidden", !state.safeZones);
      els.safeZoneBtn.classList.toggle("is-on", state.safeZones);
    });

    els.sfxBtn.addEventListener("click", () => {
      state.sfx = !state.sfx;
      els.sfxBtn.textContent = state.sfx ? "音效：开" : "音效：关";
    });

    els.fullscreenBtn.addEventListener("click", () => {
      playSfx("click");
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
        document.body.classList.add("is-immersive");
        showToast("已进入 16:9 沉浸模式（按 F 或 ESC 退出）");
      } else {
        document.exitFullscreen?.().catch(() => {});
        document.body.classList.remove("is-immersive");
      }
      setTimeout(fitStage, 80);
    });

    document.addEventListener("fullscreenchange", () => {
      if (!document.fullscreenElement) {
        document.body.classList.remove("is-immersive");
        setTimeout(fitStage, 80);
      }
    });

    // Keyboard shortcuts for genuine PC game feel
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.chainOpen) {
          closeChainAttack();
        } else if (document.body.classList.contains("is-immersive")) {
          document.body.classList.remove("is-immersive");
          setTimeout(fitStage, 50);
        } else if (state.screen !== "lobby") {
          switchScreen("lobby", true);
        }
        return;
      }

      if (state.screen === "combat" && !state.chainOpen) {
        const k = e.key.toLowerCase();
        if (k === "j") triggerCombatAction("attack");
        if (e.code === "Space") { e.preventDefault(); triggerCombatAction("dodge"); }
        if (k === "e") triggerCombatAction("special");
        if (k === "q") triggerCombatAction("ult");
        if (k === "1" || k === "2" || k === "3") {
          state.activeAgentIdx = Number(k) - 1;
          playSfx("slash");
          renderCombatHud();
        }
      }
    });
  }

  // Init all views
  fitStage();
  updateKeyPrompts();
  renderCombatHud();
  renderAgentRoster();
  renderLoadout();
  renderMissions();
  renderUiKit();
  bindEvents();
})();
