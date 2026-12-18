const fs = require('fs');
const vm = require('vm');
const elements = {};
function classList() {
  const values = new Set();
  return { add: (...x) => x.forEach(v => values.add(v)), remove: (...x) => x.forEach(v => values.delete(v)), toggle: (x, force) => { if (force === undefined ? !values.has(x) : force) values.add(x); else values.delete(x); }, contains: x => values.has(x) };
}
function element(id) {
  if (elements[id]) return elements[id];
  const el = { id, style: {}, dataset: {}, children: [], listeners: {}, classList: classList(), textContent: '', innerHTML: '', disabled: false,
    addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); },
    setAttribute() {}, getBoundingClientRect() { return { left: 0, top: 0, width: 116, height: 116 }; },
    setPointerCapture() {}, querySelector() { return element(id + '-child'); },
    closest() { return null; }
  };
  elements[id] = el;
  return el;
}
const context2d = new Proxy({}, { get(target, prop) { if (!(prop in target)) target[prop] = () => {}; return target[prop]; }, set(target, prop, value) { target[prop] = value; return true; } });
['gameCanvas', 'minimap'].forEach(id => { element(id).getContext = () => context2d; });
const document = { getElementById: element, querySelectorAll: () => [], readyState: 'complete' };
const storage = {};
const sandbox = {
  console, document, localStorage: { getItem: k => storage[k] || null, setItem: (k, v) => { storage[k] = v; }, removeItem: k => { delete storage[k]; } },
  navigator: {}, location: { protocol: 'https:', reload() {} }, innerWidth: 390, innerHeight: 844, devicePixelRatio: 1,
  addEventListener() {}, confirm: () => true, setTimeout: () => 0, clearTimeout() {}, requestAnimationFrame() {}, Math, JSON, Number, String, Array, Object, Set, Map, Date
};
sandbox.window = sandbox;
sandbox.window.addEventListener = () => {};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('neon/missions.js', 'utf8'), sandbox);
vm.runInContext(fs.readFileSync('neon/game.js', 'utf8'), sandbox);
const game = sandbox.NeonGame;
if (!game) throw new Error('NeonGame was not exposed');
const plan = sandbox.NEON_MISSIONS;
if (plan.length !== 500) throw new Error('Expected 500 planned missions');
if (plan.filter(mission => mission.kind === 'main').length !== 100) throw new Error('Expected 100 main missions');
if (plan.filter(mission => mission.kind === 'side').length !== 400) throw new Error('Expected 400 side missions');
if (plan.filter(mission => mission.playable).length !== 10) throw new Error('Expected 10 playable missions');
if (!plan.every((mission, index) => index === 0 || mission.reward >= plan[index - 1].reward && mission.difficulty >= plan[index - 1].difficulty)) throw new Error('Mission progression is not monotonic');
element('startBtn').listeners.click[0]();
if (!game.state.started || !game.state.active) throw new Error('Game did not start');
game.state.unlocked = 11;
for (let id = 1; id <= 10; id++) {
  game.startMission(id);
  game.state.paused = false;
  const active = game.state.active;
  if (!active || active.def.id !== id) throw new Error('Could not start mission ' + id);
  for (let stepIndex = 0; stepIndex < active.def.steps.length; stepIndex++) {
    const step = active.def.steps[active.step];
    if (!step) throw new Error('Missing step ' + id);
    if (step.type === 'survive') {
      game.state.wanted = 0;
      game.state.police = [];
      active.stepElapsed = step.seconds - .001;
    } else {
      if (step.x !== undefined) {
        game.state.player.x = step.x;
        game.state.player.y = step.y;
        if (game.state.player.vehicle) {
          game.state.player.vehicle.x = step.x;
          game.state.player.vehicle.y = step.y;
        }
      }
    }
    game.update(.01);
    game.state.paused = false;
  }
  if (!game.state.completed.has(id)) throw new Error('Mission did not complete ' + id + ' step=' + (game.state.active && game.state.active.step));
}
game.render();
console.log(JSON.stringify({ started: game.state.started, completed: Array.from(game.state.completed), money: game.state.money, missions: sandbox.NEON_MISSIONS.length }, null, 2));
