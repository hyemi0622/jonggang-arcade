"use strict";

(() => {
  const el = (id) => document.getElementById(id);
  const ui = {
    stage: el("stage"), controls: el("controls"), hits: el("hits"), pips: Array.from(el("pips").children), time: el("time"),
    target: el("target"), action: el("action"),
    actionText: el("action-text"),
    sound: el("sound"), voice: el("voice"), music: el("music"),
    result: el("result"), resultTitle: el("result-title"), resultLabel: el("result-label"),
    resultCopy: el("result-copy")
  };
  const duration = 30000;
  const goal = ui.pips.length;
  const flightTime = 88;
  const reloadTime = 175;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const endings = {
    won: { title: "아이고 종강이야!" },
    caught: { label: "기말고사", title: "C-" },
    late: { label: "시간 초과", title: "수업 종료" }
  };
  const storageKey = "jonggang-record-v1";
  let savedSettings = {};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === "object" && !Array.isArray(saved)) savedSettings = saved;
  } catch {}
  let soundEnabled = savedSettings.sound !== false;

  let mode = "intro";
  let looking = false;
  let phaseEnds = 0;
  let roundEnds = 0;
  let lastShot = -Infinity;
  let impactAt = Infinity;
  let impact = false;
  let sceneDirty = false;
  let frame = 0;
  let pausedAt = null;
  let heldPointer = null;
  let actionPointerShot = false;
  let shots = 0;
  let secondsShown = -1;
  let audioContext;
  let voiceBuffer;
  let voiceSource;

  function updateSound() {
    ui.sound.setAttribute("aria-pressed", String(soundEnabled));
  }

  function syncMusic() {
    if (!soundEnabled || mode !== "playing" || document.hidden) {
      ui.music.pause();
    } else if (ui.music.paused) {
      ui.music.play().catch(() => {});
    }
  }

  function readyAudio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!soundEnabled || !AudioContext) return;
    try {
      if (!audioContext) {
        audioContext = new AudioContext();
        fetch(ui.voice.src)
          .then((response) => {
            if (!response.ok) throw new Error("Voice unavailable");
            return response.arrayBuffer();
          })
          .then((bytes) => audioContext.decodeAudioData(bytes))
          .then((buffer) => { voiceBuffer = buffer; })
          .catch(() => {});
      }
      if (audioContext.state !== "running") audioContext.resume().catch(() => {});
    } catch {}
  }

  function tone(start, end, type, length) {
    if (!soundEnabled || !audioContext || audioContext.state !== "running") return;
    const at = audioContext.currentTime;
    const pitch = audioContext.createOscillator();
    const volume = audioContext.createGain();
    pitch.type = type;
    pitch.frequency.setValueAtTime(start, at);
    pitch.frequency.exponentialRampToValueAtTime(end, at + length);
    volume.gain.setValueAtTime(0.075, at);
    volume.gain.exponentialRampToValueAtTime(0.001, at + length);
    pitch.connect(volume);
    volume.connect(audioContext.destination);
    pitch.start(at);
    pitch.stop(at + length);
  }

  function stopVoice() {
    if (voiceSource) {
      voiceSource.stop();
      voiceSource = null;
    }
    ui.voice.pause();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }

  function speakEnding() {
    if (!soundEnabled) return;
    if (voiceBuffer && audioContext.state === "running") {
      voiceSource = audioContext.createBufferSource();
      voiceSource.buffer = voiceBuffer;
      voiceSource.connect(audioContext.destination);
      voiceSource.start();
      return;
    }
    try { ui.voice.currentTime = 0; } catch {}
    ui.voice.play().catch(() => {
      if (mode !== "won" || !soundEnabled || !window.speechSynthesis) return;
      const text = new SpeechSynthesisUtterance("아이고 종강이야!");
      text.lang = "ko-KR";
      text.pitch = 0.8;
      window.speechSynthesis.speak(text);
    });
  }

  function updateTime(ms) {
    const seconds = Math.max(0, Math.ceil(ms / 1000));
    if (seconds === secondsShown) return;
    secondsShown = seconds;
    ui.time.firstChild.nodeValue = String(seconds);
    ui.time.classList.toggle("low", seconds <= 6);
  }

  function updateHits() {
    ui.hits.textContent = shots;
    ui.pips.forEach((pip, index) => pip.classList.toggle("on", index < shots));
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function turn(at) {
    looking = !looking;
    ui.stage.dataset.look = looking ? "watch" : "board";
    sceneDirty = true;
    if (looking) {
      phaseEnds = at + randomBetween(380, 1310);
      if (impactAt !== Infinity) finish("caught");
    } else {
      phaseEnds = at + (shots >= goal / 2 ? randomBetween(350, 1400) : randomBetween(400, 1940));
    }
  }

  function score() {
    impactAt = Infinity;
    if (looking) {
      finish("caught");
      return;
    }
    impact = true;
    shots += 1;
    updateHits();
    if (shots === goal) {
      finish("won");
      speakEnding();
    } else {
      tone(497, 140, "triangle", 0.09);
    }
  }

  function advance(now) {
    if (mode !== "playing" || pausedAt !== null) return;
    updateTime(roundEnds - now);
    // Resolve a turn and a flying glove in timestamp order, even after a slow frame.
    let next = Math.min(phaseEnds, impactAt, roundEnds);
    while (mode === "playing" && now >= next) {
      if (next === roundEnds) finish("late");
      else if (next === phaseEnds) turn(next);
      else score();
      next = Math.min(phaseEnds, impactAt, roundEnds);
    }
  }

  function launch(now) {
    if (mode !== "playing" || pausedAt !== null || now - lastShot < reloadTime) return;
    lastShot = now;
    impactAt = now + flightTime;
    impact = false;
    sceneDirty = true;
    tone(180, 285, "triangle", 0.045);
  }

  function animate(now) {
    frame = 0;
    advance(now);
    if (heldPointer !== null) launch(now);
    const animation = !reducedMotion.matches && now - lastShot <= 200;
    if (sceneDirty || animation) {
      drawClassroom(looking ? "watch" : "safe", reducedMotion.matches ? Infinity : now - lastShot, impact, mode === "caught");
      sceneDirty = animation;
    }
    if (mode === "playing" || sceneDirty) frame = requestAnimationFrame(animate);
  }

  function start() {
    if (frame) cancelAnimationFrame(frame);
    stopVoice();
    readyAudio();
    mode = "playing";
    try { ui.music.currentTime = 0; } catch {}
    syncMusic();
    looking = false;
    ui.stage.dataset.look = "board";
    shots = 0;
    lastShot = -Infinity;
    impactAt = Infinity;
    impact = false;
    pausedAt = null;
    heldPointer = null;
    sceneDirty = true;
    const now = performance.now();
    roundEnds = now + duration;
    phaseEnds = now + randomBetween(550, 1750);
    updateHits();
    updateTime(duration);
    ui.result.hidden = true;
    ui.target.hidden = false;
    ui.target.disabled = false;
    ui.controls.dataset.mode = "play";
    ui.actionText.textContent = "발사";
    ui.action.setAttribute("aria-label", "장난감 주먹 발사");
    frame = requestAnimationFrame(animate);
  }

  function showResult(kind) {
    ui.result.dataset.kind = kind;
    ui.resultLabel.textContent = endings[kind].label || "";
    ui.resultLabel.hidden = !endings[kind].label;
    ui.resultTitle.textContent = endings[kind].title;
    ui.resultCopy.textContent = (kind === "caught" ? "들켰어요!　" : "") + shots + "/" + goal + " 명중";
    ui.result.hidden = false;
    ui.action.disabled = false;
    ui.actionText.textContent = "다시 도전";
    ui.action.removeAttribute("aria-label");
  }

  function finish(kind) {
    mode = kind;
    syncMusic();
    impactAt = Infinity;
    heldPointer = null;
    ui.target.hidden = true;
    ui.action.disabled = true;
    ui.controls.dataset.mode = "replay";
    sceneDirty = true;
    if (kind === "caught") tone(285, 66, "triangle", 0.29);
    const delay = kind === "caught" ? 480 : kind === "won" ? 185 : 0;
    window.setTimeout(() => showResult(kind), reducedMotion.matches ? 0 : delay);
  }

  function beginHold(event) {
    if (!event.isPrimary || event.button !== 0) return;
    if (event.currentTarget === ui.action) actionPointerShot = mode === "playing";
    if (mode !== "playing") return;
    syncMusic();
    event.currentTarget.setPointerCapture(event.pointerId);
    heldPointer = event.pointerId;
    const now = performance.now();
    advance(now);
    launch(now);
  }

  function endHold(event) {
    if (heldPointer === event.pointerId) heldPointer = null;
  }

  function keyboardShot(event) {
    if (event.detail !== 0) return;
    syncMusic();
    const now = performance.now();
    advance(now);
    launch(now);
  }

  for (const button of [ui.action, ui.target]) {
    button.addEventListener("contextmenu", (event) => event.preventDefault());
    button.addEventListener("pointerdown", beginHold);
    button.addEventListener("lostpointercapture", endHold);
  }
  document.addEventListener("pointerup", endHold);
  document.addEventListener("pointercancel", endHold);
  ui.action.addEventListener("click", (event) => {
    if (event.detail !== 0 && actionPointerShot) {
      actionPointerShot = false;
      return;
    }
    if (mode === "playing") keyboardShot(event);
    else if (mode === "intro" || !ui.result.hidden) start();
  });
  ui.target.addEventListener("click", keyboardShot);
  ui.sound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) readyAudio();
    else stopVoice();
    syncMusic();
    updateSound();
    try { localStorage.setItem(storageKey, JSON.stringify({ ...savedSettings, sound: soundEnabled })); } catch {}
  });
  document.addEventListener("visibilitychange", () => {
    if (mode !== "playing") return;
    syncMusic();
    const now = performance.now();
    if (document.hidden) {
      heldPointer = null;
      pausedAt = now;
    } else if (pausedAt !== null) {
      const pause = now - pausedAt;
      roundEnds += pause;
      phaseEnds += pause;
      lastShot += pause;
      impactAt += pause;
      pausedAt = null;
    }
  });

  updateSound();
  drawClassroom("safe");
})();
