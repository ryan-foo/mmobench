// Interactive animations, 5-hero dungeon theater, and SVG charts for MMObench

const DUNGEON_ENCOUNTERS = [
  {
    id: "final-boss",
    tab: "4 · Final Boss Clear (5/5 Unseen)",
    dot: "#1f9d5c",
    video: "./assets/videos/client-4-final-boss-clear.mp4",
    poster: "./assets/images/dungeon-final-boss.jpg",
    title: "Gravewyrm Sanctum · Final Boss (Unseen Seed)",
    ruleTag: "Rule learned: Pillar LOS step-in to Tank",
    ruleDetail: "When spells fail repeatedly behind a dungeon pillar, casters walk onto the Warrior's coordinates and cast from there—fixing the bug where DPS stood idle while the Tank died.",
    party: [
      { role: "Warrior (Tank)", hp: 64, res: 72, color: "#0095cf", act: "SHIELD_SLAM · hold boss" },
      { role: "Priest", hp: 88, res: 61, color: "#1f9d5c", act: "SMITE · self-heal only" },
      { role: "Mage", hp: 92, res: 54, color: "#7c3aed", act: "STEP_TO_TANK -> FROSTBOLT" },
      { role: "Rogue", hp: 79, res: 65, color: "#cf9600", act: "BACKSTAB · tank target" },
      { role: "Hunter", hp: 95, res: 68, color: "#eb6834", act: "AIMED_SHOT · clear LOS" }
    ],
    caption: "Final boss on a held-out seed in the real World of ClaudeCraft client. Every 20 Hz action for all five characters comes from one ~300-line JavaScript function written by Claude Opus 5.5."
  },
  {
    id: "first-pull",
    tab: "1 · First Pull (Drag-back)",
    dot: "#0095cf",
    video: "./assets/videos/client-1-first-pull.mp4",
    poster: "./assets/images/gameplay.jpg",
    title: "Sanctum Entrance · Single-Pack Pull & Drag-Back",
    ruleTag: "Overruled prompt: Drag back vs. fight in place",
    ruleDetail: "The prompt tells the agent to fight where you stand. Test runs showed patrols chain-aggroing, so the policy pulls with the Warrior alone and drags enemies back to the trailing party.",
    party: [
      { role: "Warrior (Tank)", hp: 86, res: 45, color: "#0095cf", act: "RANGED_PULL -> KITE_BACK" },
      { role: "Priest", hp: 100, res: 94, color: "#1f9d5c", act: "TRAIL_18YD · wait pull" },
      { role: "Mage", hp: 100, res: 90, color: "#7c3aed", act: "ASSIST_TANK_TARGET" },
      { role: "Rogue", hp: 96, res: 80, color: "#cf9600", act: "ENGAGE_AFTER_THREAT" },
      { role: "Hunter", hp: 100, res: 88, color: "#eb6834", act: "AUTO_SHOT · max range" }
    ],
    caption: "The opening pull: one enemy at a time, dragged back away from the next pack while four teammates hold spacing behind the Warrior."
  },
  {
    id: "korgath",
    tab: "2 · Boss 1: Korgath",
    dot: "#cf9600",
    video: "./assets/videos/client-2-korgath.mp4",
    poster: "./assets/images/gameplay.jpg",
    title: "Boss 1 · Korgath (No-Food Regen Gate)",
    ruleTag: "Overruled prompt: Never eat food + ally-heal bug found",
    ruleDetail: "Both runs discovered two hidden simulator truths: standing still regenerates HP faster than eating food, and the interface lacks an ally-target action so Priest heals only land on the Priest.",
    party: [
      { role: "Warrior (Tank)", hp: 58, res: 82, color: "#0095cf", act: "DEFENSIVE_STANCE · taunt" },
      { role: "Priest", hp: 91, res: 70, color: "#1f9d5c", act: "DPS_ROTATION (no ally API)" },
      { role: "Mage", hp: 89, res: 48, color: "#7c3aed", act: "FIREBALL · burst window" },
      { role: "Rogue", hp: 74, res: 40, color: "#cf9600", act: "EVISCERATE · 5 combo" },
      { role: "Hunter", hp: 93, res: 63, color: "#eb6834", act: "SERPENT_STING · focus" }
    ],
    caption: "Waiting for passive full-health regen before a boss pull (skipping food entirely) and burning Korgath down without relying on single-target ally healing."
  },
  {
    id: "velkhar",
    tab: "3 · Necromancer Velkhar",
    dot: "#dc1f82",
    video: "./assets/videos/client-3-velkhar.mp4",
    poster: "./assets/images/dungeon-velkhar.jpg",
    title: "Boss 2 · Grand Necromancer Velkhar (Skeleton Adds)",
    ruleTag: "Rule learned: Next-living tank failover + add focus",
    ruleDetail: "Velkhar raises waves of skeletons mid-fight. All DPS lock onto the primary threat vector, and if the Warrior drops, the next living character seamlessly inherits pull/lead duty.",
    party: [
      { role: "Warrior (Tank)", hp: 49, res: 90, color: "#0095cf", act: "CLEAVE · skeleton wave" },
      { role: "Priest", hp: 77, res: 52, color: "#1f9d5c", act: "SELF_SHIELD ·holy_nova" },
      { role: "Mage", hp: 82, res: 39, color: "#7c3aed", act: "ARCANE_EXPLOSION · adds" },
      { role: "Rogue", hp: 68, res: 55, color: "#cf9600", act: "BLADE_FLURRY · boss lock" },
      { role: "Hunter", hp: 88, res: 44, color: "#eb6834", act: "MULTI_SHOT · Velkhar" }
    ],
    caption: "Grand Necromancer Velkhar summoning skeleton waves; the badge beneath his nameplate tracks active enemies on the five-hero party."
  },
  {
    id: "full-3x",
    tab: "5 · Full Clear (3× Speed)",
    dot: "#111111",
    video: "./assets/videos/full-run-3x.mp4",
    poster: "./assets/images/dungeon-final-boss.jpg",
    title: "Complete Gravewyrm Sanctum Clear (3× Replay)",
    ruleTag: "4.7m mean clear · 0.6 party deaths · 2 independent runs",
    ruleDetail: "Run 1 (54m wall time) and Run 2 (100m wall time, separate workspace, 2% text overlap) both went 0/3 -> 3/3 on turn 1 and cleared 5 of 5 unseen evaluation seeds.",
    party: [
      { role: "Warrior (Tank)", hp: 82, res: 65, color: "#0095cf", act: "PACE_PULLS · 4.7m clear" },
      { role: "Priest", hp: 94, res: 76, color: "#1f9d5c", act: "DPS + SELF_HEAL" },
      { role: "Mage", hp: 91, res: 62, color: "#7c3aed", act: "LOS_CHECK + BURST" },
      { role: "Rogue", hp: 85, res: 70, color: "#cf9600", act: "MELEE_UPTIME · loot" },
      { role: "Hunter", hp: 96, res: 74, color: "#eb6834", act: "RANGED_FOCUS" }
    ],
    caption: "End-to-end dungeon clear at 3× speed: entrance trash packs, Korgath, Velkhar, and the final boss with zero human input."
  }
];

