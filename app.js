/* شاوري - ديمو تفاعلي لفكرة ميزة في تطبيق آيا
   فكرة وتصميم: سجى القحطاني */

const PRODUCTS = [
  { id: 1, img: 'img/a1.jpg', name: 'عباية نص كلوش كريب أسود بتطريز هندسي', fabric: 'كريب', price: 300, old: 392, rate: '4.9', reviews: 17, likes: 701, fast: true },
  { id: 2, img: 'img/a2.jpg', name: 'عباية نص كلوش اسود بتطريز وردي', fabric: 'كريب', price: 240, old: 360, rate: '5.0', reviews: 26, likes: 744, fast: true },
  { id: 3, img: 'img/a3.jpg', name: 'عباية كلوش كحلي بتدخيلة نقشة هندسية', fabric: 'رموش كوري', price: 310, old: 388, rate: null, reviews: 0, likes: 512, fast: false },
  { id: 4, img: 'img/a4.jpg', name: 'عباية نص كلوش كريب زيتي بتدخيلة نقشة هندسية', fabric: 'كريب', price: 250, old: 390, rate: '4.7', reviews: 28, likes: 1577, fast: false }
];
const MAX = 10;
const OCCASIONS = ['دوام', 'طلعات', 'عزيمة', 'عيد', 'جامعة'];
const BASE_VOTES = { 1: 2, 2: 5, 3: 3, 4: 1 }; // أصوات تجريبية من أهلها وصديقاتها

const STEPS = [
  { key: 'product', label: 'صفحة العباية', text: 'العميلة تشوف عباية عاجبتها بس محتارة. تضغط "أضيفيها لشاوري" وتكمل تسوقها، وكل شوي تضيف عباية للقائمة.' },
  { key: 'cart', label: 'السلة', text: 'في السلة يطلع لها قسم "ما ندم من استشار". تحدد العبايات اللي محتارة فيها (من 2 إلى 10) وتضغط شاوري.' },
  { key: 'name', label: 'اسم التصويت', text: 'تكتب على وش تشاور: دوام، طلعات، عزيمة، أو أي اسم من عندها. كذا اللي يصوتون يعرفون يختارون على أي أساس.' },
  { key: 'share', label: 'المشاركة', text: 'يطلع رابط ترسله لأهلها أو صديقاتها بالواتساب، ويظهر فيه صور العبايات واسم التصويت.' },
  { key: 'vote', label: 'صفحة التصويت', text: 'اللي يفتح الرابط يصوت من المتصفح بدون تحميل التطبيق، ويقدر يكتب رأيه. وبنفس الوقت يتعرف على آيا.' },
  { key: 'result', label: 'النتيجة', text: 'بعد ما يخلص التصويت يوصل العميلة إشعار بالنتيجة، وتضيف العباية الفايزة للسلة بضغطة.' }
];

const state = {
  step: 0,
  productId: 3,
  cart: [1, 2, 3, 4],
  shawri: [1, 2],
  occasion: 'دوام',
  custom: '',
  myVote: null,
  comment: '',
  tab: null
};

/* شاشات ثابتة من تطبيق آيا الحالي (بدون تفاعل) */
const STATIC = {
  home: { img: 'img/home.jpg', label: 'الرئيسية' },
  cats: { img: 'img/cats.jpg', label: 'الفئات' },
  bout: { img: 'img/bout.jpg', label: 'بوتيكات آيا' },
  me: { img: 'img/me.jpg', label: 'حسابي' }
};

