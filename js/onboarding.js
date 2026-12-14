/* GOLDLIST — onboarding estilo Duolingo (7 passos) */

const OB_SOURCES = ['Shopee', 'TV', 'Facebook ou Instagram', 'YouTube', 'Amigos ou família', 'App Store ou Play Store', 'Google', 'TikTok', 'Outro'];
const OB_REASONS = {
  hacker: [['🛡️', 'Proteger meus sistemas'], ['🎓', 'Seguir carreira em segurança'], ['🚩', 'Competir em CTFs'], ['✨', 'Conhecer algo novo'], ['😄', 'Me divertir'], ['🧠', 'Exercitar o cérebro'], ['💬', 'Outro']],
  ai: [['🤖', 'Automatizar tarefas com IA'], ['🎓', 'Seguir carreira em IA'], ['🛠️', 'Construir projetos de IA'], ['✨', 'Conhecer algo novo'], ['😄', 'Me divertir'], ['🧠', 'Exercitar o cérebro'], ['💬', 'Outro']],
  trade: [['📈', 'Operar com mais disciplina'], ['💰', 'Proteger meu capital'], ['📊', 'Ler gráficos com confiança'], ['✨', 'Conhecer algo novo'], ['😄', 'Me divertir'], ['🧠', 'Exercitar o cérebro'], ['💬', 'Outro']],
  invest: [['🏦', 'Organizar minhas finanças'], ['📈', 'Fazer meu dinheiro render'], ['🏠', 'Planejar objetivos de vida'], ['✨', 'Conhecer algo novo'], ['😄', 'Me divertir'], ['🧠', 'Exercitar o cérebro'], ['💬', 'Outro']]
};
const OB_KNOWLEDGE = [
  ['shield1', 'Nadinha de nada, sou iniciante', 0],
  ['shield2', 'Gostaria de relembrar os conceitos', 0],
  ['shield3', 'Já sei o básico', 1],
  ['shield4', 'Tenho nível intermediário', 2],
  ['shield5', 'Tenho nível avançado', 3]
];
const OB_TOTAL = 7;

