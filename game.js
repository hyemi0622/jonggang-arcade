"use strict";

(() => {
  const el = (id) => document.getElementById(id);
  const ui = {
    cabinet: el("cabinet"), stage: el("stage"), status: el("status"), statusText: el("status-text"),
    hits: el("hits"), pips: Array.from(el("pips").children), time: el("time"),
    note: el("stage-note"), target: el("target"), combo: el("combo"), hint: el("hint"),
    action: el("action"), actionText: el("action-text"), actionIcon: el("action-icon"),
    sound: el("sound"), soundIcon: el("sound-icon"), soundText: el("sound-text"), voice: el("voice"),
    result: el("result"), resultTitle: el("result-title"), resultLabel: el("result-label"),
    resultCopy: el("result-copy"), bestHits: el("best-hits"), bestCombo: el("best-combo")
  };
  const duration = 30000;
  const goal = ui.pips.length;
  const cooldown = 410;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const phases = {
    safe: { text: "칠판 보는 중", hint: "지금! 정강이 조준점이나 버튼을 탭하세요." },
    warn: { text: "돌아보려 해요!", hint: "잠깐! 교수님이 돌아보려고 해요." },
    watch: { text: "정면 보는 중", hint: "지금 누르면 들켜요!" }
  };
  const endings = {
    won: { label: "종강 성공", title: "아이고 종강이야!", hint: "10번 명중! 다시 도전할 수 있어요." },
    caught: { label: "교수님한테 들켰어요", title: "C+", hint: "정면을 볼 때 누르면 바로 C+예요." },
    late: { label: "시간 초과", title: "수업 종료", hint: "30초 안에 10번 명중해야 해요." }
  };
  const storageKey = "jonggang-record-v1";
  let record = { hits: 0, combo: 0, sound: true };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved) {
      if (Number.isInteger(saved.hits) && saved.hits >= 0 && saved.hits <= goal) record.hits = saved.hits;
      if (Number.isInteger(saved.combo) && saved.combo >= 0 && saved.combo <= goal) record.combo = saved.combo;
      if (typeof saved.sound === "boolean") record.sound = saved.sound;
    }
  } catch {
    // Private webviews can disable storage. Records still work for the current visit.
  }

  let mode = "intro";
  let phase = "safe";
  let phaseEnds = 0;
  let roundEnds = 0;
  let lastShot = -Infinity;
  let sceneDirty = false;
  let frame = 0;
  let pausedAt = null;
  let shots = 0;
  let streak = 0;
  let secondsShown = -1;
  let audioContext;

  function saveRecord() {
    try { localStorage.setItem(storageKey, JSON.stringify(record)); } catch {}
    ui.bestHits.textContent = record.hits;
    ui.bestCombo.textContent = record.combo;
  }

  function updateSound() {
    ui.sound.setAttribute("aria-pressed", String(record.sound));
    ui.soundText.textContent = record.sound ? "소리 켜짐" : "소리 꺼짐";
    ui.soundIcon.textContent = record.sound ? "◖))" : "◖×";
  }

  function readyAudio() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!record.sound || !AudioContext) return;
    try {
      if (!audioContext) audioContext = new AudioContext();
      if (audioContext.state !== "running") audioContext.resume().catch(() => {});
    } catch {
      // The ending voice uses a separate audio element.
    }
  }

  function tone(start, end, type, length) {
    if (!record.sound || !audioContext || audioContext.state !== "running") return;
    const at = audioContext.currentTime;
    const pitch = audioContext.createOscillator();
    const volume = audioContext.createGain();
    pitch.type = type;
    pitch.frequency.setValueAtTime(start, at);
    pitch.frequency.exponentialRampToValueAtTime(end, at + length);
    volume.gain.setValueAtTime(0.085, at);
    volume.gain.exponentialRampToValueAtTime(0.001, at + length);
    pitch.connect(volume);
    volume.connect(audioContext.destination);
    pitch.start(at);
    pitch.stop(at + length);
  }

  function speakEnding() {
    if (!record.sound) return;
    try { ui.voice.currentTime = 0; } catch {}
    // This call stays inside the tenth tap's event handler for iOS media playback.
    ui.voice.play().catch(() => {
      if (mode !== "won" || !record.sound || !window.speechSynthesis) return;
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

  function setPhase(next) {
    phase = next;
    ui.stage.dataset.look = next;
    ui.cabinet.dataset.look = next;
    ui.status.className = "status " + next;
    ui.statusText.textContent = phases[next].text;
    ui.hint.textContent = phases[next].hint;
    sceneDirty = true;
  }

  function resetCombo() {
    streak = 0;
    ui.combo.hidden = true;
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function advance(now) {
    if (mode !== "playing" || pausedAt !== null) return;
    updateTime(roundEnds - now);
    if (now >= roundEnds) {
      finish("late");
      return;
    }
    if (now >= phaseEnds) {
      if (phase === "safe") {
        resetCombo();
        setPhase("warn");
        phaseEnds = now + randomBetween(730, 970);
      } else if (phase === "warn") {
        setPhase("watch");
        phaseEnds = now + randomBetween(1150, 1680);
      } else {
        setPhase("safe");
        phaseEnds = now + randomBetween(1900, 3000) - (shots >= 6 ? 350 : 0);
      }
    }
    if (streak && now - lastShot > 1200) resetCombo();
  }

  function animate(now) {
    frame = 0;
    advance(now);
    const age = now - lastShot;
    if (sceneDirty || (age <= 270 && !reducedMotion.matches)) {
      drawClassroom(phase, reducedMotion.matches ? Infinity : age);
      sceneDirty = age <= 240 && !reducedMotion.matches;
    }
    if (mode === "playing" || sceneDirty) frame = requestAnimationFrame(animate);
  }

  function start() {
    if (frame) cancelAnimationFrame(frame);
    ui.voice.pause();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    readyAudio();
    mode = "playing";
    shots = 0;
    lastShot = -Infinity;
    pausedAt = null;
    roundEnds = performance.now() + duration;
    phaseEnds = performance.now() + randomBetween(2850, 3450);
    resetCombo();
    setPhase("safe");
    updateHits();
    updateTime(duration);
    ui.note.textContent = "장난감 주먹 장전";
    ui.result.hidden = true;
    ui.target.hidden = false;
    ui.target.disabled = false;
    ui.action.dataset.mode = "play";
    ui.actionText.textContent = "장난감 주먹 발사";
    frame = requestAnimationFrame(animate);
  }

  function fire() {
    if (mode !== "playing" || pausedAt !== null) return;
    const now = performance.now();
    advance(now);
    if (mode !== "playing") return;

    if (phase === "watch") {
      tone(190, 75, "triangle", 0.28);
      finish("caught");
      return;
    }
    if (phase === "warn" || now - lastShot < cooldown) return;

    readyAudio();
    streak = now - lastShot <= 1200 ? streak + 1 : 1;
    lastShot = now;
    sceneDirty = true;
    shots += 1;
    updateHits();
    ui.note.textContent = shots >= 7 ? "종강까지 " + (goal - shots) + "번" : "명중!";
    if (streak > 1) {
      ui.combo.textContent = streak + " COMBO";
      ui.combo.hidden = false;
    }
    if (shots > record.hits || streak > record.combo) {
      record.hits = Math.max(record.hits, shots);
      record.combo = Math.max(record.combo, streak);
      saveRecord();
    }
    if (shots === goal) {
      speakEnding();
      finish("won");
    } else {
      tone(410 + streak * 32, 115, "triangle", 0.1);
    }
  }

  function showResult(kind) {
    const result = endings[kind];
    ui.result.dataset.kind = kind;
    ui.resultLabel.textContent = result.label;
    ui.resultTitle.textContent = result.title;
    ui.resultCopy.textContent = shots + "/" + goal + " 명중";
    ui.result.hidden = false;
    ui.action.dataset.mode = "replay";
    ui.actionText.textContent = "다시 도전";
    ui.actionIcon.textContent = "↻";
    ui.hint.textContent = result.hint;
  }

  function finish(kind) {
    mode = kind;
    ui.target.hidden = true;
    resetCombo();
    ui.note.textContent = endings[kind].label;
    if (kind === "won" && !reducedMotion.matches) {
      window.setTimeout(() => {
        if (mode === "won") showResult(kind);
      }, 245);
    } else {
      showResult(kind);
    }
  }

  ui.action.addEventListener("click", () => {
    if (mode === "playing") fire();
    else if (mode === "intro" || !ui.result.hidden) start();
  });
  ui.target.addEventListener("click", fire);
  ui.sound.addEventListener("click", () => {
    record.sound = !record.sound;
    if (record.sound) readyAudio();
    else {
      ui.voice.pause();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
    }
    updateSound();
    saveRecord();
  });
  document.addEventListener("visibilitychange", () => {
    if (mode !== "playing") return;
    const now = performance.now();
    if (document.hidden) {
      pausedAt = now;
    } else if (pausedAt !== null) {
      const pause = now - pausedAt;
      roundEnds += pause;
      phaseEnds += pause;
      lastShot += pause;
      pausedAt = null;
    }
  });

  ui.bestHits.textContent = record.hits;
  ui.bestCombo.textContent = record.combo;
  updateSound();
  drawClassroom("safe");
})();