// Exact step curves from time-to-level-8h.png (0..480 sim-minutes)
const EIGHT_HOUR_CURVES = [
  {
    id: "ag30-med",
    label: "Agentic Gemini · 30m-episode median (Lvl 9)",
    color: "#dc1f82",
    width: 2.8,
    opacity: 1,
    steps: [[0,1],[3.5,2],[11.5,3],[20,4],[31,5],[47,6],[77.5,7],[151.5,8],[244.5,9],[480,9]]
  },
  {
    id: "ag30-s1",
    label: "Agentic Gemini · Seed A (Lvl 9)",
    color: "#dc1f82",
    width: 1.2,
    opacity: 0.38,
    steps: [[0,1],[2.5,2],[9,3],[19,4],[30,5],[44,6],[69,7],[143,8],[197,9],[480,9]]
  },
  {
    id: "ag30-s3",
    label: "Agentic Gemini · Seed C (Lvl 8)",
    color: "#dc1f82",
    width: 1.2,
    opacity: 0.38,
    steps: [[0,1],[4.5,2],[12,3],[22,4],[32,5],[50,6],[78,7],[178.5,8],[480,8]]
  },
  {
    id: "ag8h-med",
    label: "Agentic Gemini · 8h-episode median (Lvl 2)",
    color: "#1f9d5c",
    width: 2.3,
    opacity: 1,
    steps: [[0,1],[7,2],[480,2]]
  },
  {
    id: "ag8h-best",
    label: "Agentic Gemini · 8h strong seed (Lvl 8)",
    color: "#1f9d5c",
    width: 1.3,
    opacity: 0.45,
    steps: [[0,1],[7,2],[27.5,3],[56,4],[83,5],[120.5,6],[217,7],[407,8],[480,8]]
  },
  {
    id: "classic",
    label: "Classic blind Codex / Gemini & Starting bot (Lvl 1)",
    color: "#0095cf",
    width: 2.1,
    opacity: 0.9,
    steps: [[0,1],[480,1]]
  }
];

