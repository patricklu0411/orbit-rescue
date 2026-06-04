const canvas = document.querySelector("#gameCanvas");
const ctx = canvas.getContext("2d");

const scoreValue = document.querySelector("#scoreValue");
const podsValue = document.querySelector("#podsValue");
const shieldValue = document.querySelector("#shieldValue");
const comboValue = document.querySelector("#comboValue");
const chargeValue = document.querySelector("#chargeValue");
const timeValue = document.querySelector("#timeValue");
const highScoreValue = document.querySelector("#highScoreValue");
const overlay = document.querySelector("#overlay");
const overlayButton = document.querySelector("#overlayButton");
const overlayRestartButton = document.querySelector("#overlayRestartButton");
const startButton = document.querySelector("#startButton");
const pauseButton = document.querySelector("#pauseButton");
const resetButton = document.querySelector("#resetButton");
const muteButton = document.querySelector("#muteButton");
const eventLog = document.querySelector("#eventLog");
const touchButtons = document.querySelectorAll("[data-touch]");
const modeButtons = document.querySelectorAll("[data-mode]");
const modeDescription = document.querySelector("#modeDescription");
const modeValue = document.querySelector("#modeValue");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const TARGET_PODS = 10;
const MISSION_TIME = 180;
const BLAST_RADIUS = 190;
const highScoreKey = "orbitRescueBestScoresByModeV1";
const keys = new Set();
const touchKeys = new Set();
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const MODES = {
  easy: {
    label: "Easy",
    description: "Easy starts slower with fewer meteors and more room to learn the controls.",
    initialDebris: 5,
    maxBase: 8,
    maxPerLevel: 2,
    spawnStart: 2.35,
    spawnMin: 0.9,
    spawnStep: 0.1,
    speedMultiplier: 0.78,
    damage: 16,
    chargeCoreGain: 42,
    podChargeGain: 12,
    scoreMultiplier: 0.9
  },
  medium: {
    label: "Medium",
    description: "Medium is balanced: steady meteor pressure, useful charge cores, and normal scoring.",
    initialDebris: 8,
    maxBase: 10,
    maxPerLevel: 3,
    spawnStart: 1.7,
    spawnMin: 0.55,
    spawnStep: 0.12,
    speedMultiplier: 1,
    damage: 22,
    chargeCoreGain: 35,
    podChargeGain: 8,
    scoreMultiplier: 1
  },
  hard: {
    label: "Hard",
    description: "Hard adds faster meteors, tighter blast timing, and higher score rewards.",
    initialDebris: 12,
    maxBase: 15,
    maxPerLevel: 4,
    spawnStart: 1.15,
    spawnMin: 0.42,
    spawnStep: 0.11,
    speedMultiplier: 1.23,
    damage: 28,
    chargeCoreGain: 30,
    podChargeGain: 6,
    scoreMultiplier: 1.25
  },
  extreme: {
    label: "Extreme",
    description: "Extreme is chaos mode: dense meteor fields, fast spawns, big score potential.",
    initialDebris: 16,
    maxBase: 20,
    maxPerLevel: 5,
    spawnStart: 0.85,
    spawnMin: 0.28,
    spawnStep: 0.09,
    speedMultiplier: 1.45,
    damage: 34,
    chargeCoreGain: 26,
    podChargeGain: 5,
    scoreMultiplier: 1.6
  }
};

let game;
let animationFrameId = 0;
let audioContext = null;
let soundEnabled = false;
let lastAnnouncedLevel = 1;
let selectedMode = "easy";

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function hasInput(name) {
  return keys.has(name) || touchKeys.has(name);
}

function getBestScores() {
  try {
    return JSON.parse(localStorage.getItem(highScoreKey)) || {};
  } catch {
    return {};
  }
}

function getBestScore(modeKey = selectedMode) {
  return Number(getBestScores()[modeKey] || 0);
}

function saveBestScore(modeKey, score) {
  const bestScores = getBestScores();
  bestScores[modeKey] = score;
  localStorage.setItem(highScoreKey, JSON.stringify(bestScores));
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
}

function logEvent(message) {
  const item = document.createElement("li");
  item.textContent = message;
  eventLog.prepend(item);
  while (eventLog.children.length > 7) {
    eventLog.removeChild(eventLog.lastChild);
  }
}

function playTone(frequency, duration = 0.08, type = "sine", gain = 0.04) {
  if (!soundEnabled) return;
  audioContext ||= new AudioContext();
  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  volume.gain.value = gain;
  volume.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + duration);
  oscillator.connect(volume).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + duration);
}

function createStar(layer) {
  return {
    x: randomBetween(0, WIDTH),
    y: randomBetween(0, HEIGHT),
    radius: randomBetween(0.7, layer === 0 ? 1.4 : 2.6),
    speed: layer === 0 ? randomBetween(4, 10) : randomBetween(12, 26),
    alpha: randomBetween(0.28, 0.9),
    layer
  };
}

