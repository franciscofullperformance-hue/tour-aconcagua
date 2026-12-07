(function () {
  const T = window.TORNEO;
  const LOCAL = T.local === undefined ? 'CTSF' : T.local;
  const DIAS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const DIAS_L = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const RN = ['Treintaidosavos', 'Dieciseisavos', 'Octavos de final', 'Cuartos de final', 'Semifinal', 'Final'];
  const RN_S = ['32avos', '16avos', 'Octavos', 'Cuartos', 'Semis', 'Final'];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const pad = n => String(n).padStart(2, '0');
  const now = new Date();
  const TODAY = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());

  const S = { tab: 'resumen', q: '', view: {}, round: {} };

  /* ---------- modelo ---------- */
  function parseP(s) {
    if (!s || s === 'BYE') return { bye: true };
    if (/^lucky loser/i.test(s)) return { tbd: true, hint: s.replace(/^lucky loser/i, 'Lucky loser') };
    const m = s.match(/^(.*?)\s*\(([^)]+)\)$/);
    return m ? { name: m[1], club: m[2] } : { name: s, club: '' };
  }
  const members = p => (p && p.name) ? p.name.split(' / ') : [];
  const has = (p, name) => members(p).includes(name);
  function shortName(n) {
    if (n.includes(' / ')) return n.split(' / ').map(m => m.split(' ').slice(1).join(' ') || m).join('-');
    const p = n.split(' ');
    return p.length > 1 ? p[0][0] + '. ' + p.slice(1).join(' ') : n;
  }

  function build(cat) {
    const size = cat.draw.length, R = Math.round(Math.log2(size));
    const names = RN.slice(RN.length - R), namesS = RN_S.slice(RN_S.length - R);
    let slots = cat.draw.map(parseP);
    const rounds = [];
    for (let r = 0; r < R; r++) {
      const ms = [];
      for (let m = 0; m < slots.length / 2; m++) {
        const a = slots[2 * m], b = slots[2 * m + 1], key = r + '-' + m;
        const x = { cat, r, m, key, a, b, fecha: (cat.fecha || {})[key], cancha: (cat.cancha || {})[key], nota: (cat.nota || {})[key], round: names[r], roundS: namesS[r] };
        const res = (cat.res || {})[key];
        if (a.bye || b.bye) { x.bye = true; x.adv = a.bye ? b : a; }
        else if (res) { x.w = res[0]; x.score = res[1] || ''; x.adv = x.w === 1 ? a : b; }
        ms.push(x);
      }
      rounds.push(ms);
      slots = ms.map(x => {
        if (x.adv) return x.adv;
        const h = (x.a.name && x.b.name) ? 'Gan. ' + shortName(x.a.name) + (x.a.name.includes(' / ') ? ' o ' : ' / ') + shortName(x.b.name) : 'Por definir';
        return { tbd: true, hint: h };
      });
    }
    const r0 = rounds[0], byes = r0.filter(x => x.bye).length;
    const start = (size >= 16 && byes >= r0.length / 2) ? 1 : 0;
    const real = rounds.flat().filter(x => !x.bye);
    const cur = rounds.findIndex(rs => rs.some(x => !x.bye && !x.w));
    return { cat, R, names, namesS, rounds, champ: slots[0], start, played: real.filter(x => x.w).length, total: real.length, cur };
  }
  const ALL = T.categorias.map(build);

  /* ---------- formato ---------- */
  function fmtFecha(f, long) {
    if (!f) return '';
    if (f === 'semana') return 'Durante la semana';
    const [d, t] = f.split(' ');
    const [Y, M, D] = d.split('-').map(Number);
    const dt = new Date(Y, M - 1, D);
    return (long ? DIAS_L : DIAS)[dt.getDay()] + ' ' + D + ' ' + MES[M - 1] + (t && !long ? ' · ' + t : '');
  }
  const dayOf = f => (f && f !== 'semana') ? f.split(' ')[0] : null;

  function sets(score, w) {
    const s = (score || '').trim();
    if (/^w\.?\/?o\.?$/i.test(s)) return { wo: true, A: [], B: [] };
    const A = [], B = []; let ret = false;
    s.split(/\s+/).forEach(t => {
      if (/^ret/i.test(t)) { ret = true; return; }
      const m = t.match(/^(\d+)-(\d+)$/); if (!m) return;
      const x = +m[1], y = +m[2];
      if (w === 1) { A.push([x, x > y]); B.push([y, y > x]); } else { A.push([y, y > x]); B.push([x, x > y]); }
    });
    return { A, B, ret, empty: !s };
  }
  const cells = arr => arr.map(c => `<b class="${c[1] ? 'hi' : ''}">${c[0]}</b>`).join('');

  /* ---------- piezas ---------- */
  function prow(p, state, sc) {
    const nm = p.name ? p.name : (p.tbd ? p.hint : 'BYE');
    const hl = S.q && p.name && norm(p.name).includes(S.q);
    const club = p.club ? `<span class="club ${p.club === LOCAL ? 'home' : ''}">${esc(p.club)}</span>` : '';
    return `<div class="p ${state || ''} ${p.tbd ? 'tbd' : ''} ${hl ? 'hl' : ''}"><span class="nm" title="${esc(nm)}">${esc(nm)}</span>${club}<span class="sc">${sc || ''}</span></div>`;
  }

  function card(x, list) {
    if (x.bye) {
      const p = x.adv;
      return `<div class="m bye">${prow(p, '', '')}<div class="meta"><span>Pase libre</span></div></div>`;
    }
    let ca = '', cb = '', meta = '', st = 'pend', tag = '';
    if (x.w) {
      st = 'done';
      const s = sets(x.score, x.w);
      if (s.wo) meta = 'Ganó por W.O.';
      else { ca = cells(s.A); cb = cells(s.B); if (s.ret) meta = 'Ganó por retiro'; else if (s.empty) meta = 'Marcador no informado'; else meta = 'Finalizado'; }
    } else if (x.fecha) {
      meta = fmtFecha(x.fecha) + (x.cancha ? ' · ' + x.cancha : '');
      const d = dayOf(x.fecha);
      if (d === TODAY) { st = 'today'; tag = 'Hoy'; }
      else if (d && d < TODAY) { st = 'late'; tag = 'Falta resultado'; }
      else st = 'sched';
    } else meta = 'Por programar';
    const sa = x.w ? (x.w === 1 ? 'win' : 'lose') : '', sb = x.w ? (x.w === 2 ? 'win' : 'lose') : '';
    const nota = x.nota ? (list ? `<div class="nota">${esc(x.nota)}</div>` : `<i class="dot" title="${esc(x.nota)}">!</i>`) : '';
    return `<div class="m ${st}">${prow(x.a, sa, ca)}${prow(x.b, sb, cb)}<div class="meta"><span>${esc(meta)}</span>${tag ? `<em>${tag}</em>` : nota && !list ? nota : ''}</div>${list ? nota : ''}</div>`;
  }

  /* ---------- vistas de categoría ---------- */
  function bracket(B) {
    const first = B.rounds[B.start].length;
    const H = Math.max(first * 98, 240);
    const cols = [];
    for (let r = B.start; r < B.R; r++) {
      const ms = B.rounds[r];
      let inner = '';
      if (ms.length === 1) inner = `<div class="slot">${card(ms[0])}</div>`;
      else for (let i = 0; i < ms.length; i += 2)
        inner += `<div class="pair"><div class="slot">${card(ms[i])}</div><div class="slot">${card(ms[i + 1])}</div></div>`;
      cols.push(`<div class="col ${r > B.start ? 'join' : ''} ${ms.length === 1 ? 'single' : ''}"><div class="ch">${B.names[r]}</div><div class="cb" style="height:${H}px">${inner}</div></div>`);
    }
    const c = B.champ;
    cols.push(`<div class="col join champ"><div class="ch">Campeón</div><div class="cb" style="height:${H}px"><div class="slot"><div class="trophy ${c.name ? 'won' : ''}">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3V3Zm0 4H6v1a2 2 0 0 0 1 1.7V7Zm10 0v2.7A2 2 0 0 0 18 8V7h-1Z"/></svg>
      <span>${c.name ? esc(c.name) : 'Por definir'}</span></div></div></div></div>`);
    return `<div class="bwrap"><div class="bracket">${cols.join('')}</div></div>`;
  }

  function previa(B) {
    if (!B.start) return '';
    const r0 = B.rounds[0];
    const real = r0.filter(x => !x.bye);
    const byes = r0.length - real.length;
    return `<section class="previa"><h3>${B.names[0]} <span>${real.length} partido${real.length > 1 ? 's' : ''} · ${byes} jugador${byes > 1 ? 'es' : ''} con pase libre</span></h3>
      <div class="grid">${real.map(x => card(x, true)).join('')}</div></section>`;
  }

  function listView(B) {
    let sel = S.round[B.cat.id];
    if (sel == null) sel = B.cur >= 0 ? B.cur : B.R - 1;
    const chips = B.rounds.map((rs, r) => {
      const real = rs.filter(x => !x.bye);
      if (!real.length) return '';
      const done = real.filter(x => x.w).length;
      const state = done === real.length ? 'ok' : (r === B.cur ? 'now' : '');
      return `<button class="chip ${r === sel ? 'on' : ''} ${state}" data-round="${r}">${B.namesS[r]}<small>${done}/${real.length}</small></button>`;
    }).join('');
    const rs = B.rounds[sel];
    const real = rs.filter(x => !x.bye), bye = rs.filter(x => x.bye && x.adv && x.adv.name);
    const byeTxt = bye.length ? `<p class="byes"><b>Pase libre:</b> ${bye.map(x => esc(x.adv.name)).join(', ')}</p>` : '';
    const champ = sel === B.R - 1 && B.champ.name ? `<div class="trophy won wide"><span>Campeón: ${esc(B.champ.name)}</span></div>` : '';
    return `<div class="chips">${chips}</div><div class="grid">${real.map(x => card(x, true)).join('')}</div>${byeTxt}${champ}`;
  }

  function catPage(B) {
    const isWide = window.innerWidth >= 900;
    const v = S.view[B.cat.id] || (isWide ? 'llave' : 'lista');
    const pct = Math.round(B.played / B.total * 100);
    const curName = B.cur >= 0 ? B.names[B.cur] : 'Finalizado';
    const head = `<div class="cathead">
      <div><h2>${esc(B.cat.nombre)}</h2>
        <p>${B.cat.inscritos} ${B.cat.unidad || 'inscritos'} · cuadro de ${B.cat.draw.length}</p></div>
      <div class="prog"><div class="pl"><span>Ronda en juego: <b>${curName}</b></span><span>${B.played} de ${B.total} partidos</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div></div>
      <div class="seg"><button data-view="llave" class="${v === 'llave' ? 'on' : ''}">Llave</button><button data-view="lista" class="${v === 'lista' ? 'on' : ''}">Por ronda</button></div>
    </div>`;
    const body = v === 'llave' ? previa(B) + bracket(B) : listView(B);
    return head + body + legend();
  }

  function legend() {
    return `<div class="legend">
      <span><i class="lg win"></i>Ganador</span>
      <span><i class="lg sched"></i>Programado</span>
      <span><i class="lg today"></i>Se juega hoy</span>
      ${LOCAL ? `<span><span class="club home">${LOCAL}</span> Club local</span>` : ''}
    </div>`;
  }

  /* ---------- resumen / agenda ---------- */
  function resumen() {
    const cards = ALL.map(B => {
      const pct = Math.round(B.played / B.total * 100);
      const nextList = B.rounds.flat().filter(x => !x.bye && !x.w && x.fecha && x.fecha !== 'semana').map(x => x.fecha).sort();
      const next = nextList[0];
      return `<button class="ov" data-go="${B.cat.id}">
        <div class="ovt"><b>${esc(B.cat.nombre)}</b><span>${B.cat.inscritos} ${B.cat.unidad === 'parejas' ? 'parejas' : 'jug.'}</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="ovs"><span>${B.cur >= 0 ? B.names[B.cur] : 'Finalizado'}</span><span>${B.played}/${B.total}</span></div>
        ${B.champ.name ? `<div class="ovn win">🏆 ${esc(B.champ.name)}</div>` : next ? `<div class="ovn">Próximo: ${fmtFecha(next)}</div>` : ''}
      </button>`;
    }).join('');

    let items = [];
    ALL.forEach(B => B.rounds.flat().forEach(x => { if (!x.bye && !x.w && x.fecha) items.push(x); }));
    if (S.q) items = items.filter(x => [x.a, x.b].some(p => p.name && norm(p.name).includes(S.q)));
    const groups = {};
    items.forEach(x => { const k = x.fecha === 'semana' ? 'zz' : dayOf(x.fecha); (groups[k] = groups[k] || []).push(x); });
    const keys = Object.keys(groups).sort();
    const order = ALL.map(B => B.cat.id);
    const agenda = keys.map(k => {
      const cn = x => { const m = (x.cancha || '').match(/(\d+)\D+(\d+)/); return m ? +m[1] * 100 + +m[2] : 9999; };
      const list = groups[k].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || '') || cn(a) - cn(b) || order.indexOf(a.cat.id) - order.indexOf(b.cat.id));
      const title = k === 'zz' ? 'Fecha por confirmar (durante la semana)' : fmtFecha(k + ' 00:00', true) + ' ' + Number(k.slice(8)) + '';
      const dayTitle = k === 'zz' ? title : (() => { const [Y, M, D] = k.split('-').map(Number); const dt = new Date(Y, M - 1, D); return DIAS_L[dt.getDay()] + ' ' + D + ' de ' + ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'][M - 1]; })();
      const badge = k === TODAY ? '<em class="today">Hoy</em>' : (k !== 'zz' && k < TODAY ? '<em class="late">Falta resultado</em>' : '');
      return `<section class="day"><h3>${dayTitle} ${badge}<span>${list.length} partido${list.length > 1 ? 's' : ''}</span></h3>
        ${list.map(x => {
          const t = x.fecha === 'semana' ? '—' : (x.fecha.split(' ')[1] || (x.cancha ? x.cancha.replace('Cancha ', 'C').replace(' · partido ', '<small>#') + '</small>' : '—'));
          const pl = p => p.name ? `<span class="${S.q && norm(p.name).includes(S.q) ? 'hl' : ''}">${esc(p.name)}</span>${p.club ? ` <small class="club ${p.club === LOCAL ? 'home' : ''}">${esc(p.club)}</small>` : ''}` : `<span class="tbdt">${esc(p.hint)}</span>`;
          return `<div class="ag" data-go="${x.cat.id}">
            <div class="agt">${t}</div>
            <div class="agc"><span class="cat">${esc(x.cat.corto)}</span><span class="rd">${x.roundS}</span></div>
            <div class="agp"><div>${pl(x.a)}</div><div class="vs">vs</div><div>${pl(x.b)}</div>${x.nota ? `<div class="nota">${esc(x.nota)}</div>` : ''}</div>
          </div>`;
        }).join('')}</section>`;
    }).join('') || `<p class="empty">${S.q ? 'Ningún partido programado para ese nombre.' : 'No hay partidos programados.'}</p>`;

    return `<h2 class="sec">Avance por categoría</h2><div class="ovgrid">${cards}</div>
      <h2 class="sec">Próximos partidos</h2>${agenda}`;
  }

  /* ---------- jugadores ---------- */
  const PLAYERS = (() => {
    const m = new Map();
    ALL.forEach(B => B.cat.draw.forEach(s => {
      const p = parseP(s); if (!p.name) return;
      members(p).forEach(n => {
        if (!m.has(n)) m.set(n, { name: n, club: p.club, cats: [] });
        const e = m.get(n);
        if (!e.club && p.club) e.club = p.club;
        if (!e.cats.includes(B.cat.corto)) e.cats.push(B.cat.corto);
      });
    }));
    return [...m.values()].sort((a, b) => a.name.localeCompare(b.name, 'es'));
  })();

  function playerPage(name) {
    const info = PLAYERS.find(p => p.name === name);
    if (!info) return '<p class="empty">Jugador no encontrado.</p>';
    const blocks = ALL.map(B => {
      if (!B.cat.draw.some(s => has(parseP(s), name))) return '';
      const ms = B.rounds.flat().filter(x => !x.bye && (has(x.a, name) || has(x.b, name)));
      const lost = ms.some(x => x.w && has(x.w === 1 ? x.b : x.a, name));
      const champ = has(B.champ, name);
      const status = champ ? ['Campeón', 'champ'] : lost ? ['Eliminado', 'out'] : ['En carrera', 'in'];
      const byeR = B.rounds.flat().filter(x => x.bye && x.adv && has(x.adv, name)).map(x => x.round);
      return `<section class="pcat">
        <div class="pch"><h3>${esc(B.cat.nombre)}</h3><span class="st ${status[1]}">${status[0]}</span><button class="lnk" data-go="${B.cat.id}">Ver cuadro →</button></div>
        <div class="grid">${ms.map(x => `<div><div class="rl">${x.round}</div>${card(x, true)}</div>`).join('')}</div>
        ${byeR.length ? `<p class="byes">Pase libre en ${byeR.join(', ').toLowerCase()}.</p>` : ''}
      </section>`;
    }).join('');
    return `<div class="phead"><button class="lnk" data-tab="resumen">← Resumen</button>
      <h2>${esc(info.name)}</h2><p>${info.club ? `<span class="club ${info.club === LOCAL ? 'home' : ''}">${esc(info.club)}</span> · ` : ''}${info.cats.length > 1 ? 'Categorías' : 'Categoría'}: ${info.cats.join(', ')}</p></div>${blocks}`;
  }

  /* ---------- render ---------- */
  const $ = s => document.querySelector(s);
  function tabs() {
    const t = [{ id: 'resumen', label: 'Resumen' }].concat(ALL.map(B => ({ id: B.cat.id, label: B.cat.corto })));
    $('#tabs').innerHTML = t.map(x => `<button class="tab ${S.tab === x.id ? 'on' : ''}" data-tab="${x.id}">${esc(x.label)}</button>`).join('');
    const opts = [{ id: 'resumen', label: 'Resumen' }].concat(ALL.map(B => ({ id: B.cat.id, label: B.cat.nombre })));
    $('#tabsel').innerHTML = (S.tab === 'jugador' ? `<option value="jugador" selected>Jugador</option>` : '') +
      opts.map(x => `<option value="${x.id}" ${S.tab === x.id ? 'selected' : ''}>${esc(x.label)}</option>`).join('');
  }
  function render() {
    tabs();
    const B = ALL.find(b => b.cat.id === S.tab);
    $('#main').innerHTML = S.tab === 'jugador' ? playerPage(S.player) : B ? catPage(B) : resumen();
    const on = document.querySelector('.tab.on'); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  function go(id) { S.tab = id; history.replaceState(null, '', '#' + id); render(); window.scrollTo(0, 0); }

  /* ---------- desplegable de jugadores ---------- */
  const qi = $('#q'), dd = $('#dd'), qx = $('#qx');
  let ddIdx = -1;
  function ddItems() {
    const q = norm(qi.value.trim());
    return PLAYERS.filter(p => !q || norm(p.name).includes(q));
  }
  function ddOpen() {
    const list = ddItems();
    ddIdx = Math.min(ddIdx, list.length - 1);
    dd.innerHTML = `<div class="ddh">${list.length} jugador${list.length === 1 ? '' : 'es'}</div>` + (list.length
      ? list.map((p, i) => `<button type="button" role="option" class="ddi ${i === ddIdx ? 'on' : ''}" data-player="${esc(p.name)}"><span>${esc(p.name)}</span><small>${p.club ? esc(p.club) + ' · ' : ''}${esc(p.cats.join(', '))}</small></button>`).join('')
      : '<div class="dde">Sin coincidencias</div>');
    dd.hidden = false; qi.setAttribute('aria-expanded', 'true');
    const on = dd.querySelector('.ddi.on'); if (on) on.scrollIntoView({ block: 'nearest' });
  }
  function ddClose() { dd.hidden = true; qi.setAttribute('aria-expanded', 'false'); ddIdx = -1; }
  function pick(name) {
    qi.value = name; qx.hidden = false; S.q = norm(name); S.player = name; ddClose(); qi.blur();
    S.tab = 'jugador'; history.replaceState(null, '', '#jugador'); render(); window.scrollTo(0, 0);
  }
  qi.addEventListener('focus', () => { qi.select(); ddOpen(); });
  qi.addEventListener('input', () => { ddIdx = -1; qx.hidden = !qi.value; S.q = norm(qi.value.trim()); ddOpen(); if (S.tab !== 'jugador') render(); });
  qi.addEventListener('keydown', e => {
    const list = ddItems();
    if (e.key === 'ArrowDown') { e.preventDefault(); ddIdx = Math.min(ddIdx + 1, list.length - 1); ddOpen(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); ddIdx = Math.max(ddIdx - 1, 0); ddOpen(); }
    else if (e.key === 'Enter') { const p = list[ddIdx >= 0 ? ddIdx : 0]; if (p) pick(p.name); }
    else if (e.key === 'Escape') { ddClose(); qi.blur(); }
  });
  qx.addEventListener('click', () => {
    qi.value = ''; qx.hidden = true; S.q = ''; S.player = null; ddClose();
    if (S.tab === 'jugador') S.tab = 'resumen';
    render();
  });
  $('#tabsel').addEventListener('change', e => { if (e.target.value !== 'jugador') go(e.target.value); });
  document.addEventListener('mousedown', e => { if (!e.target.closest('.searchwrap')) ddClose(); });

  document.addEventListener('click', e => {
    const pl = e.target.closest('[data-player]'); if (pl) return pick(pl.dataset.player);
    const t = e.target.closest('[data-tab]'); if (t) return go(t.dataset.tab);
    const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
    const v = e.target.closest('[data-view]'); if (v) { S.view[S.tab] = v.dataset.view; return render(); }
    const r = e.target.closest('[data-round]'); if (r) { S.round[S.tab] = +r.dataset.round; return render(); }
  });

  const h = location.hash.slice(1);
  if (h && (h === 'resumen' || ALL.some(B => B.cat.id === h))) S.tab = h;
  const [y, mo, d] = T.actualizado.split('-').map(Number);
  $('#upd').textContent = 'Actualizado ' + d + ' ' + MES[mo - 1] + ' ' + y;
  render();
})();