const LONG_39H_PTS = [
  [0, 1], [0.78, 5], [7.7, 10], [23.0, 15], [39.0, 18]
];

const GEAR_ABLATIONS = [
  {
    id: "l20-best",
    label: "Lvl 20 · Best Gear (Benchmark)",
    cleared: 5,
    seeds: [true, true, true, true, true],
    note: "Both independent Opus 5.5 policies clear 5 of 5 unseen seeds (4.7m & 6.1m mean time, 0.6 party deaths)."
  },
  {
    id: "l19-best",
    label: "Lvl 19 · Best Gear (−1 Level)",
    cleared: 1,
    seeds: [false, true, false, false, false],
    note: "Dropping a single character level cuts unseen clears from 5/5 to 1/5—showing how razor-thin the survival margin is."
  },
  {
    id: "l18-best",
    label: "Lvl 18 · Best Gear (−2 Levels)",
    cleared: 0,
    seeds: [false, false, false, false, false],
    note: "0 of 5 unseen seeds cleared. Incoming boss damage outpaces passive regen + DPS race."
  },
  {
    id: "l20-nogear",
    label: "Lvl 20 · No Gear",
    cleared: 0,
    seeds: [false, false, false, false, false],
    note: "0 of 5 unseen seeds cleared. Level 19 and no-gear remain open unsolved rungs of MMObench."
  },
  {
    id: "starter-best",
    label: "Starting Hand-Written Policy · Lvl 20 Best Gear",
    cleared: 0,
    seeds: [false, false, false, false, false],
    note: "0 of 5 cleared (wipes in ~2 minutes every time)—proving gear alone is nowhere near sufficient without the learned policy."
  }
];

const PLUMBING_BUGS = [
  {
    title: "Bug 1 · Reply Parser Dropped JSON/Fence Wrappers",
    falseBelief: "\"Gemini cannot even write valid JavaScript syntax.\"",
    reality: "Our regex extractor missed valid code wrapped inside JSON strings or nested fences. Fixing the parser recovered 35 of 37 archived 'compile failures' immediately, dropping live compile errors to 4/60 and 0/60.",
    metricLeft: "2 / 37 parsed",
    metricRight: "37 / 37 valid JS (35 recovered)"
  },
  {
    title: "Bug 2 · Perverse Score: XP Divided by Deaths",
    falseBelief: "\"The candidate policy regressed badly—discard it.\"",
    reality: "Respawning is fast and cheap in World of ClaudeCraft. Our XP/deaths formula threw away the fastest leveler the benchmark had ever produced (Level 4 across all 3 unseen seeds). Switching to lifetime XP + side-by-side death reporting unlocked Level 18.",
    metricLeft: "Discarded as 'regression'",
    metricRight: "Fastest Lvl 4 unseen policy"
  },
  {
    title: "Bug 3 · Flipped Compass Bearing Sign (10 Campaigns)",
    falseBelief: "\"Language models fundamentally struggle with 2D spatial facing.\"",
    reality: "Turn direction in the observation was inverted against its own docstring for ten straight campaigns—every policy steered away from its target! Relative rankings held, but every pre-fix absolute score was artificially depressed.",
    metricLeft: "+Δθ steered AWAY",
    metricRight: "+Δθ aligned to game world"
  }
];