function createNebula() {
  return Array.from({ length: 7 }, () => ({
    x: randomBetween(0, WIDTH),
    y: randomBetween(0, HEIGHT),
    radius: randomBetween(140, 360),
    hue: Math.random() > 0.5 ? "84, 229, 232" : "255, 209, 102",
    alpha: randomBetween(0.035, 0.08)
  }));
}

function createPod() {
  return {
    type: "pod",
    x: randomBetween(80, WIDTH - 80),
    y: randomBetween(80, HEIGHT - 80),
    radius: 14,
    pulse: randomBetween(0, Math.PI * 2)
  };
}

function createShieldCell() {
  return {
    type: "shield",
    x: randomBetween(90, WIDTH - 90),
    y: randomBetween(90, HEIGHT - 90),
    radius: 15,
    pulse: 0,
    ttl: 12
  };
}

function createChargeCore() {
  return {
    type: "charge",
    x: randomBetween(90, WIDTH - 90),
    y: randomBetween(90, HEIGHT - 90),
    radius: 16,
    pulse: randomBetween(0, Math.PI * 2),
    ttl: 14
  };
}

function createDebris(level = 1, mode = MODES[selectedMode]) {
  const side = Math.floor(randomBetween(0, 4));
  const speed = (randomBetween(115, 205) + level * 18) * mode.speedMultiplier;
  const target = {
    x: WIDTH / 2 + randomBetween(-240, 240),
    y: HEIGHT / 2 + randomBetween(-160, 160)
  };
  const start = {
    x: side === 0 ? -50 : side === 1 ? WIDTH + 50 : randomBetween(0, WIDTH),
    y: side === 2 ? -50 : side === 3 ? HEIGHT + 50 : randomBetween(0, HEIGHT)
  };
  const angle = Math.atan2(target.y - start.y, target.x - start.x) + randomBetween(-0.45, 0.45);

  return {
    x: start.x,
    y: start.y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: randomBetween(14, 30),
    rotation: randomBetween(0, Math.PI * 2),
    spin: randomBetween(-2.4, 2.4),
    heat: randomBetween(0.25, 1)
  };
}

function initialGame() {
  const mode = MODES[selectedMode];
  return {
    state: "ready",
    lastTime: 0,
    elapsed: 0,
    timeLeft: MISSION_TIME,
    score: 0,
    combo: 1,
    comboTimer: 0,
    charge: 0,
    podsCollected: 0,
    level: 1,
    shake: 0,
    flash: 0,
    modeKey: selectedMode,
    mode,
    debrisSpawnTimer: mode.spawnStart,
    shieldSpawnTimer: 11,
    chargeSpawnTimer: 3.5,
    player: {
      x: WIDTH / 2,
      y: HEIGHT / 2,
      vx: 0,
      vy: 0,
      angle: 0,
      radius: 18,
      shield: 100,
      invulnerable: 0,
      dashCooldown: 0,
      dashTrail: []
    },
    stars: [
      ...Array.from({ length: 130 }, () => createStar(0)),
      ...Array.from({ length: 75 }, () => createStar(1))
    ],
    nebula: createNebula(),
    pods: Array.from({ length: 4 }, createPod),
    shieldCells: [],
    chargeCores: Array.from({ length: 2 }, createChargeCore),
    debris: Array.from({ length: mode.initialDebris }, () => createDebris(1, mode)),
    particles: [],
    shockwaves: [],
    floaters: [],
    meteors: [],
    banner: null
  };
}

function resetGame() {
  cancelAnimationFrame(animationFrameId);
  game = initialGame();
  lastAnnouncedLevel = 1;
  updateHud();
  showOverlay(
    "Stabilize the station",
    "Collect 10 energy pods in 5 minutes. Avoid heavy debris, grab charge cores, and press Space at full charge to blast nearby meteors.",
    "Launch Mission"
  );
  eventLog.innerHTML = "<li>Awaiting launch command.</li>";
  draw();
}

function updateHud() {
  scoreValue.textContent = Math.floor(game.score).toLocaleString();
  podsValue.textContent = `${game.podsCollected}/${TARGET_PODS}`;
  shieldValue.textContent = `${Math.round(game.player.shield)}%`;
  comboValue.textContent = `x${game.combo}`;
  chargeValue.textContent = `${Math.floor(game.charge)}%`;
  timeValue.textContent = formatTime(game.timeLeft);
  modeValue.textContent = game.mode.label;
  highScoreValue.textContent = getBestScore(game.modeKey).toLocaleString();
}

