// Tanda comercial de entretiempo: tipos de bloque, plantillas, dibujo y secuencia.
// Lo comparten overlay.html (dibuja) y control.html (edita y controla).
// Los datos del partido (nombres, escudos, marcador, goles, tarjetas) se heredan siempre del marcador global.
const TND_esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TND_br = s => TND_esc(s).replace(/\n/g, '<br>');
const TND_lines = s => String(s || '').split('\n').map(x => x.trim()).filter(Boolean);
const TND_id = () => 'b' + Math.random().toString(36).slice(2, 9);

// Campos editables de cada tipo: [clave, etiqueta, tipo, (sub-campos, máximo)]
const TND_TYPES = {
  open:  { name: 'Cortina de entrada', f: [['title', 'Título', 'text'], ['sub', 'Subtítulo', 'text'], ['logo', 'Logo (vacío = logo de la liga)', 'img'], ['c1', 'Color franja 1', 'color'], ['c2', 'Color franja 2', 'color']] },
  res:   { name: 'Resumen del partido', sync: 'Nombres, escudos, marcador, goles y tarjetas se toman del marcador global.', f: [['head', 'Encabezado', 'text'], ['gl', 'Título de goles', 'text'], ['cl', 'Título de tarjetas', 'text']] },
  pres:  { name: 'Presentado por', f: [['lead', 'Texto superior', 'text'], ['logo', 'Logo del auspiciador', 'img'], ['icon', 'Ícono si no hay logo (emoji)', 'text'], ['name', 'Nombre (Enter = 2ª línea)', 'area'], ['slogan', 'Lema', 'text'], ['info', 'Dirección / info', 'text'], ['col', 'Color del nombre', 'color'], ['icol', 'Color del círculo del ícono', 'color'], ['card', 'Color de la tarjeta', 'color']] },
  avA:   { name: 'Aviso pantalla completa', f: [['brand', 'Negocio', 'text'], ['img', 'Foto del producto', 'img'], ['icon', 'Ícono si no hay foto (emoji)', 'text'], ['head', 'Título (Enter = 2ª línea)', 'area'], ['desc', 'Descripción', 'text'], ['pTop', 'Texto sobre el precio', 'text'], ['price', 'Precio u oferta', 'text'], ['pBot', 'Texto bajo el precio', 'text'], ['phone', 'Teléfono', 'text'], ['addr', 'Dirección', 'text'], ['circ', 'Color del círculo', 'color'], ['tag', 'Color del sello', 'color'], ['bar', 'Color de la barra inferior', 'color']] },
  avB:   { name: 'Aviso marco en L', f: [['logo', 'Logo', 'img'], ['icon', 'Ícono si no hay logo (emoji)', 'text'], ['name', 'Nombre (Enter = 2ª línea)', 'area'], ['slogan', 'Lema', 'text'], ['offers', 'Ofertas que rotan · una por línea: texto | destacado | texto chico', 'area'], ['ticker', 'Cinta inferior (separa con ·)', 'text'], ['contact', 'Contacto', 'text'], ['col', 'Color del marco', 'color'], ['col2', 'Color del marco (degradado)', 'color']] },
  avC:   { name: 'Muro de auspiciadores', f: [['small', 'Texto pequeño', 'text'], ['title', 'Título', 'text'], ['items', 'Auspiciadores (hasta 9)', 'list', [['img', 'Logo', 'img'], ['icon', 'Ícono (emoji)', 'text'], ['name', 'Nombre', 'text'], ['cat', 'Rubro', 'text']], 9]] },
  promo: { name: 'Autopromoción', f: [['q1', 'Pregunta', 'text'], ['q2', 'Pregunta (destacado)', 'text'], ['items', 'Lista (una por línea)', 'area'], ['media', 'Pantalla inclinada', 'sel', [['draw', '🏟️ Dibujo: cancha con el marcador'], ['video', '🎬 Video: 2 repeticiones en secuencia y bucle'], ['photo', '🖼️ Foto: la que subas abajo']]], ['img', 'Foto (para la opción Foto)', 'img'], ['ig', 'Instagram', 'text'], ['wa', 'WhatsApp', 'text']] },
  tor:   { name: 'Próximos partidos', f: [['small', 'Texto pequeño', 'text'], ['title', 'Título', 'text'], ['items', 'Partidos (hasta 4)', 'list', [['date', 'Fecha', 'text'], ['time', 'Hora', 'text'], ['home', 'Local', 'text'], ['away', 'Visita', 'text']], 4], ['msg', 'Mensaje final', 'text']] },
  close: { name: 'Cortina de salida', sync: 'Los escudos son los de los equipos del marcador.', f: [['small', 'Texto pequeño', 'text'], ['title', 'Título', 'text'], ['secs', 'Segundos de cuenta regresiva', 'num']] }
};
const TND_BASE = {
  open:  { dur: 6, title: 'ENTRETIEMPO', sub: 'FINAL REGIONAL DE SELECCIONES · SUB 17', logo: '', c1: '#F9DF19', c2: '#0E4F22' },
  res:   { dur: 10, head: 'RESUMEN · PRIMER TIEMPO', gl: 'GOLES', cl: 'TARJETAS' },
  pres:  { dur: 8, lead: 'ESTE PARTIDO ES PRESENTADO POR', logo: '', icon: '⚽', name: 'DEPORTES\nEL GOLAZO', slogan: 'TODO PARA TU EQUIPO', info: '📍 Av. Ejemplo 123, Viña del Mar · Camisetas, balones y calzado', col: '#C62828', icol: '#E53935', card: '#FFFFFF' },
  avA:   { dur: 12, brand: 'SANGUCHERÍA LA ESQUINA', img: '', icon: '🥪', head: 'COMBO\nENTRETIEMPO', desc: 'Churrasco italiano + bebida 500 cc', pTop: 'SOLO', price: '$3.990', pBot: 'HOY', phone: '📲 +56 9 1234 5678', addr: '📍 Calle Ejemplo 456', circ: '#F0A23A', tag: '#E53935', bar: '#F9DF19' },
  avB:   { dur: 14, logo: '', icon: '🔧', name: 'FERRETERÍA\nEL TORNILLO', slogan: 'DESDE 1998', offers: 'TALADROS | -20%\nPINTURAS | 2x1\nDESPACHO | GRATIS | en tu comuna', ticker: 'HERRAMIENTAS · PINTURAS · GASFITERÍA · ELECTRICIDAD · MATERIALES DE CONSTRUCCIÓN · ABIERTO DOMINGO', contact: '📲 +56 9 8765 4321 · 📍 Calle Ejemplo 789', col: '#123F8A', col2: '#0B2557' },
  avC:   { dur: 10, small: 'GRACIAS A', title: 'AUSPICIAN ESTA TRANSMISIÓN', items: [
    { img: '', icon: '⚽', name: 'DEPORTES EL GOLAZO', cat: 'ARTÍCULOS DEPORTIVOS' }, { img: '', icon: '🥪', name: 'SANGUCHERÍA LA ESQUINA', cat: 'COMIDA RÁPIDA' }, { img: '', icon: '🔧', name: 'FERRETERÍA EL TORNILLO', cat: 'HERRAMIENTAS' },
    { img: '', icon: '🚗', name: 'TALLER DON LUCHO', cat: 'MECÁNICA' }, { img: '', icon: '🥖', name: 'PANADERÍA TRIGO DE ORO', cat: 'PAN AMASADO' }, { img: '', icon: '💊', name: 'FARMACIA DEL BARRIO', cat: 'SALUD' }] },
  promo: { dur: 12, media: 'video', q1: '¿QUIERES TU PARTIDO', q2: 'TRANSMITIDO ASÍ?', items: 'Marcador y estadísticas en vivo\nRepeticiones de goles\nGráficos 3D, hologramas y celebraciones\nEn vivo por Instagram, YouTube o Facebook', img: '', ig: '@tu_cuenta', wa: '+56 9 XXXX XXXX' },
  tor:   { dur: 10, small: 'NO TE LO PIERDAS', title: 'PRÓXIMOS PARTIDOS', items: [
    { date: 'SÁB 12 DIC', time: '16:00 hrs', home: 'VILLA ALEMANA', away: 'LIMACHE' }, { date: 'DOM 13 DIC', time: '11:00 hrs', home: 'CONCÓN', away: 'QUILPUÉ' }, { date: 'DOM 13 DIC', time: '17:30 hrs', home: 'VIÑA DEL MAR', away: 'VALPARAÍSO' }], msg: '📺 Transmisiones en vivo por nuestro Instagram · ¡Gracias por acompañarnos!' },
  close: { dur: 11, small: 'VOLVEMOS A LA CANCHA', title: 'COMIENZA EL SEGUNDO TIEMPO', secs: 10 }
};
const TND_block = type => Object.assign({ id: TND_id(), type, on: true, label: '' }, JSON.parse(JSON.stringify(TND_BASE[type])));
const TND_EX = () => ({
  g: { main: '#0E4F22', dark: '#082812', acc: '#F9DF19', wm: 'logos/pva.png', strip: true, stripT: 'ENTRETIEMPO', endOff: true },
  blocks: ['open', 'res', 'pres', 'avA', 'avB', 'avC', 'promo', 'tor', 'close'].map(TND_block),
  tpl: []
});
// Completa datos guardados con versiones anteriores (ids, campos nuevos)
function TND_fix(T) {
  if (!T || !Array.isArray(T.blocks)) return TND_EX();
  T.g = Object.assign(TND_EX().g, T.g || {}); T.tpl = Array.isArray(T.tpl) ? T.tpl : [];
  T.blocks = T.blocks.filter(b => b && TND_TYPES[b.type]).map(b => Object.assign({ id: TND_id(), on: true, label: '' }, JSON.parse(JSON.stringify(TND_BASE[b.type])), b));
  const seen = new Set(); T.blocks.forEach(b => { if (seen.has(b.id)) b.id = TND_id(); seen.add(b.id); });
  return T;
}
// Plantillas para nuevos bloques (contenido de muestra para reemplazar)
const TND_TPL = [
  { type: 'pres', ic: '🏆', desc: 'Auspiciador principal en tarjeta que gira', b: { lead: 'ESTE PARTIDO ES PRESENTADO POR', logo: '', icon: '⭐', name: 'NOMBRE DEL\nAUSPICIADOR', slogan: 'TU LEMA AQUÍ', info: '📍 Dirección · rubro o productos', col: '#0E4F22', icol: '#F9DF19', card: '#FFFFFF' } },
  { type: 'avA', ic: '🖼️', desc: 'Producto, oferta con precio y contacto', b: { brand: 'NOMBRE DEL NEGOCIO', img: '', icon: '🛍️', head: 'TÍTULO DE\nLA OFERTA', desc: 'Descripción del producto o servicio', pTop: 'SOLO', price: '$0.000', pBot: 'HOY', phone: '📲 +56 9 0000 0000', addr: '📍 Dirección del local', circ: '#F0A23A', tag: '#E53935', bar: '#F9DF19' } },
  { type: 'avB', ic: '📐', desc: 'Marco en L: se sigue viendo la cancha', b: { logo: '', icon: '🏪', name: 'NOMBRE DEL\nNEGOCIO', slogan: 'TU LEMA', offers: 'OFERTA 1 | -10%\nOFERTA 2 | 2x1\nOFERTA 3 | GRATIS | detalle', ticker: 'PRODUCTO 1 · PRODUCTO 2 · PRODUCTO 3 · HORARIO DE ATENCIÓN', contact: '📲 +56 9 0000 0000 · 📍 Dirección', col: '#123F8A', col2: '#0B2557' } },
  { type: 'avC', ic: '🧱', desc: 'Logos de todos los auspiciadores', b: { small: 'GRACIAS A', title: 'AUSPICIAN ESTA TRANSMISIÓN', items: [{ img: '', icon: '⭐', name: 'AUSPICIADOR 1', cat: 'RUBRO' }, { img: '', icon: '⭐', name: 'AUSPICIADOR 2', cat: 'RUBRO' }, { img: '', icon: '⭐', name: 'AUSPICIADOR 3', cat: 'RUBRO' }] } }
];
const TND_OTHER = ['open', 'res', 'promo', 'tor', 'close'];
// Videos de la autopromoción (720p, sin audio): se reproducen uno tras otro, en bucle
const TND_VIDEOS = ['videos/promo1.mp4', 'videos/promo2.mp4'];
const TND_media = b => b.media || (b.img ? 'photo' : 'draw');
const TND_OIC = { open: '🎬', res: '📊', promo: '📣', tor: '📅', close: '⏱️' };
const TND_NOSTRIP = ['open', 'close', 'avA', 'avB', 'res'];

