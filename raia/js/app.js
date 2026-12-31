(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ALL = window.PRODUCTS, SHOP = window.SHOP, CATS = ['all', 'fringe', 'winter', 'summer', 'jalabiya', 'clothes'];
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('raia.' + k)); return v ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('raia.' + k, JSON.stringify(v)); } catch {} } };
const P = id => ALL.find(p => p.id === id), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const list = k => { const v = store.get(k, []); return Array.isArray(v) ? v : []; };
const S = {
  lang: store.get('lang', (navigator.language || '').startsWith('ar') ? 'ar' : 'en'),
  bag: list('bag').filter(b => b && P(b.id) && !P(b.id).sold && b.q > 0).map(b => ({ id: b.id, s: b.s ?? b.size ?? null, c: b.c ?? null, u: b.u ?? null, q: Math.min(9, b.q | 0) || 1 })),
  wish: list('wish').filter(P), recent: list('recent').filter(P),
  f: { cat: 'all', sort: 0, size: '', stock: false }, pick: {}, now: null, pay: 'card', form: { name: '', phone: '', city: '', addr: '', note: '' }, err: {}
};
if (!WORDS[S.lang]) S.lang = 'en';
const t = k => WORDS[S.lang][k], nm = p => esc(p.name[S.lang]), num = n => n.toLocaleString('en-US'), cur = n => t('cur')(num(n)), money = n => `<bdi class="money">${cur(n)}</bdi>`;
const inSizes = p => p.sizes.filter(s => !(p.out || []).includes(s)), szName = s => s === 'Free size' ? t('free') : s;
const sallaUrl = p => `${SHOP.salla}/x/p${p.salla}`, wa = m => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(m)}`;
const I = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', heart: '<path d="M12 20S4 15.2 4 9.4C4 6.8 6 5 8.2 5c1.7 0 3 .9 3.8 2.3C12.800 5.900 14.100 5 15.800 5 18 5 20 6.800 20 9.400 20 15.200 12 20 12 20Z"/>',
  home: '<path d="M4 11.500 12 5l8 6.500V20h-5.500v-5h-5v5H4z"/>', bag: '<path d="M5.500 8.500h13l1 11.500h-15z"/><path d="M9 11V7a3 3 0 0 1 6 0v4"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', plus: '<path d="M12 5.500v13M5.500 12h13"/>', minus: '<path d="M5.500 12h13"/>',
  share: '<path d="M12 15V4m0 0L8 8m4-4 4 4M5 13v6h14v-6"/>', out: '<path d="M9 5h10v10M19 5 6 18"/>', wa: '<path d="M4.500 19.500l1.200-4.200A8 8 0 1 1 8.700 18.300z"/><path d="M9 9.200c0 3 2.800 5.800 5.800 5.800l1.200-1.500-2.200-1.200-1 .9c-1-.5-1.600-1.100-2-2l.9-1L10.500 8z"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const logo = () => `<img src="img/logo.webp" alt="RAIA" width="5677" height="1952">`;

/* ---------- products ---------- */
const pic = (f, alt, sizes, lazy = true) => `<img src="img/s/${f}.webp" srcset="img/s/${f}.webp 640w, img/l/${f}.webp ${/-(back|close|detail)/.test(f) ? 960 : 1280}w" sizes="${sizes}" width="640" height="1060" alt="${alt}" ${lazy ? 'loading="lazy"' : ''} decoding="async">`;
const heart = p => { const on = S.wish.includes(p.id); return `<button class="ib heart" data-wish="${p.id}" aria-pressed="${on}" aria-label="${t(on ? 'saved' : 'save')}: ${nm(p)}">${ic('heart')}</button>`; };
const state = p => { const n = inSizes(p); return p.sold ? `<small>${t('sold')}</small>` : p.sizes.length > 1 && n.length === 1 ? `<small>${t('left')(`<bdi>${n[0]}</bdi>`)}</small>` : ''; };
const tile = (p, i = 9, f = p.photos[0]) => `<li class="tile"><a class="im" href="#look-${p.id}" tabindex="-1" aria-hidden="true">${pic(f, '', '(max-width:699px) 50vw, (max-width:1099px) 34vw, 25vw', i > 3)}</a>${heart(p)}${p.sold ? '' : `<button class="ib qb" data-quick="${p.id}" aria-label="${t('quick')}: ${nm(p)}">${ic('plus')}</button>`}
<a class="cap" href="#look-${p.id}"><b>${nm(p)}</b><span>${money(p.price)}</span>${state(p)}</a></li>`;
const grid = ps => `<ul class="grid">${ps.map((p, i) => tile(p, i)).join('')}</ul>`;

const found = () => { const f = S.f, plain = f.cat === 'all' && !f.size && !f.stock && !f.sort; let r = ALL.filter(p => (f.cat === 'all' ? !(plain && p.feature) : f.cat === 'fringe' ? p.fringe : p.cat === f.cat) && (!f.size || (!p.sold && inSizes(p).includes(f.size))) && (!f.stock || !p.sold)); if (f.sort) r.sort((a, b) => (a.price - b.price) * (f.sort == 1 ? 1 : -1)); else r.sort((a, b) => !!a.sold - !!b.sold); return r; };
const sizesAll = ['52', '54', '56', '58', '60', 'S', 'M', 'L', 'XL', 'Free size'];
const results = () => { const r = found(); return r.length ? grid(r) : `<div class="none"><p>${t('none')}</p><button class="btn line" data-clear>${t('clear')}</button></div>`; };
const hero = () => `<section class="hero"><picture><source media="(max-width:799px)" srcset="img/hero-m.webp" width="1280" height="1640"><img src="img/hero.webp" alt="${nm(P('sukkari'))}, ${nm(P('saaf'))}" width="2400" height="1272"></picture><div><h1>${t('fringeT')}</h1><button class="ul" data-cat="fringe">${t('see')}</button></div></section>
<section class="sec"><h2>${t('fringe')}</h2><ul class="grid">${ALL.filter(p => p.feature).map((p, i) => tile(p, i)).join('')}</ul><button class="ul" data-cat="fringe">${t('viewAll')}</button></section>
<h2 class="pt sm">${t('coll')}</h2>`;
const shop = () => `${S.f.cat === 'all' ? hero() : `<h1 class="pt">${t(S.f.cat)}</h1>`}<div class="tools"><label><span class="vh">${t('mySize')}</span><select data-f="size"><option value="">${t('anySize')}</option>${sizesAll.map(s => `<option value="${s}" ${S.f.size === s ? 'selected' : ''}>${szName(s)}</option>`).join('')}</select></label>
<label><span class="vh">${t('sort')}</span><select data-f="sort">${[0, 1, 2].map(i => `<option value="${i}" ${S.f.sort == i ? 'selected' : ''}>${t('s' + i)}</option>`).join('')}</select></label><label class="chk"><input type="checkbox" data-f="stock" ${S.f.stock ? 'checked' : ''}>${t('stock')}</label></div><section id="results" aria-live="polite">${results()}</section>${S.f.cat === 'all' ? '<img class="bags" src="img/bags.webp" alt="" width="2400" height="1000" loading="lazy">' : ''}`;

/* ---------- choosing a piece ---------- */
const pickOf = p => { const k = S.pick[p.id] ||= { q: 1 }; if (!p.sold) { const c = (p.colours || []).map((x, i) => x.out ? -1 : i).filter(i => i >= 0); if (c.length === 1) k.c = c[0]; if (p.cuts?.length === 1) k.u = p.cuts[0]; const z = inSizes(p); if (z.length === 1) k.s = z[0]; } return k; };
const form = (p, w) => {
  if (p.sold) return `<div class="buy"><a class="btn" target="_blank" rel="noopener" href="${esc(wa(`${t('m').back} ${p.name[S.lang]}`))}">${ic('wa')}${t('tell')}</a></div>`;
  const k = pickOf(p), n = `${w}-${p.id}`;
  const col = p.colours ? `<fieldset><legend>${t('colour')}<em>${k.c != null ? esc(p.colours[k.c][S.lang]) : ''}</em></legend><div class="sw">${p.colours.map((c, i) => `<label title="${esc(c[S.lang])}"><input type="radio" name="${n}c" data-pk="c" value="${i}" ${k.c === i ? 'checked' : ''} ${c.out ? 'disabled' : ''}><i style="background:${c.hex.length > 1 ? `linear-gradient(115deg,${c.hex.map((h, j) => `${h} ${j * 100 / c.hex.length}% ${(j + 1) * 100 / c.hex.length}%`).join(',')})` : c.hex[0]}"></i><span class="vh">${esc(c[S.lang])}${c.out ? `, ${t('sold')}` : ''}</span></label>`).join('')}</div><p class="er" data-er="c" hidden>${t('pick').c}</p></fieldset>` : '';
  const cut = p.cuts?.length > 1 ? `<fieldset><legend>${t('cut')}</legend><div class="sz wide">${p.cuts.map(i => `<label><input type="radio" name="${n}u" data-pk="u" value="${i}" ${k.u === i ? 'checked' : ''}><span>${CUTS[S.lang][i]}</span></label>`).join('')}</div><p class="er" data-er="u" hidden>${t('pick').u}</p></fieldset>` : '';
  const siz = p.sizes.length ? `<fieldset><legend>${t('size')}${p.sizes.length > 1 ? `<button type="button" class="lk" data-open="guide">${t('guide')}</button>` : ''}</legend><div class="sz">${p.sizes.map(s => { const o = (p.out || []).includes(s); return `<label><input type="radio" name="${n}s" data-pk="s" value="${s}" ${k.s === s ? 'checked' : ''} ${o ? 'disabled' : ''}><span>${szName(s)}${o ? `<span class="vh">, ${t('sold')}</span>` : ''}</span></label>`; }).join('')}</div><p class="er" data-er="s" hidden>${t('pick').s}</p></fieldset>` : '';
  return `<form class="buy" data-p="${p.id}">${col}${cut}${siz}<div class="go">${stepper(k.q, 'pq')}<button class="btn" data-add>${t('add')}</button><button class="btn line" data-now>${t('buy')}</button></div></form>`;
};
const stepper = (q, a, i = '') => `<div class="st" role="group" aria-label="${t('qty')}"><button type="button" data-${a}="-1" data-i="${i}" aria-label="${t('less')}" ${q < 2 && a === 'pq' ? 'disabled' : ''}>${ic('minus')}</button><output>${q}</output><button type="button" data-${a}="1" data-i="${i}" aria-label="${t('more')}" ${q > 8 ? 'disabled' : ''}>${ic('plus')}</button></div>`;
const chosen = el => { const f = el.closest('form'), p = P(f.dataset.p), k = pickOf(p); let bad = null; for (const [x, need] of [['c', p.colours], ['u', p.cuts?.length > 1], ['s', p.sizes.length]]) { const miss = need && k[x] == null, e = $(`[data-er="${x}"]`, f); if (e) e.hidden = !miss; if (miss) bad ||= e; } if (bad) { const i = $('input:not(:disabled)', bad.closest('fieldset')); i.focus({ preventScroll: true }); bad.closest('fieldset').scrollIntoView({ block: 'nearest' }); return null; } return { id: p.id, s: k.s ?? null, c: k.c ?? null, u: k.u ?? null, q: k.q }; };
const same = (a, b) => a.id === b.id && a.s === b.s && a.c === b.c && a.u === b.u;
const put = it => { const o = S.bag.find(b => same(b, it)); if (o) o.q = Math.min(9, o.q + it.q); else S.bag.push(it); keep(); };
const product = p => {
  S.recent = [p.id, ...S.recent.filter(x => x !== p.id)].slice(0, 9); store.set('recent', S.recent);
  const more = ALL.filter(x => x.id !== p.id && !x.sold).sort((a, b) => (b.cat === p.cat) - (a.cat === p.cat)).slice(0, 4), rec = S.recent.filter(x => x !== p.id).map(P).slice(0, 4);
  return `<article class="pd"><div class="ph" tabindex="0" aria-label="${t('photo')}">${p.photos.map((f, i) => `<button data-zoom="${p.id}" data-i="${i}" aria-label="${t('zoom')} ${i + 1}">${pic(f, `${nm(p)}, ${t('photo')} ${i + 1}`, '(max-width:899px) 80vw, 34vw', i > 1)}</button>`).join('')}</div>