function showOverlay(title, message, buttonText, paused = false) {
  overlay.querySelector("h2").textContent = title;
  overlay.querySelector("p").textContent = message;
  overlayButton.textContent = buttonText;
  overlay.classList.toggle("paused", paused);
  overlay.classList.remove("hidden");
}

function hideOverlay() {
  overlay.classList.remove("paused");
  overlay.classList.add("hidden");
}

function startGame() {
  if (game.state === "won" || game.state === "lost") {
    game = initialGame();
    lastAnnouncedLevel = 1;
    eventLog.innerHTML = "";
    logEvent("Mission relaunched.");
  }
  game.state = "running";
  game.lastTime = performance.now();
  hideOverlay();
  cancelAnimationFrame(animationFrameId);
  animationFrameId = requestAnimationFrame(loop);
  logEvent("Rescue drone launched.");
  logEvent(`${game.mode.label} mode active.`);
}

function togglePause() {
  if (game.state === "running") {
    game.state = "paused";
    showOverlay("Mission paused", "Resume the current run or restart to choose a new difficulty.", "Resume", true);
    logEvent("Mission paused.");
  } else if (game.state === "paused" || game.state === "ready") {
    startGame();
  }
}

function restartToBriefing() {
  cancelAnimationFrame(animationFrameId);
  game = initialGame();
  lastAnnouncedLevel = 1;
  updateHud();
  eventLog.innerHTML = `<li>${game.mode.label} mode selected.</li>`;
  showOverlay(
    "Stabilize the station",
    "Choose a difficulty, then collect 10 energy pods or survive until the 3-minute mission timer ends.",
    "Launch Mission"
  );
  draw();
}

function endGame(won, reason) {
  game.state = won ? "won" : "lost";
  const finalScore = Math.floor(game.score + game.timeLeft * 8 + game.player.shield * 4);
  if (finalScore > getBestScore(game.modeKey)) {
    saveBestScore(game.modeKey, finalScore);
    logEvent(`New ${game.mode.label} best score saved.`);
  }
  game.score = finalScore;
  updateHud();
  playTone(won ? 740 : 160, 0.28, won ? "triangle" : "sawtooth", 0.05);
  if (won) {
    showOverlay("Mission complete", `All pods recovered. Final score: ${finalScore.toLocaleString()}.`, "Play Again");
  } else {
    showOverlay("Mission failed", `${reason} Final score: ${finalScore.toLocaleString()}.`, "Try Again");
  }
}

function loop(timestamp) {
  const delta = Math.min((timestamp - game.lastTime) / 1000, 0.033);
  game.lastTime = timestamp;
  if (game.state === "running") {
    update(delta);
    draw();
    animationFrameId = requestAnimationFrame(loop);
  }
}

function update(delta) {
  game.elapsed += delta;
  game.timeLeft -= delta;
  if (game.timeLeft <= 0) {
    endGame(true, "Mission time complete.");
    return;
  }

  updateStars(delta);
  updatePlayer(delta);
  updatePods(delta);
  updateShieldCells(delta);
  updateChargeCores(delta);
  updateDebris(delta);
  updateParticles(delta);
  updateShockwaves(delta);
  updateFloaters(delta);
  updateMeteors(delta);
  updateBanner(delta);
  checkCollisions();
  updateBlastInput();
  updateDifficulty(delta);

  game.comboTimer = Math.max(0, game.comboTimer - delta);
  if (game.comboTimer === 0) game.combo = 1;
  game.shake = Math.max(0, game.shake - delta * 18);
  game.flash = Math.max(0, game.flash - delta * 2.8);
  updateHud();
}

function updateStars(delta) {
  for (const star of game.stars) {
    const warp = game.player.dashCooldown > 1.45 ? 5.4 : 1;
    star.x -= star.speed * delta * warp;
    if (star.x < 0) {
      star.x = WIDTH;
      star.y = randomBetween(0, HEIGHT);
    }
  }
}