/* -------------------------------------------------------
 * Chrome: Agent View & Scroll-Spy TOC
 * ----------------------------------------------------- */
function initChrome() {
  if (location.hostname === "127.0.0.1" || location.hostname === "localhost") {
    document.querySelectorAll("[data-sibling-azerothbench]").forEach((a) => {
      a.href = `http://${location.hostname}:4410/`;
    });
    document.querySelectorAll("[data-sibling-limits]").forEach((a) => {
      a.href = `http://${location.hostname}:4410/limits.html`;
    });
  }
  const toggle = document.getElementById("agent-view-btn");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const on = document.documentElement.classList.toggle("agent-view");
      toggle.textContent = on ? "Reader view" : "Agent view";
      toggle.setAttribute("aria-pressed", String(on));
    });
  }

  const tocLinks = Array.from(document.querySelectorAll(".toc a[href^='#']"));
  const targets = tocLinks
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);

  const onScroll = () => {
    const y = window.scrollY + 120;
    let active = targets[0];
    for (const el of targets) if (el.offsetTop <= y) active = el;
    for (const a of tocLinks) {
      if (active && a.getAttribute("href") === `#${active.id}`) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* -------------------------------------------------------
 * 1. Animated Hero Stage: Classic Blind vs Workbench vs 5-Party
 * ----------------------------------------------------- */
function initHeroStage() {
  const root = document.getElementById("mmo-hero-stage");
  if (!root) return;

  let mode = "workbench"; // classic | workbench | party
  const tabs = root.querySelectorAll("[data-mmo-track]");
  const caption = document.getElementById("mmo-hero-caption");
  const fbBox = document.getElementById("mmo-fb-box");
  const fbT1 = document.getElementById("mmo-fb-t1");
  const fbT2 = document.getElementById("mmo-fb-t2");
  const worldTitle = document.getElementById("mmo-world-title");
  const thoughtEl = document.getElementById("mmo-thought");
  const curveClassic = document.getElementById("mmo-curve-classic");
  const curveAgentic = document.getElementById("mmo-curve-agentic");
  const partyGroup = document.getElementById("mmo-party-nodes");
  const soloGroup = document.getElementById("mmo-solo-node");

  const trackMeta = {
    classic: {
      fbFill: "#fef2f7",
      fbStroke: "#dc1f82",
      fb1: "Feedback: 1 Summary Scalar",
      fb2: "No source search · No test runs",
      wTitle: "UNSEEN SEEDS · 0 / 9 IMPROVING",
      captions: "<strong>Track 1 · Classic Blind Completion (0 of 9 improving runs):</strong> The model emits a new JS function body per turn and receives only a single scalar summary line back. Even moving from Gemini 3.5 Flash to 3.1 Pro changed nothing (5.1 vs 5.5)—and my own hand-tuned starting bot lost to random buttons on unseen seeds (7.4 vs 23.0)."
    },
    workbench: {
      fbFill: "#e5f5fc",
      fbStroke: "#0095cf",
      fb1: "Workbench: Source + Event Journal",
      fb2: "15s = 30m fast evaluator (16–70×)",
      wTitle: "SAME FLASH MODEL · 3/3 WIN → LVL 18",
      captions: "<strong>Track 2 · Agentic Workbench (3 of 3 improving → Level 18):</strong> Give the exact same Gemini 3.5 Flash a real file, searchable game source (10–30 greps/run), full kill/death journals, and a 15-second evaluator before submitting: it beats the baseline in 3/3 runs and reaches Level 18 of 20 on unseen seeds."
    },
    party: {
      fbFill: "#e3f6ec",
      fbStroke: "#1f9d5c",
      fb1: "1 Program → 5 Heroes @ 20 Hz",
      fb2: "Per-hero combat logs · Pinned hash",
      wTitle: "GRAVEWYRM SANCTUM · 5/5 UNSEEN",
      captions: "<strong>Track 3 · Coordinated 5-Character Dungeon (5 of 5 unseen seeds):</strong> One ~300-line JavaScript function controls Tank, Priest, Mage, Rogue, and Hunter simultaneously at 20 Hz. Across two separate workspaces (2% code overlap), Claude Opus 5.5 went 0/3 → 3/3 on turn 1 and cleared all 5 unseen seeds in 4.7 minutes."
    }
  };

  function setTrack(next) {
    mode = next;
    tabs.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.mmoTrack === mode)));
    const m = trackMeta[mode];
    if (fbBox) { fbBox.setAttribute("fill", m.fbFill); fbBox.setAttribute("stroke", m.fbStroke); }
    if (fbT1) fbT1.textContent = m.fb1;
    if (fbT2) fbT2.textContent = m.fb2;
    if (worldTitle) worldTitle.textContent = m.wTitle;
    if (caption) caption.innerHTML = m.captions;
    if (curveClassic) curveClassic.style.opacity = mode === "classic" ? "1" : "0.25";
    if (curveAgentic) curveAgentic.style.opacity = mode === "classic" ? "0.18" : "1";
    if (partyGroup) partyGroup.style.opacity = mode === "party" ? "1" : "0";
    if (soloGroup) soloGroup.style.opacity = mode === "party" ? "0" : "1";
  }

  tabs.forEach((b) => b.addEventListener("click", () => setTrack(b.dataset.mmoTrack)));
  setTrack("workbench");

  const thoughtsByMode = {
    classic: ["\"Score: 5.1 ... what happened?\"", "\"Blind edit #7 -> no gain\"", "\"0/9 runs beat baseline\""],
    workbench: ["\"grep 'regen' src/ -> skip food\"", "\"eval 30m in 15s (run #42)\"", "\"Unseen seeds: Level 18 ✓\""],
    party: ["\"Priest heal has no ally target!\"", "\"Pillar blocks LOS -> step to Tank\"", "\"5/5 unseen seeds in 4.7m ✓\""]
  };

  const heroDots = [0, 1, 2, 3, 4].map((i) => document.getElementById(`mmo-pdot-${i}`));
  const bossDot = document.getElementById("mmo-boss-dot");
  const soloDot = document.getElementById("mmo-solo-hunter");

  function animate(now) {
    const t = (now * 0.001) % 8.0;
    const list = thoughtsByMode[mode];
    const msg = list[Math.floor((now * 0.001) / 2.6) % list.length];
    if (thoughtEl && thoughtEl.textContent !== msg) thoughtEl.textContent = msg;

    // Animate 5-party formation vs Boss in right panel
    if (mode === "party") {
      const pullPhase = Math.sin(t * 1.2) * 8;
      const basePos = [
        [682 + pullPhase, 148],       // Warrior Tank in front
        [616, 118 + Math.sin(t * 2) * 3], // Priest
        [626, 148 + Math.cos(t * 2) * 4], // Mage stepping in for LOS
        [692 + pullPhase, 166],       // Rogue melee
        [612, 180]                    // Hunter ranged
      ];
      heroDots.forEach((el, i) => {
        if (el) el.setAttribute("transform", `translate(${basePos[i][0].toFixed(1)}, ${basePos[i][1].toFixed(1)})`);
      });
      if (bossDot) bossDot.setAttribute("transform", `translate(${(724 + pullPhase * 0.6).toFixed(1)}, 148)`);
    } else if (soloDot) {
      const rad = t * 0.85;
      const r = mode === "classic" ? 10 : 38;
      const sx = (mode === "classic" ? 645 : 685) + Math.cos(rad) * r;
      const sy = 154 + Math.sin(rad) * (r * 0.65);
      soloDot.setAttribute("transform", `translate(${sx.toFixed(1)}, ${sy.toFixed(1)})`);
    }

    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

/* -------------------------------------------------------
 * 2. Interactive 5-Hero Dungeon Theater
 * ----------------------------------------------------- */
function initDungeonTheater() {
  const pillWrap = document.getElementById("dungeon-tabs");
  const video = document.getElementById("dungeon-video");
  const playBtn = document.getElementById("dungeon-play-btn");
  const scrub = document.getElementById("dungeon-scrub");
  const timeLbl = document.getElementById("dungeon-time");
  const partyList = document.getElementById("dungeon-party-rows");
  if (!pillWrap || !video || !partyList) return;

  pillWrap.innerHTML = DUNGEON_ENCOUNTERS.map((e, i) => `
    <button type="button" class="moment-btn" data-enc="${i}" aria-pressed="${i === 0}">
      <i style="background:${e.dot}"></i>${e.tab}
    </button>
  `).join("");

  let active = DUNGEON_ENCOUNTERS[0];

  function renderParty(jitter = 0) {
    partyList.innerHTML = active.party.map((p, idx) => {
      const hp = Math.max(25, Math.min(100, Math.round(p.hp + Math.sin(jitter + idx * 1.4) * 4)));
      return `
        <div style="padding:5px 7px;border:1px solid #ecece6;border-radius:5px;background:#fcfcfa">
          <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:600">
            <span style="display:inline-flex;align-items:center;gap:5px">
              <i style="width:7px;height:7px;border-radius:2px;background:${p.color};display:inline-block"></i>${p.role}
            </span>
            <span style="font-family:var(--font-mono);font-size:10px;color:#555">${hp}% HP</span>
          </div>
          <div class="io-bar" style="margin:3px 0 4px"><i style="width:${hp}%;background:${p.color}"></i></div>
          <div style="font-family:var(--font-mono);font-size:9.5px;color:#1f242b">${p.act}</div>
        </div>
      `;
    }).join("");
  }

  function selectEncounter(idx) {
    active = DUNGEON_ENCOUNTERS[idx];
    pillWrap.querySelectorAll(".moment-btn").forEach((b, i) => b.setAttribute("aria-pressed", String(i === idx)));
    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt("dungeon-hud-title", active.title);
    setTxt("dungeon-rule-tag", active.ruleTag);
    setTxt("dungeon-rule-detail", active.ruleDetail);
    setTxt("dungeon-caption", active.caption);
    renderParty(0);

    if (video.getAttribute("data-src") !== active.video) {
      video.setAttribute("data-src", active.video);
      video.poster = active.poster;
      video.src = active.video;
      video.muted = true;
      video.play().catch(() => {});
      if (playBtn) playBtn.textContent = "Pause";
    }
  }

  pillWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-enc]");
    if (btn) selectEncounter(Number(btn.dataset.enc));
  });

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (video.paused) { video.play().catch(() => {}); playBtn.textContent = "Pause"; }
      else { video.pause(); playBtn.textContent = "Play"; }
    });
  }
  video.addEventListener("timeupdate", () => {
    if (!video.duration) return;
    if (scrub) scrub.value = String((video.currentTime / video.duration) * 100);
    if (timeLbl) timeLbl.textContent = `${video.currentTime.toFixed(1)}s / ${video.duration.toFixed(1)}s`;
  });
  if (scrub) {
    scrub.addEventListener("input", () => {
      if (video.duration) video.currentTime = (Number(scrub.value) / 100) * video.duration;
    });
  }

  let tickCount = 0;
  setInterval(() => {
    tickCount += 0.35;
    renderParty(tickCount);
  }, 450);

  selectEncounter(0);
}

