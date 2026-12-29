
  const ROUTE_DEFS = {
    'Emergency Room': {
      normal: {
        totalSteps: 40,
        stairsStep: 25,
        rerouted: false,
        short3DLabel: 'EMERGENCY ROOM',
        polyline: '54,154 54,93 248,93 248,44',
        waypoints: [
          { s: 0, x: 54, y: 154 },
          { s: 10, x: 54, y: 93 },
          { s: 30, x: 248, y: 93 },
          { s: 40, x: 248, y: 44 }
        ],
        cues: {
          0: 'Keep left tactile strip on cane. Walk straight along Corridor A.',
          5: '15 steps to Corridor B junction. Keep straight along left wall.',
          10: 'Corridor A corner reached. Turn right into Central Spine.',
          15: 'Caution. Stairs ahead in 10 steps. Slow down, handrail on your right.',
          20: 'Caution. Stairs ahead in 5 steps. Hold handrail on your right.',
          25: 'Stairs cleared. Walk straight toward Corridor B.',
          30: 'Turn left into Corridor B toward Emergency Room.',
          35: '5 steps remaining to Emergency Room entrance.'
        }
      },
      detour: {
        totalSteps: 48,
        stairsStep: 25,
        rerouted: true,
        short3DLabel: 'EMERGENCY ROOM',
        polyline: '54,154 54,93 198,93 198,151 317,151 317,36 264,36',
        waypoints: [
          { s: 0, x: 54, y: 154 },
          { s: 8, x: 54, y: 93 },
          { s: 26, x: 198, y: 93 },
          { s: 31, x: 198, y: 151 },
          { s: 37, x: 317, y: 151 },
          { s: 45, x: 317, y: 36 },
          { s: 48, x: 264, y: 36 }
        ],
        cues: {
          0: 'Keep left tactile strip on cane. Walk straight along Corridor A.',
          5: '15 steps to Central Spine junction. East detour active.',
          10: 'Turn right into Central Spine toward East Detour.',
          15: 'Caution. Stairs ahead in 10 steps. Slow down, handrail on your right.',
          20: 'Caution. Stairs ahead in 5 steps. Hold handrail on your right.',
          25: 'Stairs cleared. Corridor B closed; turn right into South bypass.',
          30: 'Walk straight along South bypass toward East Accessible Detour.',
          35: 'Turn left onto East Accessible Detour heading north.',
          40: 'Continue straight north along East Accessible Detour.',
          45: 'Turn left into Emergency Room entrance in 3 steps.'
        }
      }
    },
    'Outpatient Pharmacy': {
      normal: {
        totalSteps: 30,
        stairsStep: null,
        rerouted: false,
        short3DLabel: 'PHARMACY',
        polyline: '54,154 54,151 184,151',
        waypoints: [
          { s: 0, x: 54, y: 154 },
          { s: 4, x: 54, y: 151 },
          { s: 30, x: 184, y: 151 }
        ],
        cues: {
          0: 'Start at Corridor A tactile strip. Turn right into South Wing in 4 steps.',
          5: 'Entered South Wing. Walk straight 25 steps to Outpatient Pharmacy.',
          10: 'Continue straight along South Wing tactile edge.',
          15: 'Halfway to Outpatient Pharmacy. 15 steps remaining.',
          20: 'Outpatient Pharmacy counter 10 steps ahead.',
          25: '5 steps remaining to Outpatient Pharmacy pickup window.'
        }
      }
    },
    'Accessible Restroom': {
      normal: {
        totalSteps: 20,
        stairsStep: null,
        rerouted: false,
        short3DLabel: 'RESTROOM',
        polyline: '54,154 54,44',
        waypoints: [
          { s: 0, x: 54, y: 154 },
          { s: 20, x: 54, y: 44 }
        ],
        cues: {
          0: 'Step-free route. Keep left tactile strip on cane for 20 steps.',
          5: 'Continue straight along Corridor A left wall. 15 steps remaining.',
          10: 'Halfway along Corridor A. Step-free route, 10 steps left.',
          15: 'Accessible Restroom entrance 5 steps ahead on your left.'
        }
      }
    },
    'MTR Tsim Sha Tsui Exit L6': {
      normal: {
        totalSteps: 40,
        stairsStep: 25,
        rerouted: false,
        short3DLabel: 'MTR EXIT L6',
        polyline: '54,154 54,93 248,93 248,44',
        waypoints: [
          { s: 0, x: 54, y: 154 },
          { s: 10, x: 54, y: 93 },
          { s: 30, x: 248, y: 93 },
          { s: 40, x: 248, y: 44 }
        ],
        cues: {
          0: 'Follow guiding strip along Ocean Terminal left shopfront.',
          5: '15 steps to Gateway Link junction. Keep along left shopfront.',
          10: 'Ocean Terminal corner reached. Turn right into Gateway Spine.',
          15: 'Caution. Escalator ahead in 10 steps. Slow down, handrail on your right.',
          20: 'Caution. Escalator ahead in 5 steps. Hold handrail on your right.',
          25: 'Escalator cleared. Continue toward Gateway Link.',
          30: 'Turn left toward MTR Tsim Sha Tsui Exit L6.',
          35: '5 steps remaining to MTR Exit L6 gates.'
        }
      },
      detour: {
        totalSteps: 48,
        stairsStep: 25,
        rerouted: true,
        short3DLabel: 'MTR EXIT L6',
        polyline: '54,154 54,93 198,93 198,151 317,151 317,36 264,36',
        waypoints: [
          { s: 0, x: 54, y: 154 },
          { s: 8, x: 54, y: 93 },
          { s: 26, x: 198, y: 93 },
          { s: 31, x: 198, y: 151 },
          { s: 37, x: 317, y: 151 },
          { s: 45, x: 317, y: 36 },
          { s: 48, x: 264, y: 36 }
        ],
        cues: {
          0: 'Follow guiding strip along Ocean Terminal left shopfront.',
          5: '15 steps to Gateway Spine junction. Ocean Centre detour active.',
          10: 'Turn right into Gateway Spine toward Ocean Centre Detour.',
          15: 'Caution. Escalator ahead in 10 steps. Slow down, handrail on your right.',
          20: 'Caution. Escalator ahead in 5 steps. Hold handrail on your right.',
          25: 'Escalator cleared. Gateway Link closed; turn right into South arcade.',
          30: 'Walk straight along South arcade toward Ocean Centre Detour.',
          35: 'Turn left onto Ocean Centre Detour heading north.',
          40: 'Continue straight north along Ocean Centre Detour.',
          45: 'Turn left toward MTR Tsim Sha Tsui Exit L6 in 3 steps.'
        }
      }
    },
    'Gateway Arcade Atrium': {
      normal: {
        totalSteps: 30,
        stairsStep: null,
        rerouted: false,
        short3DLabel: 'GATEWAY ATRIUM',
        polyline: '54,154 54,151 184,151',
        waypoints: [
          { s: 0, x: 54, y: 154 },
          { s: 4, x: 54, y: 151 },
          { s: 30, x: 184, y: 151 }
        ],
        cues: {
          0: 'Start at Ocean Terminal guiding strip. Turn right into Canton Road Wing in 4 steps.',
          5: 'Entered Canton Road Wing. Walk straight 25 steps to Gateway Arcade Atrium.',
          10: 'Continue straight along Canton Road Wing shopfront edge.',
          15: 'Halfway to Gateway Arcade Atrium. 15 steps remaining.',
          20: 'Gateway Arcade Atrium concierge 10 steps ahead.',
          25: '5 steps remaining to Gateway Arcade Atrium court.'
        }
      }
    },
    'Accessible Restroom & Lift': {
      normal: {
        totalSteps: 20,
        stairsStep: null,
        rerouted: false,
        short3DLabel: 'RESTROOM & LIFT',
        polyline: '54,154 54,44',
        waypoints: [
          { s: 0, x: 54, y: 154 },
          { s: 20, x: 54, y: 44 }
        ],
        cues: {
          0: 'Step-free mall corridor. Follow left shopfront guiding strip for 20 steps.',
          5: 'Continue straight along Ocean Terminal left wall. 15 steps remaining.',
          10: 'Halfway along Ocean Terminal concourse. Step-free, 10 steps left.',
          15: 'Accessible Restroom & Lift lobby 5 steps ahead on your left.'
        }
      }
    }
  };

  const VENUE_CONFIGS = {
    qeh: {
      id: 'qeh',
      fullName: 'Queen Elizabeth Hospital',
      homeSubtitle: 'Queen Elizabeth Hospital · G/F Main Concourse',
      tierBadge: 'PRIMARY · ACCESSIBILITY',
      isSecondary: false,
      destHeading: 'Hospital Destinations',
      levelLabel: 'G/F',
      defaultDest: 'Emergency Room',
      defaultViewMode: '2d',
      voiceSimSeq: ['Emer…', 'Emergency…', 'Emergency Room'],
      switchTts: 'Queen Elizabeth Hospital. Ground floor. Three destinations available.',
      hazardNoun: 'Stairs',
      hazardDesc: 'Slow down. Handrail on your right. ',
      hazard10Tts: 'Caution. Stairs ahead in 10 steps. Slow down, handrail on your right.',
      driftPrompt: 'Signal uncertain. Please pause. Can you confirm the tactile strip on your left?',
      driftHintText: 'Practice only. If you cannot confirm the strip, stay paused or end the route.',
      confirmBtnLabel: 'Confirm Left Tactile Strip',
      reanchorDesc: 'Confirmed Corridor A left tactile strip. Cumulative drift (>5.0m) cleared.',
      reanchorVal: 'Left Tactile Strip',
      reanchorTts: 'Position re-anchored at left tactile strip. Estimated accuracy plus or minus 1.2 meters, simulated. Ready to resume.',
      drift3DBanner: '← DRIFT >5m · VERIFY LEFT TACTILE STRIP',
      rerouteBanner: 'REROUTED · CORRIDOR B CLOSED (+8 STEPS)',
      curtainRerouteBanner: 'REROUTED · CORRIDOR B CLOSED · EAST DETOUR (+8 STEPS)',
      barricade3DLabel: 'CORRIDOR B CLOSED',
      detour3DArrow: 'EAST DETOUR →',
      rerouteClosedTts: 'Route updated by hospital staff. Corridor B closed. Rerouting via East Accessible Detour, adding 8 steps.',
      rerouteRestoredTts: 'Route restored by hospital staff. Corridor B is open. Resuming standard 40-step route.',
      curtainClosedFb: 'Rerouted · East Accessible Detour (+8 steps)',
      curtainRestoredFb: 'Corridor B open · Standard 40-step route',
      curtainReadyMeta: 'QEH G/F · READY',
      cards: [
        { name: 'Emergency Room', steps: '40 steps', metaNormal: 'G/F · 40 steps · Corridor A → B (Stairs alert)', metaDetour: 'G/F · 48 steps · East Detour (Corridor B closed)' },
        { name: 'Outpatient Pharmacy', steps: '30 steps', metaNormal: 'G/F · 30 steps · Corridor A → South Wing' },
        { name: 'Accessible Restroom', steps: '20 steps', metaNormal: 'G/F · 20 steps · Corridor A Left · Step-free' }
      ],
      svg: {
        wc: 'WC', mid: 'PHARM', main: 'ER', callout: 'LEFT TACTILE',
        corrA: 'Corridor A', hazard: 'Stairs', corrB: 'Corridor B'
      },
      admin: {
        mapTitle: 'Map v1.4 · Corridor Hot-Patch',
        venues: ['Queen Elizabeth Hospital · G/F', 'Queen Elizabeth Hospital · 1/F', 'Queen Elizabeth Hospital · 2/F'],
        hotpatchHeading: 'Corridor B · Hot-Patch Control',
        btnOpen: 'Corridor B Open (Normal Route)',
        btnClosed: 'Corridor B Closed (Reroute ON)',
        statusOpen: 'Normal operation: Corridor B open (Emergency Room 40 steps). Toggle to close Corridor B and push detour.',
        statusClosed: 'Patch active: Corridor B closed; Emergency Room rerouted via East Accessible Detour (+8 steps).',
        syncOpen: 'LIVE SYNC · CORRIDOR B OPEN',
        syncClosed: 'HOT-PATCH SYNCED · +8 STEPS DETOUR',
        anchor: 'Tactile Anchor A1',
        hazard: '10-Step Stairs',
        closed1: 'CORRIDOR B',
        closed2: 'CLOSED',
        main: 'Emergency',
        mid: 'Pharmacy',
        detour1: 'East',
        detour2: 'Detour'
      }
    },
    harbour: {
      id: 'harbour',
      fullName: 'Harbour City Mall',
      homeSubtitle: 'Harbour City Mall · L2 Concourse (Extension)',
      tierBadge: 'SECONDARY EXTENSION · WAYFINDING',
      isSecondary: true,
      destHeading: 'Mall Destinations',
      levelLabel: 'L2',
      defaultDest: 'MTR Tsim Sha Tsui Exit L6',
      defaultViewMode: '3d',
      voiceSimSeq: ['MTR…', 'MTR Exit…', 'MTR Tsim Sha Tsui Exit L6'],
      switchTts: 'Harbour City Mall. Level two. Three destinations available.',
      hazardNoun: 'Escalator',
      hazardDesc: 'Slow down. Handrail on your right. Level transition active.',
      hazard10Tts: 'Caution. Escalator ahead in 10 steps. Slow down, handrail on your right.',
      driftPrompt: 'Signal uncertain. Please pause. Can you confirm the guiding strip along the left shopfront?',
      driftHintText: 'Practice only. If you cannot confirm the guiding strip, stay paused or end the route.',
      confirmBtnLabel: 'Confirm Left Guiding Strip',
      reanchorDesc: 'Confirmed Ocean Terminal left shopfront guiding strip. Cumulative drift (>5.0m) cleared.',
      reanchorVal: 'Left Shopfront Strip',
      reanchorTts: 'Position re-anchored at left shopfront guiding strip. Estimated accuracy plus or minus 1.2 meters, simulated. Ready to resume.',
      drift3DBanner: '← DRIFT >5m · VERIFY LEFT SHOPFRONT STRIP',
      rerouteBanner: 'REROUTED · GATEWAY LINK CLOSED (+8 STEPS)',
      curtainRerouteBanner: 'REROUTED · GATEWAY LINK CLOSED · OCEAN CENTRE (+8 STEPS)',
      barricade3DLabel: 'GATEWAY LINK CLOSED',
      detour3DArrow: 'OCEAN CENTRE →',
      rerouteClosedTts: 'Route updated by mall staff. Gateway Link closed. Rerouting via Ocean Centre Detour, adding 8 steps.',
      rerouteRestoredTts: 'Route restored by mall staff. Gateway Link is open. Resuming standard 40-step route.',
      curtainClosedFb: 'Rerouted · Ocean Centre Detour (+8 steps)',
      curtainRestoredFb: 'Gateway Link open · Standard 40-step route',
      curtainReadyMeta: 'HARBOUR CITY L2 · READY',
      cards: [
        { name: 'MTR Tsim Sha Tsui Exit L6', steps: '40 steps', metaNormal: 'L2 · 40 steps · Ocean Terminal → Gateway (Escalator)', metaDetour: 'L2 · 48 steps · Ocean Centre Detour (Event closure)' },
        { name: 'Gateway Arcade Atrium', steps: '30 steps', metaNormal: 'L2 · 30 steps · Ocean Terminal → Canton Wing' },
        { name: 'Accessible Restroom & Lift', steps: '20 steps', metaNormal: 'L2 · 20 steps · Shopfront Left · Step-free' }
      ],
      svg: {
        wc: 'LIFT', mid: 'ATRIUM', main: 'MTR', callout: 'SHOPFRONT',
        corrA: 'Ocean Term.', hazard: 'Escalator', corrB: 'Gateway'
      },
      admin: {
        mapTitle: 'Harbour City · Level 2 Map v1.4',
        venues: ['Harbour City Mall · L2 Concourse', 'Harbour City Mall · L1 Atrium', 'Harbour City Mall · G/F Arcade'],
        hotpatchHeading: 'Gateway Link · Event Reroute Control',
        btnOpen: 'Gateway Link Open (Normal Route)',
        btnClosed: 'Gateway Link Closed (Event Reroute ON)',
        statusOpen: 'Normal operation: Gateway Link open (MTR Exit L6 40 steps). Toggle to close Gateway Link for event crowd control.',
        statusClosed: 'Event reroute active: Gateway Link closed; MTR Exit L6 diverted via Ocean Centre Detour (+8 steps).',
        syncOpen: 'LIVE SYNC · GATEWAY LINK OPEN',
        syncClosed: 'EVENT REROUTE SYNCED · +8 STEPS',
        anchor: 'Shopfront Strip A1',
        hazard: '10-Step Escalator',
        closed1: 'GATEWAY LINK',
        closed2: 'CLOSED',
        main: 'MTR L6',
        mid: 'Atrium',
        detour1: 'Ocean',
        detour2: 'Detour'
      }
    }
  };

  let currentVenue = 'qeh';
  const venueHotPatch = { qeh: false, harbour: false };
  let stepsTaken = 0;
  let estDriftMeters = 1.2;
  let lateralVeerPx = 0;
  let driftLocked = false;
  let stairsWarned = false;
  let currentDestination = 'Emergency Room';
  let hasActiveNavSession = false;
  let navMode = 'active'; // 'active' | 'drift' | 'reanchor' | 'arrived'
  let voiceTimerId = null;
  let micWatchdogId = null;
  let activeRecognition = null;
  let hotPatchActive = false;
  let pendingRerouteCue = null; // null | 'closed' | 'restored'

  let audioEnabled = true;
  let audioCtx = null;
  let lastSpokenText = '';
  let lastEarconKind = null;
  let visionMode = 'low-vision'; // 'low-vision' | 'eyes-free'
  let curtainTapTimer = null;
  let curtainHoldTimer = null;
  let mapViewMode = 'guide'; // 'guide' | '2d' | '3d'
  const corridor3D = { step: 0, veer: 0, yaw: 0, lookYaw: 0, lookPitch: 0, dragging: false, rafId: null };
  const threeEngine = {
    initialized: false,
    available: false,
    renderer: null,
    scene: null,
    camera: null,
    qehGroup: null,
    mallGroup: null,
    guideMesh: null,
    guideMat: null,
    stairsGroup: null,
    barricadeGroup: null,
    driftZoneGroup: null,
    destPortalGroup: null
  };

  function announcePolite(msg) {
    const el = document.getElementById('sr-polite');
    if (!el) return;
    clearTimeout(el.liveTimer);
    el.textContent='';
    if(msg) el.liveTimer=setTimeout(()=>el.textContent=msg,85);
  }

  function announceAlert(msg) {
    if(msg) announcePolite('');
    const el = document.getElementById('sr-alert');
    if (!el) return;
    clearTimeout(el.liveTimer);
    el.textContent='';
    if(msg) el.liveTimer=setTimeout(()=>el.textContent=msg,85);
  }

  function unlockAudio() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  function installFirstGestureUnlock() {
    const onFirstGesture = () => {
      unlockAudio();
      if (audioEnabled && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.getVoices();
        } catch {}
      }
    };
    window.addEventListener('pointerdown', onFirstGesture, { once: true, capture: true, passive: true });
    window.addEventListener('keydown', onFirstGesture, { once: true, capture: true, passive: true });
  }

  function stopSpeech() {
    try {
      if ('speechSynthesis' in window && typeof window.speechSynthesis.cancel === 'function') {
        window.speechSynthesis.cancel();
      }
    } catch {}
  }

  function speakText(text) {
    if (!text) return;
    lastSpokenText = text;
    stopSpeech();
    if (!audioEnabled) return;
    try {
      if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance !== 'function') return audioProblem();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = Number(document.getElementById('rate').value);
      u.onerror = e => { if(!['interrupted','canceled'].includes(e.error)) audioProblem(); };
      u.onstart = () => {document.getElementById('speech-note').hidden=true;};
      u.pitch = 1.0;
      const voices = typeof window.speechSynthesis.getVoices === 'function' ? window.speechSynthesis.getVoices() : [];
      const enVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
      if (enVoice) u.voice = enVoice;
      window.speechSynthesis.speak(u);
    } catch {audioProblem();}
  }

  function triggerVibrate(pattern) {
    try {
      if (document.getElementById('vibration').getAttribute('aria-pressed')==='true' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {}
  }

  function scheduleTone(ctx, freq, startOffset, durationSec, type, peakGain) {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  function playEarcon(kind) {
    lastEarconKind = kind;
    const ctx = audioEnabled ? unlockAudio() : null;
    if (kind === 'step') {
      triggerVibrate(35);
      if (ctx) {
        try { scheduleTone(ctx, 523.25, 0, 0.09, 'sine', 0.09); } catch {}
      }
    } else if (kind === 'stairs') {
      triggerVibrate([80, 60, 80]);
      if (ctx) {
        try {
          scheduleTone(ctx, 659.25, 0, 0.11, 'triangle', 0.11);
          scheduleTone(ctx, 523.25, 0.13, 0.14, 'triangle', 0.11);
        } catch {}
      }
    } else if (kind === 'drift') {
      triggerVibrate([160, 80, 160]);
      if (ctx) {
        try {
          scheduleTone(ctx, 240, 0, 0.14, 'triangle', 0.14);
          scheduleTone(ctx, 220, 0.19, 0.18, 'triangle', 0.14);
        } catch {}
      }
    } else if (kind === 'reanchor') {
      triggerVibrate([50, 40, 90]);
      if (ctx) {
        try {
          scheduleTone(ctx, 440, 0, 0.1, 'sine', 0.1);
          scheduleTone(ctx, 659.25, 0.11, 0.18, 'sine', 0.11);
        } catch {}
      }
    }
  }

  function syncAudioButtons(){
    const button=document.getElementById('speech-toggle');
    button.querySelector('span').textContent = audioEnabled?'Audio on':'Audio off';
    button.setAttribute('aria-pressed',String(audioEnabled));
  }
  function toggleAudio(){
    if(preferences.reader) preferences.reader=false;
    preferences.audio=!audioEnabled;
    applyPreferences();
    if(audioEnabled) {playEarcon('step');speakText('Audio on.');}
    else announcePolite('App audio off. Screen reader announcements are still available.');
  }

  function cleanCueText(cue) {
    return String(cue || '').replace(/^Voice:\s*"?/, '').replace(/"$/, '').trim();
  }

  function clearVoiceTimer() {
    if (voiceTimerId !== null) {
      clearInterval(voiceTimerId);
      voiceTimerId = null;
    }
  }

  function clearVoiceSession() {
    clearVoiceTimer();
    if (micWatchdogId !== null) {
      clearTimeout(micWatchdogId);
      micWatchdogId = null;
    }
    if (activeRecognition) {
      activeRecognition.onend = activeRecognition.onerror = activeRecognition.onnomatch = null;
      activeRecognition.onresult = activeRecognition.onaudiostart = null;
      try { activeRecognition.abort(); } catch {}
      activeRecognition = null;
    }
  }

  function getVenue() {
    return VENUE_CONFIGS[currentVenue] || VENUE_CONFIGS.qeh;
  }

  function getActiveRoute(dest = currentDestination) {
    const v = getVenue();
    const def = ROUTE_DEFS[dest] || ROUTE_DEFS[v.defaultDest];
    if (dest === v.defaultDest && hotPatchActive && def.detour) {
      return def.detour;
    }
    return def.normal;
  }

  function matchHospitalDestination(transcript) {
    const v = getVenue();
    const low = String(transcript || '').toLowerCase();
    if (currentVenue === 'harbour') {
      if (low.includes('mtr') || low.includes('exit') || low.includes('l6')) return 'MTR Tsim Sha Tsui Exit L6';
      if (low.includes('atrium') || low.includes('gateway') || low.includes('arcade')) return 'Gateway Arcade Atrium';
      if (low.includes('restroom') || low.includes('lift') || low.includes('toilet')) return 'Accessible Restroom & Lift';
    } else {
      if (low.includes('emergency') || /\be\.?\s?r\b/.test(low)) return 'Emergency Room';
      if (low.includes('pharmacy') || low.includes('outpatient')) return 'Outpatient Pharmacy';
      if (low.includes('restroom') || low.includes('toilet') || low.includes('wc')) return 'Accessible Restroom';
    }
    const cleaned = String(transcript || '').trim();
    return v.cards.find(card => card.name === cleaned)?.name || null;
  }

  function voiceNeedsChoice() {
    clearVoiceSession();
    document.getElementById('btn-voice-confirm').disabled = true;
    document.getElementById('vrecog').textContent = 'No match';
    document.getElementById('voice-status-pill').textContent = 'TRY AGAIN';
    document.getElementById('vcaption').textContent = 'Say a listed destination or choose one below.';
    const msg = 'No match. Try again or choose a listed destination.';
    announcePolite(msg);
    speakText(msg);
    renderCurtainState();
  }

  function finalizeVoiceRecognition(dest, usedFallback) {
    if (!dest) return voiceNeedsChoice();
    document.getElementById('btn-voice-confirm').disabled = false;
    clearVoiceSession();
    const v = getVenue();
    const recogEl = document.getElementById('vrecog');
    const pillEl = document.getElementById('voice-status-pill');
    const capEl = document.getElementById('vcaption');
    const fbEl = document.getElementById('voice-fallback-note');
    const route = getActiveRoute(dest);

    recogEl.textContent = dest;
    pillEl.textContent = usedFallback ? 'DEMO EXAMPLE · CHECK DESTINATION' : 'CAPTURED · READY TO CONFIRM';
    pillEl.classList.add('ready');
    capEl.textContent = (usedFallback ? 'Example "' : 'Recognized "') + dest + '" (' + v.levelLabel + ' · ' + route.totalSteps + ' steps).';
    if (fbEl) fbEl.classList.toggle('on', Boolean(usedFallback));

    playEarcon('step');
    const prompt = (usedFallback ? 'Simulated example. ' : 'Destination set to ') + dest + '. Confirm to start guidance.';
    speakText(prompt);
    announcePolite(prompt);
    renderCurtainState();
  }

  function micUnavailable(){
    clearVoiceSession();
    document.getElementById('btn-voice-confirm').disabled=true;
    document.getElementById('voice-status-pill').textContent='Voice input unavailable';
    document.getElementById('vrecog').textContent='Choose from the list';
    const msg='No destination selected. Try again or use the destination buttons below.';
    document.getElementById('vcaption').textContent=msg;
    announcePolite(msg); speakText(msg);
  }

  function setDemoBarActive(key) {
    document.querySelectorAll('.demo-btn[data-jump]').forEach((btn) => {
      btn.classList.toggle('on', btn.dataset.jump === key);
      btn.setAttribute('aria-pressed', String(btn.dataset.jump === key));
    });
  }

  function showSurface(surface) {
    const skip=document.querySelector('.skip');
    const home=surface==='patient' && document.getElementById('pg-home').classList.contains('on');
    skip.href=home?'#destination-choices':'#start';
    skip.textContent=home?'Skip to voice and destinations':'Skip to main controls';
    document.getElementById('try-3d').hidden = surface !== 'patient' || !document.getElementById('pg-home').classList.contains('on');
    document.querySelector('#btn-mob-admin').textContent = surface === 'admin' ? 'Return' : 'Admin';
    document.getElementById('view-patient').classList.toggle('on', surface === 'patient');
    document.getElementById('view-admin').classList.toggle('on', surface === 'admin');
  }

  function showPage(pageKey) {
    if (pageKey !== 'nav') setMapViewMode('guide', true);
    if (pageKey==='home' && visionMode==='eyes-free') setVisionMode('low-vision', true);
    if (pageKey !== 'voice') clearVoiceSession();
    if (pageKey !== 'nav') { announceAlert(''); announcePolite(''); }
    if (pageKey === 'home' && new URLSearchParams(location.search).get('view')==='3d') {
      const url=new URL(location.href);url.searchParams.delete('view');history.replaceState(null,'',url);
    }
    if (pageKey === 'home') {window.scrollTo(0,0); highlightPlan(); stopSpeech(); if (!document.activeElement.closest('.venue-seg-row')) focusStep('.home-hdr h1'); }
    if (pageKey === 'voice') focusStep('#pg-voice h1');
    document.querySelectorAll('.pg').forEach((pg) => pg.classList.remove('on'));
    document.getElementById('pg-' + pageKey).classList.add('on');
    showSurface('patient');
    if (pageKey === 'home') setDemoBarActive('home');
    mountCorridor(pageKey);
    renderCurtainState();
  }

  function openVoice() {
    window.scrollTo(0,0);
    showPage('voice');
    setDemoBarActive('voice');
    startVoiceCapture(true);
  }

  function startVoiceCapture(preferMic = true) {
    stopSpeech();
    document.getElementById('btn-voice-confirm').disabled = true;
    clearVoiceSession();
    const recogEl = document.getElementById('vrecog');
    const pillEl = document.getElementById('voice-status-pill');
    const capEl = document.getElementById('vcaption');
    const fbEl = document.getElementById('voice-fallback-note');

    pillEl.textContent = 'LISTENING · SAY DESTINATION';
    pillEl.classList.remove('ready');
    recogEl.textContent = 'Listening…';
    capEl.textContent = 'Say a destination in English. Confirm to start practice.';
    if (fbEl) fbEl.classList.remove('on');

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!preferMic || !SpeechRec) {
      micUnavailable();
      return;
    }

    let settled = false;
    let audioStarted = false;
    const fallbackOnce = () => {
      if (settled) return;
      settled = true;
      micUnavailable();
    };

    try {
      const rec = new SpeechRec();
      activeRecognition = rec;
      rec.lang = 'en-US';
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.continuous = false;

      micWatchdogId = setTimeout(() => {
        if (!audioStarted && !settled) fallbackOnce();
      }, 7000);

      rec.onaudiostart = () => {
        audioStarted = true;
        if (micWatchdogId !== null) clearTimeout(micWatchdogId);
        micWatchdogId = setTimeout(() => {
          if (!settled) fallbackOnce();
        }, 6000);
      };

      rec.onresult = (ev) => {
        if (settled) return;
        let transcript = '';
        let isFinal = false;
        for (let i = ev.resultIndex; i < ev.results.length; i += 1) {
          transcript += ev.results[i][0].transcript;
          if (ev.results[i].isFinal) isFinal = true;
        }
        if (transcript.trim()) recogEl.textContent = transcript.trim();
        if (isFinal) {
          settled = true;
          finalizeVoiceRecognition(matchHospitalDestination(transcript), false);
        }
      };

      rec.onerror = () => fallbackOnce();
      rec.onnomatch = () => fallbackOnce();
      rec.onend = () => {
        if (!settled) fallbackOnce();
      };

      rec.start();
    } catch {
      fallbackOnce();
    }
  }

  function confirmVoiceDestination() {
    const v = getVenue();
    if (document.getElementById('btn-voice-confirm').disabled) {
      const msg = 'Wait for a destination or select one from the list.';
      setCurtainFeedback(msg);
      speakText(msg);
      return;
    }
    const raw = document.getElementById('vrecog').textContent.trim();
    if (v.cards.some(card => card.name === raw)) startNavigation(raw, 0);
  }

  function focusStep(selector) {
    requestAnimationFrame(() => {
      const el = document.querySelector(selector);
      if (!el?.getClientRects().length || visionMode === 'eyes-free') return;
      if (el.tagName !== 'BUTTON') el.tabIndex = -1;
      el.focus({preventScroll: true});
      const rect = el.getBoundingClientRect();
      if (rect.top < 54 || rect.bottom > innerHeight) el.scrollIntoView({block: 'center'});
    });
  }

  function setSubpanel(key) {
    const previousMode = navMode;
    if (previousMode !== key) { announceAlert('');announcePolite(''); }
    if (key === 'drift') { announcePolite(''); focusStep('.drift-title'); }
    if (key === 'reanchor') focusStep('#btn-resume-nav');
    if (key === 'arrived') focusStep('.arr-title');
    if (key === 'active' && ['reanchor','paused'].includes(previousMode)) focusStep('#next-cue');
    if(key!=='active') {
      stopMapWait();
      if(corridor3D.rafId!==null) cancelAnimationFrame(corridor3D.rafId);
      corridor3D.rafId=null;
    }
    navMode = key;
    ['active', 'drift', 'reanchor', 'arrived', 'paused'].forEach((k) => {
      document.getElementById('panel-' + k).classList.toggle('on', k === key);
    });
  }

  function getRoutePoint(step, veerPx) {
    const route = getActiveRoute();
    const wps = route.waypoints;
    let x = wps[0].x;
    let y = wps[0].y;

    for (let i = 0; i < wps.length - 1; i += 1) {
      const a = wps[i];
      const b = wps[i + 1];
      if (step <= b.s || i === wps.length - 2) {
        const span = Math.max(1, b.s - a.s);
        const t = Math.max(0, Math.min(1, (step - a.s) / span));
        x = a.x + (b.x - a.x) * t;
        y = a.y + (b.y - a.y) * t;
        const dx = Math.abs(b.x - a.x);
        const dy = Math.abs(b.y - a.y);
        if (dy >= dx) {
          x += veerPx;
        } else {
          y += veerPx * 0.65;
        }
        break;
      }
    }
    return {
      x: Math.round(Math.max(36, Math.min(336, x))),
      y: Math.round(Math.max(30, Math.min(166, y)))
    };
  }

  function stepCount(n) { return n + (n===1 ? ' step' : ' steps'); }

  // Directions and replay share the same route geometry, including off-cadence corners.
  function getSegmentMeta(step) {
    const route = getActiveRoute();
    const pts = route.waypoints;
    const mall = currentVenue === 'harbour';
    const i = pts.findIndex(p => p.s > step);
    if (i < 1) return {action:'Arrived',seg:currentDestination, landmark:'Simulation complete.', angle:0};
    const a = pts[i-1], b = pts[i];
    const bearing = (u,v)=>Math.atan2(v.y-u.y, v.x-u.x);
    const turn = j => {
      if(j===0 || j>=pts.length-1) return '';
      const d = Math.sin(bearing(pts[j],pts[j+1])-bearing(pts[j-1],pts[j]));
      return d > .5 ? 'right' : d < -.5 ? 'left' : '';
    };
    const now = step===a.s ? turn(i-1) : '';
    const after = turn(i);
    const hazard = route.stairsStep;
    const approaching = hazard!==null && step<hazard && hazard<=b.s;
    const action = now ? 'Turn '+now : 'Go straight';
    const seg = stepCount((approaching?hazard:b.s)-step) + (approaching?' to the '+getVenue().hazardNoun.toLowerCase(): after?' to a '+after+' turn':' to your destination');
    let landmark = mall ? 'Follow the guiding strip on your left in Ocean Terminal.' : 'Follow the tactile strip on your left in Corridor A.';
    if(pts.length===2) landmark += ' Step-free. Entrance on the left.';
    if(i===2 && pts.length===3) landmark = mall?'Follow Canton Road Wing toward the atrium.':'Follow the tactile edge along South Wing to the pharmacy.';
    if(i===2 && hazard!==null) landmark = mall?'Follow Gateway Spine.':'Follow Central Spine.';
    if (step===hazard) landmark = getVenue().hazardNoun+' cleared in the simulation. '+landmark;
    if (route.rerouted && i>=3) landmark = (mall?'Ocean Centre detour. ':'East detour. ')+(i===3?(mall?'Follow South Arcade.':'Follow the south bypass.'):'Continue toward '+currentDestination+'.');
    if(!route.rerouted && i===3 && hazard!==null) landmark = mall?'Continue toward MTR Exit L6.':'Follow Corridor B toward Emergency Room.';
    return {action,seg,landmark,angle:now==='right'?90:now==='left'?-90:0};
  }

  function getActiveCueText(step) {
    const meta = getSegmentMeta(step);
    if (step>=getActiveRoute().totalSteps) return 'Arrived at '+currentDestination+'.';
    const start = step===0 ? 'Practice route to '+currentDestination+'. ' : '';
    if (isStairsZone(step)) return 'Caution. '+getVenue().hazardNoun+' in '+stepCount(getActiveRoute().stairsStep-step)+'. Handrail on your right. '+meta.landmark;
    return start+meta.action+'. '+meta.seg+'. '+meta.landmark;
  }

  function nextCueStep() {
    const route=getActiveRoute();
    const stops=[(Math.floor(stepsTaken/5)+1)*5,...route.waypoints.map(p=>p.s)];
    if(route.stairsStep!=null) stops.push(route.stairsStep-10,route.stairsStep-5,route.stairsStep-1,route.stairsStep);
    return Math.min(...stops.filter(n=>n>stepsTaken));
  }

  let advancingToCue=false;
  function nextCue() {
    const stop=nextCueStep();
    advancingToCue=true;
    try { while(stepsTaken<stop && navMode==='active' && !driftLocked) walkOneStep(); }
    finally { advancingToCue=false; if(mapViewMode==='3d') request3DRender(false); }
  }

  function pausePractice() {
    if (navMode!=='active') return;
    setSubpanel('paused');
    document.getElementById('pause-cue').textContent=getActiveCueText(stepsTaken);
    focusStep('#pause-title');
    speakText('Practice paused. Select Resume when ready.');
    announcePolite('Practice paused. Select Resume when ready.');
  }

  function isStairsZone(step) {
    const route = getActiveRoute();
    return route.stairsStep !== null && step >= (route.stairsStep - 10) && step < route.stairsStep;
  }

  function highlightPlan(i) {
    const atlas = document.querySelector('.atlas');
    const note = atlas.querySelector('.atlas-note');
    if (i == null) {
      delete atlas.dataset.preview;
      note.textContent = 'Choose a pin or a destination to start';
      return;
    }
    const dest = getVenue().cards[i].name;
    const route = getActiveRoute(dest);
    atlas.dataset.preview = String(i);
    note.textContent = dest + ' · ' + route.totalSteps + ' steps';
    document.getElementById('alt-route').setAttribute('points', route.polyline);
  }
  for (const selector of ['.pin', '.dest-item-btn']) {
    document.querySelectorAll(selector).forEach((button,i) => {
      button.addEventListener('pointerenter', ev => { if(ev.pointerType==='mouse') highlightPlan(i); });
      button.addEventListener('focus', () => highlightPlan(i));
      button.addEventListener('blur', () => highlightPlan());
      button.addEventListener('pointerleave', () => highlightPlan());
    });
  }
  function mapStart(i) {
    startNavigation(getVenue().cards[i].name, 0);
  }

  function syncDestinationLabels() {
    const v = getVenue();
    const mainRoute = getActiveRoute(v.defaultDest);
    syncRouteCards();
    const shortNames = currentVenue === 'qeh' ? ['Emergency','Pharmacy','Restroom'] : ['MTR Exit L6','Atrium','Lift & WC'];
    document.getElementById('atlas-main-line').setAttribute('points',mainRoute.polyline);
    document.querySelectorAll('.pin').forEach((button,i)=>{
      button.firstElementChild.textContent = shortNames[i];
      const card = v.cards[i];
      button.setAttribute('aria-label','Start route to ' + card.name + ', ' + getActiveRoute(card.name).totalSteps + ' steps');
    });
    document.querySelector('.pin-a').classList.toggle('detour', Boolean(mainRoute.rerouted));
    const homeMainMeta = document.getElementById('home-meta-er');
    if (homeMainMeta) {
      homeMainMeta.textContent = routeSummary(0);
    }
    const voiceMainSteps = document.getElementById('voice-steps-er');
    if (voiceMainSteps) {
      voiceMainSteps.textContent = mainRoute.totalSteps + ' steps';
    }
  }

  function renderNavState() {
    const v = getVenue();
    const route = getActiveRoute();
    const totalSteps = route.totalSteps;
    const clampedSteps = Math.min(stepsTaken, totalSteps);
    stepsTaken = clampedSteps;

    const meta = getSegmentMeta(stepsTaken);
    const pct = Math.round((stepsTaken / totalSteps) * 100);
    const inStairs = isStairsZone(stepsTaken);
    const stairsDist = route.stairsStep !== null ? Math.max(1, route.stairsStep - stepsTaken) : 0;
    const cueText = getActiveCueText(stepsTaken);

    document.getElementById('s-action').textContent = meta.action;
    document.getElementById('s-dist').textContent = meta.seg.replace(/^1 steps/, '1 step');
    const arrow = document.querySelector('.dir-box svg');
    arrow.style.transform = 'rotate('+meta.angle+'deg)';
    document.getElementById('pg-nav').classList.toggle('near-hazard', inStairs);
    document.getElementById('audio-cue').textContent = meta.landmark;
    document.getElementById('next-cue').textContent = 'Move forward · '+ stepCount(nextCueStep()-stepsTaken);
    document.getElementById('nav-map-svg').setAttribute('aria-label','Simulated route to '+ currentDestination+'. '+cueText);
    const stairsEl = document.getElementById('stairs-alert');
    stairsEl.classList.toggle('on', inStairs);
    const stairsDesc = document.getElementById('stairs-desc');
    if (stairsDesc) stairsDesc.textContent = v.hazardDesc;
    if (!inStairs && navMode === 'active' && stairsWarned) { announceAlert(''); stairsWarned = false; }
    if (inStairs) {
      stairsEl.querySelector('.stairs-title').textContent = v.hazardNoun + ' ahead in ' + stairsDist + (stairsDist === 1 ? ' step' : ' steps');
    }

    const rerouteBanner = document.getElementById('reroute-banner');
    const rerouteBannerTxt = document.getElementById('reroute-banner-text');
    if (rerouteBannerTxt) rerouteBannerTxt.textContent = v.rerouteBanner;
    if (rerouteBanner) rerouteBanner.classList.toggle('on', Boolean(route.rerouted));

    const detourBadge = document.getElementById('map-detour-badge');
    if (detourBadge) detourBadge.style.display = route.rerouted ? 'block' : 'none';

    const hotpatchLayer = document.getElementById('map-hotpatch-layer');
    if (hotpatchLayer) hotpatchLayer.style.display = hotPatchActive ? 'block' : 'none';

    const arrivedSum = document.getElementById('arrived-steps-summary');
    if (arrivedSum) arrivedSum.textContent = totalSteps + ' steps completed · Simulation complete';

    document.getElementById('prog-fill').style.width = pct + '%';
    const progBar = document.getElementById('prog-bar');
    progBar.setAttribute('aria-valuemax', String(totalSteps));
    progBar.setAttribute('aria-valuenow', String(stepsTaken));
    document.getElementById('m-left').textContent = stepCount(stepsTaken) + ' taken';
    document.getElementById('m-right').textContent = stepCount(totalSteps - stepsTaken) + ' left';

    const walkBtn = document.getElementById('btn-walk-step');
    if (walkBtn) {
      walkBtn.disabled = driftLocked;
      walkBtn.setAttribute('aria-disabled', String(driftLocked));
    }

    const driftHud = document.getElementById('map-drift-hud');
    const stepHud = document.getElementById('map-step-hud');
    if (driftHud) {
      driftHud.textContent = estDriftMeters > 5.0
        ? 'Est. Drift: >5.0m (±' + estDriftMeters.toFixed(1) + 'm sim)'
        : 'Est. Drift: ±' + estDriftMeters.toFixed(1) + 'm (simulated)';
      driftHud.className = 'map-drift-pill' + (estDriftMeters > 5.0 ? ' danger' : estDriftMeters > 2.5 ? ' warn' : '');
    }
    if (stepHud) {
      stepHud.textContent = stepsTaken + ' of ' + totalSteps + ' steps';
    }

    const locBadge = document.getElementById('loc-badge');
    const ring = document.getElementById('map-error-ring');
    const dot = document.getElementById('map-user-dot');
    const callout = document.getElementById('map-anchor-callout');
    const routeLine = document.getElementById('map-route-line');
    if (routeLine) routeLine.setAttribute('points', route.polyline);

    const pt = getRoutePoint(stepsTaken, lateralVeerPx);
    const dynRadius = Math.min(42, Math.round(10 + estDriftMeters * 5.8));

    if (navMode === 'drift' || estDriftMeters > 5.0) {
      locBadge.textContent = 'DRIFT >5m';
      locBadge.className = 'loc-badge drift';
      const driftPt = getRoutePoint(Math.max(stepsTaken, 4), Math.max(lateralVeerPx, 28));
      ring.setAttribute('cx', String(driftPt.x));
      ring.setAttribute('cy', String(driftPt.y));
      ring.setAttribute('r', '40');
      ring.setAttribute('fill', 'rgba(185,28,28,0.18)');
      ring.setAttribute('stroke', '#B91C1C');
      ring.setAttribute('stroke-dasharray', '5 4');
      dot.setAttribute('cx', String(driftPt.x));
      dot.setAttribute('cy', String(driftPt.y));
      dot.setAttribute('fill', '#991B1B');
      callout.style.display = 'block';
      routeLine.setAttribute('opacity', '0.35');
    } else if (navMode === 'reanchor') {
      locBadge.textContent = '±1.2m sim';
      locBadge.className = 'loc-badge reanchored';
      ring.setAttribute('cx', '38');
      ring.setAttribute('cy', '93');
      ring.setAttribute('r', '14');
      ring.setAttribute('fill', 'rgba(4,120,87,0.18)');
      ring.setAttribute('stroke', '#047857');
      ring.removeAttribute('stroke-dasharray');
      dot.setAttribute('cx', '38');
      dot.setAttribute('cy', '93');
      dot.setAttribute('fill', '#065F46');
      callout.style.display = 'block';
      routeLine.setAttribute('opacity', '1');
    } else {
      locBadge.textContent = '±' + estDriftMeters.toFixed(1) + 'm sim';
      locBadge.className = 'loc-badge';
      ring.setAttribute('cx', String(pt.x));
      ring.setAttribute('cy', String(pt.y));
      ring.setAttribute('r', String(dynRadius));
      if (estDriftMeters > 2.5) {
        ring.setAttribute('fill', 'rgba(180,83,9,0.18)');
        ring.setAttribute('stroke', '#B45309');
        ring.setAttribute('stroke-dasharray', '4 3');
      } else {
        ring.setAttribute('fill', 'rgba(14,47,90,0.16)');
        ring.setAttribute('stroke', '#0E2F5A');
        ring.removeAttribute('stroke-dasharray');
      }
      dot.setAttribute('cx', String(pt.x));
      dot.setAttribute('cy', String(pt.y));
      dot.setAttribute('fill', '#0E2F5A');
      callout.style.display = 'none';
      routeLine.setAttribute('opacity', '1');
    }
    syncDestinationLabels();
    renderCurtainState();
    if (mapViewMode === '3d' && !advancingToCue) {
      request3DRender(false);
    }
  }

  function compute3DTargets() {
    const route = getActiveRoute();
    const isDrift = navMode === 'drift' || estDriftMeters > 5.0;
    const isReanchor = navMode === 'reanchor';
    const targetVeer = isDrift
      ? 1.0
      : (isReanchor ? -0.18 : Math.min(1.0, Math.max(0, lateralVeerPx) / 32));

    let targetYaw = 0;
    if (currentDestination === 'Outpatient Pharmacy' || currentDestination === 'Gateway Arcade Atrium') {
      if (stepsTaken >= 1 && stepsTaken <= 6) targetYaw = 0.34;
    } else if (currentDestination === 'Emergency Room' || currentDestination === 'MTR Tsim Sha Tsui Exit L6') {
      if (route.rerouted) {
        if (stepsTaken >= 6 && stepsTaken <= 10) targetYaw = 0.36;
        else if (stepsTaken >= 24 && stepsTaken <= 28) targetYaw = 0.36;
        else if (stepsTaken >= 34 && stepsTaken <= 38) targetYaw = -0.34;
        else if (stepsTaken >= 42 && stepsTaken <= 46) targetYaw = -0.32;
      } else {
        if (stepsTaken >= 7 && stepsTaken <= 12) targetYaw = 0.36;
        else if (stepsTaken >= 27 && stepsTaken <= 32) targetYaw = -0.36;
      }
    }

    return { targetStep: stepsTaken, targetVeer, targetYaw };
  }

  function drawCanvasPill(ctx, cx, cy, text, bg, border, fg) {
    ctx.font = '700 12px "IBM Plex Mono", monospace';
    const metrics = ctx.measureText(text);
    const padX = 10;
    const pw = Math.ceil(metrics.width + padX * 2);
    const ph = 22;
    const rx = Math.round(cx - pw / 2);
    const ry = Math.round(cy - ph / 2);
    ctx.fillStyle = bg;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(rx, ry, pw, ph, 5);
    else ctx.rect(rx, ry, pw, ph);
    ctx.fill();
    if (border) {
      ctx.strokeStyle = border;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 0.5);
  }

  function draw3DCorridorFallback(state) {
    const canvas = document.getElementById('nav-3d-canvas');
    if (!canvas) return;
    const hudOverlay = document.getElementById('hud-3d-overlay');
    if (hudOverlay) hudOverlay.classList.remove('on');
    const wrap = document.getElementById('nav-3d-wrap');
    if (wrap) {
      wrap.classList.remove('drift-frame', 'reanchor-frame');
    }
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || 359));
    const h = Math.max(160, Math.round(rect.height || 188));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const route = getActiveRoute();
    const isDrift = navMode === 'drift' || estDriftMeters > 5.0;
    const isReanchor = navMode === 'reanchor';
    const inStairs = isStairsZone(stepsTaken);
    const isDetour = Boolean(route.rerouted);
    const camShiftX = state.veer * 0.58;
    const remSteps = Math.max(0.4, route.totalSteps - state.step);
    const farDist = Math.max(2.0, Math.min(6.0, 1.8 + remSteps * 0.14));
    const nearDist = 0.22;

    const project = (nx, ny, dist) => {
      const scale = 1 / (dist + 0.42);
      const yawOffset = state.yaw * (dist * 0.22);
      return {
        x: w * (0.5 + (state.lookYaw||0)*0.65) + (nx - camShiftX + yawOffset) * (w * 0.56) * scale,
        y: h * (0.48 + (state.lookPitch||0)*0.76) + ny * (h * 0.58) * scale
      };
    };

    const poly = (pts, fill, stroke, lineW) => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.closePath();
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lineW || 1;
        ctx.stroke();
      }
    };

    // 1. Architectural White-Model Corridor Shell (Back-to-Front)
    const nTL = project(-1, -1, nearDist);
    const nTR = project(1, -1, nearDist);
    const nBR = project(1, 1, nearDist);
    const nBL = project(-1, 1, nearDist);

    const fTL = project(-1, -1, farDist);
    const fTR = project(1, -1, farDist);
    const fBR = project(1, 1, farDist);
    const fBL = project(-1, 1, farDist);

    // Ceiling, Floor, Left Wall, Right Wall, Far End Wall
    poly([nTL, nTR, fTR, fTL], '#F1F5F9', null, 0);
    poly([nBL, nBR, fBR, fBL], '#F8FAFC', null, 0);
    poly([nTL, fTL, fBL, nBL], '#FFFFFF', null, 0);
    poly([nTR, fTR, fBR, nBR], '#E8EEF5', null, 0);
    poly([fTL, fTR, fBR, fBL], '#E2E8F0', '#64748B', 1.5);

    // Corridor Corner Perspective Edges & Wall Baseboards
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = 1.4;
    [[nTL, fTL], [nTR, fTR], [nBL, fBL], [nBR, fBR]].forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1;
    const baseNL = project(-1, 0.84, nearDist);
    const baseFL = project(-1, 0.84, farDist);
    const baseNR = project(1, 0.84, nearDist);
    const baseFR = project(1, 0.84, farDist);
    [[baseNL, baseFL], [baseNR, baseFR]].forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    });

    // 2. Scrolling Perspective Structural Ribs (Synced to stepsTaken)
    const phase = ((state.step % 1) + 1) % 1;
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1;
    for (let k = 1; k <= 7; k++) {
      const d = (k - phase) * 0.88 + 0.15;
      if (d <= nearDist + 0.08 || d >= farDist - 0.12) continue;
      const rTL = project(-1, -1, d);
      const rTR = project(1, -1, d);
      const rBR = project(1, 1, d);
      const rBL = project(-1, 1, d);
      ctx.beginPath();
      ctx.moveTo(rBL.x, rBL.y);
      ctx.lineTo(rTL.x, rTL.y);
      ctx.lineTo(rTR.x, rTR.y);
      ctx.lineTo(rBR.x, rBR.y);
      ctx.stroke();

      // Subtle floor distance ticks
      ctx.beginPath();
      ctx.moveTo(rBL.x, rBL.y);
      ctx.lineTo(rBR.x, rBR.y);
      ctx.stroke();
    }

    decorateFallback(ctx,project,currentVenue);

    // 3. Left Tactile Paving Strip (Yellow/Black High Contrast along Left Wall)
    const tacNearL = project(-0.92, 1, nearDist);
    const tacNearR = project(-0.62, 1, nearDist);
    const tacFarR = project(-0.62, 1, farDist);
    const tacFarL = project(-0.92, 1, farDist);
    poly(
      [tacNearL, tacNearR, tacFarR, tacFarL],
      isReanchor ? '#D1FAE5' : '#FEF3C7',
      isReanchor ? '#047857' : '#B45309',
      1.5
    );

    const tacPhase = ((state.step * 2) % 1 + 1) % 1;
    for (let t = 0; t <= 12; t++) {
      const d0 = (t - tacPhase) * 0.44 + 0.25;
      const d1 = d0 + 0.18;
      if (d1 <= nearDist + 0.05 || d0 >= farDist - 0.08) continue;
      const cd0 = Math.max(nearDist + 0.04, d0);
      const cd1 = Math.min(farDist - 0.04, d1);
      const p0 = project(-0.86, 1, cd0);
      const p1 = project(-0.68, 1, cd0);
      const p2 = project(-0.68, 1, cd1);
      const p3 = project(-0.86, 1, cd1);
      poly([p0, p1, p2, p3], isReanchor ? '#065F46' : '#1C1300', null, 0);
    }

    // 4. Center Floor Wayfinding Line (#0E2F5A)
    ctx.save();
    if (isDrift) ctx.globalAlpha = 0.28;
    const glNearL = project(-0.08, 1, nearDist);
    const glNearR = project(0.08, 1, nearDist);
    const glFarR = project(0.08, 1, farDist);
    const glFarL = project(-0.08, 1, farDist);
    poly([glNearL, glNearR, glFarR, glFarL], isReanchor ? '#047857' : '#0E2F5A', null, 0);
    ctx.restore();

    // 5. 10-Step Stairs Ahead Materialization
    if (inStairs && route.stairsStep !== null) {
      const stairsRem = Math.max(1, route.stairsStep - state.step);
      const baseD = Math.max(1.0, Math.min(farDist - 0.9, 0.72 + stairsRem * 0.34));
      for (let s = 3; s >= 0; s--) {
        const dFront = baseD + s * 0.22;
        const dBack = dFront + 0.22;
        if (dBack > farDist) continue;
        const yBot = 1.0 - s * 0.11;
        const yTop = yBot - 0.11;
        // Riser
        poly(
          [project(-0.56, yBot, dFront), project(0.92, yBot, dFront), project(0.92, yTop, dFront), project(-0.56, yTop, dFront)],
          '#F59E0B',
          '#92400E',
          1.2
        );
        // Tread top
        poly(
          [project(-0.56, yTop, dFront), project(0.92, yTop, dFront), project(0.92, yTop, dBack), project(-0.56, yTop, dBack)],
          '#FDE68A',
          '#92400E',
          1.2
        );
      }
      // Right-wall handrail cue
      const hrStart = project(0.9, 0.22, Math.max(nearDist + 0.3, baseD - 0.2));
      const hrEnd = project(0.9, -0.15, Math.min(farDist - 0.1, baseD + 0.95));
      ctx.strokeStyle = '#92400E';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(hrStart.x, hrStart.y);
      ctx.lineTo(hrEnd.x, hrEnd.y);
      ctx.stroke();

      const stepsInt = Math.max(1, Math.round(route.stairsStep - stepsTaken));
      const signPt = project(0.16, 0.12, baseD);
      drawCanvasPill(
        ctx,
        Math.max(82, Math.min(w - 82, signPt.x)),
        Math.max(48, Math.min(h - 52, signPt.y)),
        getVenue().hazardNoun.toUpperCase() + ' · ' + stepsInt + (stepsInt === 1 ? ' STEP' : ' STEPS'),
        '#FEF3C7',
        '#B45309',
        '#1C1300'
      );
    }

    // 6. Corridor / Link Closed Barricade + Detour Arrow (Admin Hot-Patch Sync)
    if (isDetour) {
      const vDet = getVenue();
      const bDist = Math.min(farDist - 0.35, 2.5);
      const barTL = project(-0.68, 0.18, bDist);
      const barTR = project(0.45, 0.18, bDist);
      const barBR = project(0.45, 0.98, bDist);
      const barBL = project(-0.68, 0.98, bDist);

      // Diagonal hazard fill
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(barTL.x, barTL.y);
      ctx.lineTo(barTR.x, barTR.y);
      ctx.lineTo(barBR.x, barBR.y);
      ctx.lineTo(barBL.x, barBL.y);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.clip();
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 7;
      for (let sx = barTL.x - 40; sx <= barTR.x + 60; sx += 18) {
        ctx.beginPath();
        ctx.moveTo(sx, barTL.y - 6);
        ctx.lineTo(sx - 28, barBL.y + 6);
        ctx.stroke();
      }
      ctx.restore();
      poly([barTL, barTR, barBR, barBL], null, '#991B1B', 2);

      const barCx = (barTL.x + barTR.x) * 0.5;
      const barCy = (barTL.y + barBL.y) * 0.5;
      drawCanvasPill(
        ctx,
        Math.max(88, Math.min(w - 110, barCx)),
        Math.max(38, barCy - 14),
        vDet.barricade3DLabel,
        '#991B1B',
        '#FFFFFF',
        '#FFFFFF'
      );

      // Right detour directional badge
      const detourPt = project(0.76, 0.42, bDist - 0.25);
      drawCanvasPill(
        ctx,
        Math.min(w - 68, Math.max(96, detourPt.x)),
        Math.min(h - 46, Math.max(58, detourPt.y + 18)),
        vDet.detour3DArrow,
        '#0E2F5A',
        '#FDE68A',
        '#FFFFFF'
      );
    }

    // 7. Overhead Architectural Destination Plate
    const signD = Math.max(1.5, Math.min(3.5, farDist - 0.4));
    const signCenter = project(0, -0.78, signD);
    const shortDest = route.short3DLabel || currentDestination.toUpperCase();
    const remInt = Math.max(0, route.totalSteps - stepsTaken);
    const signText = remInt === 0 ? shortDest + ' · ARRIVED' : shortDest + ' · ' + remInt + ' STEPS';
    if(!inLobby()) drawCanvasPill(
      ctx,
      Math.max(96, Math.min(w - 96, signCenter.x)),
      Math.max(20, Math.min(46, signCenter.y)),
      signText,
      '#0E2F5A',
      '#FFFFFF',
      '#FFFFFF'
    );

    // 8. IG-03 Drift >5m Alert / Re-anchor Confirmation Frame
    if (isDrift) {
      ctx.fillStyle = 'rgba(185, 28, 28, 0.08)';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, w - 4, h - 4);
      drawCanvasPill(
        ctx,
        w * 0.5,
        h - 20,
        getVenue().drift3DBanner,
        '#991B1B',
        '#FFFFFF',
        '#FFFFFF'
      );
    } else if (isReanchor) {
      ctx.strokeStyle = '#047857';
      ctx.lineWidth = 3;
      ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
      drawCanvasPill(
        ctx,
        w * 0.5,
        h - 20,
        '← RE-ANCHORED · ±1.2m SIMULATED',
        '#047857',
        '#FFFFFF',
        '#FFFFFF'
      );
    }

    // Sync deterministic attributes for assistive tests & inspection
    canvas.setAttribute('data-3d-engine', 'canvas2d-fallback');
    canvas.setAttribute('data-3d-active', 'true');
    canvas.setAttribute('data-3d-step', String(stepsTaken));
    canvas.setAttribute('data-3d-stairs', String(Boolean(inStairs)));
    canvas.setAttribute('data-3d-drift', String(Boolean(isDrift)));
    canvas.setAttribute('data-3d-reanchor', String(Boolean(isReanchor)));
    canvas.setAttribute('data-3d-detour', String(Boolean(isDetour)));
    canvas.setAttribute('data-3d-veer', String(Math.round(lateralVeerPx)));
    canvas.setAttribute('data-3d-look', state.lookYaw ? state.lookYaw.toFixed(2) : '0');
  }

  function makeStripeTexture(c1, c2) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = c2;
    for (let x = -64; x < 320; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 24, 0);
      ctx.lineTo(x + 56, 64);
      ctx.lineTo(x + 32, 64);
      ctx.closePath();
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }

  function makeDetourSignTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0E2F5A';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#FDE68A';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 248, 120);
    ctx.fillStyle = '#FDE68A';
    ctx.font = 'bold 46px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DETOUR →', 128, 66);
    return new THREE.CanvasTexture(c);
  }

  function initThreeEngine() {
    if (threeEngine.initialized) return threeEngine.available;
    threeEngine.initialized = true;
    try {
      if (window.__threeLoadFailed || typeof window.THREE === 'undefined' || typeof THREE.WebGLRenderer !== 'function') {
        threeEngine.available = false;
        return false;
      }
      const canvas = document.getElementById('nav-3d-canvas');
      const wrap = document.getElementById('nav-3d-wrap');
      if (!canvas) {
        threeEngine.available = false;
        return false;
      }

      const rect = (wrap || canvas).getBoundingClientRect();
      const w = Math.max(300, Math.round(rect.width || 359));
      const h = Math.max(160, Math.round(rect.height || 188));

      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: true
      });
      renderer.setClearColor(0xC7D2D4, 1);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xC7D2D4);
      scene.fog = new THREE.Fog(0xC7D2D4, 10, 38);

      const camera = new THREE.PerspectiveCamera(58, w / h, 0.1, 80);
      camera.position.set(0, 1.55, 0);

      // Low-glare architectural lighting harmonized with dark accessible chrome
      const hemi = new THREE.HemisphereLight(0xE6ECEB, 0x9AA8AC, 1.02);
      scene.add(hemi);
      const keyLight = new THREE.DirectionalLight(0xEEF3F2, 0.58);
      keyLight.position.set(4, 9, 6);
      scene.add(keyLight);
      const fillLight = new THREE.DirectionalLight(0xCFDCE6, 0.28);
      fillLight.position.set(-4, 5, -14);
      scene.add(fillLight);

      // Base Corridor Shell (z: +6 to -58)
      const len = 64;
      const zCenter = -26;
      const floorGeo = new THREE.PlaneGeometry(4.4, len);
      const floorMat = new THREE.MeshStandardMaterial({ color: 0xCFD8D9, roughness: 0.92, metalness: 0.01 });
      const floorMesh = new THREE.Mesh(floorGeo, floorMat);
      floorMesh.rotation.x = -Math.PI / 2;
      floorMesh.position.set(0, 0, zCenter);
      scene.add(floorMesh);

      const ceilMesh = new THREE.Mesh(floorGeo, new THREE.MeshStandardMaterial({ color: 0xB2BEC0, roughness: 0.95 }));
      ceilMesh.rotation.x = Math.PI / 2;
      ceilMesh.position.set(0, 3.2, zCenter);
      scene.add(ceilMesh);

      const wallGeo = new THREE.PlaneGeometry(len, 3.2);
      const leftWall = new THREE.Mesh(wallGeo, new THREE.MeshStandardMaterial({ color: 0xD5DFDF, roughness: 0.86 }));
      leftWall.rotation.y = Math.PI / 2;
      leftWall.position.set(-2.1, 1.6, zCenter);
      scene.add(leftWall);

      const rightWall = new THREE.Mesh(wallGeo, new THREE.MeshStandardMaterial({ color: 0xC4D0D2, roughness: 0.88 }));
      rightWall.rotation.y = -Math.PI / 2;
      rightWall.position.set(2.1, 1.6, zCenter);
      scene.add(rightWall);

      // Wall baseboards + architectural structural ribs + ceiling lights
      const baseMat = new THREE.MeshStandardMaterial({ color: 0x6F7E88, roughness: 0.8 });
      const baseGeo = new THREE.BoxGeometry(0.06, 0.16, len);
      const baseL = new THREE.Mesh(baseGeo, baseMat);
      baseL.position.set(-2.07, 0.08, zCenter);
      const baseR = new THREE.Mesh(baseGeo, baseMat);
      baseR.position.set(2.07, 0.08, zCenter);
      scene.add(baseL, baseR);

      const ribMat = new THREE.MeshStandardMaterial({ color: 0xA8B5B8, roughness: 0.8 });
      const lightMat = new THREE.MeshBasicMaterial({ color: 0xE5EEEE });
      const pilGeo = new THREE.BoxGeometry(0.14, 3.2, 0.22);
      const ceilRibGeo = new THREE.BoxGeometry(4.2, 0.1, 0.22);
      const lightGeo = new THREE.BoxGeometry(1.1, 0.04, 0.9);
      for (let z = 2; z >= -54; z -= 3.8) {
        const pL = new THREE.Mesh(pilGeo, ribMat);
        pL.position.set(-2.03, 1.6, z);
        const pR = new THREE.Mesh(pilGeo, ribMat);
        pR.position.set(2.03, 1.6, z);
        const cRib = new THREE.Mesh(ceilRibGeo, ribMat);
        cRib.position.set(0, 3.15, z);
        const lum = new THREE.Mesh(lightGeo, lightMat);
        lum.position.set(0, 3.18, z - 1.9);
        scene.add(pL, pR, cRib, lum);
      }

      // Center Wayfinding Blue Floor Guide Line
      const guideMat = new THREE.MeshStandardMaterial({ color: 0x1544BD, roughness: 0.5, transparent: true, opacity: 1 });
      const guideMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.014, len), guideMat);
      guideMesh.position.set(0, 0.008, zCenter);
      scene.add(guideMesh);

      // QEH Hospital Group: Raised 3D Yellow/Black Tactile Strip + Wall Handrail
      const qehGroup = new THREE.Group();
      const tacBase = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.02, len),
        new THREE.MeshStandardMaterial({ color: 0xFFDA46, roughness: 0.7 })
      );
      tacBase.position.set(-1.46, 0.01, zCenter);
      qehGroup.add(tacBase);

      const tacRibMat = new THREE.MeshStandardMaterial({ color: 0xDB8D05, roughness: 0.6 });
      const tacRibGeo = new THREE.BoxGeometry(0.38, 0.028, 0.14);
      for (let z = 2; z >= -54; z -= 0.48) {
        const rib = new THREE.Mesh(tacRibGeo, tacRibMat);
        rib.position.set(-1.46, 0.024, z);
        qehGroup.add(rib);
      }
      const hospRail = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.06, len),
        new THREE.MeshStandardMaterial({ color: 0x64748B, roughness: 0.5 })
      );
      hospRail.position.set(-1.98, 0.95, zCenter);
      qehGroup.add(hospRail);
      scene.add(qehGroup);

      // Harbour City Mall Group: Shopfront Architectural Glass Facades + Guiding Strip
      const mallGroup = new THREE.Group();
      const mallStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.018, len),
        new THREE.MeshStandardMaterial({ color: 0xFEF3C7, roughness: 0.55 })
      );
      mallStrip.position.set(-1.46, 0.009, zCenter);
      mallGroup.add(mallStrip);

      const mallEdge = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.024, len),
        new THREE.MeshStandardMaterial({ color: 0xB45309, roughness: 0.55 })
      );
      mallEdge.position.set(-1.25, 0.012, zCenter);
      mallGroup.add(mallEdge);

      const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });
      const glassMat = new THREE.MeshStandardMaterial({ color: 0xDBEAFE, roughness: 0.2, metalness: 0.15, transparent: true, opacity: 0.65 });
      const headerMat = new THREE.MeshStandardMaterial({ color: 0x1E293B, roughness: 0.7 });
      const shopWinGeo = new THREE.BoxGeometry(0.05, 2.1, 3.0);
      const shopTopGeo = new THREE.BoxGeometry(0.12, 0.28, 3.2);
      for (let z = 0; z >= -52; z -= 4.2) {
        const winL = new THREE.Mesh(shopWinGeo, glassMat);
        winL.position.set(-2.02, 1.2, z);
        const topL = new THREE.Mesh(shopTopGeo, headerMat);
        topL.position.set(-1.98, 2.38, z);
        const mulL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.3, 0.1), frameMat);
        mulL.position.set(-2.0, 1.2, z - 1.55);

        const winR = new THREE.Mesh(shopWinGeo, glassMat);
        winR.position.set(2.02, 1.2, z);
        const topR = new THREE.Mesh(shopTopGeo, headerMat);
        topR.position.set(1.98, 2.38, z);
        const mulR = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.3, 0.1), frameMat);
        mulR.position.set(2.0, 1.2, z - 1.55);
        mallGroup.add(winL, topL, mulL, winR, topR, mulR);
      }
      mallGroup.visible = false;
      scene.add(mallGroup);
      furnishCorridor(scene,qehGroup,mallGroup);

      // 3D 10-Step Stairs / Escalator Group
      const stairsGroup = new THREE.Group();
      const treadMat = new THREE.MeshStandardMaterial({ color: 0xFDE68A, roughness: 0.6 });
      const riserMat = new THREE.MeshStandardMaterial({ color: 0xD97706, roughness: 0.7 });
      const nosingMat = new THREE.MeshStandardMaterial({ color: 0x78350F, roughness: 0.5 });
      for (let i = 0; i < 7; i++) {
        const sy = 0.09 + i * 0.17;
        const sz = -i * 0.36;
        const block = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.17, 0.36), riserMat);
        block.position.set(0.35, sy, sz);
        const topCap = new THREE.Mesh(new THREE.BoxGeometry(2.52, 0.03, 0.37), treadMat);
        topCap.position.set(0.35, sy + 0.09, sz);
        const nosing = new THREE.Mesh(new THREE.BoxGeometry(2.53, 0.035, 0.05), nosingMat);
        nosing.position.set(0.35, sy + 0.092, sz + 0.17);
        stairsGroup.add(block, topCap, nosing);
      }
      const handRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.8), nosingMat);
      handRail.rotation.x = 0.42;
      handRail.position.set(1.75, 1.4, -1.1);
      stairsGroup.add(handRail);
      stairsGroup.visible = false;
      scene.add(stairsGroup);

      // 3D Construction Barricade + Detour Signpost Group
      const barricadeGroup = new THREE.Group();
      const stripeTex = makeStripeTexture('#FFFFFF', '#B91C1C');
      const beam = new THREE.Mesh(
        new THREE.BoxGeometry(2.3, 0.42, 0.12),
        new THREE.MeshStandardMaterial({ map: stripeTex, roughness: 0.6 })
      );
      beam.position.set(-0.4, 0.85, 0);
      const legMat = new THREE.MeshStandardMaterial({ color: 0x991B1B, roughness: 0.7 });
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.18), legMat);
      legL.position.set(-1.4, 0.575, 0);
      const legR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.18), legMat);
      legR.position.set(0.6, 0.575, 0);

      const postPole = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.45, 0.08), new THREE.MeshStandardMaterial({ color: 0x0E2F5A }));
      postPole.position.set(1.25, 0.725, 0.15);
      const signBoard = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.55, 0.08),
        new THREE.MeshStandardMaterial({ map: makeDetourSignTexture(), roughness: 0.4 })
      );
      signBoard.position.set(1.25, 1.45, 0.15);
      barricadeGroup.add(beam, legL, legR, postPole, signBoard);
      barricadeGroup.visible = false;
      scene.add(barricadeGroup);

      // 3D Drift Alert Floor Zone
      const driftZoneGroup = new THREE.Group();
      const driftCarpet = new THREE.Mesh(
        new THREE.BoxGeometry(3.8, 0.016, 4.4),
        new THREE.MeshBasicMaterial({ color: 0xDC2626, transparent: true, opacity: 0.22 })
      );
      driftCarpet.position.set(0, 0.012, 0);
      driftZoneGroup.add(driftCarpet);
      const arrowMat = new THREE.MeshStandardMaterial({ color: 0xB91C1C, roughness: 0.5 });
      for (let z = 1.2; z >= -1.2; z -= 1.2) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.03, 0.16), arrowMat);
        bar.position.set(-0.45, 0.025, z);
        driftZoneGroup.add(bar);
      }
      driftZoneGroup.visible = false;
      scene.add(driftZoneGroup);

      // 3D Destination Portal Arch
      const destPortalGroup = new THREE.Group();
      const archMat = new THREE.MeshStandardMaterial({ color: 0x0E2F5A, roughness: 0.5 });
      const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.7, 0.24), archMat);
      pillarL.position.set(-1.3, 1.35, 0);
      const pillarR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.7, 0.24), archMat);
      pillarR.position.set(1.3, 1.35, 0);
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.46, 0.28), archMat);
      lintel.position.set(0, 2.65, 0);
      destPortalGroup.add(pillarL, pillarR, lintel);
      scene.add(destPortalGroup);

      threeEngine.renderer = renderer;
      threeEngine.scene = scene;
      threeEngine.camera = camera;
      threeEngine.qehGroup = qehGroup;
      threeEngine.mallGroup = mallGroup;
      threeEngine.guideMesh = guideMesh;
      threeEngine.guideMat = guideMat;
      threeEngine.stairsGroup = stairsGroup;
      threeEngine.barricadeGroup = barricadeGroup;
      threeEngine.driftZoneGroup = driftZoneGroup;
      threeEngine.destPortalGroup = destPortalGroup;
      threeEngine.available = true;
      return true;
    } catch {
      threeEngine.available = false;
      return false;
    }
  }

  function update3DHudOverlay(inStairs, isDrift, isReanchor, isDetour) {
    const v = getVenue();
    const route = getActiveRoute();
    const overlay = document.getElementById('hud-3d-overlay');
    const wrap = document.getElementById('nav-3d-wrap');
    const signEl = document.getElementById('hud-3d-sign');
    const hazardEl = document.getElementById('hud-3d-hazard');
    const detourEl = document.getElementById('hud-3d-detour');
    const statusEl = document.getElementById('hud-3d-status');
    if (!overlay || !wrap) return;

    overlay.classList.add('on');
    wrap.classList.toggle('drift-frame', Boolean(isDrift));
    wrap.classList.toggle('reanchor-frame', !isDrift && Boolean(isReanchor));

    if (signEl) {
      const remInt = Math.max(0, route.totalSteps - stepsTaken);
      signEl.textContent = remInt === 0
        ? currentDestination + ' · Arrived'
        : currentDestination + ' · ' + remInt + (remInt === 1 ? ' step left' : ' steps left');
    }
    if (hazardEl) {
      if (inStairs && route.stairsStep !== null) {
        const stepsInt = Math.max(1, Math.round(route.stairsStep - stepsTaken));
        hazardEl.textContent = v.hazardNoun + ' in ' + stepsInt + (stepsInt === 1 ? ' step' : ' steps');
        hazardEl.style.display = 'inline-block';
      } else {
        hazardEl.style.display = 'none';
      }
    }
    if (detourEl) {
      if (isDetour) {
        detourEl.textContent = v.barricade3DLabel + ' · ' + v.detour3DArrow;
        detourEl.style.display = 'inline-block';
      } else {
        detourEl.style.display = 'none';
      }
    }
    if (statusEl) {
      if (isDrift) {
        statusEl.textContent = v.drift3DBanner;
        statusEl.className = 'hud-3d-pill danger';
        statusEl.style.display = 'inline-block';
      } else if (isReanchor) {
        statusEl.textContent = '← Re-anchored · ±1.2m simulated';
        statusEl.className = 'hud-3d-pill ok';
        statusEl.style.display = 'inline-block';
      } else {
        statusEl.style.display = 'none';
      }
    }
  }

  function draw3DCorridor(state) {
    if (!corridorReady) { ensureCorridor(); return; }
    if (!initThreeEngine()) {
      const label=document.getElementById('scene-label');
      if(label.textContent!=='Simplified view') label.textContent='Simplified view';
      const help = document.getElementById('model-help');
      if(!help.dataset.fallback) {
        help.dataset.fallback='true';
        help.textContent='Simplified simulation. Drag to look around.';
      }
      draw3DCorridorFallback(state);
      return;
    }

    const canvas = document.getElementById('nav-3d-canvas');
    const wrap = document.getElementById('nav-3d-wrap');
    if (!canvas) return;
    const rect = (wrap || canvas).getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || 359));
    const h = Math.max(160, Math.round(rect.height || 188));
    if (threeEngine.camera.aspect !== w / h) {
      threeEngine.camera.aspect = w / h;
      threeEngine.camera.updateProjectionMatrix();
    }
    if(threeEngine.renderer.domElement.width!==Math.floor(w*threeEngine.renderer.getPixelRatio()) || threeEngine.renderer.domElement.height!==Math.floor(h*threeEngine.renderer.getPixelRatio())) threeEngine.renderer.setSize(w, h, false);

    const route = getActiveRoute();
    const isDrift = navMode === 'drift' || estDriftMeters > 5.0;
    const isReanchor = navMode === 'reanchor';
    const inStairs = isStairsZone(stepsTaken);
    const isDetour = Boolean(route.rerouted);
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    threeEngine.qehGroup.visible = currentVenue === 'qeh';
    threeEngine.mallGroup.visible = currentVenue === 'harbour';

    threeEngine.guideMat.color.setHex(isReanchor ? 0x047857 : 0x1544BD);
    threeEngine.guideMat.opacity = isDrift ? 0.3 : 1.0;

    if (route.stairsStep !== null) {
      threeEngine.stairsGroup.visible = true;
      threeEngine.stairsGroup.position.set(0, 0, -(route.stairsStep * 0.95) - 0.8);
    } else {
      threeEngine.stairsGroup.visible = false;
    }

    threeEngine.barricadeGroup.visible = isDetour;
    if (isDetour) {
      threeEngine.barricadeGroup.position.set(0, 0, -((state.step + 4.8) * 0.95));
    }

    threeEngine.driftZoneGroup.visible = isDrift;
    if (isDrift) {
      threeEngine.driftZoneGroup.position.set(0, 0, -(state.step * 0.95) - 2.2);
    }

    threeEngine.destPortalGroup.position.set(0, 0, -(route.totalSteps * 0.95) - 1.2);

    const camZ = -state.step * 0.95;
    const camX = state.veer * 1.18;
    const walkBob = reduceMotion ? 0 : Math.abs(Math.sin(state.step * Math.PI)) * 0.045;
    threeEngine.camera.position.set(camX, 1.55 + walkBob, camZ);
    const fov=inLobby()?Math.max(58,Math.min(79,74 - (w/h-1)*19)):58;
    if(threeEngine.camera.fov!==fov){threeEngine.camera.fov=fov;threeEngine.camera.updateProjectionMatrix();}
    threeEngine.camera.rotation.order = 'YXZ';
    threeEngine.camera.rotation.y = -(state.yaw * 0.55) + (isDrift ? 0.24 : 0) + (state.lookYaw || 0);
    threeEngine.camera.rotation.x = (isDrift ? -0.09 : -0.03) + (state.lookPitch || 0);

    threeEngine.renderer.render(threeEngine.scene, threeEngine.camera);
    update3DHudOverlay(inStairs, isDrift, isReanchor, isDetour);

    canvas.setAttribute('data-3d-engine', 'three-webgl');
    canvas.setAttribute('data-3d-active', 'true');
    canvas.setAttribute('data-3d-step', String(stepsTaken));
    canvas.setAttribute('data-3d-stairs', String(Boolean(inStairs)));
    canvas.setAttribute('data-3d-drift', String(Boolean(isDrift)));
    canvas.setAttribute('data-3d-reanchor', String(Boolean(isReanchor)));
    canvas.setAttribute('data-3d-detour', String(Boolean(isDetour)));
    canvas.setAttribute('data-3d-veer', String(Math.round(lateralVeerPx)));
    canvas.setAttribute('data-3d-look', (state.lookYaw || 0).toFixed(2));
  }

  // Load the 3D library only when the corridor is actually visible.
  const threeURL = new URL('three.min.js',document.currentScript.src).href;
  let corridorReady = false, mapRequest = null, mapWait = null;
  function stopMapWait() {
    mapWait?.();
    mapWait = null;
  }
  function ensureCorridor() {
    if(inLobby() && !document.querySelector('.walk-option').open) return;
    const host = document.getElementById('nav-3d-wrap');
    if ((!inLobby() && mapViewMode!=='3d') || !host.getClientRects().length) return;
    const ready = failed => {
      if (corridorReady) return;
      corridorReady = true;
      window.__threeLoadFailed = failed;
      stopMapWait();
      if (inLobby() || mapViewMode === '3d') request3DRender(true);
    };
    if (!mapWait) mapWait = Interactions.loading(host,'Loading corridor','map',()=>ready(true));
    if (mapRequest) return;
    const script = document.createElement('script');
    mapRequest = script;
    script.src = threeURL;
    script.onload = ()=>ready(false);
    script.onerror = ()=>ready(true);
    document.head.append(script);
  }

  function inLobby(){
    return document.getElementById('nav-3d-wrap').parentElement.id==='walk-stage';
  }

  function mountCorridor(page){
    const host=document.getElementById('nav-3d-wrap');
    if(page==='home'){
      document.getElementById('walk-stage').append(host);
      host.querySelector('canvas').setAttribute('aria-label',getVenue().fullName+' practice corridor. Use the arrows to look left or right.');
      host.removeAttribute('role');
      host.removeAttribute('aria-labelledby');
      host.removeAttribute('aria-describedby');
      host.hidden=false;
      host.classList.add('on');
      host.querySelector('canvas').classList.add('on');
      request3DRender(true);
    } else if(inLobby()) {
      stopMapWait();
      document.querySelector('#map-details .map-frame').append(host);
      host.querySelector('canvas').setAttribute('aria-label','Simulated corridor to '+currentDestination);
      host.setAttribute('role','tabpanel');
      host.setAttribute('aria-labelledby','btn-view-3d');
      host.setAttribute('aria-describedby','model-help');
      host.hidden=mapViewMode!=='3d';
    }
  }

  function previewAngle(yaw){
    if(!inLobby() || !corridorReady) return;
    corridor3D.lookYaw=corridor3D.lookYaw===yaw?0:yaw;
    corridor3D.lookPitch=0;
    draw3DCorridor(corridor3D);
    announcePolite(corridor3D.lookYaw===0?'Facing forward.':yaw>0?'Looking left.':'Looking right.');
  }

  function request3DRender(immediate) {
    if(inLobby()){
      if(!document.getElementById('walk-stage').getClientRects().length) return;
      if(!corridorReady) return ensureCorridor();
      Object.assign(corridor3D,{step:0,veer:0,yaw:0,lookYaw:0,lookPitch:0,dragging:false});
      draw3DCorridor(corridor3D);
      return;
    }
    if(navMode!=='active' || document.getElementById('map-details').hidden || !document.getElementById('pg-nav').classList.contains('on')) return;
    if (!corridorReady && mapViewMode === '3d') { ensureCorridor(); return; }
    if (mapViewMode !== '3d') return;
    const targets = compute3DTargets();
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (corridor3D.rafId !== null) {
      cancelAnimationFrame(corridor3D.rafId);
      corridor3D.rafId = null;
    }

    if (immediate || reduceMotion) {
      corridor3D.step = targets.targetStep;
      corridor3D.veer = targets.targetVeer;
      corridor3D.yaw = targets.targetYaw;
      if (!corridor3D.dragging) {
        corridor3D.lookYaw = 0;
        corridor3D.lookPitch = 0;
      }
      draw3DCorridor(corridor3D);
      return;
    }

    const stepDelta = targets.targetStep - corridor3D.step;
    const veerDelta = targets.targetVeer - corridor3D.veer;
    const yawDelta = targets.targetYaw - corridor3D.yaw;
    const lookYDelta = corridor3D.dragging ? 0 : (0 - corridor3D.lookYaw);
    const lookPDelta = corridor3D.dragging ? 0 : (0 - corridor3D.lookPitch);
    if (
      Math.abs(stepDelta) < 0.01 &&
      Math.abs(veerDelta) < 0.01 &&
      Math.abs(yawDelta) < 0.01 &&
      Math.abs(lookYDelta) < 0.01 &&
      Math.abs(lookPDelta) < 0.01
    ) {
      corridor3D.step = targets.targetStep;
      corridor3D.veer = targets.targetVeer;
      corridor3D.yaw = targets.targetYaw;
      if (!corridor3D.dragging) {
        corridor3D.lookYaw = 0;
        corridor3D.lookPitch = 0;
      }
      draw3DCorridor(corridor3D);
      return;
    }

    draw3DCorridor({
      step: corridor3D.step + stepDelta * 0.35,
      veer: corridor3D.veer + veerDelta * 0.35,
      yaw: corridor3D.yaw + yawDelta * 0.35,
      lookYaw: corridor3D.lookYaw + lookYDelta * 0.35,
      lookPitch: corridor3D.lookPitch + lookPDelta * 0.35
    });

    const tick = () => {
      const t = compute3DTargets();
      corridor3D.step += (t.targetStep - corridor3D.step) * 0.28;
      corridor3D.veer += (t.targetVeer - corridor3D.veer) * 0.28;
      corridor3D.yaw += (t.targetYaw - corridor3D.yaw) * 0.28;
      if (!corridor3D.dragging) {
        corridor3D.lookYaw += (0 - corridor3D.lookYaw) * 0.22;
        corridor3D.lookPitch += (0 - corridor3D.lookPitch) * 0.22;
      }

      const settled =
        Math.abs(t.targetStep - corridor3D.step) < 0.004 &&
        Math.abs(t.targetVeer - corridor3D.veer) < 0.004 &&
        Math.abs(t.targetYaw - corridor3D.yaw) < 0.004 &&
        (corridor3D.dragging || (Math.abs(corridor3D.lookYaw) < 0.004 && Math.abs(corridor3D.lookPitch) < 0.004));

      if (settled) {
        corridor3D.step = t.targetStep;
        corridor3D.veer = t.targetVeer;
        corridor3D.yaw = t.targetYaw;
        if (!corridor3D.dragging) {
          corridor3D.lookYaw = 0;
          corridor3D.lookPitch = 0;
        }
        draw3DCorridor(corridor3D);
        corridor3D.rafId = null;
        return;
      }

      draw3DCorridor(corridor3D);
      corridor3D.rafId = requestAnimationFrame(tick);
    };

    corridor3D.rafId = requestAnimationFrame(tick);
  }

  function init3DLookAround() {
    const wrap = document.getElementById('nav-3d-wrap');
    if (!wrap) return;
    let startX = 0;
    let startY = 0;
    let baseYaw = 0;
    let basePitch = 0;

    wrap.addEventListener('pointerdown', (e) => {
      if ((!inLobby() && mapViewMode !== '3d') || !corridorReady) return;
      if (e.button !== undefined && e.button !== 0) return;
      corridor3D.dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      baseYaw = corridor3D.lookYaw;
      basePitch = corridor3D.lookPitch;
      if (corridor3D.rafId !== null) {
        cancelAnimationFrame(corridor3D.rafId);
        corridor3D.rafId = null;
      }
      try { wrap.setPointerCapture(e.pointerId); } catch {}
    });

    wrap.addEventListener('pointermove', (e) => {
      if (!corridor3D.dragging || (!inLobby() && mapViewMode !== '3d')) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      corridor3D.lookYaw = Math.max(-0.55, Math.min(0.55, baseYaw - dx * 0.0042));
      corridor3D.lookPitch = Math.max(-0.16, Math.min(0.16, basePitch - dy * 0.0022));
      draw3DCorridor(corridor3D);
    });

    const releaseLook = (e) => {
      if (!corridor3D.dragging) return;
      corridor3D.dragging = false;
      try { wrap.releasePointerCapture(e.pointerId); } catch {}
      if(!inLobby()) request3DRender(false);
    };

    wrap.addEventListener('pointerup', releaseLook);
    wrap.addEventListener('pointercancel', releaseLook);
  }

  function lookAround(yaw) {
    if(mapViewMode!=='3d' || !corridorReady) return;
    request3DRender(true);
    corridor3D.lookYaw=yaw;
    corridor3D.lookPitch=0;
    draw3DCorridor(corridor3D);
    announcePolite(yaw===0?'Facing forward.':yaw>0?'Looking left.':'Looking right.');
  }

  function setMapViewMode(mode, silent=false) {
    if(!['guide','2d','3d'].includes(mode)) return;
    if (corridor3D.rafId!==null) cancelAnimationFrame(corridor3D.rafId);
    corridor3D.rafId=null;
    corridor3D.dragging=false;
    mapViewMode=mode;
    const three=mode==='3d';
    const guide=mode==='guide';
    const get=id=>document.getElementById(id);
    get('pg-nav').dataset.view=mode;
    Interactions.selectTab(get('btn-view-'+mode));
    get('map-details').hidden=guide;
    get('directions-note').hidden=!guide;
    get('panel-2d').hidden=mode!=='2d';
    get('nav-3d-wrap').hidden=!three;
    get('nav-3d-wrap').classList.toggle('on',three);
    get('nav-3d-canvas').classList.toggle('on',three);
    get('camera-tools').hidden=!three;
    get('look-options').hidden=!three;
    get('plan-help').hidden=mode!=='2d';
    if(three) request3DRender(true);
    else {
      stopMapWait();
      get('nav-3d-canvas').setAttribute('data-3d-active','false');
    }
    if(!silent && innerWidth<941 && navMode==='active') {
      document.querySelector('.route-heading').scrollIntoView({block:'start'});
    }
    if(!silent) announcePolite(three?'Corridor view. Drag to look around or use the camera buttons in More controls.':guide?'Guidance only.':'Two-dimensional route map.');
  }

  function tryCorridor(fromLink=false) {
    startNavigation(getVenue().defaultDest,0,'3d',fromLink);
  }

  function announceCurrentNavStep() {
    const v = getVenue();
    const route = getActiveRoute();
    const inStairs = isStairsZone(stepsTaken);
    const cue = getActiveCueText(stepsTaken);
    if (inStairs && route.stairsStep !== null) {
      const msg = stepsTaken === route.stairsStep - 10 ? v.hazard10Tts : cue;
      playEarcon('stairs');
      speakText(msg);
      announceAlert(msg);
    } else {
      playEarcon('step');
      speakText(cue);
      announcePolite(cue);
    }
  }

  function startNavigation(dest, initialSteps, view='guide', fromLink=false) {
    window.scrollTo(0,0);
    const v = getVenue();
    document.querySelector('.extra-actions').open=false;
    const resolvedDest = ROUTE_DEFS[dest] ? dest : v.defaultDest;
    currentDestination = resolvedDest;
    hasActiveNavSession = true;
    pendingRerouteCue = null;
    document.getElementById('ndest').textContent = currentDestination;
    document.getElementById('adest').textContent = currentDestination + ' · ' + v.fullName;
    stepsTaken = typeof initialSteps === 'number' ? initialSteps : 0;
    estDriftMeters = 1.2;
    lateralVeerPx = 0;
    driftLocked = false;
    stairsWarned = isStairsZone(stepsTaken);
    setSubpanel('active');
    showPage('nav');
    announceAlert('');
    setMapViewMode(view,true);
    if(view==='3d') {
      const target=document.querySelector('.route-heading');
      if(!fromLink) focusStep('#s-action');
      if(innerWidth<941) target.scrollIntoView({block:'start'});
    } else focusStep('#s-action');
    renderNavState();
    setDemoBarActive(isStairsZone(stepsTaken) ? 'stairs' : 'nav');
    if(!fromLink) announceCurrentNavStep();
  }

  function walkOneStep() {
    const v = getVenue();
    const route = getActiveRoute();
    if (driftLocked || navMode !== 'active') return;
    if (stepsTaken >= route.totalSteps) return;

    stepsTaken = Math.min(route.totalSteps, stepsTaken + 1);
    estDriftMeters = Number((estDriftMeters + 0.08).toFixed(2));
    lateralVeerPx = Math.max(0, lateralVeerPx - 2);

    if (estDriftMeters > 5.0 && stepsTaken < route.totalSteps) {
      triggerDriftPause(true);
      return;
    }

    if (stepsTaken >= route.totalSteps) {
      setSubpanel('arrived');
      renderNavState();
      const msg = 'You have arrived at ' + currentDestination + '.';
      playEarcon('reanchor');
      speakText(msg);
      announcePolite(msg);
      return;
    }

    setSubpanel('active');
    renderNavState();
    const inStairs = isStairsZone(stepsTaken);
    setDemoBarActive(inStairs ? 'stairs' : 'nav');

    if (inStairs && !stairsWarned) {
      stairsWarned = true;
      const msg = v.hazard10Tts;
      playEarcon('stairs');
      speakText(msg);
      announceAlert(msg);
    } else if (stepsTaken % 5 === 0 || route.waypoints.some(p=>p.s===stepsTaken) || (inStairs && route.stairsStep-stepsTaken===1)) {
      announceCurrentNavStep();
    } else if(!advancingToCue) {
      const message=getActiveCueText(stepsTaken);
      speakText(message);
      if(inStairs) announceAlert(message);else announcePolite(message);
    }
  }

  function veerRightDrift() {
    if (driftLocked || navMode !== 'active') return;
    lateralVeerPx = Math.min(34, lateralVeerPx + 12);
    estDriftMeters = Number((estDriftMeters + 1.4).toFixed(2));
    renderNavState();

    if (estDriftMeters > 5.0) {
      triggerDriftPause(true);
    } else {
      playEarcon('step');
      speakText('Drifting right in the simulation.');
      announcePolite('Drifting right. Estimated drift plus or minus ' + estDriftMeters.toFixed(1) + ' meters.');
    }
  }

  function repeatCurrentCue() {
    if(navMode==='reanchor'||navMode==='arrived'){
      const message=navMode==='arrived'?'Arrived at '+currentDestination+'.':getVenue().reanchorTts;
      speakText(message);announcePolite(message);return;
    }
    if (navMode === 'drift') {
      repeatDriftCue();
      return;
    }
    const inStairs = isStairsZone(stepsTaken);
    const fallback = getActiveCueText(stepsTaken);
    const msg = (navMode==='paused'?'Paused. ':'') + fallback;
    playEarcon(inStairs ? 'stairs' : 'step');
    speakText(msg);
    announcePolite(msg);
  }

  function triggerDriftPause() {
    const v = getVenue();
    driftLocked = true;
    estDriftMeters = Math.max(estDriftMeters, 5.2);
    lateralVeerPx = Math.max(lateralVeerPx, 28);
    showPage('nav');
    setSubpanel('drift');
    renderNavState();
    setDemoBarActive('drift');
    const msg = v.driftPrompt;
    document.getElementById('drift-quote').textContent = '"' + msg + '"';
    playEarcon('drift');
    speakText(msg);
    announceAlert(msg);
  }

  function repeatDriftCue() {
    const msg = getVenue().driftPrompt;
    const q = document.getElementById('drift-quote');
    q.textContent = '"' + msg + '" (Audio replayed)';
    playEarcon('drift');
    speakText(msg);
    announceAlert(msg);
  }

  function confirmLeftTactile() {
    const v = getVenue();
    estDriftMeters = 1.2;
    lateralVeerPx = 0;
    driftLocked = false;
    showPage('nav');
    setSubpanel('reanchor');
    renderNavState();
    setDemoBarActive('reanchored');
    const msg = v.reanchorTts;
    playEarcon('reanchor');
    speakText(msg);
    announcePolite(msg);
  }

  function resumeGuidance() {
    driftLocked = false;
    setSubpanel('active');
    renderNavState();
    setDemoBarActive(isStairsZone(stepsTaken) ? 'stairs' : 'nav');
    announceCurrentNavStep();
  }

  function selectArrivalFb(btn) {
    document.querySelectorAll('.fb-btn').forEach((b) => {b.classList.remove('selected');b.setAttribute('aria-pressed','false')});
    btn.classList.add('selected');
    document.querySelectorAll('.fb-btn').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
    announcePolite(btn.textContent + ' selected in this simulation.');
  }

  function resetNavigation(goHome) {
    clearVoiceSession();
    stopSpeech();
    stepsTaken = 0;
    estDriftMeters = 1.2;
    lateralVeerPx = 0;
    driftLocked = false;
    stairsWarned = false;
    pendingRerouteCue = null;
    if (goHome) {hasActiveNavSession = false;currentDestination=getVenue().defaultDest;}
    setSubpanel('active');
    document.querySelectorAll('.fb-btn').forEach((b) => {b.classList.remove('selected');b.setAttribute('aria-pressed','false')});
    renderNavState();
    if (goHome) showPage('home');
  }

  function flushPendingReroute() {
    if (!pendingRerouteCue) return;
    const v = getVenue();
    const kind = pendingRerouteCue;
    pendingRerouteCue = null;
    if (kind === 'closed') {
      const msg = v.rerouteClosedTts;
      playEarcon('stairs');
      speakText(msg);
      announceAlert(msg);
      setCurtainFeedback(v.curtainClosedFb);
    } else if (kind === 'restored') {
      const msg = v.rerouteRestoredTts;
      playEarcon('reanchor');
      speakText(msg);
      announcePolite(msg);
      setCurtainFeedback(v.curtainRestoredFb);
    }
  }

  function returnToPatientView() {
    showSurface('patient');
    if (hasActiveNavSession) {
      showPage('nav');
      renderNavState();
      setDemoBarActive(isStairsZone(stepsTaken) ? 'stairs' : 'nav');
      flushPendingReroute();
    } else {
      showPage('home');
    }
  }

  function syncAdminHotPatchUI() {
    const v = getVenue();
    const adm = v.admin;
    const btn = document.getElementById('btn-hotpatch-toggle');
    const txt = document.getElementById('hotpatch-status-text');
    const syncBadge = document.getElementById('map-sync-badge');
    const admZone = document.getElementById('adm-hotpatch-zone');
    const admLine = document.getElementById('adm-reroute-line');

    if (btn) {
      btn.setAttribute('aria-pressed', String(hotPatchActive));
      btn.textContent = hotPatchActive ? adm.btnClosed : adm.btnOpen;
    }
    if (txt) {
      txt.textContent = hotPatchActive ? adm.statusClosed : adm.statusOpen;
    }
    if (syncBadge) {
      syncBadge.textContent = hotPatchActive ? adm.syncClosed : adm.syncOpen;
    }
    if (admZone) admZone.style.display = hotPatchActive ? 'block' : 'none';
    if (admLine) {
      admLine.setAttribute(
        'points',
        hotPatchActive
          ? '98,208 98,136 442,136 442,205 634,205 634,58 566,58'
          : '98,208 98,136 521,136 521,68'
      );
    }
  }

  function syncVenueUI() {
    const v = getVenue();
    const adm = v.admin;

    document.querySelectorAll('[data-venue]').forEach((b) => {
      const active = b.dataset.venue === currentVenue;
      b.classList.toggle('on', active);
      b.setAttribute('aria-pressed', String(active));
    });

    const currentTab = document.querySelector('.venue-seg-row .on');
    Interactions.selectTab(currentTab);
    document.getElementById('venue-panel').setAttribute('aria-labelledby',currentTab.id);
    const homeSub = document.getElementById('home-venue-sub');
    if (homeSub) homeSub.textContent = v.fullName + (currentVenue==='qeh'?' · G/F':' · L2');
    document.querySelector('.atlas').classList.toggle('mall',currentVenue==='harbour');

    const tierEl = document.getElementById('home-venue-tier');
    if (tierEl) {
      tierEl.textContent = v.tierBadge;
      tierEl.classList.toggle('secondary', Boolean(v.isSecondary));
    }

    const destHeading = document.getElementById('home-dest-heading');
    if (destHeading) destHeading.textContent = v.destHeading;

    const cardEls = document.querySelectorAll('#pg-home .dest-item-btn');
    v.cards.forEach((c, idx) => {
      if (cardEls[idx]) cardEls[idx].dataset.destCard = c.name;
    });
    const hn0 = document.getElementById('home-name-0');
    const hn1 = document.getElementById('home-name-1');
    const hn2 = document.getElementById('home-name-2');
    const hm1 = document.getElementById('home-meta-1');
    const hm2 = document.getElementById('home-meta-2');
    if (hn0) hn0.textContent = v.cards[0].name;
    if (hn1) hn1.textContent = v.cards[1].name;
    if (hn2) hn2.textContent = v.cards[2].name;
    if (hm1) hm1.textContent = v.cards[1].metaNormal;
    if (hm2) hm2.textContent = v.cards[2].metaNormal;

    const voiceBtns = document.querySelectorAll('#pg-voice .quick-btn');
    v.cards.forEach((c, idx) => {
      if (voiceBtns[idx]) voiceBtns[idx].dataset.voicePreset = c.name;
    });
    const vn0 = document.getElementById('voice-name-0');
    const vn1 = document.getElementById('voice-name-1');
    const vn2 = document.getElementById('voice-name-2');
    const vs1 = document.getElementById('voice-steps-1');
    const vs2 = document.getElementById('voice-steps-2');
    if (vn0) vn0.textContent = v.cards[0].name;
    if (vn1) vn1.textContent = v.cards[1].name;
    if (vn2) vn2.textContent = v.cards[2].name;
    if (vs1) vs1.textContent = v.cards[1].steps;
    if (vs2) vs2.textContent = v.cards[2].steps;

    const driftQuote = document.getElementById('drift-quote');
    if (driftQuote) driftQuote.textContent = '"' + v.driftPrompt + '"';
    const driftHint = document.getElementById('drift-hint-text');
    if (driftHint) driftHint.textContent = v.driftHintText;
    const confirmBtn = document.getElementById('btn-confirm-tactile');
    if (confirmBtn) confirmBtn.textContent = v.confirmBtnLabel;
    const reDesc = document.getElementById('reanchor-desc');
    if (reDesc) reDesc.textContent = v.reanchorDesc;
    const reVal = document.getElementById('reanchor-anchor-val');
    if (reVal) reVal.textContent = v.reanchorVal;

    const setTxt = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setTxt('svg-lbl-wc', v.svg.wc);
    setTxt('svg-lbl-mid', v.svg.mid);
    setTxt('svg-lbl-main', v.svg.main);
    setTxt('svg-lbl-callout', v.svg.callout);
    setTxt('svg-lbl-corra', v.svg.corrA);
    setTxt('svg-lbl-hazard', v.svg.hazard);
    setTxt('svg-lbl-corrb', v.svg.corrB);

    setTxt('hotpatch-heading', adm.hotpatchHeading);
    setTxt('adm-lbl-anchor', adm.anchor);
    setTxt('adm-lbl-hazard', adm.hazard);
    setTxt('adm-lbl-closed-1', adm.closed1);
    setTxt('adm-lbl-closed-2', adm.closed2);
    setTxt('adm-lbl-main', adm.main);
    setTxt('adm-lbl-mid', adm.mid);
    setTxt('adm-lbl-detour-1', adm.detour1);
    setTxt('adm-lbl-detour-2', adm.detour2);

    const venueSel = document.getElementById('venue-select');
    if (venueSel) {
      venueSel.innerHTML = '';
      adm.venues.forEach((optText) => {
        const opt = document.createElement('option');
        opt.textContent = optText;
        venueSel.appendChild(opt);
      });
    }

    syncAdminHotPatchUI();
    syncDestinationLabels();

    const mobBrand = document.getElementById('mob-venue-brand');
    const mobVenueBtn = document.getElementById('btn-mob-venue');
    if (mobBrand) mobBrand.textContent = currentVenue === 'qeh' ? 'Hospital demo' : 'Mall demo';
    if (mobVenueBtn) mobVenueBtn.textContent = currentVenue === 'qeh' ? 'Mall' : 'Hospital';
  }

  function setMobileDrawer(open) {
    const tray = document.getElementById('demo-bar-tray');
    const btn = document.getElementById('btn-mobile-drawer');
    if (tray) tray.classList.toggle('open', Boolean(open));
    if (btn) {
      btn.setAttribute('aria-expanded', String(Boolean(open)));
      btn.textContent = open ? 'Close tools ▴' : 'Demo tools ▾';
    }
  }

  function toggleMobileDrawer() {
    const tray = document.getElementById('demo-bar-tray');
    if (!tray) return;
    setMobileDrawer(!tray.classList.contains('open'));
  }

  function toggleMobileAdmin() {
    setMobileDrawer(false);
    const inAdmin = document.getElementById('view-admin').classList.contains('on');
    if (inAdmin) {
      returnToPatientView();
    } else {
      jumpTo('admin');
    }
  }

  function switchVenue(venueId) {
    setMobileDrawer(false);
    const next = venueId === 'harbour' ? 'harbour' : 'qeh';
    currentVenue = next;
    const v = getVenue();
    hotPatchActive = Boolean(venueHotPatch[currentVenue]);
    clearVoiceSession();
    stopSpeech();
    stepsTaken = 0;
    estDriftMeters = 1.2;
    lateralVeerPx = 0;
    driftLocked = false;
    stairsWarned = false;
    pendingRerouteCue = null;
    hasActiveNavSession = false;
    currentDestination = v.defaultDest;
    document.getElementById('ndest').textContent = currentDestination;
    document.getElementById('adest').textContent = currentDestination + ' · ' + v.fullName;
    setSubpanel('active');

    const inAdmin = document.getElementById('view-admin').classList.contains('on');
    if (inAdmin) {
      switchAdminView('map');
    } else {
      showPage('home');
    }

    document.getElementById('walk-to').textContent=v.defaultDest;
    document.getElementById('demo-destination').textContent='Start a simulated 3D walk to '+v.defaultDest+'.';
    syncVenueUI();
    renderNavState();
    playEarcon('step');
    speakText(v.switchTts);
    announcePolite(v.switchTts);
  }

  function switchAdminView(viewKey, btn) {
    const v = getVenue();
    document.querySelectorAll('.d-view').forEach((el) => el.classList.remove('on'));
    document.querySelectorAll('.admin-nav-btn').forEach((b) => b.classList.remove('on'));
    document.getElementById('dv-' + viewKey).classList.add('on');
    if (btn) {
      btn.classList.add('on');
    } else {
      const target = document.querySelector('.admin-nav-btn[data-dview="' + viewKey + '"]');
      if (target) target.classList.add('on');
    }
    const titles = {
      map: v.admin.mapTitle,
      poi: 'POIs & Tactile Anchors',
      metrics: 'Simulated Metrics & Feedback'
    };
    document.getElementById('admin-title').textContent = titles[viewKey] || v.admin.mapTitle;
  }

  function toggleHotPatch() {
    const v = getVenue();
    hotPatchActive = !hotPatchActive;
    venueHotPatch[currentVenue] = hotPatchActive;
    syncAdminHotPatchUI();

    if (hasActiveNavSession && currentDestination === v.defaultDest) {
      const route = getActiveRoute(v.defaultDest);
      if (stepsTaken >= route.totalSteps) {
        stepsTaken = route.totalSteps - 1;
        setSubpanel('active');
      }
      pendingRerouteCue = hotPatchActive ? 'closed' : 'restored';
    }

    renderNavState();
    const statusTxt = document.getElementById('hotpatch-status-text');
    if (statusTxt) announcePolite(statusTxt.textContent);
    if (document.getElementById('view-patient').classList.contains('on')) {
      flushPendingReroute();
    }
  }

  function togglePoiStatus(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const isOk = el.classList.contains('pill-ok');
    el.className = isOk ? 'pill-warn' : 'pill-ok';
    el.textContent = isOk ? 'Needs Review' : 'Verified';
  }

  function jumpTo(target, btn) {
    setMobileDrawer(false);
    const v = getVenue();
    if (target === 'home') {
      resetNavigation(true);
    } else if (target === 'voice') {
      openVoice();
    } else if (target === 'nav') {
      const fromAdmin = document.getElementById('view-admin').classList.contains('on');
      if (fromAdmin && hasActiveNavSession) {
        returnToPatientView();
      } else {
        startNavigation(v.defaultDest, 0);
      }
    } else if (target === 'stairs') {
      startNavigation(v.defaultDest, 15);
    } else if (target === 'drift') {
      triggerDriftPause();
    } else if (target === 'reanchored') {
      confirmLeftTactile();
    } else if (target === 'view3d') {
      const fromAdmin = document.getElementById('view-admin').classList.contains('on');
      if (fromAdmin && hasActiveNavSession) {
        returnToPatientView();
      } else if (!hasActiveNavSession || !document.getElementById('pg-nav').classList.contains('on')) {
        startNavigation(currentDestination, hasActiveNavSession ? stepsTaken : 0);
      } else {
        showSurface('patient');
        showPage('nav');
        renderNavState();
      }
      if(navMode==='active') {
        setMapViewMode('3d');
        focusStep('#btn-view-3d');
      } else announcePolite('Resume the route to view the corridor.');
    } else if (target === 'admin') {
      clearVoiceSession();
      stopSpeech();
      showSurface('admin');
      switchAdminView('map');
      setDemoBarActive('admin');
    }
    if (btn) setDemoBarActive(target);
  }

  function toggleCleanCapture() {
    setMobileDrawer(false);
    const on = document.body.classList.toggle('clean-capture');
    const btn = document.getElementById('btn-clean-capture');
    if (btn) btn.setAttribute('aria-pressed', String(on));
    if (on) document.querySelector('.restore-tools').focus({preventScroll:true});
    else if (btn?.getClientRects().length) btn.focus();
    else document.getElementById('btn-mobile-drawer').focus();
  }

  function openProjectBrief() {
    const info = document.getElementById('project-info');
    if (!info.hidden) return closeProjectBrief();
    setMobileDrawer(false);
    info.hidden = false;
    ['btn-project-brief', 'btn-top-brief'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('aria-expanded', 'true');
    });
    document.getElementById('btn-close-brief').focus({preventScroll:true});
    info.scrollIntoView({block:'start'});
  }

  function closeProjectBrief() {
    document.getElementById('project-info').hidden = true;
    ['btn-project-brief', 'btn-top-brief'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.setAttribute('aria-expanded', 'false');
    });
    const opener = document.getElementById('btn-top-brief') || document.getElementById('btn-project-brief');
    (opener && opener.getClientRects().length ? opener : document.getElementById('btn-mobile-drawer')).focus();
  }

  function clearCurtainTimers() {
    if (curtainTapTimer !== null) {
      clearTimeout(curtainTapTimer);
      curtainTapTimer = null;
    }
    if (curtainHoldTimer !== null) {
      clearTimeout(curtainHoldTimer);
      curtainHoldTimer = null;
    }
    const rw = document.getElementById('curtain-ring-wrap');
    if (rw) rw.classList.remove('holding');
  }

  function renderCurtainState() {
    const confirm=document.getElementById('gesture-confirm');
    confirm.hidden=navMode==='active';
    confirm.textContent=navMode==='drift'?getVenue().confirmBtnLabel:navMode==='arrived'?'Back to home':'Resume';
    const dot = document.getElementById('curtain-dot');
    const meta = document.getElementById('curtain-meta');
    const phase = document.getElementById('curtain-phase');
    const caption = document.getElementById('curtain-caption');
    const cReroute = document.getElementById('curtain-reroute-banner');
    if (!dot || !meta || !phase || !caption) return;

    const v = getVenue();
    const route = getActiveRoute();
    const totalSteps = route.totalSteps;
    const homeActive = document.getElementById('pg-home').classList.contains('on');
    const voiceActive = document.getElementById('pg-voice').classList.contains('on');

    dot.className = 'curtain-dot';
    phase.className = 'curtain-phase';
    if (cReroute) {
      cReroute.textContent = v.curtainRerouteBanner;
      cReroute.classList.toggle('on', !homeActive && !voiceActive && Boolean(route.rerouted));
    }

    if (homeActive) {
      meta.textContent = v.curtainReadyMeta;
      phase.textContent = 'HOME · VOICE FIRST';
      caption.textContent = 'Tap once to start ' + v.defaultDest + ' guidance, or hold to confirm.';
      return;
    }

    if (voiceActive) {
      const rec = document.getElementById('vrecog').textContent.trim();
      meta.textContent = document.getElementById('voice-status-pill').textContent;
      phase.textContent = 'VOICE DESTINATION';
      caption.textContent = document.getElementById('btn-voice-confirm').disabled ? rec : rec + ' — Hold 600ms to confirm and start guidance.';
      return;
    }

    if (navMode === 'drift' || estDriftMeters > 5.0) {
      dot.classList.add('danger');
      phase.classList.add('danger');
      meta.textContent = 'STEP ' + stepsTaken + '/' + totalSteps + ' · DRIFT >5m';
      phase.textContent = 'Location uncertain';
      caption.textContent = '"' + v.driftPrompt + '"';
    } else if (navMode === 'reanchor') {
      dot.classList.add('ok');
      phase.classList.add('ok');
      meta.textContent = 'STEP ' + stepsTaken + '/' + totalSteps + ' · ±1.2m';
      phase.textContent = 'RE-ANCHORED · ±1.2m SIM';
      caption.textContent = 'Confirmed ' + v.reanchorVal.toLowerCase() + '. Tap or hold to resume 5-step guidance.';
    } else if (navMode === 'arrived') {
      dot.classList.add('ok');
      phase.classList.add('ok');
      meta.textContent = totalSteps + '/' + totalSteps + ' · COMPLETE';
      phase.textContent = 'ARRIVED';
      caption.textContent = 'You have arrived at ' + currentDestination + '. Hold to return home.';
    } else if (isStairsZone(stepsTaken)) {
      dot.classList.add('warn');
      meta.textContent = 'STEP ' + stepsTaken + '/' + totalSteps + ' · ±' + estDriftMeters.toFixed(1) + 'm';
      phase.textContent = v.hazardNoun+' ahead';
      caption.textContent = 'Caution: ' + v.hazardNoun + ' ahead in ' + Math.max(1, route.stairsStep - stepsTaken) + (route.stairsStep-stepsTaken===1?' step.':' steps.')+' Handrail on your right.';
    } else {
      if (estDriftMeters > 2.5 || route.rerouted) dot.classList.add('warn');
      meta.textContent = 'STEP ' + stepsTaken + '/' + totalSteps + ' · ±' + estDriftMeters.toFixed(1) + 'm';
      phase.textContent = route.rerouted ? 'DETOUR ACTIVE · 5-STEP' : '5-STEP GUIDANCE';
      caption.textContent = 'Voice: "' + getActiveCueText(stepsTaken) + '"';
    }
  }

  function setCurtainFeedback(msg) {
    const fb = document.getElementById('curtain-fb');
    if (fb) fb.textContent = msg;
  }

  function syncVisionModeUI() {
    const isEyesFree = visionMode === 'eyes-free';
    const label = isEyesFree ? 'Eyes-free' : 'Low vision';
    const globalBtn = document.getElementById('btn-mode-global');
    if (globalBtn) {
      globalBtn.textContent = label;
      globalBtn.setAttribute('aria-pressed', String(isEyesFree));
      globalBtn.classList.toggle('eyes-free', isEyesFree);
    }
    document.querySelectorAll('[data-mode-toggle]').forEach((btn) => {
      btn.textContent = label;
      btn.title = isEyesFree ? 'Switch to low vision' : 'Switch to eyes-free';
      btn.setAttribute('aria-pressed', String(isEyesFree));
      btn.classList.toggle('eyes-free', isEyesFree);
    });
    const curtain = document.getElementById('screen-curtain');
    if (curtain) curtain.classList.toggle('on', isEyesFree);
    document.querySelectorAll('.pg').forEach(page => { page.inert = isEyesFree; });
    for(const el of document.querySelectorAll('.topbar,.demo-footer,.prefs')) el.inert=isEyesFree;
    renderCurtainState();
  }

  function setVisionMode(nextMode, silent = false) {
    clearCurtainTimers();
    visionMode = nextMode === 'eyes-free' ? 'eyes-free' : 'low-vision';
    if (visionMode === 'eyes-free') {
      showSurface('patient');
    }
    syncVisionModeUI();
    if (visionMode === 'eyes-free') document.getElementById('curtain-touch-zone').focus();
    else focusStep('#curtain-open');
    if (!silent) {
      if (visionMode === 'eyes-free') {
        const msg = 'Eyes-free screen curtain enabled. Tap once to walk, double tap to repeat cue, long press to confirm tactile strip.';
        setCurtainFeedback('Screen curtain active · Audio-first gesture mode');
        playEarcon('step');
        speakText(msg);
        announcePolite(msg);
      } else {
        const msg = 'Gesture mode off. Navigation controls restored.';
        playEarcon('step');
        speakText(msg);
        announcePolite(msg);
      }
    }
  }

  function toggleVisionMode() {
    setVisionMode(visionMode === 'eyes-free' ? 'low-vision' : 'eyes-free');
  }

  function handleCurtainSingleTap() {
    const v = getVenue();
    const homeActive = document.getElementById('pg-home').classList.contains('on');
    const voiceActive = document.getElementById('pg-voice').classList.contains('on');
    if (homeActive) {
      setCurtainFeedback('Tap · Starting ' + v.defaultDest + ' guidance');
      startNavigation(v.defaultDest, 0);
      return;
    }
    if (voiceActive) {
      setCurtainFeedback('Tap · Hold 600ms to confirm destination');
      speakText('Hold to confirm destination.');
      return;
    }
    if (navMode === 'drift' || driftLocked) {
      setCurtainFeedback('Locked (>5.0m drift) · Hold 600ms to confirm left tactile strip');
      repeatDriftCue();
      return;
    }
    if (navMode === 'reanchor') {
      setCurtainFeedback('Tap · Resuming 5-step guidance');
      resumeGuidance();
      return;
    }
    if (navMode === 'arrived') {
      setCurtainFeedback('Arrived · Hold 600ms to return home');
      speakText('You have arrived at ' + currentDestination + '. Hold to return home.');
      return;
    }
    walkOneStep();
    setCurtainFeedback('Tap · Step ' + stepsTaken + ' / ' + getActiveRoute().totalSteps + ' (±' + estDriftMeters.toFixed(1) + 'm)');
  }

  function handleCurtainDoubleTap() {
    const homeActive = document.getElementById('pg-home').classList.contains('on');
    const voiceActive = document.getElementById('pg-voice').classList.contains('on');
    if (homeActive || voiceActive) {
      const msg = lastSpokenText || 'Speak your destination or hold to confirm Emergency Room.';
      playEarcon('step');
      speakText(msg);
    } else {
      repeatCurrentCue();
    }
    setCurtainFeedback('Double-tap · Audio cue replayed');
  }

  function handleCurtainLongPress() {
    const v = getVenue();
    const homeActive = document.getElementById('pg-home').classList.contains('on');
    const voiceActive = document.getElementById('pg-voice').classList.contains('on');
    if (homeActive) {
      setCurtainFeedback('Hold · Starting ' + v.defaultDest + ' guidance');
      startNavigation(v.defaultDest, 0);
      return;
    }
    if (voiceActive) {
      setCurtainFeedback('Hold · Destination confirmed');
      confirmVoiceDestination();
      return;
    }
    if (navMode === 'drift' || driftLocked) {
      confirmLeftTactile();
      setCurtainFeedback('Hold (600ms) · Left tactile strip confirmed (±1.2m sim)');
      return;
    }
    if (navMode === 'reanchor') {
      resumeGuidance();
      setCurtainFeedback('Hold · Resuming 5-step guidance');
      return;
    }
    if (navMode === 'arrived') {
      resetNavigation(true);
      setCurtainFeedback('Hold · Returned to Home');
      return;
    }
    playEarcon('reanchor');
    const msg = 'Guidance is active. Tap to advance.';
    speakText(msg);
    setCurtainFeedback('Hold · Tactile strip verified');
  }

  function handleCurtainSwipeRight() {
    const navActive = document.getElementById('pg-nav').classList.contains('on');
    if (navActive && navMode === 'active') {
      veerRightDrift();
      setCurtainFeedback(driftLocked ? 'Swipe → · Drift >5.0m! Guidance paused' : 'Swipe → · Drifting right (±' + estDriftMeters.toFixed(1) + 'm)');
    } else if (navActive && navMode === 'drift') {
      repeatDriftCue();
      setCurtainFeedback('Swipe → · Locked (>5.0m drift), hold to confirm tactile strip');
    }
  }

  function initCurtainGestures() {
    const zone = document.getElementById('curtain-touch-zone');
    const ringWrap = document.getElementById('curtain-ring-wrap');
    zone.addEventListener('click',event=>{if(event.detail===0) handleCurtainSingleTap()});
    if (!zone) return;

    let pointerActive = false;
    let startX = 0;
    let startY = 0;
    let consumed = false;

    zone.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      pointerActive = true;
      consumed = false;
      startX = e.clientX;
      startY = e.clientY;
      try { zone.setPointerCapture(e.pointerId); } catch {}
      if (ringWrap) ringWrap.classList.add('holding');
      if (curtainHoldTimer !== null) clearTimeout(curtainHoldTimer);
      curtainHoldTimer = setTimeout(() => {
        curtainHoldTimer = null;
        if (!pointerActive || consumed) return;
        consumed = true;
        if (curtainTapTimer !== null) {
          clearTimeout(curtainTapTimer);
          curtainTapTimer = null;
        }
        if (ringWrap) ringWrap.classList.remove('holding');
        handleCurtainLongPress();
      }, 600);
    });

    zone.addEventListener('pointermove', (e) => {
      if (!pointerActive || consumed) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 16) {
        if (curtainHoldTimer !== null) {
          clearTimeout(curtainHoldTimer);
          curtainHoldTimer = null;
        }
        if (ringWrap) ringWrap.classList.remove('holding');
      }
      if (dx >= 56 && Math.abs(dy) < 64) {
        consumed = true;
        if (curtainTapTimer !== null) {
          clearTimeout(curtainTapTimer);
          curtainTapTimer = null;
        }
        handleCurtainSwipeRight();
      }
    });

    const endPointer = (e, canceled) => {
      if (!pointerActive) return;
      pointerActive = false;
      if (curtainHoldTimer !== null) {
        clearTimeout(curtainHoldTimer);
        curtainHoldTimer = null;
      }
      if (ringWrap) ringWrap.classList.remove('holding');
      try { zone.releasePointerCapture(e.pointerId); } catch {}

      if (canceled || consumed) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (dx >= 56 && Math.abs(dy) < 64) {
        handleCurtainSwipeRight();
        return;
      }
      if (Math.hypot(dx, dy) > 28) return;

      if (curtainTapTimer !== null) {
        clearTimeout(curtainTapTimer);
        curtainTapTimer = null;
        handleCurtainDoubleTap();
      } else {
        curtainTapTimer = setTimeout(() => {
          curtainTapTimer = null;
          handleCurtainSingleTap();
        }, 250);
      }
    };

    zone.addEventListener('pointerup', (e) => endPointer(e, false));
    zone.addEventListener('pointercancel', (e) => endPointer(e, true));
  }

  document.addEventListener('keydown', (e) => {
    const info = document.getElementById('project-info');
    if (!info.hidden && e.key === 'Escape') { closeProjectBrief(); return; }
    if (info.contains(e.target) || e.target.closest('[role="tablist"]')) return;
    const tag = e.target && e.target.tagName;
    if (tag === 'SUMMARY' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape' && visionMode === 'eyes-free') { setVisionMode('low-vision'); return; }
    if (e.key === 'Escape' && document.getElementById('demo-bar-tray').classList.contains('open')) {
      setMobileDrawer(false);
      document.getElementById('btn-mobile-drawer').focus();
      return;
    }
    if (e.key === 'H' && e.shiftKey && visionMode!=='eyes-free') {
      toggleCleanCapture();
      return;
    }
    if (e.key === 'Escape' && document.body.classList.contains('clean-capture')) {
      toggleCleanCapture();
      return;
    }

    const inPatient = document.getElementById('view-patient').classList.contains('on');
    if (inPatient && visionMode === 'eyes-free') {
      if (e.key === 'ArrowUp' || (e.key === ' ' && tag !== 'BUTTON')) {
        e.preventDefault();
        handleCurtainSingleTap();
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleCurtainDoubleTap();
      } else if (e.key === 'Enter' && tag !== 'BUTTON') {
        e.preventDefault();
        handleCurtainSingleTap();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleCurtainSwipeRight();
      }
      return;
    }

    const inNavPage = inPatient && document.getElementById('pg-nav').classList.contains('on');
    if (!inNavPage) return;

    if(preferences.reader || !e.target.closest('#pg-nav') || e.target.closest('summary, select, #map-details')) return;
    if (navMode === 'active') {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        walkOneStep();
      } else if (e.key === ' ' && tag !== 'BUTTON') {
        e.preventDefault();
        walkOneStep();
      
      } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        repeatCurrentCue();
      }
    } else if (navMode === 'drift' && (e.key === 'r' || e.key === 'R')) {
      e.preventDefault();
      repeatDriftCue();
    }
  });

  setDemoBarActive('home');
  installFirstGestureUnlock();
  syncAudioButtons();
  syncVisionModeUI();
  initCurtainGestures();
  init3DLookAround();
  setMapViewMode('guide',true);
  syncVenueUI();
  renderNavState();
  window.addEventListener('resize', () => {
    if (inLobby() || mapViewMode === '3d') request3DRender(true);
  });