function updatePlayer(delta) {
  const player = game.player;
  const acceleration = 980;
  const maxSpeed = 360;
  const friction = 0.9;

  let ax = 0;
  let ay = 0;
  if (hasInput("arrowup") || hasInput("w") || hasInput("up")) ay -= 1;
  if (hasInput("arrowdown") || hasInput("s") || hasInput("down")) ay += 1;
  if (hasInput("arrowleft") || hasInput("a") || hasInput("left")) ax -= 1;
  if (hasInput("arrowright") || hasInput("d") || hasInput("right")) ax += 1;

  const magnitude = Math.hypot(ax, ay) || 1;
  player.vx += (ax / magnitude) * acceleration * delta;
  player.vy += (ay / magnitude) * acceleration * delta;

  const wantsDash = hasInput("shift") || hasInput("dash");
  if (wantsDash && player.dashCooldown <= 0 && (ax !== 0 || ay !== 0)) {
    player.vx += (ax / magnitude) * 760;
    player.vy += (ay / magnitude) * 760;
    player.dashCooldown = 1.8;
    player.invulnerable = Math.max(player.invulnerable, 0.22);
      game.shake = 3;
      burst(player.x, player.y, "#b59cff", 20, 260);
      shockwave(player.x, player.y, "#b59cff", 150);
      playTone(520, 0.07, "triangle", 0.03);
      logEvent("Dash used to avoid debris.");
  }

  const speed = Math.hypot(player.vx, player.vy);
  if (speed > maxSpeed) {
    player.vx = (player.vx / speed) * maxSpeed;
    player.vy = (player.vy / speed) * maxSpeed;
  }

  player.vx *= friction;
  player.vy *= friction;
  player.x = clamp(player.x + player.vx * delta, player.radius + 8, WIDTH - player.radius - 8);
  player.y = clamp(player.y + player.vy * delta, player.radius + 8, HEIGHT - player.radius - 8);

  if (Math.hypot(player.vx, player.vy) > 20) {
    player.angle = Math.atan2(player.vy, player.vx);
  }

  player.dashCooldown = Math.max(0, player.dashCooldown - delta);
  player.invulnerable = Math.max(0, player.invulnerable - delta);
  player.dashTrail.unshift({ x: player.x, y: player.y, life: 0.22 });
  player.dashTrail = player.dashTrail
    .map((point) => ({ ...point, life: point.life - delta }))
    .filter((point) => point.life > 0)
    .slice(0, 10);
}

function updatePods(delta) {
  for (const pod of game.pods) {
    pod.pulse += delta * 4.4;
  }
}

function updateShieldCells(delta) {
  game.shieldSpawnTimer -= delta;
  if (game.shieldSpawnTimer <= 0 && game.shieldCells.length < 1 && game.player.shield < 88) {
    game.shieldCells.push(createShieldCell());
    game.shieldSpawnTimer = randomBetween(12, 18);
    logEvent("A shield cell appeared.");
  }

  game.shieldCells = game.shieldCells
    .map((cell) => ({ ...cell, ttl: cell.ttl - delta, pulse: cell.pulse + delta * 5 }))
    .filter((cell) => cell.ttl > 0);
}

function updateChargeCores(delta) {
  game.chargeSpawnTimer -= delta;
  if (game.chargeSpawnTimer <= 0 && game.chargeCores.length < 3) {
    game.chargeCores.push(createChargeCore());
    game.chargeSpawnTimer = randomBetween(6, 10);
    logEvent("A charge core appeared.");
  }

  game.chargeCores = game.chargeCores
    .map((core) => ({ ...core, ttl: core.ttl - delta, pulse: core.pulse + delta * 6 }))
    .filter((core) => core.ttl > 0);
}

function updateDebris(delta) {
  for (const debris of game.debris) {
    debris.x += debris.vx * delta;
    debris.y += debris.vy * delta;
    debris.rotation += debris.spin * delta;
    if (debris.x < -80 || debris.x > WIDTH + 80 || debris.y < -80 || debris.y > HEIGHT + 80) {
      Object.assign(debris, createDebris(game.level, game.mode));
    }
  }
}

function updateParticles(delta) {
  game.particles = game.particles
    .map((particle) => ({
      ...particle,
      x: particle.x + particle.vx * delta,
      y: particle.y + particle.vy * delta,
      vy: particle.vy + 12 * delta,
      life: particle.life - delta
    }))
    .filter((particle) => particle.life > 0);
}

function updateShockwaves(delta) {
  game.shockwaves = game.shockwaves
    .map((wave) => ({
      ...wave,
      radius: wave.radius + wave.speed * delta,
      life: wave.life - delta
    }))
    .filter((wave) => wave.life > 0);
}

function updateFloaters(delta) {
  game.floaters = game.floaters
    .map((floater) => ({
      ...floater,
      y: floater.y - floater.speed * delta,
      life: floater.life - delta
    }))
    .filter((floater) => floater.life > 0);
}

function updateMeteors(delta) {
  if (Math.random() < delta * 0.9 && game.meteors.length < 4) {
    game.meteors.push({
      x: randomBetween(WIDTH * 0.35, WIDTH + 140),
      y: randomBetween(-80, HEIGHT * 0.45),
      vx: randomBetween(-620, -420),
      vy: randomBetween(180, 300),
      life: randomBetween(0.8, 1.25),
      size: randomBetween(2, 4)
    });
  }

  game.meteors = game.meteors
    .map((meteor) => ({
      ...meteor,
      x: meteor.x + meteor.vx * delta,
      y: meteor.y + meteor.vy * delta,
      life: meteor.life - delta
    }))
    .filter((meteor) => meteor.life > 0);
}

function updateBanner(delta) {
  if (!game.banner) return;
  game.banner.life -= delta;
  if (game.banner.life <= 0) game.banner = null;
}