/* -------------------------------------------------------
 * 3. Interactive Unseen-Seed Leveling Curves + Gear Ablation + 3 Bugs
 * ----------------------------------------------------- */
function initChartsAndDiagnostics() {
  // Chart 1: 8-hour step curves vs 39-hour Level 18 horizon
  const lvlSvg = document.getElementById("mmo-level-svg");
  const horizonBtns = document.querySelectorAll("[data-horizon]");
  if (lvlSvg) {
    let horizon = "8h";
    const W = 740, H = 240, pad = { l: 44, r: 22, t: 18, b: 32 };
    const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;

    function drawLevelChart() {
      let s = "";
      if (horizon === "8h") {
        const xOf = (m) => pad.l + (m / 480) * pw;
        const yOf = (lv) => pad.t + (1 - (lv - 1) / 8.5) * ph;
        for (let lv = 1; lv <= 9; lv++) {
          const y = yOf(lv).toFixed(1);
          s += `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="#efefea"/>`;
          s += `<text x="${pad.l - 8}" y="${Number(y) + 3.5}" text-anchor="end" font-size="10.5" fill="#777770">${lv}</text>`;
        }
        for (const m of [0, 100, 200, 300, 400, 480]) {
          s += `<text x="${xOf(m).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="#777770">${m}m</text>`;
        }
        for (const c of EIGHT_HOUR_CURVES) {
          // Build crisp step-function path
          let d = "";
          c.steps.forEach(([m, lv], idx) => {
            const x = xOf(m).toFixed(1), y = yOf(lv).toFixed(1);
            if (idx === 0) d += `M${x},${y}`;
            else {
              const prevY = yOf(c.steps[idx - 1][1]).toFixed(1);
              d += ` L${x},${prevY} L${x},${y}`;
            }
          });
          s += `<path d="${d}" fill="none" stroke="${c.color}" stroke-width="${c.width}" opacity="${c.opacity}"/>`;
        }
        s += `<text x="${xOf(252)}" y="${yOf(9) - 6}" font-size="10.5" font-weight="600" fill="#ab1262">Agentic Gemini (30m ep): Lvl 9, 9, 8 on unseen seeds</text>`;
        s += `<text x="${xOf(260)}" y="${yOf(2) - 6}" font-size="10" font-weight="600" fill="#136e3e">8h campaign median (Lvl 2; 1 strong seed reaches Lvl 8)</text>`;
        s += `<text x="${xOf(260)}" y="${yOf(1) - 6}" font-size="10" font-weight="600" fill="#006f9c">Classic blind &amp; hand-written baseline (Lvl 1)</text>`;
      } else {
        // 39-hour Level 18 unseen seed progression
        const xOf = (h) => pad.l + (h / 40) * pw;
        const yOf = (lv) => pad.t + (1 - (lv - 1) / 19) * ph;
        for (const lv of [1, 5, 10, 15, 18, 20]) {
          const y = yOf(lv).toFixed(1);
          s += `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="#efefea"/>`;
          s += `<text x="${pad.l - 8}" y="${Number(y) + 3.5}" text-anchor="end" font-size="10.5" fill="#777770">${lv}</text>`;
        }
        for (const h of [0, 8, 16, 24, 32, 39]) {
          s += `<text x="${xOf(h).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="#777770">${h}h</text>`;
        }
        const pts = LONG_39H_PTS.map(([h, lv]) => `${xOf(h).toFixed(1)},${yOf(lv).toFixed(1)}`).join(" ");
        s += `<polyline points="${pts}" fill="none" stroke="#0095cf" stroke-width="2.6"/>`;
        for (const [h, lv] of LONG_39H_PTS) {
          s += `<circle cx="${xOf(h).toFixed(1)}" cy="${yOf(lv).toFixed(1)}" r="4.2" fill="#fff" stroke="#0095cf" stroke-width="2"/>`;
          if (lv > 1) {
            s += `<text x="${xOf(h) + 6}" y="${yOf(lv) + 13}" font-size="10" font-weight="600" fill="#006f9c">Lvl ${lv} (${h < 1 ? "47m" : `${h}h`})</text>`;
          }
        }
        // Other runs finishing L11-12
        s += `<polyline points="${xOf(0)},${yOf(1)} ${xOf(8)},${yOf(7.5)} ${xOf(24)},${yOf(10.5)} ${xOf(39)},${yOf(11.8)}" fill="none" stroke="#8d8d86" stroke-width="1.8" stroke-dasharray="4 3"/>`;
        s += `<text x="${xOf(28)}" y="${yOf(11.8) - 8}" font-size="10" fill="#666660">Other runs: Lvl 11–12 (280–820 deaths/ep)</text>`;
      }
      lvlSvg.innerHTML = s;
    }

    horizonBtns.forEach((b) => {
      b.addEventListener("click", () => {
        horizon = b.dataset.horizon;
        horizonBtns.forEach((x) => x.setAttribute("aria-selected", String(x === b)));
        drawLevelChart();
      });
    });
    drawLevelChart();
  }

  // Interactive Gear & Level Margin Ablation
  const gearBtnsWrap = document.getElementById("gear-ablation-tabs");
  const gearSeedsWrap = document.getElementById("gear-seed-Visual");
  const gearNote = document.getElementById("gear-ablation-note");
  if (gearBtnsWrap && gearSeedsWrap) {
    gearBtnsWrap.innerHTML = GEAR_ABLATIONS.map((g, i) => `
      <button type="button" class="tab-btn ${g.cleared === 5 ? "accent-g" : g.cleared === 1 ? "accent-c" : "accent-m"}" data-gear="${i}" aria-selected="${i === 0}">
        ${g.label}
      </button>
    `).join("");

    function renderGear(idx) {
      const g = GEAR_ABLATIONS[idx];
      gearBtnsWrap.querySelectorAll("[data-gear]").forEach((b, i) => b.setAttribute("aria-selected", String(i === idx)));
      gearSeedsWrap.innerHTML = g.seeds.map((ok, sIdx) => `
        <div style="flex:1;min-width:105px;padding:12px 10px;border-radius:6px;border:1px solid ${ok ? "#1f9d5c" : "#e2c2d1"};background:${ok ? "#e3f6ec" : "#fde8f3"};text-align:center">
          <div style="font-family:var(--font-mono);font-size:10px;color:#555">UNSEEN SEED ${sIdx + 1}</div>
          <div style="margin-top:4px;font-size:15px;font-weight:700;color:${ok ? "#136e3e" : "#ab1262"}">${ok ? "✓ CLEARED" : "✕ WIPED"}</div>
        </div>
      `).join("");
      if (gearNote) gearNote.innerHTML = `<strong>${g.cleared} of 5 unseen seeds cleared:</strong> ${g.note}`;
    }

    gearBtnsWrap.addEventListener("click", (e) => {
      const b = e.target.closest("[data-gear]");
      if (b) renderGear(Number(b.dataset.gear));
    });
    renderGear(0);
  }

  // Interactive 3 Plumbing Bugs Explorer
  const bugTabs = document.getElementById("plumbing-bug-tabs");
  const bugCard = document.getElementById("plumbing-bug-body");
  if (bugTabs && bugCard) {
    bugTabs.innerHTML = PLUMBING_BUGS.map((b, i) => `
      <button type="button" class="tab-btn accent-m" data-bug="${i}" aria-selected="${i === 0}">
        ${i + 1}. ${b.title.split("·")[1].trim()}
      </button>
    `).join("");

    function showBug(idx) {
      const b = PLUMBING_BUGS[idx];
      bugTabs.querySelectorAll("[data-bug]").forEach((el, i) => el.setAttribute("aria-selected", String(i === idx)));
      bugCard.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;margin-bottom:10px">
          <div style="padding:10px 12px;border-radius:6px;background:#fde8f3;border:1px solid #f0bdd7">
            <div style="font-family:var(--font-mono);font-size:9.5px;font-weight:700;color:#ab1262">BROKEN HARNESS VERDICT</div>
            <div style="margin-top:3px;font-size:14px;font-weight:700">${b.metricLeft}</div>
            <div style="margin-top:3px;font-size:12px;color:#5c2340">${b.falseBelief}</div>
          </div>
          <div style="font-size:18px;color:#888">→</div>
          <div style="padding:10px 12px;border-radius:6px;background:#e3f6ec;border:1px solid #b5e4cb">
            <div style="font-family:var(--font-mono);font-size:9.5px;font-weight:700;color:#136e3e">FIXED PLUMBING TRUTH</div>
            <div style="margin-top:3px;font-size:14px;font-weight:700">${b.metricRight}</div>
            <div style="margin-top:3px;font-size:12px;color:#174c30">Verified on archived &amp; held-out replays</div>
          </div>
        </div>
        <p style="margin:0;font-size:13.5px;color:#2c2d30">${b.reality}</p>
      `;
    }

    bugTabs.addEventListener("click", (e) => {
      const b = e.target.closest("[data-bug]");
      if (b) showBug(Number(b.dataset.bug));
    });
    showBug(0);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initChrome();
  initHeroStage();
  initDungeonTheater();
  initChartsAndDiagnostics();
});