// ── Datos del partido (siempre del marcador global) ──
function TND_match(S, L) {
  const t = n => S['team' + n] || {}, logo = n => (typeof teamLogo === 'function' ? teamLogo(S, L || {}, n) : '') || '';
  const goals = n => (t(n).goals || []).filter(g => (g.name || '').trim() || (g.min || '').toString().trim()).map(g => `${g.min ? g.min + "' " : ''}${(g.name || '').trim()}`.trim());
  return [1, 2].map(n => ({ name: t(n).name || '', abbr: t(n).abbr || '', logo: logo(n), score: t(n).score ?? 0, yellow: t(n).yellow || 0, red: t(n).red || 0, goals: goals(n) }));
}
// Firma de lo que cada bloque toma del marcador (para redibujar solo si cambia)
function TND_sig(b, S, L) {
  if (!S) return '';
  const m = TND_match(S, L);
  if (b.type === 'res') return JSON.stringify(m);
  if (b.type === 'close') return m[0].logo + '|' + m[1].logo;
  if (b.type === 'open') return b.logo ? '' : (L && L.league) || '';
  if (b.type === 'promo') return TND_media(b) === 'draw' ? m.map(x => x.abbr + x.score).join('|') + (L && L.league ? 'L' : '') : '';
  return '';
}