function updateDifficulty(delta) {
  game.level = 1 + Math.floor(game.podsCollected / 2);
  if (game.level > lastAnnouncedLevel) {
    lastAnnouncedLevel = game.level;
    game.banner = { text: `STORM LEVEL ${game.level}`, life: 1.8 };
    game.shake = Math.max(game.shake, 4);
    shockwave(WIDTH / 2, HEIGHT / 2, "#ffd166", 360);
    logEvent(`Storm level increased to ${game.level}.`);
  }
  game.debrisSpawnTimer -= delta;
  if (game.debrisSpawnTimer <= 0 && game.debris.length < game.mode.maxBase + game.level * game.mode.maxPerLevel) {
    game.debris.push(createDebris(game.level, game.mode));
    game.debrisSpawnTimer = clamp(game.mode.spawnStart - game.level * game.mode.spawnStep, game.mode.spawnMin, game.mode.spawnStart);
  }
}

function updateBlastInput() {
  if ((hasInput(" ") || hasInput("blast")) && game.charge >= 100 && game.state === "running") {
    fireBlast();
    touchKeys.delete("blast");
  }
}

function checkCollisions() {
  const player = game.player;
  game.pods = game.pods.filter((pod) => {
    if (distance(player, pod) <= player.radius + pod.radius) {
      game.podsCollected += 1;
      game.combo = clamp(game.combo + 1, 1, 6);
      game.comboTimer = 4;
      const points = Math.round((175 * game.combo + game.level * 30) * game.mode.scoreMultiplier);
      game.score += points;
      game.charge = clamp(game.charge + game.mode.podChargeGain, 0, 100);
      burst(pod.x, pod.y, "#54e5e8", 30, 310);
      shockwave(pod.x, pod.y, "#54e5e8", 230);
      floatText(`+${points}`, pod.x, pod.y - 22, "#54e5e8");
      playTone(640 + game.combo * 70, 0.09, "sine", 0.04);
      logEvent(`Energy pod recovered. +${points} points.`);

      if (game.podsCollected >= TARGET_PODS) {
        endGame(true);
        return false;
      }

      game.pods.push(createPod());
      return false;
    }
    return true;
  });

  game.shieldCells = game.shieldCells.filter((cell) => {
    if (distance(player, cell) <= player.radius + cell.radius) {
      player.shield = clamp(player.shield + 28, 0, 100);
      game.score += Math.round(120 * game.mode.scoreMultiplier);
      burst(cell.x, cell.y, "#8ef2a2", 24, 240);
      shockwave(cell.x, cell.y, "#8ef2a2", 190);
      floatText("+SHIELD", cell.x, cell.y - 22, "#8ef2a2");
      playTone(420, 0.12, "triangle", 0.04);
      logEvent("Shield repaired by 28%.");
      return false;
    }
    return true;
  });

  game.chargeCores = game.chargeCores.filter((core) => {
    if (distance(player, core) <= player.radius + core.radius) {
      game.charge = clamp(game.charge + game.mode.chargeCoreGain, 0, 100);
      game.score += Math.round(150 * game.mode.scoreMultiplier);
      burst(core.x, core.y, "#ffd166", 28, 280);
      shockwave(core.x, core.y, "#ffd166", 230);
      floatText("+CHARGE", core.x, core.y - 24, "#ffd166");
      playTone(760, 0.1, "triangle", 0.04);
      logEvent(`Charge core collected. Blast charge: ${Math.floor(game.charge)}%.`);
      return false;
    }
    return true;
  });

  if (player.invulnerable > 0 || game.state !== "running") return;

  for (const debris of game.debris) {
    if (distance(player, debris) <= player.radius + debris.radius - 5) {
      player.shield -= game.mode.damage;
      player.invulnerable = 1;
      game.combo = 1;
      game.comboTimer = 0;
      game.score = Math.max(0, game.score - Math.round(90 * game.mode.scoreMultiplier));
      game.shake = 10;
      game.flash = 0.65;
      player.vx += (player.x - debris.x) * 5;
      player.vy += (player.y - debris.y) * 5;
      burst(player.x, player.y, "#ff6b6b", 34, 360);
      shockwave(player.x, player.y, "#ff6b6b", 260);
      floatText(`-${game.mode.damage} SHIELD`, player.x, player.y - 26, "#ff6b6b");
      playTone(120, 0.14, "sawtooth", 0.05);
      logEvent("Debris impact. Shield damaged.");
      if (player.shield <= 0) {
        endGame(false, "The drone shield collapsed.");
      }
      break;
    }
  }
}

