/* Smoke test GOLDLIST v2: onboarding, trilhas, lições, energia, resultado, super */
const fs = require('fs');
const path = require('path');

function el(tag) {
  return {
    tag, children: [], style: {}, dataset: {}, classList: {
      _s: new Set(),
      add(...c) { c.forEach(x => this._s.add(x)); }, remove(...c) { c.forEach(x => this._s.delete(x)); },
      contains(c) { return this._s.has(c); }
    },
    set className(v) { this._cn = v; }, get className() { return this._cn || ''; },
    set id(v) { this._id = v; byId[v] = this; }, get id() { return this._id || ''; },
    set parentNode(p) { this._pn = p; }, get parentNode() { return this._pn || null; },
    set innerHTML(v) { this._ih = v; }, get innerHTML() { return this._ih || ''; },
    set textContent(v) { this._tc = v; }, get textContent() { return this._tc || ''; },
    appendChild(c) { this.children.push(c); c.parentNode = this; return c; },
    remove() {
      if (this._id) delete byId[this._id];
      const p = this._pn;
      if (p) { const i = p.children.indexOf(this); if (i >= 0) p.children.splice(i, 1); this._pn = null; }
    },
    addEventListener() { }, focus() { }, click() { }, scrollTop: 0, scrollHeight: 0,
    setAttribute() { }, value: '',
    getContext: () => new Proxy({}, { get: (t, p) => (p in t ? t[p] : () => ({})) })
  };
}
const byId = {};
const document = {
  getElementById: id => byId[id] || (byId[id] = el('#' + id)),
  createElement: el, querySelector: () => null, querySelectorAll: () => [],
  addEventListener() { }, body: el('body'), readyState: 'complete'
};
global.document = document;
global.window = { addEventListener() { }, scrollTo() { }, AudioContext: null, webkitAudioContext: null, print() { } };
global.localStorage = (() => { let s = {}; return { getItem: k => s[k] ?? null, setItem: (k, v) => { s[k] = v; }, removeItem: k => { delete s[k]; } }; })();
global.requestAnimationFrame = fn => setTimeout(fn, 0);
global.location = { reload() { } };
global.navigator = {};
global.Notification = undefined;

function load(file, names) {
  const code = fs.readFileSync(path.join(__dirname, 'js', file + '.js'), 'utf8');
  const ex = (names || []).map(n => `try{globalThis["${n}"]=${n};}catch(e){}`).join(';');
  eval(code + '\n;' + ex);
}
load('content', ['esc', 'shuffle', 'PATTERNS', 'LEVELS', 'RANK_AI', 'RANK_TRADE', 'RANK_INVEST', 'candlesSVG', 'finalizeTracks']);
global.TRACKS = global.window.TRACKS;
load('track-hacker'); load('track-ai'); load('track-trade'); load('track-invest');
load('mascot', ['lionSVG', 'lionColors', 'lionShowcase']); load('sound', ['Snd']);
load('state', ['State', 'toast', 'particles', 'dlg', 'closeDlg', 'goldIc']);
load('lesson', ['Lesson', 'Terminal']); load('onboarding', ['Ob']);
load('sims', ['TradeSim', 'WalletSim', 'Duel']); load('screens', ['App', 'tabbar']);
global.App = App; global.State = State; global.Lesson = Lesson; global.Ob = Ob;
global.go = (s, p) => App.go(s, p);

/* helpers de resposta */
global.__answerCorrect = function (ex) {
  switch (ex.t) {
    case 'mc': case 'chart': case 'sim': case 'story': Lesson.sel({ classList: { add() { }, remove() { } }, dataset: { i: ex.a } }); break;
    case 'tf': Lesson.sel({ classList: { add() { }, remove() { } }, dataset: { i: ex.a ? 0 : 1 } }); break;
    case 'fill': { document.getElementById('fillin').value = (ex.answers || []).join(' '); break; }
    case 'order': { for (let i = 0; i < ex.items.length; i++) Lesson.pickOrder({ classList: { add() { }, contains: () => false }, dataset: { i } }); break; }
    case 'term': { const t2 = Terminal.create(document.getElementById('termbox')); Terminal._cur = t2; ex.need.forEach(c => t2.runCmd(c)); break; }
    case 'proj': { const st = ex.steps[0]; Lesson.sel({ classList: { add() { }, remove() { } }, dataset: { i: st.a } }); break; }
  }
};
global.__answerWrong = function (ex) {
  if (ex.t === 'mc' || ex.t === 'tf') Lesson.sel({ classList: { add() { }, remove() { } }, dataset: { i: (ex.a === 0 ? 1 : 0) } });
  else if (ex.t === 'fill') { document.getElementById('fillin').value = 'xxxerrado'; }
};
const view = () => byId['view'].innerHTML;
let fails = 0;
const t = (name, fn) => { try { fn(); console.log('OK', name); } catch (e) { fails++; console.log('FAIL', name, '—', (e.stack || e.message).split('\n').slice(0, 4).join(' | ')); } };

