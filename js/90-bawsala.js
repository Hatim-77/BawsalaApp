'use strict';
/* =========================================================================
   «بوصلة العميل» — ما تنفرد به عن «أصول» فقط. يُحمَّل في صفحة العملاء وحدها
   (بعد ملفات البرنامج كلها)، ولا تقرؤه «أصول». ملفات js و css الأخرى مطابقة
   في المشروعين: أي تعديل عام يُكتب هناك، وما يخص العملاء يُكتب هنا.
   ========================================================================= */

/* ---------- هوية العميل: الاسم الإنجليزي، أسطح التطبيق بصبغته، وأيقونة التثبيت بشعاره ---------- */
const bwRow = coFromRow;
coFromRow = r => Object.assign(bwRow(r), { en: String(r.public_name_en || '') });
const coEn = () => { const e = String(CO.en || '').trim(); if (e) return e; const n = String(CO.name || '').trim(); return /[A-Za-z]/.test(n) && !/[\u0600-\u06FF]/.test(n) ? n : ''; };
function coNameBlock() {
  const ar = String(CO.pub || '').trim(), en = coEn();
  if (!ar && !en) return '';
  return `<div class="bnm"><b>${esc(ar || en)}</b>${en && en !== ar ? `<span dir="auto">${esc(en)}</span>` : ''}</div>`;
}
/* الخلفية واللوحات والخطوط والنصوص بدرجات خفيفة من لون العميل، لكل وضع */
function coSurf() {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(CO.fill || CO.accentL || '').trim()); if (!m) return '';
  const n = parseInt(m[1], 16), r = (n >> 16) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0; if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = Math.round(h * 60); if (h < 0) h += 360; }
  const l = (mx + mn) / 2, sat = d ? d / (1 - Math.abs(2 * l - 1)) : 0, k = Math.max(0.35, Math.min(1, sat));
  const c = (s, li) => `hsl(${h},${Math.round(s * k)}%,${li}%)`;
  return `html:root{--bg:${c(62, 7)};--panel:${c(52, 10.5)};--panel2:${c(48, 14.5)};--line:${c(42, 23)};--ink:${c(40, 95)};--ink2:${c(20, 70)};--ink3:${c(14, 57)}}`
    + `html:root[data-theme="light"]{--bg:${c(100, 93)};--panel:${c(85, 98)};--panel2:${c(80, 89)};--line:${c(60, 79)};--ink:${c(55, 10)};--ink2:${c(25, 32)};--ink3:${c(16, 43)}}`
    /* لون العميل يغلب ألوان الواجهة الثابتة، في الصفحة والقائمة */
    + `html:root.nx,html:root.nx .side{--accent:${CO.accent};--accent-fill:${CO.fill}}html:root.nx[data-theme="light"],html:root.nx[data-theme="light"] .side{--accent:${CO.accentL}}`;
}
const coSurfBg = () => (/:root\{--bg:(hsl\([^)]*\))/.exec(coSurf()) || [])[1] || '#15161a';
const CO_ICON0 = {};
function coIconDraw(size, maskable, img) {
  const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
  x.fillStyle = coSurfBg(); if (maskable) x.fillRect(0, 0, size, size); else { x.beginPath(); x.roundRect ? x.roundRect(0, 0, size, size, size * .22) : x.rect(0, 0, size, size); x.fill(); }
  const box = size * (maskable ? .56 : .66);
  if (img && img.width) { const k = Math.min(box / img.width, box / img.height), w = img.width * k, h = img.height * k; x.drawImage(img, (size - w) / 2, (size - h) / 2, w, h); }
  else { x.fillStyle = CO.fill || '#c52b22'; x.font = '900 ' + Math.round(size * .42) + 'px Cairo,Tahoma,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(CO.pub || '؟').trim().slice(0, 2), size / 2, size / 2 + size * .03); }
  return c.toDataURL('image/png');
}
function coIcons() {
  try {
    const ic = document.querySelector('link[rel="icon"]'), ap = document.querySelector('link[rel="apple-touch-icon"]'), mf = document.querySelector('link[rel="manifest"]');
    if (CO_ICON0.i === undefined) { CO_ICON0.i = ic ? ic.getAttribute('href') : ''; CO_ICON0.a = ap ? ap.getAttribute('href') : ''; CO_ICON0.m = mf ? mf.getAttribute('href') : ''; }
    if (coIsDef(CO)) { if (ic) ic.href = CO_ICON0.i; if (ap) ap.href = CO_ICON0.a; if (mf) mf.href = CO_ICON0.m; return; }
    const build = img => {
      const i192 = coIconDraw(192, false, img), i512 = coIconDraw(512, false, img);
      if (ic) ic.href = i192; if (ap) ap.href = coIconDraw(180, true, img);
      const base = location.origin + location.pathname.replace(/[^/]*$/, ''), man = { name: CO.pub, short_name: CO.pub.slice(0, 12), lang: 'ar', dir: 'rtl', start_url: base + 'index.html?c=' + encodeURIComponent(CO.slug), scope: base, display: 'standalone', background_color: coSurfBg(), theme_color: coSurfBg(), icons: [{ src: i192, sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: i512, sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: coIconDraw(512, true, img), sizes: '512x512', type: 'image/png', purpose: 'maskable' }] };
      if (mf) { if (CO_ICON0.u) URL.revokeObjectURL(CO_ICON0.u); CO_ICON0.u = URL.createObjectURL(new Blob([JSON.stringify(man)], { type: 'application/manifest+json' })); mf.href = CO_ICON0.u; }
    };
    if (CO.logo) { const im = new Image(); im.onload = () => build(im); im.onerror = () => build(null); im.src = CO.logo; } else build(null);
  } catch (e) { }
}
let CO_LW = false; /* شعار عريض (يحوي الاسم غالبًا): لا يُكرَّر الاسم بجانبه */
const bwIntro0 = {};
const bwApply = coApply;
coApply = function () {
  bwApply();
  try {
    if (CO.logo) { const li = new Image(); li.onload = () => { CO_LW = li.width / Math.max(1, li.height) > 2.2; }; li.src = CO.logo; } else CO_LW = false;
    let st = document.getElementById('bw-surf');
    if (coIsDef(CO)) { if (st) st.remove(); } else { if (!st) { st = document.createElement('style'); st.id = 'bw-surf'; document.head.appendChild(st); } st.textContent = coSurf(); }
    const name = coIsDef(CO) ? 'بوصلة' : CO.pub;
    document.title = name; const am = document.querySelector('meta[name="apple-mobile-web-app-title"]'); if (am) am.content = name;
    if (!coIsDef(CO)) { const h = (CO.logo ? coLogoSvg() : '') + coNameBlock(); const s = document.querySelector('.side .brand'); if (s) s.innerHTML = h; const m = document.querySelector('.mbar .mbl'); if (m) m.innerHTML = (CO.logo ? `<img class="bml" src="${esc(CO.logo)}" alt="">` : '') + coNameBlock(); }
    /* نافذة الدخول قد تُفتح قبل وصول هوية الشركة */
    const lg = document.getElementById('login'); if (lg && lg.open && !cloud.sess) lgMode(false);
    /* بلا هوية شركة تبقى شاشة الافتتاح بهوية «بوصلة» */
    const il = document.querySelector('#intro .il'); if (il) { if (bwIntro0.h === undefined) bwIntro0.h = il.innerHTML; if (coIsDef(CO) && il.innerHTML !== bwIntro0.h) il.innerHTML = bwIntro0.h; }
    const ia = document.getElementById('intro'); if (ia) ia.setAttribute('aria-label', name);
    coIcons();
    document.documentElement.classList.remove('cowait');
  } catch (e) { }
};

/* ---------- الدخول: حسابات العملاء من «بوصلة الإدارة» فقط، وكل حساب على جهاز واحد ---------- */
const BW_DEV_MSG = 'هذا الحساب مرتبط بجهاز آخر. تواصل مع بوصلة لفك الربط.';
function devId() { let v = lsGet('bw.dev'); if (!v || v.length < 12) { v = (self.crypto && crypto.randomUUID) ? crypto.randomUUID() : Date.now() + Math.random().toString(36).slice(2); lsSet('bw.dev', v); } return v; }
function devLabel() { const u = navigator.userAgent || '', os = /iPhone|iPad/.test(u) ? 'آيفون/آيباد' : /Android/.test(u) ? 'أندرويد' : /Windows/.test(u) ? 'ويندوز' : /Mac/.test(u) ? 'ماك' : /Linux/.test(u) ? 'لينكس' : 'جهاز', br = /Edg\//.test(u) ? 'Edge' : /OPR\//.test(u) ? 'Opera' : /Chrome\//.test(u) ? 'Chrome' : /Safari\//.test(u) ? 'Safari' : /Firefox\//.test(u) ? 'Firefox' : ''; return os + (br ? ' · ' + br : ''); }
async function devClaim() { try { return (await cloud.http('/rest/v1/rpc/device_claim', { method: 'POST', body: JSON.stringify({ p_device: devId(), p_label: devLabel() }) })) !== 'other'; } catch (e) { return true; } }
function devKick() { cloud.logout(); toast(BW_DEV_MSG); setTimeout(() => { const e = document.getElementById('lg-err'); if (e) e.textContent = BW_DEV_MSG; }, 60); }
const bwLogin = cloud.login, bwRun = cloud.run;
cloud.login = async function (email, pw, create, name) {
  if (create) throw new Error('إنشاء الحسابات من إدارة بوصلة فقط.');
  const r = await bwLogin.call(this, email, pw, false, name);
  if (r === 'ok' && !(await devClaim())) { this.logout(); throw new Error(BW_DEV_MSG); }
  return r;
};
cloud.run = async function () {
  if (this.sess && this.sess.kind !== 'customer' && Date.now() - (this.dc || 0) > 120000) { this.dc = Date.now(); if (!(await devClaim())) { devKick(); return; } }
  return bwRun.call(this);
};

/* ---------- استعادة كلمة المرور: رسالة باسم «بوصلة» ومن بريدها ---------- */
document.addEventListener('click', async ev => {
  const fg = ev.target.closest && ev.target.closest('#lg-fg'); if (!fg) return;
  ev.preventDefault(); ev.stopImmediatePropagation(); if (fg.disabled) return;
  const e = String(($('#lg-e') || {}).value || '').trim(), er = $('#lg-err'), h = $('#lg-h');
  er.style.color = '';
  if (!e) { er.textContent = 'اكتب بريدك أو رقم جوالك أولًا.'; return; }
  const label = fg.textContent; fg.disabled = true; fg.textContent = 'جارٍ الإرسال…'; er.textContent = '';
  try {
    const back = location.origin + location.pathname;
    await cloud.http('/functions/v1/bw-recover', { method: 'POST', headers: { Authorization: 'Bearer ' + CLOUD.key }, body: JSON.stringify(e.includes('@') ? { email: e, redirect: back } : { phone: e, redirect: back }) }, false);
    if (h) h.textContent = 'إن كان الحساب مسجّلًا وله بريد فقد أُرسل إليه رابط لتعيين كلمة مرور جديدة.';
    setTimeout(() => { fg.disabled = false; fg.textContent = label; }, 60000);
  } catch (x) {
    er.textContent = x && x.status === 429 ? 'انتظر دقيقة ثم أعد المحاولة.' : 'تعذر الإرسال. تواصل مع مسؤول الحساب.';
    fg.disabled = false; fg.textContent = label;
  }
}, true);

/* ---------- ورقة عرض السعر للشركات: الورقة نفسها بشريط علوي بلون العميل ---------- */
const bwPaper = qPaper;
qPaper = function () {
  const html = bwPaper(); if (coIsDef(CO)) return html;
  const t = document.createElement('template'); t.innerHTML = html;
  const tb = t.content.querySelector('table.qpg'), head = tb && tb.querySelector(':scope>thead>tr>td'); if (!head) return html;
  const qa = CO.accentL || CO.accent || '#c52b22', strip = head.querySelector('.qh') ? head.querySelector('.qh').children[1] : null;
  const na = !!Q.na && !qForCust(), kind = qKind(), cust = head.querySelector('.qcu');
  const kinds = !kind ? '' : (kind === 'mixed' ? ['nissan', 'toyota'] : [kind]).map(k => `<span class="qkt k-${k}"><i>${k === 'nissan' ? 'N' : 'T'}</i><b>${k === 'nissan' ? 'نيسان' : 'تويوتا'}</b><small>${k.toUpperCase()}</small></span>`).join('');
  const who = `${CO.logo ? `<img${CO_LW ? ' class="lw"' : ''} src="${esc(CO.logo)}" alt="${esc(CO.pub)}">` : ''}${CO_LW && CO.logo ? '' : `<div><b>${esc(CO.pub)}</b>${coEn() ? `<small dir="ltr">${esc(coEn())}</small>` : ''}</div>`}`;
  head.innerHTML = `<div class="qcb"><div class="qcn">${who}</div><div class="qct"><span class="qbc">${strip ? strip.outerHTML : ''}</span></div></div>`
    + `<div class="qcr">${na ? '<span class="qstamp"><b>جديد</b><small>NEW ARRIVALS</small></span>' : `<b class="qtt">${esc(qTitle())}</b>`}</div>`
    + `${na ? '<div class="qnh"><i></i><span>أصناف وصلت حديثًا</span><i></i></div>' : ''}${kinds ? `<div class="qkr">${kinds}</div>` : ''}${cust ? cust.outerHTML : ''}`;
  tb.classList.add('qcl'); tb.style.setProperty('--qa', qa);
  return t.innerHTML;
};

/* ---------- قراءة الملفات: سطور التذييل ليست أصنافًا، والسعر الملتصق بآخر الخلية يُفصل ---------- */
const BW_FOOT = /@|هاتف|جوال|واتساب|السجل التجاري|الرقم الضريبي|البريد|صفحه\s*\d+\s*من|(?:^|\s)05\d{8}(?:\s|$)/;
const bwRows = rowsFromCells;
rowsFromCells = lines => bwRows(lines.filter(l => !BW_FOOT.test(normAr(l.map(c => c.t).join(' ')))).map(line => {
  if (line.some(c => /^[\d.,\s]+$/.test(String(c.t).trim()) && /\d\.\d{1,2}$/.test(String(c.t).trim()))) return line;
  let k = -1, m = null; line.forEach((c, i) => { const x = String(c.t).trim().match(/^(.*\S)\s+(\d{1,6}\.\d{2})$/); if (x && /[\u0600-\u06FF]/.test(x[1])) { k = i; m = x; } });
  if (k < 0) return line;
  const out = line.slice(); out[k] = Object.assign({}, line[k], { t: m[1] }); out.push({ t: m[2], c: line[k].c - 1 }); return out;
}));

/* طُبِّقت الإضافات بعد بدء البرنامج: أعد رسم الهوية والصفحة، وتحقق من الجهاز إن كانت الجلسة قائمة */
coApply();
if (cloud.sess) cloud.run();
try { render(); } catch (e) { }

/* ---------- لا تظهر هوية غير هوية العميل: غطاء محايد حتى تصل هوية شركته، ومعه إعادة المحاولة إن تعثّر الاتصال ---------- */
function bwGate() {
  let slug = ''; try { slug = new URLSearchParams(location.search).get('c') || ''; } catch (e) { }
  if (!/^[a-z0-9][a-z0-9-]{1,30}$/i.test(slug) || !coIsDef(CO) || document.getElementById('bw-gate')) return;
  const d = document.createElement('div'); d.id = 'bw-gate'; d.setAttribute('role', 'status');
  const draw = bad => { d.innerHTML = `<b>بوصلة</b><p>${bad ? 'تعذّر فتح برنامج شركتك. تأكد من الاتصال بالإنترنت ومن الرابط.' : 'جارٍ فتح برنامج شركتك…'}</p>${bad ? '<button type="button">إعادة المحاولة</button>' : ''}`; };
  /* وصلت الهوية: يُعاد رسم الصفحة الرئيسية بها قبل رفع الغطاء */
  const open = () => { const h = document.getElementById('hub'); try { if (h && !h.hidden && window.hubShow) hubShow(false); } catch (e) { } d.remove(); };
  const run = async now => { draw(false); for (let i = 0; i < 12; i++) { if (!coIsDef(CO)) return open(); if (now ? i % 4 === 0 : i % 4 === 3) await coLoadPublic(); else await new Promise(r => setTimeout(r, 700)); } if (!coIsDef(CO)) return open(); draw(true); };
  d.addEventListener('click', e => { if (e.target.closest('button')) run(true); }); window.addEventListener('online', () => { if (d.isConnected && d.querySelector('button')) run(true); });
  document.body.appendChild(d); run();
}
bwGate();
