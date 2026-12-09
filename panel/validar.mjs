// Reglas de lo que el sitio acepta en contenido.js. Las usan el panel en esta PC (servidor.mjs), el panel en internet
// (index.html, en el navegador) y GitHub antes de armar el sitio (validar-contenido.mjs).
//   existe('img/…'): si esa foto está en el sitio · especies(): Set con los nombres científicos de data.js
export const especiesDe = t => new Set(JSON.parse(t.slice(t.indexOf('window.SPECIES=') + 15).split('window.TAMS=')[0].trim().replace(/;$/, '')).map(e => e[0]));
export const contenidoDe = t => JSON.parse(t.slice(t.lastIndexOf('window.CONTENIDO=') + 17).trim().replace(/;$/, '')); // el último: el comentario de arriba también lo nombra
export function crearValidador({ existe, especies }) {
// Solo se acepta lo que el sitio sabe leer: claves con forma de data-ed, textos sin código y fotos de img/.
const CLAVE = /^[a-z]+\.[tf]\d+$/, MALO = /<\s*(script|style|iframe|object|embed|link|meta|form)\b|\son\w+\s*=|javascript:/i;
const TXT = (v, max) => typeof v === 'string' && v.trim() && v.length <= max && !/[<>]/.test(v);
const URLOK = v => typeof v === 'string' && v.length <= 300 && /^https:\/\/[^\s"'<>\\]+$/.test(v);
const HORA = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const DATOS = { wa_ventas: v => /^\d{8,15}$/.test(v), wa_comex: v => /^\d{8,15}$/.test(v), tel: v => TXT(v, 40), mail: v => TXT(v, 80) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  dir: v => TXT(v, 80), loc: v => TXT(v, 80), hor1: v => TXT(v, 60), hor2: v => TXT(v, 60), hor1_en: v => TXT(v, 60), hor2_en: v => TXT(v, 60),
  abre_sem: HORA, cierra_sem: HORA, abre_sab: HORA, cierra_sab: HORA, mapa: URLOK, instagram: URLOK, facebook: URLOK, linkedin: URLOK, ig_historias: URLOK };
const PAGINAS = new Set(['inicio', 'ejemplares', 'empresa', 'contacto', 'blog', 'clientes', 'min', 'pro', 'ofi', 'exp']);
const FOTO = v => typeof v === 'string' && /^img\/[\w.\-]+\.webp$/i.test(v) && !v.includes('..') && existe(v);
// especies: solo las que existen en data.js (las da especies()); de la ficha, solo los datos que el sitio sabe mostrar. Un texto vacío borra el dato.
const CORTO = (v, max) => typeof v === 'string' && v.length <= max && !/[<>]/.test(v);
const FICHA = { d: 400, dl: 4000, fm: 40, fc: 120, cr: 40, fo: 40, ex: 80, ri: 40, he: 40, tm: 30, z: 10, ra: 300, fe: 120, fv: 120, co: 120, es: 80, su: 300, ps: 40, hs: 80, ph: 60, ca: 40, sa: 40, to: 400, ve: 300, cl: 300 };
const FICHA_EN = ['d', 'dl', 'fc', 'su', 'to', 'ra', 've'];
const RANGO = v => v === null || (Array.isArray(v) && v.length === 2 && v.every(n => typeof n === 'number' && n > 0 && n <= 150) && v[0] <= v[1]);
const FOTO_E = v => typeof v === 'string' && /^img\/(especies\/)?[\w.\-]+\.(webp|jpg|jpeg|png)$/i.test(v) && !v.includes('..') && existe(v);
function validarEspecie(n, v) {
  const mal = () => { throw new Error('Dato no válido en la especie ' + n); };
  if (!v || typeof v !== 'object') mal();
  const o = {};
  if (v.q != null) { if (v.q !== true) mal(); o.q = true; }  // quitada del sitio
  if (v.rev != null) { if (typeof v.rev !== 'string' || !/^20\d\d-[01]\d-[0-3]\d$/.test(v.rev)) mal(); o.rev = v.rev; }  // fecha en que la revisó el equipo técnico
  if (v.com != null) { if (!CORTO(v.com, 80)) mal(); o.com = v.com; }
  if (v.f != null) {
    const f = {};
    for (const [k, x] of Object.entries(v.f)) {
      if (k === 'h' || k === 'cp') { if (!RANGO(x)) mal(); f[k] = x; }
      else if (k === 'us') { if (!Array.isArray(x) || x.length > 20 || !x.every(u => TXT(u, 60))) mal(); f.us = x; }
      else if (Object.hasOwn(FICHA, k)) { if (!CORTO(x, FICHA[k])) mal(); f[k] = x; }
      else mal();
    }
    if (Object.keys(f).length) o.f = f;
  }
  if (v.en != null) {
    const en = {};
    for (const [k, x] of Object.entries(v.en)) { if (!FICHA_EN.includes(k) || !CORTO(x, FICHA[k])) mal(); en[k] = x; }
    if (Object.keys(en).length) o.en = en;
  }
  if (v.p != null) {
    const g = v.p.g;
    if (!Array.isArray(g) || g.length > 8 || !g.every(FOTO_E)) throw new Error('Falta una foto de la especie ' + n);
    const p = { g };
    if (g.length) {
      if (!FOTO_E(v.p.t)) throw new Error('Falta la foto chica de la especie ' + n);
      p.t = v.p.t;
      if (v.p.o != null) { if (typeof v.p.o !== 'string' || !/^\d{1,3}% \d{1,3}%$/.test(v.p.o)) mal(); p.o = v.p.o; }
    }
    o.p = p;
  }
  return o;
}
// blog: el cuerpo de una nota es HTML, pero solo con las etiquetas que el sitio usa en las notas y enlaces comunes
// fotos dentro del texto: <figure class="bl-foto"> con <img src="img/…" alt="…"> y <figcaption>; sin img es un lugar para una foto que falta (data-pide dice cuál)
const ETQ = /^<\/(p|h2|h3|ul|ol|li|b|strong|i|em|a|table|thead|tbody|tr|th|td|div|figure|figcaption)>$|^<(p|h2|h3|ul|ol|li|b|strong|i|em|br|a|table|thead|tbody|tr|th|td|div|figure|figcaption|img)((?:\s+(?:class="(?:bl-note|bl-hint|bl-tbl|bl-clave|bl-fuentes|bl-foto|g)"|data-pide="[^"<>]{1,500}"|alt="[^"<>]{0,300}"|src="img\/(?:especies\/)?[\w.\-]+\.(?:webp|jpg|jpeg|png)"|colspan="\d{1,2}"|rowspan="\d{1,2}"|target="_blank"|rel="[a-z ]*"|href="(?:https:\/\/|http:\/\/|mailto:|tel:|#\/)[^"<>\s]*"))*)\s*\/?>$/;
const CUERPO = v => typeof v === 'string' && v.length <= 80000 && (v.match(/<[^>]*>/g) || []).every(t => ETQ.test(t)) && !/[<>]/.test(v.replace(/<[^>]*>/g, ''));
function validarNota(n, usadas) {
  const mal = t => { throw new Error('Nota del blog: ' + t); };
  if (!n || typeof n !== 'object') mal('formato no válido');
  if (typeof n.sl !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n.sl) || n.sl.length > 80) mal('dirección no válida');
  if (usadas.has(n.sl)) mal('hay dos notas con la misma dirección (' + n.sl + ')');
  usadas.add(n.sl);
  if (!['noticias', 'guias', 'tutoriales'].includes(n.c)) mal('falta el tipo en ' + n.sl);
  const o = { sl: n.sl, c: n.c };
  if (n.f != null) { if (typeof n.f !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(n.f)) mal('fecha no válida en ' + n.sl); o.f = n.f; }
  for (const k of ['k', 'ke', 'kp']) if (n[k] != null) { if (!TXT(n[k], 30)) mal('palabra de portada no válida en ' + n.sl); o[k] = n[k]; }
  if (n.img != null) { if (!FOTO_E(n.img)) mal('falta la foto de portada de ' + n.sl); o.img = n.img; }
  if (!o.img && !o.k) mal('a ' + n.sl + ' le falta la foto o la palabra de portada');
  if (n.act != null) { if (typeof n.act !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(n.act)) mal('fecha de actualización no válida en ' + n.sl); o.act = n.act; }
  if (n.esp != null) { if (!Array.isArray(n.esp) || n.esp.length > 12 || !n.esp.every(x => typeof x === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(x) && x.length <= 80)) mal('lista de especies no válida en ' + n.sl); if (n.esp.length) o.esp = n.esp; }
  if (n.borrador) o.borrador = true;
  if (n.falta != null) { if (!Array.isArray(n.falta) || n.falta.length > 40 || !n.falta.every(x => TXT(x, 300))) mal('lista de pendientes no válida en ' + n.sl); if (n.falta.length) o.falta = n.falta; }
  for (const l of ['es', 'en', 'pt']) if (n[l] != null) {
    const t = n[l];
    if (!t || typeof t !== 'object' || !(l === 'es' ? TXT(t.t, 200) : CORTO(t.t, 200)) || !CORTO(t.x, 400) || !CUERPO(t.b)) mal('el texto de ' + n.sl + ' tiene algo que el sitio no admite');
    if (l === 'es' && !o.borrador && (!t.x.trim() || !t.b.trim())) mal('a ' + n.sl + ' le falta el resumen o el texto; dejala como borrador hasta completarla');
    if (!(t.b.match(/src="[^"]*"/g) || []).every(m => FOTO_E(m.slice(5, -1)))) mal('una foto del texto de ' + n.sl + ' no está en el sitio');
    o[l] = { t: t.t, x: t.x, b: t.b };
  }
  if (!o.es) mal('a ' + n.sl + ' le falta el texto en español');
  return o;
}
function validar(c) {
  const out = { textos: {}, fotos: {} };
  if (c && c.blog != null) {
    if (!Array.isArray(c.blog) || c.blog.length > 500) throw new Error('Blog no válido');
    const usadas = new Set();
    out.blog = c.blog.map(n => validarNota(n, usadas));
  }
  if (c && c.especies != null) {
    const nombres = especies(), e = {};
    for (const [n, v] of Object.entries(c.especies)) {
      if (!nombres.has(n)) throw new Error('Esa especie no está en el catálogo: ' + n);
      const o = validarEspecie(n, v);
      if (Object.keys(o).length) e[n] = o;
    }
    if (Object.keys(e).length) out.especies = e;
  }
  if (c && c.cats != null) {
    const cs = {};
    for (const [k, v] of Object.entries(c.cats)) {
      if (!/^[0-7]$/.test(k) || !v || typeof v !== 'object') throw new Error('Categoría no válida');
      const o = {};
      for (const l of ['es', 'en']) if (v[l] != null) {
        if (!Array.isArray(v[l]) || v[l].length !== 2 || !TXT(v[l][0], 120) || !TXT(v[l][1], 800)) throw new Error('Texto de categoría no válido');
        o[l] = [v[l][0], v[l][1]];
      }
      if (Object.keys(o).length) cs[k] = o;
    }
    if (Object.keys(cs).length) out.cats = cs;
  }
  if (c && c.datos != null) {
    const d = {};
    for (const [k, v] of Object.entries(c.datos)) {
      if (!Object.hasOwn(DATOS, k) || typeof v !== 'string' || !DATOS[k](v)) throw new Error('Dato no válido: ' + k);
      d[k] = v;
    }
    if (Object.keys(d).length) out.datos = d;
  }
  if (c && c.seo != null) {
    const s = {};
    for (const [k, v] of Object.entries(c.seo)) {
      if (!PAGINAS.has(k) || !v || typeof v !== 'object') throw new Error('Texto de Google no válido: ' + k);
      const o = {};
      for (const l of ['es', 'en']) if (v[l] != null) {
        if (!Array.isArray(v[l]) || v[l].length !== 2 || !TXT(v[l][0], 200) || !TXT(v[l][1], 400)) throw new Error('Texto de Google no válido: ' + k);
        o[l] = [v[l][0], v[l][1]];
      }
      if (Object.keys(o).length) s[k] = o;
    }
    if (Object.keys(s).length) out.seo = s;
  }
  if (c && c.equipo != null) {
    if (!Array.isArray(c.equipo) || c.equipo.length > 40) throw new Error('Equipo no válido');
    out.equipo = c.equipo.map(p => {
      if (!p || !FOTO(p.f) || !TXT(p.n, 60) || !TXT(p.c, 60) || (p.c_en != null && !TXT(p.c_en, 60))) throw new Error('Falta un dato de una persona del equipo');
      return { f: p.f, n: p.n, c: p.c, ...(p.c_en != null ? { c_en: p.c_en } : {}) };
    });
  }
  if (c && c.historias != null) {
    if (!Array.isArray(c.historias) || c.historias.length > 300) throw new Error('Historias no válidas');
    out.historias = c.historias.map(h => {
      if (!h || !FOTO(h.f) || !FOTO(h.f.replace(/\.webp$/i, '-grande.webp')) || !TXT(h.alt, 200)) throw new Error('Historia no válida');
      return { f: h.f, alt: h.alt };
    });
  }
  if (!c || typeof c !== 'object') throw new Error('Formato no válido');
  for (const [k, v] of Object.entries(c.textos || {})) {
    if (!CLAVE.test(k) || !v || typeof v !== 'object') throw new Error('Texto no válido: ' + k);
    const o = {};
    for (const l of ['es', 'en']) if (v[l] != null) {
      if (typeof v[l] !== 'string' || v[l].length > 6000 || MALO.test(v[l])) throw new Error('Texto no permitido en ' + k);
      o[l] = v[l];
    }
    if (o.es != null) out.textos[k] = o;
  }
  for (const [k, v] of Object.entries(c.fotos || {})) {
    if (!CLAVE.test(k) || !v || typeof v !== 'object') throw new Error('Foto no válida: ' + k);
    const o = {};
    if (v.src != null) {
      if (typeof v.src !== 'string' || !/^img\/[\w.\-/]+\.(webp|jpg|jpeg|png|svg)$/i.test(v.src) || v.src.includes('..') || !existe(v.src)) throw new Error('La foto no existe: ' + v.src);
      o.src = v.src;
    }
    for (const a of ['alt', 'alt_en']) if (v[a] != null) {
      if (typeof v[a] !== 'string' || v[a].length > 300 || /[<>]/.test(v[a])) throw new Error('Descripción no permitida en ' + k);
      o[a] = v[a];
    }
    if (Object.keys(o).length) out.fotos[k] = o;
  }
  return out;
}
  return validar;
}