t('4 trilhas carregadas', () => {
  if (Object.keys(TRACKS).length !== 4) throw new Error('esperava 4 trilhas');
  Object.values(TRACKS).forEach(tr => {
    if (!tr.units.length || !tr.placement.length || !tr.ctf.length) throw new Error('trilha incompleta: ' + tr.id);
    tr.units.forEach(u => u.lessons.forEach(l => { if (!l.ex.length && l.type !== 'chest') throw new Error('lição sem exercícios: ' + l.id); }));
  });
});

t('curso Hacker tem 20 seções', () => {
  if (TRACKS.hacker.units.length !== 20) throw new Error('hacker tem ' + TRACKS.hacker.units.length);
  TRACKS.hacker.units.forEach(un => {
    const tipos = un.lessons.map(l => l.type);
    if (!tipos.includes('practice') || !tipos.includes('chest')) throw new Error('seção sem treino/baú');
  });
});

t('cadastro leva ao onboarding', () => {
  const r = State.register('tester', 'senha123');
  if (r.err) throw new Error(r.err);
  go('home');
  if (!view().includes('Oi, eu sou o Gold!')) throw new Error('passo 1 do onboarding não renderizou');
});

t('passo 2: CONTINUAR desativado até escolher curso', () => {
  Ob.next();
  if (!view().includes('O que você gostaria de aprender?')) throw new Error('passo 2 errado');
  if (!view().includes('onb-cta" disabled') && !view().includes('disabled onclick="Ob.confirmCourse')) throw new Error('CTA deveria estar desativado');
  Ob.pickCourse('hacker');
  if (view().includes('disabled onclick="Ob.confirmCourse')) throw new Error('CTA deveria ativar após escolher');
  Ob.confirmCourse();
});

t('passos 3 e 4: fonte e motivos', () => {
  if (!view().includes('Como você soube do Goldlist?')) throw new Error('passo 3 errado');
  Ob.pickSource('YouTube'); Ob.next();
  if (!view().includes('Por que você quer aprender')) throw new Error('passo 4 errado');
  Ob.toggleReason('Proteger meus sistemas');
  Ob.toggleReason('Me divertir');
  if (!State.d().onb.reasons.length === 2) throw new Error('motivos não salvos');
  Ob.next();
});

t('passo 5: nível define início da trilha', () => {
  Ob.pickKnowledge('Já sei o básico');
  Ob.applyKnowledge();
  const td = State.trackData(State.d(), 'hacker');
  if (!td.placed || td.level !== 1) throw new Error('nível não aplicado');
});

t('passo 6 → teste de nível → passo 7', () => {
  if (!view().includes('Só 8 perguntas rápidas')) throw new Error('passo 6 errado');
  Ob.startPlacement();
  while (Lesson.S && Lesson.S.kind === 'placement' && Lesson.S.i < Lesson.S.exs.length) {
    __answerCorrect(Lesson.S.exs[Lesson.S.i]);
    Lesson.check(); Lesson.next();
  }
  Ob.afterPlacement();
  if (!view().includes('Torce por mim, Gold!')) throw new Error('passo 7 não renderizou');
  Ob.finish(true);
  if (!State.d().onb.done) throw new Error('onboarding não concluído');
});

t('home = trilha do curso com seções e nós', () => {
  go('home');
  if (!view().includes('SEÇÃO 1, UNIDADE 1')) throw new Error('cabeçalho de seção ausente');
  if (!view().includes('nico')) throw new Error('nós com ícone ausentes');
  if (!view().includes('sidecard')) throw new Error('cartões laterais ausentes');
});

t('troca de curso pelo painel', () => {
  App.switchCourse('ai');
  if (State.d().curCourse !== 'ai') throw new Error('curso não trocou');
  if (!view().includes('Inteligência Artificial')) throw new Error('trilha do curso errado');
  App.switchCourse('hacker');
});