/* ---------- icons ---------- */
const ic = {
  back: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  bag: (c = '#000', s = 24) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>`,
  share: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/></svg>',
  heart: (c = '#fff') => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>`,
  vote: (c = '#000', s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M15 14.2c2.9-.3 5 1.6 5 4.3"/></svg>`,
  check: (c = '#fff') => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>`,
  plus: (c = '#000') => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
  clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#555" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  ret: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 108-8H8"/><path d="M10 1L7 4l3 3"/></svg>',
  home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/></svg>',
  grid: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="4" width="7" height="16" rx="2"/><rect x="14" y="4" width="6" height="7" rx="2"/><rect x="14" y="14" width="6" height="6" rx="2"/></svg>',
  badge: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8 14l-2 7 6-3 6 3-2-7"/></svg>',
  user: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
  wa: '<svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.4.1.1.1.7-.2 1.3z"/></svg>',
  link: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="#F2B01E" aria-hidden="true"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/></svg>',
  crown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#6B1E3A" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>'
};

const riyal = '<span style="font-size:.8em">ر.س</span>';
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const occasionLabel = () => (state.custom.trim() || ('عباية لل' + state.occasion));

/* ---------- small helpers ---------- */
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 1800);
}
function go(i) {
  state.step = i;
  state.tab = null;
  render();
  document.getElementById('screen').scrollTop = 0;
}
function navbar(active) {
  const items = [['home', 'الرئيسية', ic.home], ['cats', 'الفئات', ic.grid], ['bout', 'بوتيكات آيا', ic.badge], ['cart', 'السلة', ic.bag('currentColor')], ['me', 'حسابي', ic.user]];
  return `<nav class="navbar" aria-label="التنقل">${items.map(([k, l, i]) =>
    `<button class="${k === active ? 'on' : ''}" data-nav="${k}">${i}${l}</button>`).join('')}</nav>`;
}

/* ---------- screens ---------- */
function productScreen() {
  const p = byId(state.productId);
  const inList = state.shawri.includes(p.id);
  const off = Math.round((1 - p.price / p.old) * 100);
  return `
  <div class="p-head">
    <button class="circle" aria-label="رجوع">${ic.back}</button>
    <div class="txt"><b>${p.fast ? 'تصلك خلال 3 ساعات' : 'تصلك خلال 3-10 أيام'}</b><small>${p.fast ? 'اطلبيها خلال <i>6</i>س <i>3</i>د' : 'اطلبي الآن واحصلي على توصيل سريع'}</small></div>
    <div class="pillgroup"><button class="circle" aria-label="مشاركة">${ic.share}</button><button class="circle" aria-label="السلة" data-go="1">${ic.bag()}</button></div>
  </div>
  <div class="p-photo">
    <img src="${p.img}" alt="${p.name}">
    <div class="p-chip" style="top:14px;left:14px">${ic.heart()} ${p.likes.toLocaleString('en')}</div>
    <div class="p-chip" style="bottom:14px;left:14px">${p.fabric}</div>
  </div>
  <div class="card price-card">
    <div>
      <div style="display:flex;gap:10px;align-items:center"><span class="old">${p.old} ر.س</span><span class="off">-${off}%</span></div>
      <div class="price">${p.price} ${riyal}</div>
    </div>
    ${p.rate ? `<div class="rate"><div>${ic.star} ${p.rate}</div><div>${p.reviews} تقييمًا</div></div>` : ''}
  </div>
  <div class="p-name">${p.name}</div>
  <div class="p-actions">
    <button class="btn-line" id="addShawri" aria-pressed="${inList}">
      ${inList ? ic.check('#000') + ' ضمن قائمة شاوري' : ic.vote('#000', 20) + ' أضيفيها لشاوري'}
      <span class="badge-count">${state.shawri.length}</span>
    </button>
    <button class="btn-black" data-go="1">${ic.bag('#fff')} أضيفي إلى السلة</button>
  </div>`;
}

function cartScreen(withSheet) {
  const sel = state.shawri.length;
  const total = state.cart.reduce((s, id) => s + byId(id).price, 0);
  const items = state.cart.map((id) => {
    const p = byId(id);
    const on = state.shawri.includes(id);
    return `<div class="cart-item ${on ? 'sel' : ''}">
      <img src="${p.img}" alt="">
      <div class="info"><div class="nm">${p.name}</div><div class="muted" style="font-size:13px">المقاس 56</div><b>${p.price} ر.س</b></div>
      <button class="toggle ${on ? 'on' : ''}" data-toggle="${id}" aria-pressed="${on}">${on ? ic.check() + 'للتصويت' : ic.plus() + 'أضيفي'}</button>
    </div>`;
  }).join('');
  return `
  <div class="topbar"><h1 class="h-title">سلة المنتجات <span class="muted" style="font-size:16px;font-weight:400">(${state.cart.length} منتجات)</span></h1></div>
  <div class="blackstrip">${ic.ret} 7 أيام إرجاع أو استبدال بدون أي سؤال</div>
  <div class="shawri-banner">
    <div class="row">
      <div style="width:48px;height:48px;border-radius:50%;background:#F3F3F3;display:flex;align-items:center;justify-content:center">${ic.vote()}</div>
      <div><h3>ما ندم من استشار</h3><p>محتارة؟ حددي العبايات وخلي أهلك وصديقاتك يصوتون</p></div>
    </div>
    <button class="btn-black" id="openName" ${sel < 2 ? 'disabled' : ''}>${ic.vote('#fff', 20)} شاوري (${sel})</button>
    <div class="hint" style="text-align:center">${sel < 2 ? 'اختاري عبايتين على الأقل' : 'تقدرين تختارين لين ' + MAX + ' عبايات'}</div>
  </div>
  <div class="pad" style="display:flex;flex-direction:column;gap:10px;margin-top:14px">${items}
    <div class="total"><span>المجموع</span><b>${total} ر.س</b></div>
    <button class="btn-line" style="margin-bottom:110px">إتمام الطلب</button>
  </div>
  ${navbar('cart')}
  ${withSheet ? nameSheet() : ''}`;
}

function nameSheet() {
  const thumbs = state.shawri.map((id) => `<img src="${byId(id).img}" alt="">`).join('');
  return `<div class="dim" data-go="1"></div>
  <div class="sheet" role="dialog" aria-label="اسم التصويت">
    <div class="grip"></div>
    <h2>على وش تشاورين؟</h2>
    <div class="thumbs">${thumbs}</div>
    <div class="chips">${OCCASIONS.map((o) =>
      `<button class="chip ${!state.custom && state.occasion === o ? 'on' : ''}" data-occ="${o}">${o}</button>`).join('')}</div>
    <div class="field"><label for="custom">أو اكتبي اسم من عندك</label>
      <input id="custom" placeholder="مثلاً: عباية لحفل تخرجي" value="${state.custom}"></div>
    <div class="hint">اسم التصويت: <b id="occPreview">${occasionLabel()}</b></div>
    <div class="hint">${ic.clock} التصويت مفتوح 24 ساعة</div>
    <button class="btn-black" data-go="3">أنشئي رابط التصويت</button>
  </div>`;
}

function shareScreen() {
  const imgs = state.shawri.slice(0, 3).map((id) => `<img src="${byId(id).img}" alt="">`).join('');
  return `<div class="wa-bg">
    <div class="wa-head"><div class="wa-avatar">ن</div><div><b>نورة</b><div class="muted" style="font-size:12px">متصل الآن</div></div></div>
    <div class="bubble">
      <div class="link-card">
        <div class="link-imgs">${imgs}</div>
        <div class="t"><b>سجى تشاورك: ${occasionLabel()}</b><span class="muted">aya.sa/shawri</span></div>
      </div>
      <p>محتارة بين ${state.shawri.length} عبايات، وش رايك؟ صوتي لي</p>
      <small>3:05 م</small>
    </div>
  </div>
  <div class="sheet" style="position:absolute">
    <div class="grip"></div>
    <h2 style="font-size:20px">أرسلي الرابط</h2>
    <button class="btn-black" style="background:#25D366" data-go="4">${ic.wa} أرسلي بالواتساب</button>
    <button class="btn-line" id="copy">${ic.link} نسخ الرابط</button>
  </div>`;
}

function voteScreen() {
  const cards = state.shawri.map((id) => {
    const p = byId(id);
    const on = state.myVote === id;
    return `<div class="vcard ${on ? 'sel' : ''}">
      <img src="${p.img}" alt="${p.name}">
      <div class="b"><div class="nm">${p.name}</div><div class="muted" style="font-size:13px">${p.price} ر.س</div>
      <button class="vbtn ${on ? 'on' : ''}" data-vote="${id}">${on ? 'صوتك هنا' : 'صوتي لها'}</button></div>
    </div>`;
  }).join('');
  const done = state.myVote !== null;
  return `
  <div class="web-bar"><div class="logo">Aya</div><div class="web-note">بدون تحميل التطبيق</div></div>
  <div class="vote-hero">
    <div class="who">سجى تبي رايك</div>
    <h2>أي عباية أحلى؟</h2>
    <div class="occ">${occasionLabel()}</div>
    <div class="timer">${ic.clock} باقي على التصويت 23 ساعة</div>
  </div>
  <div class="vgrid">${cards}</div>
  <div class="pad field"><label for="comment">قولي لها ليش (اختياري)</label>
    <input id="comment" placeholder="مثلاً: لونها رسمي ويناسب الدوام" value="${state.comment}"></div>
  ${done ? `<div class="thanks">
      <h3>وصل صوتك، شكراً!</h3>
      <p>بنرسل لك إشعار بالعباية اللي فازت. وإذا عجبتك عبايات آيا، تصفحي الجديد.</p>
      <button class="btn-line" style="background:transparent;color:#fff">حمّلي تطبيق آيا</button>
      <button class="btn-black" style="background:#fff;color:#000" data-go="5">شوفي النتيجة</button>
    </div>` : `<div class="pad hint" style="text-align:center;padding-top:14px">اختاري العباية اللي تشوفينها أحلى عليها</div>`}
  <div style="height:40px"></div>`;
}

function resultScreen() {
  const votes = {};
  state.shawri.forEach((id) => { votes[id] = BASE_VOTES[id] || 1; });
  if (state.myVote) votes[state.myVote] += 1;
  const total = Object.values(votes).reduce((a, b) => a + b, 0);
  const ranked = [...state.shawri].sort((a, b) => votes[b] - votes[a]);
  const win = byId(ranked[0]);
  const rows = ranked.map((id, i) => {
    const p = byId(id);
    const pct = Math.round(votes[id] / total * 100);
    return `<div class="bar-row"><img src="${p.img}" alt="">
      <div class="w"><div class="top"><span>${p.name}</span><b>${votes[id] === 1 ? 'صوت واحد' : votes[id] + ' أصوات'}</b></div>
      <div class="track"><div class="fill ${i === 0 ? 'win' : ''}" style="width:${pct}%"></div></div></div></div>`;
  }).join('');
  const mine = state.comment.trim();
  return `
  <div class="topbar"><h1 class="h-title" style="font-size:26px">نتيجة التصويت</h1><div class="occ" style="background:#000;color:#fff;border-radius:999px;padding:5px 14px;font-size:13px">${occasionLabel()}</div></div>
  <div class="pad muted" style="font-size:14px">صوّت ${total} من أهلك وصديقاتك</div>
  <div class="card winner">
    <img src="${win.img}" alt="${win.name}">
    <div style="display:flex;flex-direction:column;gap:6px">
      <span class="crown">${ic.crown} الفايزة</span>
      <b style="font-size:16px;line-height:1.6">${win.name}</b>
      <span style="font-size:18px;font-weight:700">${win.price} ر.س</span>
    </div>
  </div>
  <div class="card bars">${rows}</div>
  <div class="pad" style="display:flex;flex-direction:column;gap:8px;margin-top:14px">
    <b style="font-size:15px">وش قالوا</b>
    ${mine ? `<div class="quote">"${mine}" <small>- نورة</small></div>` : ''}
    <div class="quote">"لونها رسمي ويطلع عليك مرة حلو" <small>- أمي</small></div>
    <div class="quote">"خفيفة وعملية للدوام" <small>- ريم</small></div>
  </div>
  <div class="pad" style="padding-top:16px;padding-bottom:110px;display:flex;flex-direction:column;gap:10px">
    <button class="btn-black" id="buyWin">${ic.bag('#fff')} أضيفي الفايزة للسلة</button>
    <button class="btn-line" data-go="0">شاوري على عبايات ثانية</button>
  </div>
  ${navbar('me')}`;
}

/* ---------- render + events ---------- */
function staticScreen(k) {
  const v = STATIC[k];
  return `<img src="${v.img}" alt="${v.label} في تطبيق آيا" style="width:100%;display:block">
  <div style="height:100px"></div>
  ${navbar(k)}`;
}

function render() {
  const s = STEPS[state.step].key;
  const screen = document.getElementById('screen');
  screen.innerHTML = state.tab ? staticScreen(state.tab) :
    s === 'product' ? productScreen() :
    s === 'cart' ? cartScreen(false) :
    s === 'name' ? cartScreen(true) :
    s === 'share' ? shareScreen() :
    s === 'vote' ? voteScreen() : resultScreen();

  document.getElementById('steps').innerHTML = STEPS.map((st, i) =>
    `<button class="${i === state.step ? 'on' : ''}" data-step="${i}"><span>${i + 1}</span>${st.label}</button>`).join('');
  document.getElementById('explain').textContent = state.tab
    ? 'هذي شاشة ' + STATIC[state.tab].label + ' من تطبيق آيا الحالي. اضغطي السلة تحت عشان ترجعين لميزة شاوري.'
    : STEPS[state.step].text;
  document.querySelectorAll('#steps button').forEach((b) => { if (state.tab) b.classList.remove('on'); });
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('button, .dim');
  if (!t) return;
  if (t.dataset.step) return go(+t.dataset.step);
  if (t.dataset.go) return go(+t.dataset.go);
  if (t.dataset.nav) {
    if (t.dataset.nav === 'cart') return go(1);
    state.tab = t.dataset.nav;
    render();
    document.getElementById('screen').scrollTop = 0;
    return;
  }
  if (t.id === 'addShawri') {
    const id = state.productId;
    if (state.shawri.includes(id)) state.shawri = state.shawri.filter((x) => x !== id);
    else if (state.shawri.length >= MAX) return toast('الحد ' + MAX + ' عبايات');
    else { state.shawri.push(id); toast('انضافت لقائمة شاوري (' + state.shawri.length + ')'); }
    return render();
  }
  if (t.dataset.toggle) {
    const id = +t.dataset.toggle;
    if (state.shawri.includes(id)) state.shawri = state.shawri.filter((x) => x !== id);
    else if (state.shawri.length >= MAX) return toast('الحد ' + MAX + ' عبايات');
    else state.shawri.push(id);
    if (state.myVote && !state.shawri.includes(state.myVote)) state.myVote = null;
    return render();
  }
  if (t.id === 'openName') return go(2);
  if (t.dataset.occ) { state.occasion = t.dataset.occ; state.custom = ''; return render(); }
  if (t.id === 'copy') return toast('انتسخ الرابط');
  if (t.dataset.vote) { state.myVote = +t.dataset.vote; return render(); }
  if (t.id === 'buyWin') return toast('انضافت الفايزة للسلة');
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'custom') {
    state.custom = e.target.value;
    document.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', !state.custom && c.dataset.occ === state.occasion));
    const pv = document.getElementById('occPreview');
    if (pv) pv.textContent = occasionLabel();
  }
  if (e.target.id === 'comment') state.comment = e.target.value;
});

render();