// ── Dibujo de cada bloque ──
const TND_img = (src, cls = '') => src ? `<img class="${cls}" src="${TND_esc(src)}" alt="">` : '';
const TND_kf = new Set();
function TND_rotKF(n) {   // animación de rotación para n ofertas
  const k = 'tnrot' + n; if (TND_kf.has(k)) return k; TND_kf.add(k);
  const p = 100 / n, st = document.createElement('style');
  st.textContent = `@keyframes ${k} { 0% { opacity:0; transform:translateY(40px); } ${(p * .12).toFixed(2)}%,${(p * .9).toFixed(2)}% { opacity:1; transform:none; } ${p.toFixed(2)}%,100% { opacity:0; transform:translateY(-40px); } }`;
  document.head.appendChild(st); return k;
}
function TND_render(b, S, L) {
  const e = TND_esc, br = TND_br, img = TND_img, m = S ? TND_match(S, L) : [{}, {}];
  switch (b.type) {
    case 'open': return `<div class="bar b1" style="background:${b.c1}"></div><div class="bar b2" style="background:${b.c2}"></div>${img(b.logo || (L && L.league), 'logo')}
      <div class="ttl">${[...(b.title || '')].map((c, i) => `<span style="animation-delay:${.6 + i * .05}s">${c === ' ' ? '&nbsp;' : e(c)}</span>`).join('')}</div>
      <div class="sub">${e(b.sub)}</div><div class="shine"></div>`;
    case 'res': {
      const col = (x, k) => `<div class="col"><small>${e(b.gl)}</small>${x.goals.length ? x.goals.slice(0, 5).map(g => `<div class="gl">⚽ ${e(g)}</div>`).join('') + (x.goals.length > 5 ? `<div class="gl">+${x.goals.length - 5} más</div>` : '') : '<div class="gl none">Sin goles</div>'}
        <small>${e(b.cl)}</small><div class="crd"><span><i class="y"></i><b>${x.yellow}</b> ${x.yellow === 1 ? 'amarilla' : 'amarillas'}</span><span><i class="r"></i><b>${x.red}</b> ${x.red === 1 ? 'roja' : 'rojas'}</span></div></div>`;
      return `<div class="card"><div class="hd">${e(b.head)}</div>
        <div class="sc"><div class="tm">${img(m[0].logo)}<b>${e(m[0].name)}</b></div><div class="num"><i>${e(m[0].score)}</i><span> - </span><i>${e(m[1].score)}</i></div><div class="tm">${img(m[1].logo)}<b>${e(m[1].name)}</b></div></div>
        <div class="det">${col(m[0])}${col(m[1])}</div></div>`;
    }
    case 'pres': return `<div class="lead">${e(b.lead)}</div>
      <div class="spn" style="background:${b.card}"><div class="ico${b.logo ? ' img' : ''}" style="${b.logo ? '' : `background:linear-gradient(135deg,${b.icol},#00000088)`}">${b.logo ? img(b.logo) : e(b.icon)}</div><div class="nm" style="color:${b.col}">${br(b.name)}<small>${e(b.slogan)}</small></div></div>
      <div class="info">${e(b.info)}</div>`;
    case 'avA': return `<div class="pic" style="background:radial-gradient(circle at 40% 35%,#ffffff55,${b.circ} 70%)">${b.img ? img(b.img) : `<span>${e(b.icon)}</span>`}</div>
      <div class="brand">${e(b.brand)}</div><div class="h">${br(b.head)}</div><div class="d">${e(b.desc)}</div>
      ${b.price ? `<div class="tag" style="background:${b.tag}"><small>${e(b.pTop)}</small><b>${e(b.price)}</b><small>${e(b.pBot)}</small></div>` : ''}
      <div class="bot" style="background:${b.bar}"><span>${e(b.phone)}</span><span>${e(b.addr)}</span></div>`;
    case 'avB': {
      const of = TND_lines(b.offers).map(l => l.split('|').map(x => x.trim())), n = Math.max(1, of.length), k = TND_rotKF(n);
      const parts = (b.ticker || '').split('·').map(x => x.trim()).filter(Boolean);
      return `<div class="lft" style="background:linear-gradient(180deg,${b.col},${b.col2})"><div class="ico">${b.logo ? img(b.logo) : e(b.icon)}</div><div class="nm">${br(b.name)}<small>${e(b.slogan)}</small></div>
        <div class="rot">${of.map((o, i) => `<div style="animation:${k} ${n * 3}s ${i * 3}s infinite">${e(o[0] || '')}<b>${e(o[1] || '')}</b>${e(o[2] || '')}</div>`).join('')}</div></div>
        <div class="btm" style="background:linear-gradient(180deg,${b.col2},#00000099)"><div class="tk" style="animation-duration:${Math.max(12, (b.ticker || '').length * .22)}s">${parts.map(e).join(' <span>★</span> ')}</div><div class="ph">${e(b.contact)}</div></div>
        <div class="live">● EN VIVO</div>`;
    }
    case 'avC': {
      const it = (b.items || []).slice(0, 9);
      return `<div class="lead"><small>${e(b.small)}</small>${e(b.title)}</div>
        <div class="grid${it.length > 6 ? ' small' : ''}" style="grid-template-columns:repeat(${Math.min(3, Math.max(1, it.length))},1fr)">${it.map((w, i) => `<div class="lg" style="animation-delay:${.3 + i * .15}s, ${1.2 + i * .2}s">${w.img ? img(w.img) : `<span>${e(w.icon)}</span>`}<b>${e(w.name)}</b><small>${e(w.cat)}</small></div>`).join('')}</div>`;
    }
    case 'promo': return `<div class="q">${e(b.q1)} <em>${e(b.q2)}</em></div>
      <ul>${TND_lines(b.items).map((l, i) => `<li style="animation-delay:${.8 + i * .2}s">${e(l)}</li>`).join('')}</ul>
      ${TND_media(b) === 'video' ? `<div class="mock vid"><video muted playsinline preload="auto"></video><video muted playsinline preload="auto"></video><div class="rec">● EN VIVO</div></div>`
        : TND_media(b) === 'photo' && b.img ? `<div class="mock photo">${img(b.img)}</div>` : `<div class="mock"><div class="pitch"></div><div class="mb"><i class="y">${L && L.league ? `<img src="${e(L.league)}" alt="" style="height:30px">` : 'LIGA'}</i><i>${e(m[0].abbr)}</i><i class="y">${e(m[0].score)} - ${e(m[1].score)}</i><i>${e(m[1].abbr)}</i><i class="d">45:00</i></div><div class="rec">● EN VIVO</div><div class="pl">⚽</div></div>`}
      <div class="ct">${b.ig ? `<div><span style="background:linear-gradient(45deg,#f9a03f,#d62976,#962fbf)">◎</span>${e(b.ig)}</div>` : ''}${b.wa ? `<div><span style="background:#25D366">✆</span>${e(b.wa)}</div>` : ''}</div>`;
    case 'tor': return `<div class="lead"><small>${e(b.small)}</small>${e(b.title)}</div>
      <div class="fxs">${(b.items || []).slice(0, 4).map((f, i) => `<div class="fx" style="animation-delay:${.3 + i * .2}s"><div class="dt">${e(f.date)}<small>${e(f.time)}</small></div><div class="t">${e(f.home)}</div><div class="vs">VS</div><div class="t r">${e(f.away)}</div></div>`).join('')}</div>
      <div class="msg">${e(b.msg)}</div>`;
    case 'close': return `${img(m[0].logo, 'lg l1')}${img(m[1].logo, 'lg l2')}
      <div class="ring"><svg viewBox="0 0 420 420"><circle cx="210" cy="210" r="190" fill="rgba(4,22,10,.85)" stroke="rgba(255,255,255,.15)" stroke-width="20"/><circle class="arc" cx="210" cy="210" r="190" fill="none" stroke="var(--acc)" stroke-width="20" stroke-linecap="round" stroke-dasharray="1193.8" stroke-dashoffset="0"/></svg><div class="n">${Math.max(1, +b.secs || 10)}</div></div>
      <div class="ttl"><small>${e(b.small)}</small>${e(b.title)}</div>`;
  }
  return '';
}
// Franja inferior: escudos y nombres completos con el marcador del momento
function TND_strip(T, S, L) {
  const m = TND_match(S, L);
  return `<div class="t">${TND_esc(T.g.stripT)}</div><div class="s">${TND_img(m[0].logo)}${TND_esc(m[0].name)} <b>${TND_esc(m[0].score)} – ${TND_esc(m[1].score)}</b> ${TND_esc(m[1].name)}${TND_img(m[1].logo)}</div>`;
}

// Textos largos: se achican solos hasta caber (mide el texto real, sin afectar las animaciones)
const TND_FIT = { open: [['.ttl', 1780], ['.sub', 1780]], res: [['.hd', 1260], ['.num', 470], ['.tm b', 400], ['.gl', 560], ['.crd', 560]], pres: [['.lead', 1800], ['.spn .nm', 560], ['.spn .nm small', 560], ['.info', 1800]],
  avA: [['.brand', 900], ['.h', 920], ['.d', 900], ['.tag b', 280], ['.bot span', 820]], avB: [['.lft .nm', 390], ['.lft .nm small', 390], ['.rot div', 360], ['.btm .ph', 1400]],
  avC: [['.lead', 1700], ['.lg b', 400], ['.lg small', 400]], promo: [['.q', 1000, 330], ['li', 960], ['.ct div', 560]], tor: [['.lead', 1700], ['.fx .t', 500], ['.fx .dt', 220], ['.msg', 1800]], close: [['.ttl', 1800]], strip: [['.s', 1100]] };
function TND_fit(e, ty) {
  ty = ty || (e.className.match(/k-(\w+)/) || [])[1]; if (!TND_FIT[ty]) return;
  for (const [sel, max, maxH] of TND_FIT[ty]) e.querySelectorAll(sel).forEach(x => {
    if (maxH) {   // texto que se corta en varias líneas: se achica solo si pasa del alto disponible
      x.style.fontSize = ''; let fs = parseFloat(getComputedStyle(x).fontSize); const min = fs * .4;
      while (x.offsetHeight > maxH && fs > min) { fs *= .94; x.style.fontSize = fs + 'px'; }
      return;
    }
    x.style.fontSize = ''; x.style.whiteSpace = 'nowrap'; x.style.width = 'max-content';
    let fs = parseFloat(getComputedStyle(x).fontSize); const min = fs * .4;
    while (x.offsetWidth > max && fs > min) { fs *= .94; x.style.fontSize = fs + 'px'; }
    x.style.whiteSpace = ''; x.style.width = '';
  });
}

// ── Secuencia: qué bloque corresponde en un instante (igual en todos los equipos conectados) ──
// ctl = S.tanda = { on, mode:'manual'|'auto', cur:<id de bloque>, at:<ms inicio> }
// la cortina de salida dura exactamente sus segundos de cuenta regresiva; el resto, su duración
const TND_secs = b => b.type === 'close' ? Math.max(1, Math.round(+b.secs || 10)) : Math.max(2, Math.round(+b.dur || 8));
const TND_segDur = b => TND_secs(b) * 1000;
function TND_plan(T, c, now) {
  if (!T || !c || !c.on || !T.blocks.length) return { idx: -1 };
  const B = T.blocks;
  let i = B.findIndex(b => b.id === c.cur); if (i < 0) i = Math.max(0, B.findIndex(b => b.on));
  let start = c.at || now, t = now - start;
  if (c.mode !== 'auto') {
    const b = B[i];
    if (b.type === 'close' && T.g.endOff && t > TND_segDur(b)) return { idx: -1, ended: true };
    return { idx: i, start, key: b.id + '@' + start };
  }
  // duración total de la secuencia que arrancó en el bloque elegido
  let total = 0; for (let k = i, first = true; k < B.length; k++) if (first || B[k].on) { total += TND_segDur(B[k]); first = false; }
  const t0 = t;
  for (let guard = 0; guard < 500; guard++) {
    const b = B[i], d = TND_segDur(b);
    if (t < d) return { idx: i, start, key: b.id + '@' + start, prog: t / d, elapsed: t0, total };
    let j = i + 1; while (j < B.length && !B[j].on) j++;
    if (j >= B.length) return T.g.endOff ? { idx: -1, ended: true } : { idx: i, start, key: b.id + '@' + start, prog: 1, elapsed: total, total };
    t -= d; start += d; i = j;
  }
  return { idx: -1, ended: true };
}

// ── Tiempo total y reparto automático ──
const TND_fmt = sec => { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };
const TND_parseTime = v => { v = String(v || '').trim(); const m = v.match(/^(\d+)\s*[:.]\s*(\d{1,2})$/); if (m) return +m[1] * 60 + +m[2]; const n = parseFloat(v.replace(',', '.')); return isFinite(n) ? Math.round(n) : NaN; };
// Suma de los bloques incluidos (☑): bloques + cortina de salida por separado
function TND_total(T) {
  let blocks = 0, close = 0, n = 0;
  (T.blocks || []).forEach(b => { if (!b.on) return; n++; if (b.type === 'close') close += TND_secs(b); else blocks += TND_secs(b); });
  return { blocks, close, total: blocks + close, n };
}
// Más tiempo para autopromoción, presentado por y muro de auspiciadores
const TND_PRIO = { promo: 1.6, pres: 1.6, avC: 1.6 };
// Mínimo por tipo para que la animación de cada bloque alcance a verse completa
const TND_MIN = { open: 5, res: 6, pres: 6, avA: 7, avB: 9, avC: 7, promo: 7, tor: 6 };
const TND_weight = b => TND_BASE[b.type].dur * (TND_PRIO[b.type] || 1);
// Reparte "total" segundos entre los bloques incluidos (sin la cortina de salida y sin los que tienen candado 🔒).
// Proporcional a un peso fijo por tipo (no se acumula al repetir), respeta mínimos y suma exacto.
// Devuelve { ok, durs: {id: seg}, min, msg }
function TND_distribute(T, total) {
  total = Math.round(+total);
  const inc = T.blocks.filter(b => b.on && b.type !== 'close');
  const locked = inc.filter(b => b.lock), free = inc.filter(b => !b.lock);
  const fixed = locked.reduce((a, b) => a + TND_secs(b), 0);
  const minFree = free.reduce((a, b) => a + (TND_MIN[b.type] || 5), 0);
  if (!free.length) return { ok: false, msg: 'No hay bloques para repartir: todos los incluidos tienen candado 🔒 o no hay bloques marcados ☑.' };
  if (!(total > 0)) return { ok: false, msg: 'Escribe un tiempo válido (por ejemplo 2:00).' };
  if (fixed + minFree > total) return { ok: false, min: fixed + minFree, msg: `El tiempo no alcanza: con estos bloques el mínimo es ${TND_fmt(fixed + minFree)} (para que cada animación se vea completa).` };
  let avail = total - fixed, pool = free.slice(), out = {};
  // mínimos: el bloque que quedaría bajo su mínimo se fija en el mínimo y se vuelve a repartir el resto
  for (let guard = 0; guard < 50; guard++) {
    const W = pool.reduce((a, b) => a + TND_weight(b), 0);
    const low = pool.filter(b => avail * TND_weight(b) / W < (TND_MIN[b.type] || 5));
    if (!low.length) { pool.forEach(b => out[b.id] = avail * TND_weight(b) / W); break; }
    low.forEach(b => { out[b.id] = TND_MIN[b.type] || 5; avail -= out[b.id]; }); pool = pool.filter(b => !low.includes(b));
    if (!pool.length) break;
  }
  // segundos enteros con suma exacta: la diferencia va a los de mayor fracción (prioridad a los destacados)
  const ids = Object.keys(out), floor = {}; let sum = 0;
  ids.forEach(id => { floor[id] = Math.floor(out[id] + 1e-9); sum += floor[id]; });
  let rest = total - fixed - sum;
  const byId = Object.fromEntries(T.blocks.map(b => [b.id, b]));
  ids.sort((a, b) => (out[b] - floor[b]) - (out[a] - floor[a]) || (TND_PRIO[byId[b].type] || 1) - (TND_PRIO[byId[a].type] || 1));
  for (let k = 0; rest > 0; k = (k + 1) % ids.length) { floor[ids[k]]++; rest--; }
  return { ok: true, durs: floor };
}

// Reproduce los videos de la pantalla inclinada en secuencia y bucle (dos reproductores alternados: sin cortes negros)
function TND_vid(e, play) {
  const box = e && e.querySelector('.mock.vid'); if (!box) return;
  const vs = box.querySelectorAll('video'), list = TND_VIDEOS;
  if (!play) { vs.forEach(v => v.pause()); return; }
  if (!box._init) {
    box._init = true; box._k = 0;
    vs[0].src = list[0]; vs[1].src = list[1 % list.length]; vs[0].classList.add('show');
    vs.forEach((v, j) => v.addEventListener('ended', () => {
      const nxt = vs[1 - j]; box._k = (box._k + 1) % list.length;
      nxt.currentTime = 0; nxt.play().catch(() => {}); nxt.classList.add('show'); v.classList.remove('show');
      setTimeout(() => { v.src = list[(box._k + 1) % list.length]; v.load(); }, 400);   // deja listo el siguiente
    }));
  }
  const cur = box.querySelector('video.show') || vs[0]; cur.play().catch(() => {});
}