t('lição consome energia e resultado mostra XP/partidas', () => {
  const u = State.d();
  u.energy = 25;
  Lesson.startLesson('hacker', 0, 0);
  if (u.energy !== 24) throw new Error('energia não debitada: ' + u.energy);
  while (Lesson.S && Lesson.S.kind === 'lesson' && Lesson.S.i < Lesson.S.exs.length) {
    __answerCorrect(Lesson.S.exs[Lesson.S.i]);
    Lesson.check(); Lesson.next();
  }
  const R = App._result;
  if (!R || !R.title || R.matches < 1) throw new Error('resultado não gerado');
  go('result');
  if (!view().includes('RECEBER XP') || !view().includes('TOTAL DE XP') || !view().includes('PARTIDAS')) throw new Error('tela de resultado incompleta');
  const xp0 = u.xp;
  App.claimResult();
  if (u.xp <= xp0) throw new Error('XP não creditado no RECEBER XP');
});

t('baú da seção dá gemas', () => {
  const u = State.d();
  const g0 = u.gems;
  const ui = 0; const li = TRACKS.hacker.units[0].lessons.findIndex(l => l.type === 'chest');
  Lesson.startLesson('hacker', ui, li);
  if (u.gems <= g0) throw new Error('baú não deu gemas');
  closeDlg();
});

t('energia zerada bloqueia lição', () => {
  const u = State.d();
  u.energy = 0; State.save();
  Lesson.startLesson('hacker', 0, 1);
  if (!byId['overlay'].innerHTML.includes('Sem energia')) throw new Error('aviso de energia ausente');
  closeDlg();
  u.energy = 25; State.save();
});

t('erro registra prática personalizada', () => {
  Lesson.startLesson('hacker', 0, 1);
  __answerWrong(Lesson.S.exs[0]);
  Lesson.check();
  if (!State.d().mistakes.length) throw new Error('erro não registrado');
  Lesson.abort();
});

t('super ativa tema e energia infinita', () => {
  App.setSuper(false);
  if (!State.d().superActive) throw new Error('super não ativado');
  if (!document.body.classList.contains('super')) throw new Error('classe .super não aplicada');
  App.setSuper(false, true);
  if (State.d().superActive) throw new Error('super não desativou');
});

t('convidado vira perfil e mantém progresso', () => {
  const xp0 = State.d().xp;
  State.guest();
  go('onboarding');
  Ob.pickCourse('trade'); Ob.confirmCourse();
  Ob.pickSource('TV'); Ob.next();
  Ob.toggleReason('Me divertir'); Ob.next();
  Ob.pickKnowledge('Nadinha de nada, sou iniciante'); Ob.applyKnowledge(); Ob.next();
  Ob.finish(true); go('home');
  const r = State.upgradeGuest('guest2', 'senha9');
  if (r.err) throw new Error(r.err);
  if (State.me() !== 'guest2') throw new Error('upgrade falhou');
  if (State.d().xp < 0) throw new Error('dados perdidos');
  if (State.d().xp !== State.db.data['guest2'].xp) throw new Error('inconsistência');
});

t('menu tem 6 abas (Início, Praticar, Missões, Ligas, Amigos, Mais)', () => {
  go('home');
  const tb = byId['tabbar'].innerHTML;
  ['Início', 'Praticar', 'Missões', 'Ligas', 'Amigos', 'Mais'].forEach(x => { if (!tb.includes(x)) throw new Error('aba ausente: ' + x); });
  go('chars');
  if (!view().includes('GOLD SUPER')) throw new Error('galeria de personagens incompleta');
  go('missions');
  if (!view().includes('Baú diário')) throw new Error('tela de missões incompleta');
});

t('trilha: divisores, troféu, widget e nó atual com leão', () => {
  go('home');
  if (!view().includes('subdivider')) throw new Error('divisor de subtópico ausente');
  if (!view().includes('widget-card')) throw new Error('widget da tela inicial ausente');
  if (!view().includes('cur-node') || !view().includes('node-gold')) throw new Error('nó atual com leão ausente');
});

t('guia da unidade abre ao tocar no cabeçalho', () => {
  App.unitGuide('hacker', 0);
  if (!byId['overlay'].innerHTML.includes('Guia da unidade')) throw new Error('guia não abriu');
  closeDlg();
});

t('pular pra cá: teste libera unidades anteriores', () => {
  Lesson.startJumpTest('hacker', 2);
  if (Lesson.S.kind !== 'jump') throw new Error('teste de pulo não iniciou');
  while (Lesson.S && Lesson.S.kind === 'jump' && Lesson.S.i < Lesson.S.exs.length) {
    __answerCorrect(Lesson.S.exs[Lesson.S.i]);
    Lesson.check(); Lesson.next();
  }
  const td = State.trackData(State.d(), 'hacker');
  if (!td.done.includes('h1')) throw new Error('unidades anteriores não foram puladas');
  closeDlg();
});