<div class="in"><div class="hd"><h1>${nm(p)}</h1><button class="ib" data-share aria-label="${t('share')}">${ic('share')}</button></div><p class="pr">${money(p.price)}${p.sold ? `<small>${t('sold')}</small>` : ''}</p><p class="tx">${esc(p.text[S.lang])}</p>${form(p, 'p')}<button class="wl" data-wish="${p.id}" aria-pressed="${S.wish.includes(p.id)}">${ic('heart')}<span>${t(S.wish.includes(p.id) ? 'inWish' : 'toWish')}</span></button>
<div class="ac"><div class="pol"><details><summary>${t('del')}</summary><p>${t('delT')(SHOP.delivery)}</p></details><details><summary>${t('ret')}</summary><p>${t('retT')(SHOP.returnDays)}</p></details></div></div></div></article>
<h2 class="sh">${t('like')}</h2>${grid(more)}${rec.length > 1 ? `<h2 class="sh">${t('recent')}</h2>${grid(rec)}` : ''}`;
};
const quick = p => `<button class="ib x" data-close aria-label="${t('close')}">${ic('x')}</button><div class="qk"><img src="img/s/${p.photos[0]}.webp" alt="" width="640" height="1060"><div><h2>${nm(p)}</h2><p class="pr">${money(p.price)}</p>${form(p, 'q')}</div></div>`;

/* ---------- bag, wishlist ---------- */
const opts = b => { const p = P(b.id); return [b.s && szName(b.s), b.c != null && p.colours?.[b.c]?.[S.lang], b.u != null && p.cuts?.length && CUTS[S.lang][b.u]].filter(Boolean); };
const sum = a => a.reduce((n, b) => n + P(b.id).price * b.q, 0), count = () => S.bag.reduce((n, b) => n + b.q, 0);
const row = (b, i, edit) => { const p = P(b.id); return `<li><a class="th" href="#look-${p.id}" tabindex="-1" aria-hidden="true"><img src="img/s/${p.photos[0]}.webp" alt="" width="640" height="1060"></a><div><a href="#look-${p.id}"><b>${nm(p)}</b></a><span>${opts(b).map(x => `<bdi>${esc(x)}</bdi>`).join(' · ')}${edit ? '' : ` × ${b.q}`}</span>${edit ? stepper(b.q, 'bq', i) : ''}</div><div class="e">${money(p.price * b.q)}${edit ? `<button class="lk" data-del="${i}" aria-label="${t('remove')}: ${nm(p)}">${t('remove')}</button>` : ''}</div></li>`; };
const bagBox = () => { $('#bag').innerHTML = `<header><h2>${t('bag')}</h2><button class="ib" data-close aria-label="${t('close')}">${ic('x')}</button></header>${S.bag.length ? `<ul class="ln">${S.bag.map((b, i) => row(b, i, true)).join('')}</ul><footer>${SHOP.delivery == null ? '' : `<p class="tr"><span>${t('sub')}</span>${money(sum(S.bag))}</p><p class="tr"><span>${t('del')}</span>${money(SHOP.delivery)}</p>`}<p class="tt"><span>${t('total')}</span>${money(sum(S.bag) + (SHOP.delivery || 0))}</p><a class="btn" href="#checkout" data-full>${t('payN')(money(sum(S.bag) + (SHOP.delivery || 0)))}</a></footer>` : `<div class="none"><p>${t('bagE')}</p><button class="btn" data-close data-home>${t('shop')}</button></div>`}`; };
const wish = () => `<h1 class="pt">${t('wish')}</h1>${S.wish.length ? grid(S.wish.map(P)) : `<div class="none"><p>${t('wishE')}</p><a class="btn" href="#">${t('shop')}</a></div>`}`;

/* ---------- checkout ---------- */
const items = () => S.now ? [S.now] : S.bag, api = () => !!SHOP.payApi && S.payOk === true;
// card payment is used only once the server says Moyasar is set up; until then the Pay button goes to Salla
if (SHOP.payApi) fetch(SHOP.payApi, { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).then(j => { S.payOk = j.ready === true; if (S.payOk && location.hash.startsWith('#checkout')) redraw(); }).catch(() => {});
const fld = (k, type, ac, x = '') => `<label class="fi"><span>${t(k)}</span><input id="f-${k}" data-fld="${k}" type="${type}" autocomplete="${ac}" value="${esc(S.form[k])}" ${x} ${S.err[k] ? `aria-invalid="true" aria-describedby="e-${k}"` : ''}>${S.err[k] ? `<em id="e-${k}">${t('err')[k]}</em>` : ''}</label>`;
const message = () => { const m = t('m'), f = S.form; return [m.hi, '', ...items().map(b => `• ${P(b.id).name[S.lang]}${opts(b).length ? ` (${opts(b).join(', ')})` : ''} × ${b.q} = ${cur(P(b.id).price * b.q)} [${P(b.id).salla}]`), '', ...(SHOP.delivery == null ? [`${m.sub}: ${cur(sum(items()))}`] : [`${m.sub}: ${cur(sum(items()))}`, `${m.del}: ${cur(SHOP.delivery)}`, `${m.total}: ${cur(sum(items()) + SHOP.delivery)}`]), '', `${m.name}: ${f.name.trim()}`, `${m.phone}: ${f.phone.trim()}`, `${m.city}: ${f.city.trim()}`, `${m.addr}: ${f.addr.trim()}`, ...(f.note.trim() ? [`${m.note}: ${f.note.trim()}`] : [])].join('\n'); };
const checkout = () => {
  const it = items(); if (!it.length) return `<h1 class="pt">${t('co')}</h1><div class="none"><p>${t('bagE')}</p><a class="btn" href="#">${t('shop')}</a></div>`;
  const card = S.pay === 'card', tot = sum(it) + (SHOP.delivery || 0), salla = card && !api();
  return `<h1 class="pt">${t('co')}</h1><div class="co"><form id="of" novalidate><section class="pp"><h2>${t('pay')}</h2><div class="pm">