const Ob = (() => {
  function bar() {
    const u = State.d();
    const st = u.onb.step || 1;
    return `<div class="onb-top"><button class="back" onclick="Ob.prev()" aria-label="Voltar">‹</button>
      <div class="pbar onb-bar"><div style="width:${Math.round(st / OB_TOTAL * 100)}%"></div></div></div>`;
  }
  function bubble(text, side = 'right') {
    return `<div class="onb-bubble ${side}"><span class="tail"></span>${text}</div>`;
  }
  function cta(label, fn, enabled) {
    return `<button class="btn onb-cta" ${enabled ? '' : 'disabled'} onclick="${fn}">${label}</button>`;
  }

  function step1() {
    return bar() + `<div class="onb-body center">
      <div class="mascot big">${lionSVG({ expr: 'orgulhoso', mode: 'gold' })}</div>
      ${bubble('<b>Oi, eu sou o Gold!</b>')}
    </div>` + cta('Continuar', 'Ob.next()', true);
  }

  function step2() {
    const u = State.d();
    const cards = Object.values(TRACKS).map(tr => `
      <button class="onb-card ${u.onb.course === tr.id ? 'sel' : ''}" onclick="Ob.pickCourse('${tr.id}')">
        <span class="ic">${tr.icon}</span><span><b>${tr.name}</b><br><small class="dim">${tr.tag}</small></span>
      </button>`).join('');
    return bar() + `<div class="onb-body">
      <div class="row" style="align-items:flex-start">
        <div class="mascot side">${lionSVG({ expr: 'serio', mode: 'gold' })}</div>
        ${bubble('O que você gostaria de aprender?', 'right')}
      </div>
      <div class="onb-list">${cards}
        <button class="onb-card all" onclick="Ob.seeAll()"><span class="ic">📚</span><span><b>Ver todos</b><br><small class="dim">lista completa de cursos</small></span></button>
      </div>
    </div>` + cta('Continuar', 'Ob.confirmCourse()', !!u.onb.course);
  }

  function step3() {
    const u = State.d();
    const opts = OB_SOURCES.map(s => `<button class="onb-card ${u.onb.source === s ? 'sel' : ''}" onclick="Ob.pickSource('${s}')"><span class="ic">📌</span><span>${s}</span></button>`).join('');
    return bar() + `<div class="onb-body">
      <div class="row" style="align-items:flex-start">
        <div class="mascot side">${lionSVG({ expr: 'serio', mode: 'gold' })}</div>
        ${bubble('Como você soube do Goldlist?', 'right')}
      </div>
      <div class="onb-list scroll">${opts}</div>
    </div>` + cta('Continuar', 'Ob.next()', !!u.onb.source);
  }

  function step4() {
    const u = State.d();
    const tr = TRACKS[u.onb.course];
    const reasons = OB_REASONS[u.onb.course] || OB_REASONS.hacker;
    const opts = reasons.map(([ic, tx]) => {
      const on = (u.onb.reasons || []).includes(tx);
      return `<button class="onb-card ${on ? 'sel' : ''}" onclick="Ob.toggleReason('${tx}')">
        <span class="ic">${ic}</span><span style="flex:1">${tx}</span><span class="cb ${on ? 'on' : ''}">${on ? '✔' : ''}</span></button>`;
    }).join('');
    return bar() + `<div class="onb-body">
      <div class="row" style="align-items:flex-start">
        <div class="mascot side">${lionSVG({ expr: 'serio', mode: 'gold' })}</div>
        ${bubble('Por que você quer aprender <b>' + tr.name + '</b>?', 'right')}
      </div>
      <div class="onb-list scroll">${opts}</div>
      <p class="dim center" style="text-align:center">Pode marcar quantas quiser</p>
    </div>` + cta('Continuar', 'Ob.next()', (u.onb.reasons || []).length > 0);
  }

  function step5() {
    const u = State.d();
    const tr = TRACKS[u.onb.course];
    const opts = OB_KNOWLEDGE.map(([ic, tx, lv]) => `
      <button class="onb-card ${u.onb.knowledge === tx ? 'sel' : ''}" onclick="Ob.pickKnowledge('${tx}')">
        <span class="ic shields">${shields(ic)}</span><span>${tx}</span></button>`).join('');
    return bar() + `<div class="onb-body">
      <div class="row" style="align-items:flex-start">
        <div class="mascot side">${lionSVG({ expr: 'serio', mode: 'gold' })}</div>
        ${bubble('Quanto você sabe de <b>' + tr.name + '</b>?', 'right')}
      </div>
      <div class="onb-list">${opts}</div>
    </div>` + cta('Continuar', 'Ob.applyKnowledge()', !!u.onb.knowledge);
  }

  function shields(n) {
    const total = 5, filled = parseInt(n.replace('shield', ''), 10);
    let out = '';
    for (let i = 1; i <= total; i++) out += `<span class="sh ${i <= filled ? 'on' : ''}" style="font-size:${10 + i * 2}px">🛡️</span>`;
    return out;
  }

  function step6() {
    return bar() + `<div class="onb-body center">
      <div class="mascot big">${lionSVG({ expr: 'comemorando', mode: 'gold' })}</div>
      ${bubble('<b>Só 8 perguntas rápidas</b> e depois vamos para a sua primeira lição!')}
      <p class="dim center" style="text-align:center">O resultado ajusta onde você começa na trilha.</p>
    </div>` + cta('Continuar', 'Ob.startPlacement()', true);
  }

  function step7() {
    return bar() + `<div class="onb-body center">
      <div class="row" style="align-items:flex-start">
        <div class="mascot side small">${lionSVG({ expr: 'bravo', mode: 'gold' })}</div>
        ${bubble('Vou lembrar você de praticar, direto da sua tela inicial!', 'right')}
      </div>
      <div class="phone-mock">
        <div class="phone-screen">
          <div class="widget">
            <span class="w-flame">🔥 <b>${State.curStreak(State.d()).count || 0}</b><br><small>dias seguidos</small></span>
            <div class="w-lion">${lionSVG({ expr: 'bravo', mode: 'gold' })}</div>
            <span class="w-spark">✦ ✧ ✦</span>
          </div>
        </div>
      </div>
      <p class="dim center" style="text-align:center;max-width:300px">Peça as notificações e adicione o widget: <b>toque e segure na tela inicial do celular › Widgets › GOLDLIST</b>.</p>
    </div>` + cta('Torce por mim, Gold!', 'Ob.finish()', true) +
      `<button class="linklike" onclick="Ob.finish(true)">Agora não</button>`;
  }

  function render() {
    const u = State.d();
    if (!u.onb) u.onb = { done: false, step: 1, course: null, source: null, reasons: [], knowledge: null };
    if (!u.onb.step) u.onb.step = 1;
    const steps = [null, step1, step2, step3, step4, step5, step6, step7];
    document.getElementById('view').innerHTML = `<div class="onb">${steps[u.onb.step]()}</div>`;
    App.tabbar(null);
    window.scrollTo(0, 0);
  }

  function next() { const u = State.d(); u.onb.step = Math.min(OB_TOTAL, (u.onb.step || 1) + 1); State.save(); render(); }
  function prev() {
    const u = State.d();
    if ((u.onb.step || 1) <= 1) return go('auth');
    u.onb.step--; State.save(); render();
  }

  function pickCourse(tid) {
    const u = State.d(); u.onb.course = tid;
    if (!u.courses.includes(tid)) u.courses.push(tid);
    u.curCourse = tid;
    State.save(); render();
  }
  function seeAll() {
    const u = State.d();
    dlg(`<h2>Todos os cursos</h2>
      ${Object.values(TRACKS).map(tr => `<button class="onb-card ${u.onb.course === tr.id ? 'sel' : ''}" style="width:100%;text-align:left;margin-bottom:8px" onclick="closeDlg();Ob.pickCourse('${tr.id}')"><span class="ic">${tr.icon}</span><span><b>${tr.name}</b><br><small class="dim">${tr.tag}</small></span></button>`).join('')}
      <p class="dim">Novos cursos chegam em breve — fique de olho! 👀</p>
      <button class="btn ghost" style="margin-top:8px" onclick="closeDlg()">Fechar</button>`);
  }
  function confirmCourse() { const u = State.d(); if (!u.onb.course) return; next(); }
  function pickSource(s) { const u = State.d(); u.onb.source = s; State.save(); render(); }
  function toggleReason(tx) {
    const u = State.d(); u.onb.reasons = u.onb.reasons || [];
    if (u.onb.reasons.includes(tx)) u.onb.reasons = u.onb.reasons.filter(x => x !== tx);
    else u.onb.reasons.push(tx);
    State.save(); render();
  }
  function pickKnowledge(tx) { const u = State.d(); u.onb.knowledge = tx; State.save(); render(); }
  function applyKnowledge() {
    const u = State.d();
    const def = OB_KNOWLEDGE.find(k => k[1] === u.onb.knowledge);
    if (!def) return;
    const td = State.trackData(u, u.onb.course);
    td.level = def[2]; td.placed = true;
    State.save(); next();
  }
  function startPlacement() { Lesson.startPlacement(State.d().onb.course, true); }
  function afterPlacement() { next(); }
  function finish(skipNotif) {
    const u = State.d();
    u.onb.done = true;
    if (!skipNotif && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().then(p => { if (p === 'granted') { u.settings.notif = true; State.save(); toast('Pronto! Vou torcer por você todos os dias! 🦁'); } });
    } else if (!skipNotif) {
      u.settings.notif = true;
      toast('Pronto! Vou torcer por você todos os dias! 🦁');
    }
    State.save(); go('home');
  }

  return { render, next, prev, pickCourse, seeAll, confirmCourse, pickSource, toggleReason, pickKnowledge, applyKnowledge, startPlacement, afterPlacement, finish };
})();