t('Tela 2: ofensiva com calendário, escudos e sociedade', () => {
  go('streak');
  if (!view().includes('escudo(s) de ofensiva')) throw new Error('cartão de escudos ausente');
  if (!view().includes('Meta da semana')) throw new Error('meta semanal ausente');
  if (!view().includes('Sociedade do Leão Dourado')) throw new Error('sociedade ausente');
  if (!view().includes('cal-grid')) throw new Error('calendário ausente');
  App.calMove(1); App.calMove(-1);
});

t('escudos iniciais ao começar a ofensiva', () => {
  const u = State.d();
  u.curCourse = 'hacker'; u.energy = 25; State.save();
  Lesson.startLesson('hacker', 0, 0);
  while (Lesson.S && Lesson.S.kind === 'lesson' && Lesson.S.i < Lesson.S.exs.length) {
    __answerCorrect(Lesson.S.exs[Lesson.S.i]); Lesson.check(); Lesson.next();
  }
  const st = State.curStreak(u);
  if (st.count < 1 || st.freezes < 2) throw new Error('escudos iniciais não concedidos (count=' + st.count + ', freezes=' + st.freezes + ')');
});

t('meta semanal: recompensa ao completar 7 dias', () => {
  const u = State.d();
  const w = State.weekId();
  for (let i = 0; i < 7; i++) {
    const d = new Date(Date.parse(w) + i * 86400000).toISOString().slice(0, 10);
    u.log[d] = { n: 2 };
  }
  const g0 = u.gems;
  go('streak'); App.claimWeekGoal();
  if (u.gems !== g0 + 50) throw new Error('recompensa da meta não creditada');
});

t('Sociedade do Leão Dourado abre com 7 dias', () => {
  const u = State.d();
  State.curStreak(u).count = 7;
  go('streak');
  if (!view().includes('Entrar na Sociedade')) throw new Error('botão da sociedade ausente');
  const g0 = u.gems;
  App.joinSociety();
  if (!u.society) throw new Error('sociedade não entrou');
  if (!u.outfits.includes('coroa')) throw new Error('coroa não liberada');
  if (u.gems !== g0 + 30) throw new Error('gemas da sociedade não creditadas');
});

t('Tela 4: amigos, busca, presentes', () => {
  go('friends');
  if (!view().includes('ADICIONAR AMIGOS')) throw new Error('cartão de amigos ausente');
  if (!view().includes('newsdot')) throw new Error('novidades ausentes');
  App.addFriendSearch();
  App.addFriend('AnaHack');
  if (!State.d().friends.includes('AnaHack')) throw new Error('amigo não adicionado');
  const g0 = State.d().gems;
  App.gift('AnaHack');
  if (State.d().gems !== g0 + 2) throw new Error('presente não creditou gemas');
  App.recvGifts();
  if (State.d().gems < g0 + 2) throw new Error('recebimento de presentes falhou');
});

t('Tela 5: folha Mais com Loja e Assinatura', () => {
  go('home');
  App.moreSheet();
  const sh = document.getElementById('sheetback');
  if (!sh || !sh.innerHTML.includes('Loja') || !sh.innerHTML.includes('Assinatura')) throw new Error('folha Mais incompleta');
  App.sheetGo('shop');
  if (document.body.children.some(c => c.id === 'sheetback')) throw new Error('folha não fechou');
  if (!view().includes('Coroa do Leão')) throw new Error('acessórios ausentes na loja');
});

t('energia cai também ao errar', () => {
  const u = State.d();
  u.energy = 10; State.save();
  Lesson.startLesson('hacker', 0, 1);
  __answerWrong(Lesson.S.exs[0]);
  Lesson.check();
  if (u.energy !== 8) throw new Error('energia: esperado 8, veio ' + u.energy);
  Lesson.abort();
});

t('banner de perfil para convidado', () => {
  State.guest();
  State.d().onb.done = true;
  go('home');
  if (!view().includes('Crie um perfil pra salvar o seu progresso')) throw new Error('banner ausente');
  if (!view().includes('COMEÇAR')) throw new Error('botão COMEÇAR ausente');
});

t('terminal continua funcionando', () => {
  const term = Terminal.create(document.getElementById('termbox'));
  term.runCmd('nmap alvo.local');
  if (![...term.ran].includes('nmap')) throw new Error('nmap não registrado');
});

console.log(fails ? '\n' + fails + ' FALHAS' : '\nTUDO OK');
process.exit(fails ? 1 : 0);
