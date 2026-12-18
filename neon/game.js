(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const canvas = $('gameCanvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const minimap = $('minimap');
  const mctx = minimap.getContext('2d');
  const missionData = Array.isArray(window.NEON_MISSIONS) ? window.NEON_MISSIONS : [];
  const districtData = Array.isArray(window.NEON_DISTRICTS) ? window.NEON_DISTRICTS : [];
  const WORLD_W = 2400;
  const WORLD_H = 1800;
  const SAVE_KEY = 'neonLitoralSaveV1';
  const TAU = Math.PI * 2;
  const view = { w: 360, h: 800, zoom: .85 };
  const input = { keys: new Set(), x: 0, y: 0, run: false };
  let joyPointer = null;
  let lastFrame = 0;
  let accumulator = 0;
  let toastTimeout = null;
  let infoCallback = null;
  let vehicleSequence = 10;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const distanceTo = (x, y, point) => Math.hypot(x - point.x, y - point.y);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const money = value => 'R$ ' + Math.max(0, Math.round(value)).toLocaleString('pt-BR');
  const isNight = () => state.time >= 19 || state.time < 6;
  const isWater = (x, y) => y > 1530;
  const isPier = (x, y) => x >= 1940 && x <= 2060 && y >= 1340 && y <= 1700;

  const buildings = [
    { x: 100, y: 100, w: 250, h: 220, name: 'Hotel Aurora', color: '#282044', neon: '#ff4fd8' },
    { x: 600, y: 100, w: 300, h: 220, name: 'Clube Solar', color: '#20344b', neon: '#55e6ff' },
    { x: 1200, y: 100, w: 300, h: 220, name: 'Mercado Lua', color: '#392044', neon: '#ff8be8' },
    { x: 1800, y: 100, w: 250, h: 220, name: 'Oficina Turbo', color: '#26223f', neon: '#9b6cff' },
    { x: 100, y: 580, w: 250, h: 200, name: 'Bar do Zuza', color: '#3b2144', neon: '#ff4fd8' },
    { x: 600, y: 580, w: 300, h: 200, name: 'Studio Neon', color: '#252746', neon: '#9b6cff' },
    { x: 1200, y: 580, w: 300, h: 200, name: 'Farmácia Costa', color: '#203b48', neon: '#55e6ff' },
    { x: 1800, y: 580, w: 250, h: 200, name: 'Loja da Mel', color: '#3b2144', neon: '#ff4fd8' },
    { x: 100, y: 980, w: 250, h: 200, name: 'Pousada Rosa', color: '#342044', neon: '#ff8be8' },
    { x: 600, y: 980, w: 300, h: 200, name: 'Centro Cultural', color: '#272242', neon: '#9b6cff' },
    { x: 1200, y: 980, w: 300, h: 200, name: 'Banco do Litoral', color: '#203449', neon: '#55e6ff' },
    { x: 1800, y: 980, w: 250, h: 200, name: 'Galpão do Porto', color: '#292640', neon: '#ff4fd8' }
  ];

  const palms = [
    [90, 1390, 1], [330, 1430, .8], [710, 1390, 1.1], [980, 1450, .85],
    [1260, 1390, 1], [1510, 1440, .8], [1770, 1390, 1.1], [2110, 1430, .9],
    [2290, 1390, 1], [420, 520, .75], [1110, 1040, .8], [1730, 520, .8],
    [2210, 920, .9], [740, 1320, .75], [1420, 1320, .8]
  ];

  const policeSpots = [
    { x: 450, y: 450 }, { x: 1050, y: 450 }, { x: 1650, y: 850 },
    { x: 2150, y: 1250 }, { x: 450, y: 1250 }, { x: 1650, y: 1250 }
  ];

  function readSave() {
    const fallback = { money: 250, completed: [], unlocked: 1, character: 'mel' };
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return fallback;
      const data = JSON.parse(raw);
      const completed = Array.isArray(data.completed) ? data.completed.filter(id => id >= 1 && id <= 10) : [];
      return {
        money: Number.isFinite(data.money) ? Math.max(0, data.money) : 250,
        completed,
        unlocked: clamp(Number.isFinite(data.unlocked) ? data.unlocked : 1, 1, 11),
        character: data.character === 'lucas' ? 'lucas' : 'mel'
      };
    } catch (error) {
      return fallback;
    }
  }

  const saved = readSave();

  function makeVehicle(type, x, y, angle) {
    vehicleSequence += 1;
    return {
      id: vehicleSequence,
      type,
      x,
      y,
      angle: angle || 0,
      speed: 0,
      driver: false,
      color: type === 'boat' ? '#55e6ff' : type === 'police' ? '#42446a' : '#ff4fd8'
    };
  }

  const state = {
    started: false,
    paused: false,
    panel: null,
    phoneTab: 'missions',
    player: { x: 1050, y: 960, angle: 0, character: saved.character, vehicle: null },
    vehicles: [
      makeVehicle('car', 1050, 850, 0),
      makeVehicle('car', 450, 850, Math.PI / 2),
      makeVehicle('car', 1650, 1250, 0),
      makeVehicle('boat', 2000, 1560, 0),
      makeVehicle('boat', 2250, 1660, Math.PI / 2)
    ],
    police: [],
    npcs: [
      [1050, 900], [1120, 850], [980, 850], [450, 500], [1050, 500],
      [1650, 900], [2150, 1200], [1650, 1200], [600, 450], [1800, 1250]
    ].map((point, index) => ({ x: point[0], y: point[1], angle: index * .7, turn: 1 + index * .13, color: index % 2 ? '#55e6ff' : '#ff8be8' })),
    camera: { x: 1050, y: 960 },
    money: saved.money,
    completed: new Set(saved.completed),
    unlocked: saved.unlocked,
    active: null,
    wanted: 0,
    evadeTime: 0,
    policeTimer: 0,
    time: 18.4,
    rain: true,
    weatherTimer: 0,
    animTime: 0,
    uiTimer: 0,
    quality: 'balanced',
    rainDrops: []
  };

  for (let i = 0; i < 75; i += 1) {
    state.rainDrops.push({ x: Math.random() * 1200, y: Math.random() * 900, length: 8 + Math.random() * 15, speed: 280 + Math.random() * 220 });
  }

  function saveGame() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify({
        money: state.money,
        completed: Array.from(state.completed),
        unlocked: state.unlocked,
        character: state.player.character
      }));
    } catch (error) {
      return;
    }
  }

  function showToast(message) {
    const toast = $('toast');
    toast.textContent = message;
    toast.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function setPrompt(message) {
    const prompt = $('prompt');
    if (!message) {
      prompt.classList.add('hidden');
      return;
    }
    if (prompt.textContent !== message) prompt.textContent = message;
    prompt.classList.remove('hidden');
  }

  function openPanel(id) {
    ['menuPanel', 'phonePanel', 'infoPanel'].forEach(panelId => $(panelId).classList.add('hidden'));
    state.panel = id;
    state.paused = true;
    $(id).classList.remove('hidden');
    $('panelShade').classList.remove('hidden');
    if (id === 'phonePanel') renderPhone(state.phoneTab);
  }

  function closePanels() {
    ['menuPanel', 'phonePanel', 'infoPanel'].forEach(panelId => $(panelId).classList.add('hidden'));
    $('panelShade').classList.add('hidden');
    state.panel = null;
    state.paused = false;
  }

  function openInfo(title, body, eyebrow, actionLabel, callback) {
    $('infoTitle').textContent = title;
    $('infoEyebrow').textContent = eyebrow || 'NEON LITORAL';
    $('infoBody').innerHTML = body;
    infoCallback = callback || null;
    $('infoAction').classList.toggle('hidden', !actionLabel);
    if (actionLabel) $('infoAction').textContent = actionLabel;
    openPanel('infoPanel');
  }

  function openHow() {
    openInfo('Como jogar', `
      <p><strong>Objetivo:</strong> explore a Praia Neon com Mel e Lucas. As missões 1–10 são jogáveis; o plano completo tem 500.</p>
      <h3>No celular</h3>
      <ul><li>Arraste o joystick para andar ou dirigir.</li><li>Use <strong>CORRER</strong> a pé e <strong>ENTRAR/SAIR</strong> perto de um veículo.</li><li>Abra o menu <strong>☰</strong> no canto superior esquerdo e depois o celular para escolher missões.</li></ul>
      <h3>No teclado</h3>
      <p>WASD ou setas movem. Shift corre. E ou Espaço entra/sai. Q troca de personagem. Esc abre/fecha o menu.</p>
      <h3>Veículos</h3>
      <p>Na lancha, o joystick para cima acelera e os lados viram. Aproxime do píer para sair. A polícia apenas aborda; não há gore.</p>
      <p>Os gráficos são 2D leves, limitados a 30 FPS. Os distritos além da Praia Neon são expansões planejadas.</p>
    `, 'MANUAL DE BORDO', 'Entendi', closePanels);
  }

  function missionLabel(mission) {
    if (mission.kind === 'main') return 'História principal';
    return mission.type ? mission.type.charAt(0).toUpperCase() + mission.type.slice(1) : 'Secundária';
  }

  function renderPhone(tab) {
    state.phoneTab = tab;
    document.querySelectorAll('[data-tab]').forEach(button => button.classList.toggle('active', button.dataset.tab === tab));
    const content = $('phoneContent');
    if (tab === 'map') {
      content.innerHTML = '<p class="plan-summary">A Praia Neon é o bairro inicial jogável. Os outros distritos são expansões planejadas, não promessas já entregues.</p>' + districtData.map(district => `
        <article class="district-card">
          <header><h3>${esc(district.name)}</h3><small>${district.status === 'playable' ? 'Jogável' : 'Planejado'}</small></header>
          <p>${esc(district.description)}</p>
        </article>`).join('');
      return;
    }
    if (tab === 'settings') {
      content.innerHTML = `
        <div class="setting-row"><span>Chuva e reflexos</span><button data-action="rain" type="button">${state.rain ? 'Ligada' : 'Desligada'}</button></div>
        <div class="setting-row"><span>Qualidade visual</span><button data-action="quality" type="button">${state.quality === 'balanced' ? 'Equilibrado' : 'Econômico'}</button></div>
        <div class="setting-row"><span>Personagem ativo</span><button data-action="switch" type="button">${state.player.character === 'mel' ? 'Mel' : 'Lucas'}</button></div>
        <p class="panel-note">O modo econômico reduz partículas e detalhes para celulares mais simples.</p>`;
      return;
    }
    const mainTotal = missionData.filter(mission => mission.kind === 'main').length;
    const sideTotal = missionData.filter(mission => mission.kind === 'side').length;
    const playable = missionData.filter(mission => mission.playable).slice(0, 10);
    content.innerHTML = `<p class="plan-summary">Plano completo: <strong>${mainTotal} histórias principais</strong> e <strong>${sideTotal} secundárias</strong>. Aqui estão as 10 primeiras jogáveis.</p>` + playable.map(mission => {
      const locked = mission.id > state.unlocked && !state.completed.has(mission.id);
      const active = state.active && state.active.def.id === mission.id;
      const completed = state.completed.has(mission.id);
      const buttonText = active ? 'Ativa' : locked ? 'Bloqueada' : completed ? 'Refazer' : 'Iniciar';
      return `<article class="mission-card ${active ? 'current' : ''} ${locked ? 'locked' : ''}">
        <header><div><small>${esc(missionLabel(mission))} • ${mission.difficulty}/10</small><h3>${String(mission.id).padStart(2, '0')} • ${esc(mission.title)}</h3></div></header>
        <p>${esc(mission.objective)}</p>
        <footer><span>${money(mission.reward)}</span><button data-mission="${mission.id}" type="button" ${locked || active ? 'disabled' : ''}>${buttonText}</button></footer>
      </article>`;
    }).join('') + '<p class="panel-note">Conclua uma missão para desbloquear a seguinte. Missões 11–500 ficam no plano de expansão.</p>';
  }

  function updateHud() {
    $('money').textContent = money(state.money);
    $('switchBtn').textContent = state.player.character === 'mel' ? 'Mel' : 'Lucas';
    $('switchBtn').style.color = state.player.character === 'mel' ? '#ff4fd8' : '#55e6ff';
    const hour = Math.floor(state.time) % 24;
    const minute = Math.floor((state.time % 1) * 60);
    $('clock').textContent = String(hour).padStart(2, '0') + ':' + String(minute).padStart(2, '0') + ' • ' + (state.rain ? 'chuva' : isNight() ? 'noite limpa' : 'pôr do sol');
    const wanted = $('wanted');
    wanted.classList.toggle('hidden', state.wanted <= 0);
    wanted.textContent = '●'.repeat(state.wanted) + '○'.repeat(Math.max(0, 5 - state.wanted));
    const tracker = $('missionTracker');
    if (!state.active) {
      tracker.classList.add('hidden');
      return;
    }
    tracker.classList.remove('hidden');
    const active = state.active;
    const mission = active.def;
    const step = mission.steps[active.step];
    $('missionKind').textContent = mission.kind === 'main' ? 'MISSÃO PRINCIPAL' : 'MISSÃO SECUNDÁRIA';
    $('missionTitle').textContent = mission.title;
    let objective = step ? step.label : 'Concluindo...';
    if (mission.timeLimit && step) objective += ' • ' + Math.max(0, Math.ceil(active.timer)) + 's';
    if (step && step.type === 'survive') objective += ' • ' + Math.max(0, Math.ceil(step.seconds - active.stepElapsed)) + 's';
    $('missionObjective').textContent = objective;
    const progress = $('missionProgress');
    if (step && step.type === 'survive') {
      progress.classList.remove('hidden');
      progress.querySelector('i').style.width = clamp(active.stepElapsed / step.seconds * 100, 0, 100) + '%';
    } else {
      progress.classList.add('hidden');
    }
  }

  function updateVehicleButton() {
    const button = $('vehicleBtn');
    if (state.player.vehicle) {
      button.textContent = 'SAIR';
      return;
    }
    const near = nearestVehicle();
    button.textContent = near ? near.type === 'boat' ? 'LANCHA' : 'CARRO' : 'VEÍCULO';
  }

  function nearestVehicle() {
    let nearest = null;
    let best = 145;
    state.vehicles.forEach(vehicle => {
      if (vehicle.driver) return;
      const current = distanceTo(state.player.x, state.player.y, vehicle);
      if (current < best) {
        best = current;
        nearest = vehicle;
      }
    });
    return nearest;
  }

  function detachVehicle() {
    if (!state.player.vehicle) return;
    state.player.vehicle.driver = false;
    state.player.vehicle.speed = 0;
    state.player.vehicle = null;
  }

  function canOccupy(x, y, radius, type) {
    if (x < 25 || x > WORLD_W - 25 || y < 25 || y > WORLD_H - 25) return false;
    const water = isWater(x, y);
    const pier = isPier(x, y);
    if (type === 'boat') return water;
    if (water && !pier) return false;
    if (type !== 'boat') {
      for (const building of buildings) {
        const nearestX = clamp(x, building.x, building.x + building.w);
        const nearestY = clamp(y, building.y, building.y + building.h);
        if (Math.hypot(x - nearestX, y - nearestY) < radius) return false;
      }
    }
    return true;
  }

  function findSafeNear(x, y, radius, type, vehicleSpawn) {
    const offsets = vehicleSpawn ? [[0, 150], [0, -150], [150, 0], [-150, 0], [0, 0]] : [[0, 0], [0, 110], [0, -110], [110, 0], [-110, 0], [0, 220], [0, -220], [220, 0], [-220, 0]];
    for (const offset of offsets) {
      const candidate = { x: clamp(x + offset[0], 30, WORLD_W - 30), y: clamp(y + offset[1], 30, WORLD_H - 30) };
      if (canOccupy(candidate.x, candidate.y, radius, type)) return candidate;
    }
    return { x: clamp(x, 30, WORLD_W - 30), y: clamp(y, 30, WORLD_H - 30) };
  }

  function syncPlayerToVehicle() {
    if (!state.player.vehicle) return;
    state.player.x = state.player.vehicle.x;
    state.player.y = state.player.vehicle.y;
    state.player.angle = state.player.vehicle.angle;
  }

  function toggleVehicle(force) {
    if (!state.started || state.paused && !force) return;
    if (state.player.vehicle) {
      const vehicle = state.player.vehicle;
      if (!force && vehicle.type === 'boat' && !isPier(vehicle.x, vehicle.y)) {
        showToast('Aproxime a lancha do píer para sair.');
        return;
      }
      const spot = findSafeNear(vehicle.x, vehicle.y + 45, 18, null, false);
      detachVehicle();
      state.player.x = spot.x;
      state.player.y = spot.y;
      showToast('Você saiu do veículo.');
    } else {
      const vehicle = nearestVehicle();
      if (!vehicle) {
        showToast('Aproxime de um carro ou da lancha.');
        return;
      }
      state.player.vehicle = vehicle;
      vehicle.driver = true;
      vehicle.speed = 0;
      syncPlayerToVehicle();
      showToast(vehicle.type === 'boat' ? 'Lancha a bordo. Use o joystick para navegar.' : 'Carro a bordo. Use o joystick para dirigir.');
    }
    updateVehicleButton();
    updateHud();
  }

  function setCharacter(character, silent) {
    if (character !== 'mel' && character !== 'lucas') return;
    state.player.character = character;
    if (!silent) showToast(character === 'mel' ? 'Mel assume o comando.' : 'Lucas assume o comando.');
    updateHud();
    saveGame();
  }

  function switchCharacter() {
    if (!state.started || state.paused) return;
    if (state.player.vehicle) {
      showToast('Saia do veículo para trocar de personagem.');
      return;
    }
    setCharacter(state.player.character === 'mel' ? 'lucas' : 'mel', false);
  }

  function startMission(id) {
    const mission = missionData.find(item => item.id === Number(id) && item.playable);
    if (!mission) return;
    if (mission.id > state.unlocked && !state.completed.has(mission.id)) {
      showToast('Conclua a missão anterior para desbloquear.');
      return;
    }
    closePanels();
    detachVehicle();
    if (mission.character) setCharacter(mission.character, true);
    state.active = { def: mission, step: 0, timer: mission.timeLimit || 0, stepElapsed: 0 };
    state.wanted = mission.onStart && mission.onStart.wanted ? mission.onStart.wanted : 0;
    state.police = [];
    state.evadeTime = 0;
    state.policeTimer = 0;
    if (mission.onStart && Number.isFinite(mission.onStart.time)) state.time = mission.onStart.time;
    if (mission.onStart && typeof mission.onStart.rain === 'boolean') state.rain = mission.onStart.rain;
    const first = mission.steps[0];
    const vehicleType = first.vehicle || mission.onStart && mission.onStart.vehicle;
    if (vehicleType) {
      let vehicle = state.vehicles.find(item => item.type === vehicleType && !item.driver);
      if (!vehicle) {
        vehicle = makeVehicle(vehicleType, first.x, first.y);
        state.vehicles.push(vehicle);
      }
      const spot = findSafeNear(first.x, first.y, vehicleType === 'boat' ? 24 : 28, vehicleType, true);
      vehicle.x = spot.x;
      vehicle.y = spot.y;
      vehicle.angle = 0;
      vehicle.speed = 0;
      vehicle.driver = true;
      state.player.vehicle = vehicle;
      syncPlayerToVehicle();
    } else {
      const spot = findSafeNear(first.x, first.y + 110, 18, null, false);
      state.player.x = spot.x;
      state.player.y = spot.y;
      state.player.angle = 0;
    }
    state.camera.x = state.player.x;
    state.camera.y = state.player.y;
    if (state.wanted > 0) spawnPolice();
    updateVehicleButton();
    updateHud();
    showToast(mission.title + ' • ' + first.label);
  }

  function advanceMission() {
    if (!state.active) return;
    const active = state.active;
    active.step += 1;
    active.stepElapsed = 0;
    if (active.step >= active.def.steps.length) {
      completeMission();
      return;
    }
    showToast('Novo objetivo: ' + active.def.steps[active.step].label);
    updateHud();
  }

  function completeMission() {
    if (!state.active) return;
    const mission = state.active.def;
    state.active = null;
    state.completed.add(mission.id);
    state.unlocked = Math.max(state.unlocked, Math.min(11, mission.id + 1));
    state.money += mission.reward;
    state.wanted = 0;
    state.police = [];
    saveGame();
    updateHud();
    const next = missionData.find(item => item.id === mission.id + 1 && item.playable);
    openInfo('Missão concluída', `<p><strong>${esc(mission.title)}</strong></p><p>Recompensa recebida: <strong>${money(mission.reward)}</strong>.</p><p>${next ? 'A próxima missão jogável já está disponível no celular.' : 'Você completou as 10 missões jogáveis deste protótipo.'}</p>`, 'BAIRRO AVANÇADO', 'Abrir missões', () => openPanel('phonePanel'));
  }

  function failMission(reason) {
    if (!state.active) return;
    const title = state.active.def.title;
    state.active = null;
    state.wanted = 0;
    state.police = [];
    updateHud();
    openInfo('Missão interrompida', `<p><strong>${esc(title)}</strong></p><p>${esc(reason)}</p><p>Nenhum item foi perdido. Abra o celular e tente novamente.</p>`, 'TENTE DE NOVO', 'Entendi', closePanels);
  }

  function updateMission(dt) {
    if (!state.active) return;
    const active = state.active;
    const mission = active.def;
    const step = mission.steps[active.step];
    if (!step) return;
    if (mission.timeLimit) {
      active.timer -= dt;
      if (active.timer <= 0) {
        failMission('O tempo da corrida acabou. Tente novamente com o carro.');
        return;
      }
    }
    if (step.type === 'reach') {
      if (step.vehicle && (!state.player.vehicle || state.player.vehicle.type !== step.vehicle)) return;
      if (distanceTo(state.player.x, state.player.y, step) <= step.r) advanceMission();
      return;
    }
    if (step.type === 'survive') {
      const inside = step.x === undefined || distanceTo(state.player.x, state.player.y, step) <= step.r;
      if (inside) active.stepElapsed += dt;
      else active.stepElapsed = Math.max(0, active.stepElapsed - dt * 2);
      if (active.stepElapsed >= step.seconds) advanceMission();
    }
  }

  function readMovement() {
    let x = input.x;
    let y = input.y;
    if (input.keys.has('ArrowLeft') || input.keys.has('KeyA')) x -= 1;
    if (input.keys.has('ArrowRight') || input.keys.has('KeyD')) x += 1;
    if (input.keys.has('ArrowUp') || input.keys.has('KeyW')) y -= 1;
    if (input.keys.has('ArrowDown') || input.keys.has('KeyS')) y += 1;
    const length = Math.hypot(x, y);
    if (length > 1) {
      x /= length;
      y /= length;
    }
    return { x, y, run: input.run || input.keys.has('ShiftLeft') || input.keys.has('ShiftRight') };
  }

  function moveEntity(entity, dx, dy, radius, type) {
    if (canOccupy(entity.x + dx, entity.y, radius, type)) entity.x += dx;
    if (canOccupy(entity.x, entity.y + dy, radius, type)) entity.y += dy;
  }

  function updateOnFoot(dt, movement) {
    const length = Math.hypot(movement.x, movement.y);
    if (length < .12) return;
    const directionX = movement.x / length;
    const directionY = movement.y / length;
    const speed = movement.run ? 225 : 140;
    state.player.angle = Math.atan2(directionY, directionX);
    moveEntity(state.player, directionX * speed * dt, directionY * speed * dt, 18, null);
  }

  function updateVehicle(dt, movement) {
    const vehicle = state.player.vehicle;
    if (!vehicle) return;
    const throttle = -movement.y;
    const steering = movement.x;
    if (Math.abs(throttle) > .12) vehicle.speed += throttle * 175 * dt;
    else vehicle.speed *= Math.pow(.28, dt);
    vehicle.speed = clamp(vehicle.speed, -65, 220);
    if (Math.abs(vehicle.speed) > 4 && Math.abs(steering) > .12) {
      vehicle.angle += steering * dt * 1.75 * clamp(vehicle.speed / 110, -1, 1);
    }
    const dx = Math.sin(vehicle.angle) * vehicle.speed * dt;
    const dy = -Math.cos(vehicle.angle) * vehicle.speed * dt;
    const oldX = vehicle.x;
    const oldY = vehicle.y;
    moveEntity(vehicle, dx, dy, vehicle.type === 'boat' ? 24 : 28, vehicle.type);
    if (Math.abs(vehicle.x - oldX) < .001 && Math.abs(vehicle.y - oldY) < .001 && Math.abs(vehicle.speed) > 30) vehicle.speed *= -.22;
    syncPlayerToVehicle();
  }

  function updateNpcs(dt) {
    const target = state.player.vehicle || state.player;
    state.npcs.forEach(npc => {
      npc.turn -= dt;
      let fleeing = false;
      for (const police of state.police) {
        if (distance(npc, police) < 190) {
          npc.angle = Math.atan2(npc.y - police.y, npc.x - police.x);
          fleeing = true;
          break;
        }
      }
      if (npc.turn <= 0 && !fleeing) {
        npc.angle += (Math.random() - .5) * 2.4;
        npc.turn = 1.5 + Math.random() * 3;
      }
      if (fleeing || distance(npc, target) > 45) {
        const speed = fleeing ? 95 : 30 + (npc.color === '#55e6ff' ? 8 : 0);
        moveEntity(npc, Math.cos(npc.angle) * speed * dt, Math.sin(npc.angle) * speed * dt, 12, null);
      }
    });
  }

  function spawnPolice() {
    if (state.wanted <= 0 || state.police.length >= state.wanted) return;
    const target = state.player.vehicle || state.player;
    const candidates = policeSpots.filter(spot => distance(spot, target) > 320 && canOccupy(spot.x, spot.y, 28, 'car'));
    const spot = candidates.length ? candidates[Math.floor(Math.random() * candidates.length)] : policeSpots[0];
    const police = makeVehicle('police', spot.x, spot.y, 0);
    state.police.push(police);
  }

  function busted() {
    const hadMission = Boolean(state.active);
    state.wanted = 0;
    state.police = [];
    if (hadMission) {
      failMission('A patrulha fez uma abordagem. A dupla reagrupa e pode tentar de novo.');
      return;
    }
    detachVehicle();
    state.player.x = 1050;
    state.player.y = 960;
    state.money = Math.max(0, state.money - 50);
    saveGame();
    showToast('Abordagem da patrulha. Perdeu R$ 50, mas continua no jogo.');
    updateHud();
  }

  function updatePolice(dt) {
    if (state.wanted <= 0) {
      state.police = [];
      return;
    }
    state.policeTimer -= dt;
    if (state.policeTimer <= 0) {
      spawnPolice();
      state.policeTimer = 2.5;
    }
    const target = state.player.vehicle || state.player;
    let nearest = Infinity;
    state.police.forEach(police => {
      const dx = target.x - police.x;
      const dy = target.y - police.y;
      const currentDistance = Math.hypot(dx, dy);
      nearest = Math.min(nearest, currentDistance);
      const desired = Math.atan2(dx, -dy);
      const difference = ((desired - police.angle + Math.PI * 3) % TAU) - Math.PI;
      police.angle += clamp(difference, -dt * 2.1, dt * 2.1);
      police.speed = 105 + state.wanted * 12;
      moveEntity(police, Math.sin(police.angle) * police.speed * dt, -Math.cos(police.angle) * police.speed * dt, 28, 'car');
      if (currentDistance < 31 && !state.player.vehicle && state.wanted >= 2) busted();
    });
    if (nearest > 430) state.evadeTime += dt;
    else state.evadeTime = 0;
    if (state.evadeTime > 8) {
      state.wanted = Math.max(0, state.wanted - 1);
      state.evadeTime = 0;
      if (state.wanted === 0) {
        state.police = [];
        showToast('A patrulha perdeu o rastro.');
      }
    }
  }

  function updateCamera(dt) {
    const target = state.player.vehicle || state.player;
    const follow = 1 - Math.pow(.001, dt);
    state.camera.x += (target.x - state.camera.x) * follow;
    state.camera.y += (target.y - state.camera.y) * follow;
    const visibleW = view.w / view.zoom;
    const visibleH = view.h / view.zoom;
    state.camera.x = visibleW >= WORLD_W ? WORLD_W / 2 : clamp(state.camera.x, visibleW / 2, WORLD_W - visibleW / 2);
    state.camera.y = visibleH >= WORLD_H ? WORLD_H / 2 : clamp(state.camera.y, visibleH / 2, WORLD_H - visibleH / 2);
  }

  function update(dt) {
    state.animTime += dt;
    state.time = (state.time + dt * .05) % 24;
    state.weatherTimer += dt;
    if (state.weatherTimer > 80) {
      state.rain = !state.rain;
      state.weatherTimer = 0;
    }
    const movement = readMovement();
    if (state.player.vehicle) updateVehicle(dt, movement);
    else updateOnFoot(dt, movement);
    updateNpcs(dt);
    updatePolice(dt);
    updateMission(dt);
    updateCamera(dt);
    state.uiTimer += dt;
    if (state.uiTimer > .15) {
      state.uiTimer = 0;
      updateHud();
      updateVehicleButton();
      updatePrompt();
    }
    if (state.rain) {
      const count = state.quality === 'low' ? 35 : state.rainDrops.length;
      for (let i = 0; i < count; i += 1) {
        const drop = state.rainDrops[i];
        drop.y += drop.speed * dt;
        drop.x -= drop.speed * .18 * dt;
        if (drop.y > view.h + 30) {
          drop.y = -30;
          drop.x = Math.random() * (view.w + 150);
        }
        if (drop.x < -30) drop.x = view.w + 30;
      }
    }
  }

  function updatePrompt() {
    if (!state.started || state.paused) {
      setPrompt('');
      return;
    }
    if (state.player.vehicle) {
      const vehicle = state.player.vehicle;
      if (vehicle.type === 'boat' && isPier(vehicle.x, vehicle.y)) setPrompt('Botão SAIR: desembarcar no píer');
      else setPrompt('');
      return;
    }
    const near = nearestVehicle();
    setPrompt(near ? 'Botão ' + (near.type === 'boat' ? 'LANCHA' : 'CARRO') + ': entrar no veículo' : '');
  }

  function drawPalm(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#8d5c72';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.quadraticCurveTo(5, 0, 0, -28);
    ctx.stroke();
    ctx.strokeStyle = '#4fc69b';
    ctx.lineWidth = 5;
    for (let i = 0; i < 6; i += 1) {
      const angle = i * TAU / 6;
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.quadraticCurveTo(Math.cos(angle) * 20, -28 + Math.sin(angle) * 12, Math.cos(angle) * 35, -20 + Math.sin(angle) * 22);
      ctx.stroke();
    }
    ctx.fillStyle = '#ff4fd8';
    ctx.beginPath();
    ctx.arc(0, -27, 4, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawWorld() {
    ctx.fillStyle = '#191329';
    ctx.fillRect(0, 0, WORLD_W, 1530);
    ctx.fillStyle = '#0a2942';
    ctx.fillRect(0, 1530, WORLD_W, WORLD_H - 1530);
    ctx.fillStyle = '#9b6570';
    ctx.fillRect(0, 1370, WORLD_W, 160);
    ctx.fillStyle = '#d18b89';
    ctx.fillRect(0, 1370, WORLD_W, 12);
    ctx.strokeStyle = 'rgba(85, 230, 255, .22)';
    ctx.lineWidth = 3;
    for (let y = 1580; y < WORLD_H; y += state.quality === 'low' ? 104 : 58) {
      ctx.beginPath();
      for (let x = -30; x < WORLD_W + 60; x += 90) {
        ctx.moveTo(x + (y % 120), y);
        ctx.lineTo(x + 42 + (y % 120), y);
      }
      ctx.stroke();
    }
    ctx.fillStyle = '#29253b';
    [450, 850, 1250].forEach(y => ctx.fillRect(0, y - 55, WORLD_W, 110));
    [450, 1050, 1650, 2150].forEach(x => ctx.fillRect(x - 55, 0, 110, 1370));
    ctx.strokeStyle = '#66547b';
    ctx.lineWidth = 3;
    ctx.setLineDash([24, 24]);
    [450, 850, 1250].forEach(y => {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WORLD_W, y);
      ctx.stroke();
    });
    [450, 1050, 1650, 2150].forEach(x => {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1370);
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.fillStyle = '#3b2c4c';
    ctx.fillRect(1940, 1340, 120, 360);
    ctx.strokeStyle = '#a06b91';
    ctx.lineWidth = 3;
    for (let y = 1360; y < 1700; y += 34) {
      ctx.beginPath();
      ctx.moveTo(1940, y);
      ctx.lineTo(2060, y);
      ctx.stroke();
    }
    ctx.fillStyle = '#251a3d';
    ctx.beginPath();
    ctx.arc(1050, 900, 105, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#ff4fd8';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 79, 216, .18)';
    ctx.beginPath();
    ctx.arc(1050, 900, 72, 0, TAU);
    ctx.fill();
    buildings.forEach(building => {
      ctx.fillStyle = building.color;
      ctx.fillRect(building.x, building.y, building.w, building.h);
      ctx.strokeStyle = building.neon;
      ctx.lineWidth = 3;
      ctx.strokeRect(building.x, building.y, building.w, building.h);
      ctx.fillStyle = 'rgba(255, 255, 255, .13)';
      for (let x = building.x + 18; x < building.x + building.w - 12; x += state.quality === 'low' ? 84 : 42) {
        for (let y = building.y + 42; y < building.y + building.h - 15; y += state.quality === 'low' ? 84 : 42) ctx.fillRect(x, y, 19, 12);
      }
      ctx.fillStyle = building.neon;
      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.fillText(building.name, building.x + 14, building.y + 25);
      ctx.globalAlpha = .12;
      ctx.fillRect(building.x + 12, building.y + building.h, building.w - 24, 80);
      ctx.globalAlpha = 1;
    });
    palms.forEach((palm, index) => {
      if (state.quality !== 'low' || index % 2 === 0) drawPalm(palm[0], palm[1], palm[2]);
    });
    ctx.fillStyle = '#ffcf8a';
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.fillText('PRAIA NEON', 1000, 1080);
    ctx.fillStyle = 'rgba(85, 230, 255, .65)';
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText('PÍER DO FAROL', 1915, 1325);
  }

  function drawVehicle(vehicle) {
    ctx.save();
    ctx.translate(vehicle.x, vehicle.y);
    ctx.rotate(vehicle.angle);
    if (vehicle.type === 'boat') {
      ctx.fillStyle = '#182c4b';
      ctx.strokeStyle = vehicle.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -30);
      ctx.lineTo(17, 18);
      ctx.lineTo(0, 28);
      ctx.lineTo(-17, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#55e6ff';
      ctx.fillRect(-9, -5, 18, 15);
    } else {
      ctx.fillStyle = vehicle.type === 'police' ? '#292b4b' : '#352044';
      ctx.strokeStyle = vehicle.color;
      ctx.lineWidth = 3;
      ctx.fillRect(-16, -27, 32, 54);
      ctx.strokeRect(-16, -27, 32, 54);
      ctx.fillStyle = '#17243c';
      ctx.fillRect(-11, -14, 22, 18);
      ctx.fillStyle = '#fff1b8';
      ctx.fillRect(-12, -27, 7, 4);
      ctx.fillRect(5, -27, 7, 4);
      ctx.fillStyle = '#ff4f7d';
      ctx.fillRect(-12, 23, 7, 4);
      ctx.fillRect(5, 23, 7, 4);
      if (vehicle.type === 'police') {
        ctx.fillStyle = Math.sin(state.animTime * 12) > 0 ? '#ff4f7d' : '#55e6ff';
        ctx.fillRect(-10, -4, 20, 5);
      }
    }
    ctx.restore();
  }

  function drawPlayer() {
    if (state.player.vehicle) return;
    const player = state.player;
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(player.angle);
    ctx.fillStyle = player.character === 'mel' ? '#ff4fd8' : '#55e6ff';
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#fff4ff';
    ctx.beginPath();
    ctx.moveTo(23, 0);
    ctx.lineTo(8, -7);
    ctx.lineTo(8, 7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawNpcs() {
    state.npcs.forEach(npc => {
      ctx.fillStyle = npc.color;
      ctx.globalAlpha = .75;
      ctx.beginPath();
      ctx.arc(npc.x, npc.y, 8, 0, TAU);
      ctx.fill();
      ctx.globalAlpha = 1;
    });
  }

  function drawObjective() {
    if (!state.active) return;
    const active = state.active;
    const step = active.def.steps[active.step];
    if (!step || step.x === undefined) return;
    const pulse = (Math.sin(state.animTime * 4) + 1) / 2;
    ctx.strokeStyle = step.type === 'survive' ? '#55e6ff' : '#ff4fd8';
    ctx.fillStyle = step.type === 'survive' ? 'rgba(85, 230, 255, .10)' : 'rgba(255, 79, 216, .12)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(step.x, step.y, step.r * (.78 + pulse * .12), 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff4ff';
    ctx.beginPath();
    ctx.arc(step.x, step.y, 7 + pulse * 3, 0, TAU);
    ctx.fill();
  }

  function drawWeather() {
    if (isNight()) {
      ctx.fillStyle = 'rgba(5, 7, 30, .28)';
      ctx.fillRect(0, 0, view.w, view.h);
    } else {
      ctx.fillStyle = 'rgba(255, 133, 129, .055)';
      ctx.fillRect(0, 0, view.w, view.h);
    }
    if (!state.rain) return;
    const count = state.quality === 'low' ? 35 : state.rainDrops.length;
    ctx.strokeStyle = 'rgba(174, 205, 255, .32)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    for (let i = 0; i < count; i += 1) {
      const drop = state.rainDrops[i];
      ctx.moveTo(drop.x, drop.y);
      ctx.lineTo(drop.x - drop.length * .18, drop.y + drop.length);
    }
    ctx.stroke();
  }

  function drawMinimap() {
    const width = minimap.width;
    const height = minimap.height;
    const scaleX = (width - 12) / WORLD_W;
    const scaleY = (height - 12) / WORLD_H;
    mctx.clearRect(0, 0, width, height);
    mctx.fillStyle = '#11152e';
    mctx.fillRect(0, 0, width, height);
    mctx.fillStyle = '#24203a';
    mctx.fillRect(6, 6, WORLD_W * scaleX, 1370 * scaleY);
    mctx.fillStyle = '#80596e';
    mctx.fillRect(6, 6 + 1370 * scaleY, WORLD_W * scaleX, 160 * scaleY);
    mctx.fillStyle = '#0b3550';
    mctx.fillRect(6, 6 + 1530 * scaleY, WORLD_W * scaleX, (WORLD_H - 1530) * scaleY);
    mctx.strokeStyle = '#514561';
    mctx.lineWidth = 2;
    [450, 850, 1250].forEach(y => {
      mctx.beginPath();
      mctx.moveTo(6, 6 + y * scaleY);
      mctx.lineTo(6 + WORLD_W * scaleX, 6 + y * scaleY);
      mctx.stroke();
    });
    [450, 1050, 1650, 2150].forEach(x => {
      mctx.beginPath();
      mctx.moveTo(6 + x * scaleX, 6);
      mctx.lineTo(6 + x * scaleX, 6 + 1370 * scaleY);
      mctx.stroke();
    });
    if (state.active) {
      const step = state.active.def.steps[state.active.step];
      if (step && step.x !== undefined) {
        mctx.fillStyle = '#ff4fd8';
        mctx.beginPath();
        mctx.arc(6 + step.x * scaleX, 6 + step.y * scaleY, 4, 0, TAU);
        mctx.fill();
      }
    }
    state.police.forEach(police => {
      mctx.fillStyle = '#ff6c9e';
      mctx.fillRect(6 + police.x * scaleX - 2, 6 + police.y * scaleY - 2, 4, 4);
    });
    mctx.fillStyle = state.player.character === 'mel' ? '#ff4fd8' : '#55e6ff';
    mctx.beginPath();
    mctx.arc(6 + state.player.x * scaleX, 6 + state.player.y * scaleY, 4, 0, TAU);
    mctx.fill();
  }

  function render() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#081a32';
    ctx.fillRect(0, 0, view.w, view.h);
    view.zoom = view.w < 600 ? .85 : 1;
    ctx.save();
    ctx.translate(view.w / 2, view.h / 2);
    ctx.scale(view.zoom, view.zoom);
    ctx.translate(-state.camera.x, -state.camera.y);
    drawWorld();
    drawNpcs();
    state.vehicles.forEach(drawVehicle);
    state.police.forEach(drawVehicle);
    drawPlayer();
    drawObjective();
    ctx.restore();
    drawWeather();
    drawMinimap();
  }

  function resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1, 900 / Math.max(width, height));
    canvas.width = Math.max(300, Math.floor(width * ratio));
    canvas.height = Math.max(400, Math.floor(height * ratio));
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    view.w = canvas.width;
    view.h = canvas.height;
    view.zoom = view.w < 600 ? .85 : 1;
    state.rainDrops.forEach(drop => {
      drop.x = Math.random() * (view.w + 150);
      drop.y = Math.random() * view.h;
    });
    render();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!lastFrame) lastFrame = now;
    const elapsed = Math.min(100, now - lastFrame);
    lastFrame = now;
    if (!state.started || state.paused) return;
    accumulator += elapsed;
    const step = 1000 / 30;
    let updates = 0;
    while (accumulator >= step && updates < 3) {
      update(step / 1000);
      accumulator -= step;
      updates += 1;
    }
    render();
  }

  function startGame() {
    closePanels();
    state.started = true;
    state.paused = false;
    $('startScreen').classList.add('hidden');
    $('hud').classList.remove('hidden');
    resize();
    if (!state.active && state.unlocked <= 10) startMission(state.unlocked);
    else showToast('Bem-vindo de volta à Praia Neon.');
    updateHud();
  }

  function updateJoystick(event) {
    const rect = $('joystick').getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    let x = (event.clientX - centerX) / (rect.width * .36);
    let y = (event.clientY - centerY) / (rect.height * .36);
    const length = Math.hypot(x, y);
    if (length > 1) {
      x /= length;
      y /= length;
    }
    input.x = x;
    input.y = y;
    $('joystickKnob').style.transform = 'translate(' + x * rect.width * .27 + 'px,' + y * rect.height * .27 + 'px)';
  }

  function resetJoystick() {
    joyPointer = null;
    input.x = 0;
    input.y = 0;
    $('joystickKnob').style.transform = 'translate(0,0)';
  }

  $('startBtn').addEventListener('click', startGame);
  $('startHowBtn').addEventListener('click', openHow);
  $('menuBtn').addEventListener('click', () => openPanel('menuPanel'));
  $('resumeBtn').addEventListener('click', closePanels);
  $('menuPhoneBtn').addEventListener('click', () => openPanel('phonePanel'));
  $('menuHowBtn').addEventListener('click', openHow);
  $('switchBtn').addEventListener('click', switchCharacter);
  $('vehicleBtn').addEventListener('click', () => toggleVehicle(false));
  $('panelShade').addEventListener('click', closePanels);
  document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', closePanels));
  $('infoAction').addEventListener('click', () => {
    const callback = infoCallback;
    infoCallback = null;
    if (callback) callback();
    else closePanels();
  });
  $('resetBtn').addEventListener('click', () => {
    if (!window.confirm('Apagar missões, dinheiro e personagem salvos neste navegador?')) return;
    try { localStorage.removeItem(SAVE_KEY); } catch (error) { }
    window.location.reload();
  });
  document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => renderPhone(button.dataset.tab)));
  $('phoneContent').addEventListener('click', event => {
    const missionButton = event.target.closest('[data-mission]');
    if (missionButton && !missionButton.disabled) {
      startMission(missionButton.dataset.mission);
      return;
    }
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const action = actionButton.dataset.action;
    if (action === 'rain') state.rain = !state.rain;
    if (action === 'quality') state.quality = state.quality === 'balanced' ? 'low' : 'balanced';
    if (action === 'switch') setCharacter(state.player.character === 'mel' ? 'lucas' : 'mel', true);
    renderPhone('settings');
  });

  $('runBtn').addEventListener('pointerdown', event => {
    input.run = true;
    event.preventDefault();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(type => $('runBtn').addEventListener(type, () => { input.run = false; }));
  $('joystick').addEventListener('pointerdown', event => {
    joyPointer = event.pointerId;
    $('joystick').setPointerCapture(event.pointerId);
    updateJoystick(event);
    event.preventDefault();
  });
  $('joystick').addEventListener('pointermove', event => {
    if (event.pointerId === joyPointer) updateJoystick(event);
  });
  ['pointerup', 'pointercancel'].forEach(type => $('joystick').addEventListener(type, event => {
    if (event.pointerId === joyPointer) resetJoystick();
  }));

  window.addEventListener('keydown', event => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(event.code)) event.preventDefault();
    input.keys.add(event.code);
    if (event.repeat) return;
    if (event.code === 'Escape') {
      if (state.panel) closePanels();
      else if (state.started) openPanel('menuPanel');
    }
    if (!state.started || state.paused) return;
    if (event.code === 'KeyE' || event.code === 'Space') toggleVehicle(false);
    if (event.code === 'KeyQ') switchCharacter();
  });
  window.addEventListener('keyup', event => input.keys.delete(event.code));
  window.addEventListener('blur', () => {
    input.keys.clear();
    input.run = false;
    resetJoystick();
  });
  window.addEventListener('resize', resize);

  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  }

  window.NeonGame = { state, startMission, toggleVehicle, switchCharacter, update, render };
  resize();
  updateHud();
  requestAnimationFrame(frame);
})();