function fireBlast() {
  const player = game.player;
  let destroyed = 0;
  game.charge = 0;
  game.debris = game.debris.filter((debris) => {
    if (distance(player, debris) <= BLAST_RADIUS + debris.radius) {
      destroyed += 1;
      burst(debris.x, debris.y, "#ffd166", 24, 330);
      floatText("+80", debris.x, debris.y, "#ffd166");
      return false;
    }
    return true;
  });

  game.score += Math.round(destroyed * 80 * game.mode.scoreMultiplier);
  game.shake = 13;
  game.flash = 0.45;
  shockwave(player.x, player.y, "#ffd166", 520);
  burst(player.x, player.y, "#ffd166", 52, 480);
  playTone(220, 0.1, "sawtooth", 0.05);
  playTone(620, 0.18, "triangle", 0.04);
  game.banner = { text: `BLAST CLEARED ${destroyed}`, life: 1.5 };
  logEvent(`Blast fired. ${destroyed} meteors destroyed.`);
}

function burst(x, y, color, count, speedLimit) {
  if (prefersReducedMotion) count = Math.floor(count * 0.45);
  for (let i = 0; i < count; i += 1) {
    const angle = randomBetween(0, Math.PI * 2);
    const speed = randomBetween(50, speedLimit);
    game.particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: randomBetween(1.8, 5.8),
      color,
      life: randomBetween(0.35, 0.9)
    });
  }
}

function shockwave(x, y, color, speed) {
  if (prefersReducedMotion) return;
  game.shockwaves.push({
    x,
    y,
    color,
    speed,
    radius: 8,
    life: 0.7
  });
}

function floatText(text, x, y, color) {
  game.floaters.push({
    text,
    x,
    y,
    color,
    speed: 58,
    life: 1.05
  });
}

function draw() {
  const shakeX = game.shake > 0 ? randomBetween(-game.shake, game.shake) : 0;
  const shakeY = game.shake > 0 ? randomBetween(-game.shake, game.shake) : 0;
  ctx.save();
  ctx.translate(shakeX, shakeY);
  drawSpace();
  drawMeteors();
  drawOrbitLines();
  game.pods.forEach(drawCollectible);
  game.shieldCells.forEach(drawCollectible);
  game.chargeCores.forEach(drawCollectible);
  game.debris.forEach(drawDebris);
  game.shockwaves.forEach(drawShockwave);
  game.particles.forEach(drawParticle);
  drawPlayer();
  drawReticle();
  game.floaters.forEach(drawFloater);
  drawBanner();
  drawCinematicOverlay();
  ctx.restore();

  if (game.flash > 0) {
    ctx.fillStyle = `rgba(255, 107, 107, ${game.flash * 0.18})`;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
  }
}