<label><input type="radio" name="pay" value="card" ${card ? 'checked' : ''}><span><b>${t('card')}</b><small>${api() ? t('cardS') : t('cardSalla')}</small></span></label>
<label><input type="radio" name="pay" value="wa" ${card ? '' : 'checked'}><span><b>${t('wa')}</b><small>${t('waS')}</small></span></label></div>
${salla && it.length === 1 ? `<a class="btn big" target="_blank" rel="noopener" href="${P(it[0].id).pay ? esc(P(it[0].id).pay) : sallaUrl(P(it[0].id))}">${t('payN')(money(tot))}${ic('out')}</a><p class="hi">${t('sallaHint')}</p>` : salla ? `<ul class="sp">${it.map(b => { const p = P(b.id); return `<li><span><b>${nm(p)}</b> <small>${opts(b).map(x => `<bdi>${esc(x)}</bdi>`).join(' · ')}${b.q > 1 ? ` × ${b.q}` : ''}</small></span><a class="btn" target="_blank" rel="noopener" href="${p.pay ? esc(p.pay) : sallaUrl(p)}">${t('payN')(money(p.price * b.q))}${ic('out')}</a></li>`; }).join('')}</ul><p class="hi">${t('sallaHint')}</p>` : ''}</section>
${salla ? '' : `<section class="pp"><h2>${t('you')}</h2><div class="fs">${fld('name', 'text', 'name')}${fld('phone', 'tel', 'tel', 'inputmode="tel" dir="ltr" placeholder="05xxxxxxxx"')}${fld('city', 'text', 'address-level2')}${fld('addr', 'text', 'street-address')}<div class="w">${fld('note', 'text', 'off')}</div></div>
${card ? `<button class="btn big" id="paynow">${t('payN')(money(tot))}</button>` : `<button class="btn big" id="sendwa">${ic('wa')}${t('sendWa')}</button><p class="hi">${t('waHint')}</p>`}<p class="er" id="perr" hidden>${t('fail')}</p></section>`}</form>
<aside class="pp"><h2>${t('order')}${S.now ? '' : `<button class="lk" data-open="bag">${t('edit')}</button>`}</h2><ul class="ln">${it.map((b, i) => row(b, i, false)).join('')}</ul><p class="tr"><span>${t('sub')}</span><span>${money(sum(it))}</span></p><p class="tr"><span>${t('del')}</span><span>${SHOP.delivery == null ? t('later') : money(SHOP.delivery)}</span></p><p class="tt"><span>${t('total')}</span>${money(tot)}</p></aside></div>`;
};
const valid = () => { const f = S.form, d = f.phone.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g, ''); S.err = {}; if (f.name.trim().length < 2) S.err.name = 1; if (d.length < 9 || d.length > 15) S.err.phone = 1; if (!f.city.trim()) S.err.city = 1; if (!f.addr.trim()) S.err.addr = 1; const k = Object.keys(S.err)[0]; if (k) { redraw(); $('#f-' + k).focus(); } return !k; };
const payNow = async b => {
  if (!valid()) return; b = $('#paynow'); b.disabled = true; b.textContent = t('wait'); $('#perr').hidden = true;
  try {
    const r = await fetch(SHOP.payApi, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ lang: S.lang, customer: S.form, items: items() }) }), j = await r.json();
    if (!r.ok || !/^https:\/\//.test(j.url)) throw 0; store.set('order', { id: j.id, now: !!S.now }); location.href = j.url;
  } catch { if ($('#paynow')) { redraw(); $('#perr').hidden = false; } }
};
const paid = () => { const o = store.get('order', null); if (!o?.id || !api()) return `<div class="none"><p>${t('pend')}</p><a class="btn" href="#checkout">${t('back')}</a></div>`;
  fetch(`${SHOP.payApi}?id=${encodeURIComponent(o.id)}`).then(r => r.json()).then(j => { if (!location.hash.startsWith('#paid')) return; const ok = j.status === 'paid'; if (ok) { if (!o.now) { S.bag = []; keep(); } S.now = null; store.set('order', null); } $('#view').innerHTML = ok ? `<div class="none ok"><img src="img/palm-w.webp" alt="" width="1569" height="1946"><h1>${t('paid')}</h1><p>${t('paidS')}</p><a class="btn" href="#">${t('shop')}</a></div>` : `<div class="none"><p>${t('pend')}</p><a class="btn" href="#checkout">${t('back')}</a></div>`; }).catch(() => { $('#view').innerHTML = `<div class="none"><p>${t('pend')}</p><a class="btn" href="#checkout">${t('back')}</a></div>`; });
  return `<div class="none"><p>${t('check')}</p></div>`; };

/* ---------- search, size guide, photos ---------- */
const fold = s => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/[ىي]/g, 'ي').replace(/[ًٌٍَُِّْ]/g, '').replace(/[’']/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const bankOf = p => bankOf[p.id] ||= fold([p.name.en, p.name.ar, p.text.en, p.text.ar, WORDS.en[p.cat], WORDS.ar[p.cat], ...(p.colours || []).flatMap(c => [c.en, c.ar])].join(' '));
const hits = q => { const w = fold(q).split(/\s+/).filter(Boolean), r = w.length ? ALL.filter(p => w.every(x => bankOf(p).includes(x))) : []; $('#hits').innerHTML = w.length ? r.length ? `<ul class="ln">${r.map(p => `<li><a class="th" href="#look-${p.id}" tabindex="-1" aria-hidden="true"><img src="img/s/${p.photos[0]}.webp" alt="" width="640" height="1060"></a><div><a href="#look-${p.id}"><b>${nm(p)}</b></a><span>${esc(p.text[S.lang])}</span></div><div class="e">${money(p.price)}${p.sold ? `<small>${t('sold')}</small>` : ''}</div></li>`).join('')}</ul>` : `<p class="hi">${t('noHit')}</p>` : ''; };
const find = () => { $('#find').innerHTML = `<header><input id="q" type="search" placeholder="${t('find')}" aria-label="${t('search')}" autocomplete="off"><button class="ib" data-close aria-label="${t('close')}">${ic('x')}</button></header><div id="hits" aria-live="polite"></div>`; };
const guide = () => { const L = ['52', '54', '56', '58', '60'], v = S.len || 142, best = L.reduce((a, b) => Math.abs(b * 2.54 - v) < Math.abs(a * 2.54 - v) ? b : a); $('#guide').innerHTML = `<button class="ib x" data-close aria-label="${t('close')}">${ic('x')}</button><h2>${t('gT')}</h2><p class="tx">${t('gP')}</p><label class="rg"><span>${t('gL')}</span><output><bdi>${v} ${t('cm')}</bdi></output><input type="range" min="130" max="154" value="${v}" data-len></label><p class="gy"><span>${t('gY')}</span><b>${best}</b></p><table><tbody>${L.map(s => `<tr ${s === best ? 'class="on"' : ''}><th scope="row">${s}</th><td><bdi>${Math.round(s * 2.54)} ${t('cm')}</bdi></td></tr>`).join('')}</tbody></table><p class="hi">${t('gN')}</p>`; };
const zoom = (p, i) => { $('#zoom').innerHTML = `<button class="ib x" data-close aria-label="${t('close')}">${ic('x')}</button><div class="zs" tabindex="0">${p.photos.map((f, k) => `<img src="img/l/${f}.webp" alt="${nm(p)}, ${t('photo')} ${k + 1}" width="1280" height="2120">`).join('')}</div>`; open('zoom'); const im = $$('#zoom img')[i]; im.scrollIntoView({ block: 'start', inline: 'center' }); };

/* ---------- frame ---------- */
const bar = () => { $('#skip').textContent = t('skip'); const n = count(), w = S.wish.length;
  const U = [['find', 'search', 'search', ''], ['#wishlist', 'wish', 'heart', `<i data-nw ${w ? '' : 'hidden'}>${w}</i>`], ['bag', 'bag', 'bag', `<i data-nb ${n ? '' : 'hidden'}>${n}</i>`]].map(([g, k, i, c]) => { const x = `<span class="ii">${ic(i)}${c}</span><span class="tl">${t(k)}${k === 'search' ? '' : ` <span data-${k === 'bag' ? 'tb' : 'tw'}>${k === 'bag' ? (n ? `(${n})` : '') : (w ? `(${w})` : '')}</span>`}</span>`; return g[0] === '#' ? `<a class="ub" href="${g}" aria-label="${t(k)}">${x}</a>` : `<button class="ub" data-open="${g}" aria-label="${t(k)}">${x}</button>`; });
  $('#bar').innerHTML = `<p class="ann">${t('made')}</p><div class="r1"><div class="lf"><button class="lk" data-lang lang="${S.lang === 'ar' ? 'en' : 'ar'}">${t('lang')}</button></div><a class="lg" href="#" aria-label="RAIA">${logo()}</a><div class="ut">${U.join('')}</div></div><nav class="tabs" aria-label="${t('cats')}">${CATS.map(c => `<button data-cat="${c}">${t(c)}</button>`).join('')}</nav>`; };
const foot = () => { $('#foot').innerHTML = `<nav aria-label="${t('help')}"><a target="_blank" rel="noopener" href="${esc(wa(t('m').help))}">${t('wa')}</a><a href="mailto:${SHOP.email}">${t('email')}</a><button data-open="guide">${t('guide')}</button><a target="_blank" rel="noopener" href="${SHOP.instagram}">Instagram</a><a target="_blank" rel="noopener" href="${SHOP.tiktok}">TikTok</a></nav><div class="pol"><details><summary>${t('del')}</summary><p>${t('delT')(SHOP.delivery)}</p></details><details><summary>${t('ret')}</summary><p>${t('retT')(SHOP.returnDays)}</p></details></div><p><span>© 2026 RAIA</span><span>${t('made')}</span><span>${t('cert')} <bdi>${SHOP.freelance}</bdi></span></p>`; };
const counts = () => { for (const [s, n] of [['[data-nb]', count()], ['[data-nw]', S.wish.length]]) $$(s).forEach(e => { e.textContent = n; e.hidden = !n; }); for (const [s, n] of [['[data-tb]', count()], ['[data-tw]', S.wish.length]]) $$(s).forEach(e => { e.textContent = n ? `(${n})` : ''; }); };
const keep = () => { store.set('bag', S.bag); counts(); };
let tm; const TO = $('#toast'), toast = (m, b = '') => { const e = TO, d = $('dialog[open]'); (d || document.body).append(e); e.innerHTML = `<span>${m}</span>${b}`; e.className = 'on'; clearTimeout(tm); tm = setTimeout(() => e.className = '', 4200); };
const open = id => { const d = $('#' + id); if (id === 'bag') bagBox(); if (id === 'find') find(); if (id === 'guide') guide(); if (id === 'zoom' || id === 'quick' || id === 'guide') d.scrollTop = 0; if (!d.open) d.showModal(); if (id === 'find') $('#q').focus(); };
const shut = () => { $$('dialog[open]').forEach(d => d.close()); document.body.append(TO); };
const body = () => { const h = decodeURIComponent(location.hash.slice(1)).split('?')[0]; if (h.startsWith('look-') && P(h.slice(5))) return ['p', product(P(h.slice(5)))]; if (['wishlist', 'saved'].includes(h)) return ['w', wish()]; if (['checkout', 'order', 'cart'].includes(h)) return ['c', checkout()]; if (h.startsWith('paid')) return ['d', paid()]; return ['s', shop()]; };
let mode; const redraw = () => { const [m, html] = body(); mode = m; $('#view').innerHTML = html; document.body.dataset.v = m; $$('[data-cat]').forEach(b => m === 's' && b.dataset.cat === S.f.cat ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); const h = location.hash, p = h.startsWith('#look-') && P(h.slice(6)); document.title = p ? `${p.name[S.lang]} · RAIA` : 'RAIA'; };
const all = () => { document.documentElement.lang = S.lang; document.documentElement.dir = t('dir'); for (const [i, k] of [['bag', 'bag'], ['quick', 'quick'], ['find', 'search'], ['guide', 'guide'], ['zoom', 'photo']]) $('#' + i).setAttribute('aria-label', t(k)); bar(); foot(); redraw(); };
const pos = {}; let last = location.hash, moving = false;
addEventListener('scroll', () => { if (!moving) pos[last] = scrollY; document.body.classList.toggle('sc', scrollY > 8); }, { passive: true });
let back = false; addEventListener('popstate', () => { back = true; });
const route = () => { moving = true; shut(); redraw(); last = location.hash; const y = mode === 's' ? pos[last] || 0 : back ? pos[last] || 0 : 0; scrollTo(0, y); back = false; requestAnimationFrame(() => moving = false); if (mode !== 's') $('#view').focus({ preventScroll: true }); };
addEventListener('hashchange', route);

/* ---------- actions ---------- */
document.addEventListener('click', async e => {
  const d = e.target.closest('dialog'); if (d && e.target === d) return d.close();
  const b = e.target.closest('button, a'); if (!b) return; const x = b.dataset;
  if ('close' in x) shut(); if ('home' in x && location.hash.length > 1) location.hash = '';
  if (b.matches('a[href="#"]')) { e.preventDefault(); shut(); S.f = { cat: 'all', sort: 0, size: '', stock: false }; pos[''] = 0; if (location.hash.length > 1) location.hash = ''; else { redraw(); scrollTo(0, 0); } return; }
  if (x.cat) { S.f.cat = x.cat; pos[''] = 0; if (mode !== 's') location.hash = ''; else { redraw(); scrollTo(0, 0); } return; }
  if ('clear' in x) { S.f.size = ''; S.f.stock = false; redraw(); }
  if ('lang' in x) { S.lang = S.lang === 'ar' ? 'en' : 'ar'; store.set('lang', S.lang); shut(); const y = scrollY; all(); scrollTo(0, y); $('[data-lang]').focus({ preventScroll: true }); }
  if (x.open) { if (x.open === 'bag' || x.open === 'find') shut(); open(x.open); }
  if (x.wish) { const i = S.wish.indexOf(x.wish), on = i < 0; on ? S.wish.unshift(x.wish) : S.wish.splice(i, 1); store.set('wish', S.wish); counts(); $$(`[data-wish="${x.wish}"]`).forEach(h => { h.setAttribute('aria-pressed', on); if (h.matches('.wl')) $('span', h).textContent = t(on ? 'inWish' : 'toWish'); else h.setAttribute('aria-label', `${t(on ? 'saved' : 'save')}: ${P(x.wish).name[S.lang]}`); }); if (mode === 'w' && !on) redraw(); }
  if (x.quick) { $('#quick').innerHTML = quick(P(x.quick)); open('quick'); }
  if ('add' in x) { const it = chosen(b); if (it) { put(it); pickOf(P(it.id)).q = 1; shut(); open('bag'); } }
  if ('now' in x) { const it = chosen(b); if (it) { S.now = it; try { sessionStorage.setItem('raia.now', JSON.stringify(it)); } catch {} shut(); location.hash = 'checkout'; } }
  if ('full' in x) { S.now = null; try { sessionStorage.removeItem('raia.now'); } catch {} shut(); if (mode === 'c') redraw(); }
  if (x.pq) { const f = b.closest('form'), k = pickOf(P(f.dataset.p)); k.q = Math.max(1, Math.min(9, k.q + +x.pq)); const s = b.closest('.st'); s.querySelector('output').textContent = k.q; s.children[0].disabled = k.q < 2; s.children[2].disabled = k.q > 8; }
  if (x.bq || x.del) { const i = +(x.del ?? x.i), it = S.bag[i]; it.q += x.del ? -99 : +x.bq; if (it.q < 1) { const old = { ...it, q: x.del ? it.q + 99 : 1 }; S.bag.splice(i, 1); toast.undo = () => { S.bag.splice(i, 0, old); }; keep(); bagBox(); toast(t('removed'), `<button class="lk" data-undo>${t('undo')}</button>`); } else { keep(); bagBox(); } ($(`#bag [data-bq="${x.bq || 1}"][data-i="${i}"]:not(:disabled)`) || $('#bag [data-close]')).focus(); if (mode === 'c' && !S.now) redraw(); }
  if ('undo' in x) { toast.undo?.(); toast.undo = null; keep(); if ($('#bag').open) bagBox(); TO.className = ''; if (mode === 'c') redraw(); }
  if (x.zoom) zoom(P(x.zoom), +x.i);
  if ('share' in x) { const u = location.href; if (navigator.share) navigator.share({ title: document.title, url: u }).catch(() => {}); else { try { await navigator.clipboard.writeText(u); toast(t('copied')); } catch { toast(`<bdi>${esc(u)}</bdi>`); } } }
  if (b.id === 'sendwa') { if (valid()) { const w = wa(message()); const a = Object.assign(document.createElement('a'), { href: w, target: '_blank', rel: 'noopener' }); a.click(); } }
  if (b.id === 'paynow') payNow(b);
});
document.addEventListener('submit', e => e.preventDefault());
document.addEventListener('change', e => {
  const el = e.target, x = el.dataset;
  if (x.pk) { const f = el.closest('form'), p = P(f.dataset.p), k = pickOf(p); k[x.pk] = x.pk === 's' ? el.value : +el.value; const r = $(`[data-er="${x.pk}"]`, f); if (r) r.hidden = true; if (x.pk === 'c') $('legend em', f).textContent = p.colours[k.c][S.lang]; }
  if (x.f) { S.f[x.f] = x.f === 'stock' ? el.checked : x.f === 'sort' ? +el.value : el.value; $('#results').innerHTML = results(); }
  if (el.name === 'pay') { S.pay = el.value; S.err = {}; redraw(); $(`[name="pay"][value="${S.pay}"]`).focus(); }
});
document.addEventListener('input', e => { const el = e.target, x = el.dataset; if (el.id === 'q') hits(el.value); if (x.fld) { S.form[x.fld] = el.value; if (S.err[x.fld]) { delete S.err[x.fld]; el.removeAttribute('aria-invalid'); $('#e-' + x.fld)?.remove(); } } if ('len' in x) { S.len = +el.value; guide(); $('#guide [data-len]').focus(); } });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset?.fld) { e.preventDefault(); ($('#paynow') || $('#sendwa'))?.click(); } });
try { const n = JSON.parse(sessionStorage.getItem('raia.now')); if (n && P(n.id) && !P(n.id).sold) S.now = n; } catch {}
all();
})();