function drawSpace() {
  const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  gradient.addColorStop(0, "#06101d");
  gradient.addColorStop(0.48, "#091722");
  gradient.addColorStop(1, "#1a1410");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  for (const cloud of game.nebula) {
    const nebulaGradient = ctx.createRadialGradient(cloud.x, cloud.y, 0, cloud.x, cloud.y, cloud.radius);
    nebulaGradient.addColorStop(0, `rgba(${cloud.hue}, ${cloud.alpha})`);
    nebulaGradient.addColorStop(1, `rgba(${cloud.hue}, 0)`);
    ctx.fillStyle = nebulaGradient;
    ctx.beginPath();
    ctx.arc(cloud.x, cloud.y, cloud.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const star of game.stars) {
    ctx.globalAlpha = star.alpha;
    ctx.fillStyle = star.layer === 0 ? "#dbe9ee" : "#ffffff";
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = "rgba(255, 209, 102, 0.86)";
  ctx.beginPath();
  ctx.arc(WIDTH - 104, 98, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 209, 102, 0.22)";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(WIDTH - 104, 98, 52, 0, Math.PI * 2);
  ctx.stroke();
}

function drawMeteors() {
  for (const meteor of game.meteors) {
    const alpha = clamp(meteor.life, 0, 1);
    const gradient = ctx.createLinearGradient(meteor.x, meteor.y, meteor.x - meteor.vx * 0.18, meteor.y - meteor.vy * 0.18);
    gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    gradient.addColorStop(0.28, `rgba(84, 229, 232, ${alpha * 0.65})`);
    gradient.addColorStop(1, "rgba(84, 229, 232, 0)");
    ctx.strokeStyle = gradient;
    ctx.lineWidth = meteor.size;
    ctx.beginPath();
    ctx.moveTo(meteor.x, meteor.y);
    ctx.lineTo(meteor.x - meteor.vx * 0.16, meteor.y - meteor.vy * 0.16);
    ctx.stroke();
  }
}

function drawOrbitLines() {
  ctx.save();
  ctx.translate(WIDTH / 2, HEIGHT / 2);
  ctx.strokeStyle = "rgba(84, 229, 232, 0.16)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i += 1) {
    ctx.beginPath();
    ctx.ellipse(0, 0, 420 + i * 88, 190 + i * 42, -0.18 + i * 0.1, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  const t = game.elapsed;
  ctx.save();
  ctx.translate(WIDTH / 2, HEIGHT / 2);
  for (let i = 0; i < 5; i += 1) {
    const angle = t * (0.22 + i * 0.025) + i * 1.45;
    const rx = 420 + (i % 3) * 88;
    const ry = 190 + (i % 2) * 58;
    const x = Math.cos(angle) * rx;
    const y = Math.sin(angle) * ry;
    ctx.fillStyle = i % 2 === 0 ? "rgba(84, 229, 232, 0.72)" : "rgba(255, 209, 102, 0.68)";
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(x, y, 4 + i * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.shadowBlur = 0;
}

function drawPlayer() {
  const player = game.player;
  for (let i = 0; i < player.dashTrail.length; i += 1) {
    const trail = player.dashTrail[i];
    ctx.globalAlpha = trail.life / 0.22 * 0.36;
    ctx.fillStyle = "#b59cff";
    ctx.beginPath();
    ctx.arc(trail.x, trail.y, player.radius + i * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.save();
  ctx.translate(player.x, player.y);
  ctx.rotate(player.angle);
  if (player.invulnerable > 0 && Math.floor(player.invulnerable * 16) % 2 === 0) {
    ctx.globalAlpha = 0.58;
  }

  ctx.shadowColor = "#54e5e8";
  ctx.shadowBlur = 18;
  ctx.fillStyle = "#effcff";
  ctx.beginPath();
  ctx.moveTo(26, 0);
  ctx.lineTo(-18, -15);
  ctx.lineTo(-9, 0);
  ctx.lineTo(-18, 15);
  ctx.closePath();
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.fillStyle = "#54e5e8";
  ctx.beginPath();
  ctx.arc(-2, 0, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffd166";
  ctx.beginPath();
  ctx.moveTo(-18, -6);
  ctx.lineTo(-34 - Math.random() * 10, 0);
  ctx.lineTo(-18, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  const shieldColor = player.shield > 45 ? "84, 229, 232" : "255, 107, 107";
  ctx.strokeStyle = `rgba(${shieldColor}, 0.48)`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(player.x, player.y, player.radius + 13, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (player.shield / 100));
  ctx.stroke();

  if (player.dashCooldown <= 0) {
    ctx.strokeStyle = "rgba(181, 156, 255, 0.26)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.radius + 22 + Math.sin(game.elapsed * 8) * 4, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawCollectible(item) {
  const isShield = item.type === "shield";
  const isCharge = item.type === "charge";
  const color = isShield ? "#8ef2a2" : isCharge ? "#ffd166" : "#54e5e8";
  const pulse = 1 + Math.sin(item.pulse) * 0.12;
  ctx.save();
  ctx.translate(item.x, item.y);
  ctx.scale(pulse, pulse);
  ctx.shadowColor = color;
  ctx.shadowBlur = 24;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, item.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  if (isShield) {
    ctx.moveTo(0, -10);
    ctx.lineTo(10, -4);
    ctx.lineTo(7, 10);
    ctx.lineTo(0, 14);
    ctx.lineTo(-7, 10);
    ctx.lineTo(-10, -4);
    ctx.closePath();
  } else if (isCharge) {
    for (let i = 0; i < 6; i += 1) {
      const angle = (Math.PI * 2 * i) / 6 + item.pulse * 0.12;
      const inner = 5;
      const outer = 13;
      ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
    }
    ctx.arc(0, 0, 5, 0, Math.PI * 2);
  } else {
    ctx.moveTo(0, -11);
    ctx.lineTo(0, 11);
    ctx.moveTo(-11, 0);
    ctx.lineTo(11, 0);
  }
  ctx.stroke();
  ctx.restore();
}

function drawShockwave(wave) {
  const alpha = clamp(wave.life / 0.7, 0, 1);
  ctx.strokeStyle = wave.color.replace(")", `, ${alpha})`).replace("rgb", "rgba");
  if (!ctx.strokeStyle.startsWith("rgba")) {
    ctx.strokeStyle = wave.color;
    ctx.globalAlpha = alpha;
  }
  ctx.lineWidth = 4 * alpha;
  ctx.beginPath();
  ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;
}

function drawDebris(debris) {
  ctx.save();
  ctx.translate(debris.x, debris.y);
  ctx.rotate(debris.rotation);
  ctx.shadowColor = "#ff6b6b";
  ctx.shadowBlur = 8 + debris.heat * 12;
  ctx.fillStyle = `rgba(134, 72, 72, ${0.88 + debris.heat * 0.12})`;
  ctx.strokeStyle = "#ff8c7a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const angle = (Math.PI * 2 * i) / 10;
    const radius = debris.radius * (0.72 + (i % 4) * 0.1);
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawParticle(particle) {
  ctx.globalAlpha = clamp(particle.life, 0, 1);
  ctx.fillStyle = particle.color;
  ctx.beginPath();
  ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawFloater(floater) {
  const alpha = clamp(floater.life / 1.05, 0, 1);
  ctx.globalAlpha = alpha;
  ctx.font = "800 22px Arial";
  ctx.textAlign = "center";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "rgba(0, 0, 0, 0.56)";
  ctx.strokeText(floater.text, floater.x, floater.y);
  ctx.fillStyle = floater.color;
  ctx.fillText(floater.text, floater.x, floater.y);
  ctx.globalAlpha = 1;
}

function drawReticle() {
  const cooldownPercent = 1 - game.player.dashCooldown / 1.8;
  ctx.strokeStyle = "rgba(181, 156, 255, 0.75)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(58, HEIGHT - 58, 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(cooldownPercent, 0, 1));
  ctx.stroke();
  ctx.fillStyle = "rgba(242, 247, 248, 0.86)";
  ctx.font = "700 12px Arial";
  ctx.textAlign = "center";
  ctx.fillText("DASH", 58, HEIGHT - 54);

  const chargePercent = game.charge / 100;
  ctx.strokeStyle = game.charge >= 100 ? "rgba(255, 209, 102, 0.95)" : "rgba(255, 209, 102, 0.45)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(134, HEIGHT - 58, 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(chargePercent, 0, 1));
  ctx.stroke();
  ctx.fillStyle = "rgba(242, 247, 248, 0.9)";
  ctx.font = "700 11px Arial";
  ctx.fillText(game.charge >= 100 ? "SPACE" : "BLAST", 134, HEIGHT - 54);
}

function drawBanner() {
  if (!game.banner) return;
  const alpha = clamp(game.banner.life / 0.55, 0, 1);
  const width = 460;
  const x = WIDTH / 2 - width / 2;
  const y = 72;
  ctx.save();
  ctx.globalAlpha = Math.min(1, alpha);
  ctx.fillStyle = "rgba(6, 14, 20, 0.76)";
  ctx.strokeStyle = "rgba(255, 209, 102, 0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, width, 58, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#ffd166";
  ctx.font = "900 26px Arial";
  ctx.textAlign = "center";
  ctx.fillText(game.banner.text, WIDTH / 2, y + 38);
  ctx.restore();
}

function drawCinematicOverlay() {
  ctx.save();
  const top = ctx.createLinearGradient(0, 0, 0, 90);
  top.addColorStop(0, "rgba(0, 0, 0, 0.42)");
  top.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, WIDTH, 90);

  const bottom = ctx.createLinearGradient(0, HEIGHT - 90, 0, HEIGHT);
  bottom.addColorStop(0, "rgba(0, 0, 0, 0)");
  bottom.addColorStop(1, "rgba(0, 0, 0, 0.36)");
  ctx.fillStyle = bottom;
  ctx.fillRect(0, HEIGHT - 90, WIDTH, 90);

  ctx.strokeStyle = "rgba(84, 229, 232, 0.12)";
  ctx.lineWidth = 1;
  for (let y = 0; y < HEIGHT; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y + (game.elapsed * 18) % 24);
    ctx.lineTo(WIDTH, y + (game.elapsed * 18) % 24);
    ctx.stroke();
  }
  ctx.restore();
}

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
    event.preventDefault();
  }
  if (key === "p") togglePause();
  else if (key === "r") resetGame();
  else keys.add(key);
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedMode = button.dataset.mode;
    modeButtons.forEach((option) => option.classList.toggle("active", option === button));
    modeDescription.textContent = MODES[selectedMode].description;
    if (game.state === "ready") {
      game = initialGame();
      updateHud();
      draw();
      eventLog.innerHTML = `<li>${MODES[selectedMode].label} mode selected.</li>`;
    }
  });
});

document.addEventListener("keyup", (event) => {
  keys.delete(event.key.toLowerCase());
});

touchButtons.forEach((button) => {
  const value = button.dataset.touch;
  const press = (event) => {
    event.preventDefault();
    touchKeys.add(value);
  };
  const release = (event) => {
    event.preventDefault();
    touchKeys.delete(value);
  };
  button.addEventListener("pointerdown", press);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("pointerleave", release);
});

startButton.addEventListener("click", startGame);
overlayButton.addEventListener("click", startGame);
overlayRestartButton.addEventListener("click", restartToBriefing);
pauseButton.addEventListener("click", togglePause);
resetButton.addEventListener("click", resetGame);
muteButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  muteButton.setAttribute("aria-pressed", String(soundEnabled));
  muteButton.textContent = soundEnabled ? "Mute" : "Sound";
  if (soundEnabled) playTone(440, 0.08, "sine", 0.03);
});

resetGame();
