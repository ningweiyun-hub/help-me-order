/* menu-voice 共用邏輯：資料、OpenAI 翻譯、ElevenLabs 播報、菜色故事。
   每個畫面（index.html、menu-*.html）都載入這支檔案，透過 window.MT 使用。 */
(function () {
  const LANGS = [
    {code:'zh-TW', label:'繁體中文', ai:'Traditional Chinese as used in Taiwan', tts:'zh-TW'},
    {code:'zh-CN', label:'简体中文', ai:'Simplified Chinese', tts:'zh-CN'},
    {code:'en', label:'English', ai:'English', tts:'en-US'},
    {code:'nl', label:'Nederlands', ai:'Dutch', tts:'nl-NL'},
    {code:'es', label:'Español', ai:'Spanish', tts:'es-ES'},
    {code:'de', label:'Deutsch', ai:'German', tts:'de-DE'},
    {code:'fr', label:'Français', ai:'French', tts:'fr-FR'},
    {code:'ja', label:'日本語', ai:'Japanese', tts:'ja-JP'},
    {code:'ko', label:'한국어', ai:'Korean', tts:'ko-KR'},
  ];
  const STYLES = [
    {id:'bistro', label:'歐式小酒館'}, {id:'chinese', label:'中式酒樓'}, {id:'washoku', label:'日式和風'},
    {id:'chalk', label:'黑板咖啡館'}, {id:'diner', label:'美式餐館'}, {id:'nordic', label:'北歐極簡'},
  ];
  // Juice 頁面裡風格按鈕用的代號 → 我們的檔名代號
  const STYLE_ALIAS = {japanese:'washoku', chalkboard:'chalk'};
  const TAGS = {spicy:'辣', vegetarian:'素', vegan:'全素', seafood:'海鮮', pork:'豬肉', beef:'牛肉', nuts:'堅果', dairy:'乳製品', gluten:'麩質', alcohol:'含酒'};

  /* ---------- 示範菜單（沒有金鑰也能展示） ---------- */
  const SAMPLE = {
    id:'sample', demo:true, createdAt: Date.parse('2026-12-08T19:30:00Z'),
    restaurant:'Chez Lumière', city:'Paris', lat:48.8638, lng:2.3445, thumb:'images/home-2.jpg',
    src:'fr-FR', srcName:'Français', currency:'€', tasty:'', revisit:'', style:'bistro',
    intro:"Bonjour, je voudrais commander, s'il vous plaît :", outro:'Merci beaucoup !',
    sections:[
      {id:'s0', original:'Entrées', items:[
        {id:'s0i0', original:"Soupe à l'oignon gratinée", originalDesc:'Bouillon de bœuf, oignons caramélisés, croûton et comté', price:'9 €', tags:['beef','dairy','gluten']},
        {id:'s0i1', original:'Escargots de Bourgogne (6 pièces)', originalDesc:"Beurre persillé à l'ail", price:'12 €', tags:['dairy']},
        {id:'s0i2', original:'Salade de chèvre chaud', originalDesc:'Toasts de fromage de chèvre, miel, noix', price:'11 €', tags:['vegetarian','dairy','nuts','gluten']},
      ]},
      {id:'s1', original:'Plats', items:[
        {id:'s1i0', original:'Bœuf bourguignon', originalDesc:'Mijoté au vin rouge, carottes, pommes de terre', price:'22 €', tags:['beef','alcohol']},
        {id:'s1i1', original:'Confit de canard', originalDesc:'Pommes sarladaises', price:'21 €', tags:[]},
        {id:'s1i2', original:'Moules-frites', originalDesc:'Moules marinières au vin blanc, frites maison', price:'19 €', tags:['seafood','alcohol']},
        {id:'s1i3', original:'Ratatouille provençale', originalDesc:'Légumes du soleil mijotés, riz', price:'17 €', tags:['vegan']},
      ]},
      {id:'s2', original:'Desserts', items:[
        {id:'s2i0', original:'Crème brûlée à la vanille', originalDesc:'', price:'8 €', tags:['dairy']},
        {id:'s2i1', original:'Tarte Tatin, crème fraîche', originalDesc:'', price:'9 €', tags:['dairy','gluten']},
        {id:'s2i2', original:'Mousse au chocolat', originalDesc:'', price:'7 €', tags:['dairy']},
      ]},
    ],
    tr:{
      'zh-TW':{intro:'您好，我想點餐，麻煩您：', sections:{s0:'前菜', s1:'主菜', s2:'甜點'}, items:{
        s0i0:{name:'焗烤法式洋蔥湯', desc:'牛高湯加入慢炒到焦糖化的洋蔥，表面蓋上烤麵包與康堤起司焗烤。'},
        s0i1:{name:'勃根地焗田螺（6 顆）', desc:'用大蒜香芹奶油烤的蝸牛，口感像海螺，是法國經典前菜。'},
        s0i2:{name:'溫山羊起司沙拉', desc:'生菜沙拉配上烤過的山羊起司小吐司，淋蜂蜜、撒核桃。'},
        s1i0:{name:'勃根地紅酒燉牛肉', desc:'牛肉用紅酒慢燉到軟嫩，配紅蘿蔔與馬鈴薯。'},
        s1i1:{name:'油封鴨腿', desc:'鴨腿泡在鴨油裡低溫慢煮再煎脆，配鴨油香煎馬鈴薯片。'},
        s1i2:{name:'白酒淡菜佐薯條', desc:'淡菜用白酒、紅蔥頭與香芹蒸煮，附店家自製薯條。'},
        s1i3:{name:'普羅旺斯燉菜', desc:'茄子、櫛瓜、甜椒與番茄慢燉的蔬菜料理，配白飯。'},
        s2i0:{name:'香草烤布蕾', desc:'香草卡士達表面撒糖烤成脆脆的焦糖殼。'},
        s2i1:{name:'反烤蘋果塔佐酸奶油', desc:'焦糖蘋果在下、酥皮在上烤好再倒扣的蘋果塔。'},
        s2i2:{name:'巧克力慕斯', desc:'綿密輕盈的黑巧克力慕斯。'},
      }},
      'en':{intro:"Hello, I'd like to order, please:", sections:{s0:'Starters', s1:'Mains', s2:'Desserts'}, items:{
        s0i0:{name:'French Onion Soup', desc:'Beef broth with slow-caramelised onions, topped with a crouton and melted Comté.'},
        s0i1:{name:'Burgundy Snails (6)', desc:'Snails baked in garlic and parsley butter, a classic French starter.'},
        s0i2:{name:'Warm Goat Cheese Salad', desc:'Green salad with toasted goat cheese, honey and walnuts.'},
        s1i0:{name:'Beef Bourguignon', desc:'Beef slow-braised in red wine with carrots and potatoes.'},
        s1i1:{name:'Duck Confit', desc:'Duck leg slow-cooked in its own fat, then crisped; served with potatoes fried in duck fat.'},
        s1i2:{name:'Mussels and Fries', desc:'Mussels steamed in white wine with shallots and parsley, with house-made fries.'},
        s1i3:{name:'Provençal Ratatouille', desc:'Slow-cooked aubergine, courgette, peppers and tomato, served with rice.'},
        s2i0:{name:'Vanilla Crème Brûlée', desc:'Vanilla custard with a crisp caramelised sugar top.'},
        s2i1:{name:'Tarte Tatin with Crème Fraîche', desc:'Upside-down caramelised apple tart.'},
        s2i2:{name:'Chocolate Mousse', desc:'Light, airy dark chocolate mousse.'},
      }},
    },
    details:{},
  };

  // 示範菜單的菜色故事（繁中），照片在開啟時從 Wikipedia 抓
  const SAMPLE_STORIES = {
    s0i0:{badge:'巴黎小酒館經典', wiki:'French onion soup', story:'洋蔥湯在法國原本是平民料理，傳說巴黎中央市場的工人凌晨收工後會喝一碗暖身。上桌時碗很燙，先用湯匙戳破表面的起司殼再喝。'},
    s0i1:{badge:'勃根地名菜', wiki:'Escargot', story:'勃根地是法國食用蝸牛的代表產區，傳統做法是把蝸牛塞回殼裡、填滿大蒜香芹奶油後烤。店家通常附專用夾子和小叉，剩下的奶油可以用麵包沾著吃。'},
    s0i2:{badge:'', wiki:'Goat cheese', story:'山羊起司在法國中部和羅亞爾河谷很常見，烤過之後外層微焦、裡面變得軟滑，帶一點酸香。配蜂蜜和核桃是小酒館常見的組合。'},
    s1i0:{badge:'法國必吃燉菜', wiki:'Beef bourguignon', story:'來自勃根地的家常燉菜，用當地紅酒把牛肉慢燉好幾個小時，常加培根、蘑菇和小洋蔥。冬天點特別適合，醬汁可以用麵包沾乾淨。'},
    s1i1:{badge:'西南法經典', wiki:'Confit', story:'油封是法國西南部保存肉類的老方法，把鴨腿泡在鴨油裡低溫慢煮。配的 Sarladaise 馬鈴薯也是用鴨油和大蒜煎的，份量通常不小。'},
    s1i2:{badge:'', wiki:'Moules-frites', story:'淡菜配薯條其實是比利時和法國北部的國民料理。吃的時候可以用一個空殼當夾子把肉夾出來，鍋底的白酒湯汁很適合沾薯條。'},
    s1i3:{badge:'普羅旺斯家常菜', wiki:'Ratatouille', story:'起源於尼斯一帶的夏季蔬菜燉菜，把茄子、櫛瓜、甜椒和番茄用橄欖油慢慢燉軟。是法國菜單上少數一定能找到的全素選項。'},
    s2i0:{badge:'法式甜點代表', wiki:'Crème brûlée', story:'上桌前在卡士達表面撒糖再用噴槍燒成焦糖殼。用湯匙敲破那層脆殼的聲音，是吃這道甜點的樂趣之一。'},
    s2i1:{badge:'', wiki:'Tarte Tatin', story:'相傳是十九世紀 Tatin 姊妹經營的旅館意外做出來的「倒過來的蘋果塔」。常配一匙微酸的法式酸奶油，平衡焦糖的甜。'},
    s2i2:{badge:'', wiki:'Mousse', story:'法國小酒館最常見的家常甜點之一，用打發的蛋白讓黑巧克力變得輕盈。口感濃但不膩，適合吃完主菜後點一份分著吃。'},
  };

  /* ---------- 儲存 ---------- */
  const mem = {};
  function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? (mem[k] ?? d) : v; } catch (e) { return mem[k] ?? d; } }
  function store(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  const DEFAULT_SETTINGS = {oaKey:'', oaModel:'gpt-5-mini', elKey:'', elVoice:'', elVoiceName:'', elModel:'eleven_multilingual_v2', lang:'en', style:'bistro'};
  const settings = () => Object.assign({}, DEFAULT_SETTINGS, load('mt.settings', {}));
  // 2026-12-10 預設語言改成英文：之前存過的繁中設定（測試時留下的）也一次改成英文，之後使用者自己切換就照她選的
  if (!load('mt.defaultEn', false)) { const s0 = load('mt.settings', {}); if (s0.lang === 'zh-TW') { s0.lang = 'en'; store('mt.settings', s0); } store('mt.defaultEn', true); }
  const saveSettings = patch => { store('mt.settings', Object.assign(settings(), patch)); if ('lang' in patch && i18nStarted) translateAll(); };

  /* ---------- 介面語言：跟著「翻譯成」一起換 ----------
     畫面上的介面文字都以繁中寫成；這裡記住每段文字的原文，依目前語言換成對應翻譯（字典在 i18n.js）。 */
  const t = s => window.MT_I18N ? MT_I18N.translate(s, settings().lang) : s;
  const ORIG = new WeakMap(), LAST = new WeakMap(), AORIG = new WeakMap();
  const ATTRS = ['aria-label', 'placeholder', 'title'];
  let i18nStarted = false, titleOrig = null, titleLast = null;
  function trText(n) {
    if (n.parentElement && n.parentElement.closest('script,style,[translate="no"]')) return;
    const cur = n.nodeValue;
    if (LAST.get(n) !== cur) ORIG.set(n, cur); // 頁面自己改了字 → 當成新的原文
    const out = t(ORIG.get(n));
    LAST.set(n, out);
    if (out !== cur) n.nodeValue = out;
  }
  function trAttrs(el) {
    if (el.closest('[translate="no"]')) return;
    let o = AORIG.get(el); if (!o) AORIG.set(el, o = {});
    for (const a of ATTRS) {
      if (!el.hasAttribute(a)) continue;
      const cur = el.getAttribute(a);
      if (o['~' + a] !== cur) o[a] = cur;
      const out = t(o[a]); o['~' + a] = out;
      if (out !== cur) el.setAttribute(a, out);
    }
  }
  function trTree(root) {
    if (root.nodeType === 3) return trText(root);
    if (root.nodeType !== 1) return;
    trAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n; while ((n = w.nextNode())) n.nodeType === 3 ? trText(n) : trAttrs(n);
  }
  function translateAll() {
    document.documentElement.lang = settings().lang;
    if (titleOrig === null || document.title !== titleLast) titleOrig = document.title;
    titleLast = t(titleOrig); document.title = titleLast;
    trTree(document.body);
  }
  function startI18n() {
    if (i18nStarted) return; i18nStarted = true;
    translateAll();
    new MutationObserver(ms => { for (const m of ms) {
      if (m.type === 'characterData') trText(m.target);
      else if (m.type === 'attributes') trAttrs(m.target);
      else m.addedNodes.forEach(trTree);
    } }).observe(document.body, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS});
  }

  // 拍過的菜單 = 去過的餐廳，自動保存。示範餐廳（巴黎＋samples.js 的歐洲各地）排在後面，依日期新到舊。
  const SAMPLES = [Object.assign(SAMPLE, {stories: SAMPLE_STORIES}), ...(window.MT_SAMPLES || [])];
  const sampleKey = id => id === 'sample' ? 'mt.sample' : 'mt.sample.' + id;
  function visits() {
    const list = load('mt.visits', []);
    const demos = SAMPLES.map(s => Object.assign(structuredClone(s), load(sampleKey(s.id), {}))).sort((a, b) => b.createdAt - a.createdAt);
    return [...list, ...demos];
  }
  function getVisit(id) { return visits().find(v => v.id === id); }
  function saveVisit(v) {
    if (v.demo) { // 示範菜單只記住評價、翻譯快取與菜色故事
      store(sampleKey(v.id), {tasty: v.tasty, revisit: v.revisit, note: v.note, labels: v.labels, tr: v.tr, details: v.details, style: v.style});
      return;
    }
    const list = load('mt.visits', []);
    const i = list.findIndex(x => x.id === v.id);
    if (i > -1) list[i] = v; else list.unshift(v);
    store('mt.visits', list);
  }
  function deleteVisit(id) { store('mt.visits', load('mt.visits', []).filter(x => x.id !== id)); }

  const currentId = () => load('mt.current', 'sample');
  const setCurrent = id => store('mt.current', id);
  const order = () => { const o = load('mt.order', {}); return o.visitId === currentId() ? o.items || {} : {}; };
  const saveOrder = items => store('mt.order', {visitId: currentId(), items});

  const langOf = c => LANGS.find(l => l.code === c) || LANGS[0];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------- 價格 ---------- */
  function priceNum(p) { const m = String(p || '').replace(/\s/g, '').match(/\d+(?:[.,]\d{1,2})?/); return m ? parseFloat(m[0].replace(',', '.')) : 0; }
  function formatTotal(v, n) {
    const first = v.sections.flatMap(s => s.items).find(i => i.price)?.price || '';
    const num = Number.isInteger(n) ? String(n) : n.toFixed(2);
    if (!first) return num;
    return /^\D/.test(first.trim()) ? (v.currency || first.trim().match(/^\D+/)[0].trim()) + ' ' + num : num + ' ' + (v.currency || '');
  }

  /* ---------- 給畫面用的資料 ---------- */
  function view() {
    const v = getVisit(currentId()) || getVisit('sample');
    const s = settings(), L = langOf(s.lang), t = v.tr[s.lang], o = order();
    const sections = v.sections.map(sec => ({
      id: sec.id, orig: sec.original, title: t?.sections?.[sec.id] || sec.original,
      items: sec.items.map(it => {
        const tr = t?.items?.[it.id] || {};
        return {id: it.id, orig: it.original, origDesc: it.originalDesc, name: tr.name || it.original, desc: tr.desc || '',
          price: it.price, priceNum: priceNum(it.price), tags: (it.tags || []).map(x => TAGS[x]).filter(Boolean), qty: o[it.id] || 0};
      }),
    }));
    const lines = sections.flatMap(sec => sec.items).filter(i => i.qty);
    const count = lines.reduce((a, i) => a + i.qty, 0);
    const total = lines.reduce((a, i) => a + i.qty * i.priceNum, 0);
    return {
      visit: v, restaurant: v.restaurant || '菜單', city: v.city || '', srcName: v.srcName || '', srcShort: (v.src || '').split('-')[0].toUpperCase(),
      lang: s.lang, langLabel: L.label, translated: !!t, translating: !!translating[v.id + s.lang],
      intro: v.intro || '', introTr: t?.intro || '', outro: v.outro || '',
      sections, lines, count, totalText: formatTotal(v, total), style: s.style,
    };
  }

  /* ---------- 訂閱：資料變了就通知畫面重畫 ---------- */
  const listeners = [];
  const onChange = fn => listeners.push(fn);
  const emit = () => listeners.forEach(fn => { try { fn(view()); } catch (e) { console.error(e); } });

  function setQty(itemId, qty) {
    const o = order();
    if (qty > 0) o[itemId] = qty; else delete o[itemId];
    saveOrder(o); emit();
  }
  const addQty = (itemId, d) => setQty(itemId, (order()[itemId] || 0) + d);
  const clearOrder = () => { saveOrder({}); emit(); };

  /* ---------- 頁面切換 ---------- */
  function styleFile(id) { id = STYLE_ALIAS[id] || id; return 'menu-' + (STYLES.some(s => s.id === id) ? id : 'bistro') + '.html'; }
  function setStyle(id) { id = STYLE_ALIAS[id] || id; saveSettings({style: id}); const v = getVisit(currentId()); if (v) { v.style = id; saveVisit(v); } location.replace(styleFile(id)); }
  function openVisit(id) { setCurrent(id); const v = getVisit(id); location.href = styleFile(v?.style || settings().style); }
  // 從哪一版首頁進來，就回到哪一版（index.html / index-v2.html）
  const goHome = () => { location.href = load('mt.home', 'index.html'); };

  /* ---------- OpenAI ---------- */
  async function openai(messages) {
    const s = settings();
    if (!s.oaKey) throw new Error('請先到「設定」填入 OpenAI API 金鑰');
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method:'POST', headers:{'Content-Type':'application/json', Authorization:'Bearer ' + s.oaKey},
      body: JSON.stringify({model: s.oaModel || 'gpt-5-mini', messages, response_format:{type:'json_object'}}),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error('OpenAI 錯誤：' + (data.error?.message || res.status));
    const txt = data.choices?.[0]?.message?.content || '';
    try { return JSON.parse(txt); } catch (e) { const m = txt.match(/\{[\s\S]*\}/); if (m) return JSON.parse(m[0]); throw new Error('AI 回傳的格式看不懂，請再試一次'); }
  }

  const SCAN_PROMPT = target => `You read photos of restaurant menus and translate them for a traveller.
Return ONLY a JSON object:
{
 "restaurant": "restaurant name if printed, else null",
 "sourceLanguage": "BCP-47 code of the menu's main language, e.g. fr-FR",
 "sourceLanguageName": "name of that language written in that language itself, e.g. Français",
 "currency": "currency symbol or null",
 "orderIntro": "short polite sentence IN THE MENU'S LANGUAGE a customer says to start ordering",
 "orderIntroTranslated": "the same sentence in TARGET language",
 "orderOutro": "short polite closing IN THE MENU'S LANGUAGE",
 "sections": [{
   "original": "section title exactly as printed, or null",
   "translated": "section title in TARGET language",
   "items": [{
     "original": "dish name exactly as printed (keep original script and accents)",
     "originalDesc": "description exactly as printed, or empty string",
     "price": "price exactly as printed, or empty string",
     "translated": "dish name in TARGET language, as a local menu would call it",
     "desc": "one natural sentence in TARGET explaining what the dish is (main ingredients, cooking method), max 40 words",
     "tags": ["any of: spicy, vegetarian, vegan, seafood, pork, beef, nuts, dairy, gluten, alcohol — only when clearly implied"]
   }]
 }]
}
Rules: keep reading order; include every dish and drink you can read; never invent dishes.
TARGET language: ${target}.`;

  function normalize(raw, lang) {
    const v = {id:'v' + Date.now(), createdAt: Date.now(), restaurant: raw.restaurant || '', city:'', lat:null, lng:null, thumb:'',
      src: raw.sourceLanguage || '', srcName: raw.sourceLanguageName || '', currency: raw.currency || '',
      intro: raw.orderIntro || '', outro: raw.orderOutro || '', tasty:'', revisit:'', style: settings().style, sections: [], tr: {}, details: {}};
    const t = {intro: raw.orderIntroTranslated || '', sections: {}, items: {}};
    (raw.sections || []).forEach((s, si) => {
      const sid = 's' + si, sec = {id: sid, original: s.original || '', items: []};
      t.sections[sid] = s.translated || '';
      (s.items || []).forEach((it, ii) => {
        const iid = sid + 'i' + ii;
        sec.items.push({id: iid, original: it.original || '', originalDesc: it.originalDesc || '', price: it.price || '', tags: Array.isArray(it.tags) ? it.tags.filter(x => TAGS[x]) : []});
        t.items[iid] = {name: it.translated || '', desc: it.desc || ''};
      });
      if (sec.items.length) v.sections.push(sec);
    });
    v.tr[lang] = t;
    return v;
  }

  function fileToDataURL(file, max = 1800, q = 0.85) {
    return new Promise((res, rej) => {
      const img = new Image(), url = URL.createObjectURL(file);
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', q));
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error(/heic|heif/i.test(file.type + file.name) ? '這張是 HEIC 格式，這個瀏覽器讀不了，請改用 JPG／PNG 或直接用手機拍' : '無法讀取這張照片')); };
      img.src = url;
    });
  }

  function getPosition() {
    return new Promise(res => {
      if (!navigator.geolocation) return res(null);
      navigator.geolocation.getCurrentPosition(p => res({lat: p.coords.latitude, lng: p.coords.longitude}), () => res(null), {enableHighAccuracy: true, timeout: 12000, maximumAge: 120000});
    });
  }
  async function cityName(lat, lng) {
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=10&lat=${lat}&lon=${lng}&accept-language=${settings().lang}`);
      const d = await r.json();
      return d.address?.city || d.address?.town || d.address?.village || d.address?.county || '';
    } catch (e) { return ''; }
  }

  // 拍照 → 翻譯 → 自動存成一筆「去過的餐廳」，回傳新的 id
  async function scan(files) {
    const s = settings(), L = langOf(s.lang);
    const posP = getPosition();
    const imgs = await Promise.all([...files].map(f => fileToDataURL(f)));
    const thumb = await fileToDataURL(files[0], 240, 0.7);
    const raw = await openai([
      {role:'system', content: SCAN_PROMPT(L.ai)},
      {role:'user', content: [{type:'text', text: `${imgs.length} menu photo(s). TARGET language: ${L.ai}.`}, ...imgs.map(u => ({type:'image_url', image_url:{url:u, detail:'high'}}))]},
    ]);
    const v = normalize(raw, s.lang);
    if (!v.sections.length) throw new Error('照片裡沒有讀到菜色，請拍清楚、靠近一點再試');
    v.thumb = thumb;
    const pos = await posP;
    if (pos) { v.lat = pos.lat; v.lng = pos.lng; v.city = await cityName(pos.lat, pos.lng); }
    saveVisit(v); setCurrent(v.id); saveOrder({});
    return v.id;
  }

  /* ---------- 切換語言（需要時自動翻譯） ---------- */
  const translating = {};
  async function setLang(code) {
    saveSettings({lang: code});
    const v = getVisit(currentId());
    if (!v || v.tr[code]) return emit();
    translating[v.id + code] = true; emit();
    try {
      const L = langOf(code);
      const payload = {intro: v.intro, sections: v.sections.map(s => ({id: s.id, title: s.original, items: s.items.map(i => ({id: i.id, name: i.original, desc: i.originalDesc}))}))};
      const out = await openai([
        {role:'system', content:`You translate restaurant menus for a traveller. Source language: ${v.srcName} (${v.src}).
Return ONLY JSON: {"intro":"the intro sentence in TARGET","sections":{"<section id>":"section title in TARGET"},"items":{"<item id>":{"name":"dish name in TARGET, as a local menu would call it","desc":"one natural sentence in TARGET explaining what the dish is (main ingredients, cooking method), max 40 words"}}}. Include every id.`},
        {role:'user', content:`TARGET language: ${L.ai}\n` + JSON.stringify(payload)},
      ]);
      const fresh = getVisit(v.id);
      fresh.tr[code] = {intro: out.intro || '', sections: out.sections || {}, items: out.items || {}};
      saveVisit(fresh);
    } catch (e) { toast(e.message); }
    finally { delete translating[v.id + code]; emit(); }
  }

  /* ---------- 菜色照片與故事 ---------- */
  async function wikiImage(title, langPrefix) {
    if (!title) return null;
    try {
      const r = await fetch(`https://${langPrefix}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`);
      if (!r.ok) return null;
      const d = await r.json();
      const src = d.thumbnail?.source || d.originalimage?.source;
      return src ? {image: src, page: d.content_urls?.mobile?.page || d.content_urls?.desktop?.page || ''} : null;
    } catch (e) { return null; }
  }
  async function dishStory(itemId) {
    const v = getVisit(currentId()), lang = settings().lang, L = langOf(lang);
    v.details = v.details || {};
    const key = lang + '|' + itemId;
    if (v.details[key]) return v.details[key];
    const it = v.sections.flatMap(s => s.items).find(i => i.id === itemId);
    const tr = v.tr[lang]?.items?.[itemId] || {};
    const pre = v.demo && lang === 'zh-TW' && v.stories?.[itemId];
    if (pre) {
      const pic = await wikiImage(pre.wiki, 'en');
      const d = {badge: pre.badge, story: pre.story, image: pic?.image || '', page: pic?.page || ''};
      if (pic) { const fresh = getVisit(v.id); fresh.details = fresh.details || {}; fresh.details[key] = d; saveVisit(fresh); }
      return d;
    }
    const out = await openai([
      {role:'system', content:`You are a food writer helping a traveller understand a dish on a restaurant menu. Be factual; if you are not sure about a fact, leave it out.
Return ONLY JSON: {"badge":"very short tag in TARGET if the dish is a well-known local classic, e.g. a phrase meaning 'a must-eat in Austria' (max 12 characters or 4 words); empty string if it is not notable","story":"2-3 sentences in TARGET: where the dish comes from, how locals eat it, and one practical tip for ordering or eating it","wikiTitle":"exact title of the English Wikipedia article about this dish, or empty string","wikiTitleLocal":"exact title of the Wikipedia article in the menu's language, or empty string"}`},
      {role:'user', content:`TARGET language: ${L.ai}\nMenu language: ${v.srcName} (${v.src})\nRestaurant: ${v.restaurant || 'unknown'}${v.city ? ', ' + v.city : ''}\nDish as printed: ${it.original}${it.originalDesc ? ' — ' + it.originalDesc : ''}\nTranslated name: ${tr.name || ''}`},
    ]);
    const srcPrefix = (v.src || 'en').split('-')[0];
    const pic = await wikiImage(out.wikiTitle, 'en') || (srcPrefix !== 'en' ? await wikiImage(out.wikiTitleLocal, srcPrefix) : null);
    const d = {badge: out.badge || '', story: out.story || '', image: pic?.image || '', page: pic?.page || ''};
    const fresh = getVisit(v.id); fresh.details = fresh.details || {}; fresh.details[key] = d; saveVisit(fresh);
    return d;
  }

  /* ---------- 語音：ElevenLabs，沒金鑰就用手機內建 ---------- */
  const player = new Audio();
  const audioCache = new Map();
  const SILENT = (() => { const n = 400, b = new ArrayBuffer(44 + n * 2), d = new DataView(b), w = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
    w(0,'RIFF'); d.setUint32(4, 36 + n * 2, true); w(8,'WAVE'); w(12,'fmt '); d.setUint32(16,16,true); d.setUint16(20,1,true); d.setUint16(22,1,true);
    d.setUint32(24,8000,true); d.setUint32(28,16000,true); d.setUint16(32,2,true); d.setUint16(34,16,true); w(36,'data'); d.setUint32(40, n * 2, true);
    return URL.createObjectURL(new Blob([b], {type:'audio/wav'})); })();
  const elErr = (d, st) => { const x = d && d.detail; return 'ElevenLabs 錯誤：' + (typeof x === 'string' ? x : (x && (x.message || x.status)) || st); };

  async function speak(text, ttsLang, btn) {
    if (!text) return;
    try { player.src = SILENT; player.play().catch(() => {}); } catch (e) {} // iPhone 要在點擊當下先解鎖播放
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    btn && btn.classList.add('mt-busy');
    try {
      const {elKey, elVoice, elModel} = settings();
      if (elKey && elVoice) {
        const key = elVoice + '|' + elModel + '|' + text;
        let url = audioCache.get(key); // 同一句只付一次
        if (!url) {
          const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(elVoice)}?output_format=mp3_44100_128`, {
            method:'POST', headers:{'xi-api-key': elKey, 'Content-Type':'application/json', Accept:'audio/mpeg'},
            body: JSON.stringify({text, model_id: elModel || 'eleven_multilingual_v2'}),
          });
          if (!res.ok) throw new Error(elErr(await res.json().catch(() => ({})), res.status));
          url = URL.createObjectURL(await res.blob()); audioCache.set(key, url);
        }
        player.src = url; await player.play();
      } else {
        if (!('speechSynthesis' in window)) throw new Error('這個瀏覽器不支援語音播放');
        const u = new SpeechSynthesisUtterance(text); u.lang = ttsLang || 'en-US'; u.rate = .92;
        speechSynthesis.speak(u);
      }
    } catch (e) { toast(e.message); }
    finally { btn && btn.classList.remove('mt-busy'); }
  }
  const speakOriginal = (text, btn) => speak(text, (getVisit(currentId()) || SAMPLE).src, btn);
  function orderSentence() {
    const vw = view();
    const list = vw.lines.map(i => (i.qty > 1 ? i.qty + ' ' : '') + i.orig).join(', ');
    return [vw.intro, list ? list + '.' : '', vw.outro].filter(Boolean).join(' ');
  }
  const speakOrder = btn => speak(orderSentence(), (getVisit(currentId()) || SAMPLE).src, btn);

  /* 聽店員說：錄音 → ElevenLabs 語音轉文字 → 翻譯。outEl 會顯示原句與翻譯。 */
  let rec = null;
  async function listen(btn, outEl) {
    if (rec) { rec.stop(); return; }
    if (!settings().elKey) return toast('「聽店員說」需要在設定填入 ElevenLabs 金鑰');
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({audio: true}); } catch (e) { return toast('無法使用麥克風，請允許麥克風權限'); }
    const chunks = [], label = btn.innerHTML;
    rec = new MediaRecorder(stream);
    rec.ondataavailable = e => e.data.size && chunks.push(e.data);
    rec.onstop = async () => {
      stream.getTracks().forEach(t => t.stop());
      const type = rec.mimeType || 'audio/webm'; rec = null;
      btn.classList.remove('mt-rec'); btn.innerHTML = label;
      await transcribe(new Blob(chunks, {type}), outEl);
    };
    rec.start(); btn.classList.add('mt-rec'); btn.textContent = '■ 說完了，翻譯';
  }
  async function transcribe(blob, out) {
    out.hidden = false; out.innerHTML = '<div class="mt-heard-og">辨識中…</div>';
    const ext = blob.type.includes('mp4') ? 'mp4' : blob.type.includes('ogg') ? 'ogg' : 'webm';
    try {
      let data = null, err = '';
      for (const model of ['scribe_v2', 'scribe_v1']) {
        const fd = new FormData(); fd.append('model_id', model); fd.append('file', blob, 'speech.' + ext);
        const res = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {method:'POST', headers:{'xi-api-key': settings().elKey}, body: fd});
        const d = await res.json().catch(() => ({}));
        if (res.ok) { data = d; break; } err = elErr(d, res.status);
      }
      if (!data) throw new Error(err);
      const heard = (data.text || '').trim();
      if (!heard) { out.innerHTML = '<div class="mt-heard-og">沒有聽到聲音，再試一次</div>'; return; }
      out.innerHTML = `<div class="mt-heard-og">${esc(heard)}</div><div class="mt-heard-tr">翻譯中…</div>`;
      const L = langOf(settings().lang);
      const r = await openai([
        {role:'system', content:'A restaurant staff member is speaking to a foreign customer about the menu or their order. Translate what they said. Return ONLY JSON: {"translation":"..."}'},
        {role:'user', content:`TARGET language: ${L.ai}\nStaff said: ${heard}`},
      ]);
      out.innerHTML = `<div class="mt-heard-og">${esc(heard)}</div><div class="mt-heard-tr">${esc(r.translation || '')}</div>`;
    } catch (e) { out.innerHTML = `<div class="mt-heard-og">${esc(e.message)}</div>`; }
  }

  /* ---------- 共用介面（沿用主畫面的設計系統） ---------- */
  const CSS = `
  .mt-ui{font-family:'Arimo','Noto Sans TC',-apple-system,BlinkMacSystemFont,sans-serif;color:#111;-webkit-font-smoothing:antialiased}
  .mt-backdrop{position:fixed;inset:0;background:rgba(17,17,17,.36);opacity:0;pointer-events:none;transition:opacity 220ms ease;z-index:900}
  .mt-backdrop.is-open{opacity:1;pointer-events:auto}
  .mt-sheet{position:fixed;left:50%;bottom:0;width:min(430px,100%);transform:translate(-50%,100%);background:#fff;border-radius:26px 26px 0 0;padding:12px 20px calc(28px + env(safe-area-inset-bottom));transition:transform 280ms cubic-bezier(.22,1,.36,1);z-index:901;max-height:88dvh;overflow-y:auto}
  .mt-sheet.is-open{transform:translate(-50%,0)}
  .mt-handle{width:36px;height:4px;border-radius:2px;background:#dedede;margin:0 auto 14px}
  .mt-label{font-size:12px;font-weight:600;color:#888;margin-bottom:6px}
  .mt-orig{font-size:28px;font-weight:700;letter-spacing:-.5px;line-height:1.2}
  .mt-orig-desc{font-size:14px;color:#888;margin-top:6px;line-height:1.5}
  .mt-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px}
  .mt-price{font-size:17px;font-weight:700}
  .mt-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:48px;border:none;border-radius:40px;background:#111;color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer;margin-top:14px}
  .mt-btn.is-light{background:#f7f7f7;color:#111;border:1.5px solid #f0f0f0}
  .mt-btn:active{transform:scale(.98)}
  .mt-busy{opacity:.55;pointer-events:none}
  .mt-rec{background:#ff3b7f!important;color:#fff!important}
  .mt-divider{height:1px;background:#f0f0f0;margin:18px 0}
  .mt-name{font-size:18px;font-weight:700;letter-spacing:-.3px}
  .mt-desc{font-size:14px;line-height:1.6;margin-top:6px;color:#111}
  .mt-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
  .mt-tags span{padding:5px 10px;border-radius:40px;background:#f7f7f7;font-size:11px;font-weight:700;color:#888}
  .mt-story{margin-top:4px}
  .mt-photo{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:20px;background:#f5f5f5;display:block}
  .mt-badge{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:40px;background:#effeae;color:#24410b;font-size:12px;font-weight:700;margin:12px 0 6px}
  .mt-story p{font-size:14px;line-height:1.65;margin:6px 0 0}
  .mt-credit{font-size:11px;color:#999;margin-top:6px}
  .mt-credit a{color:#999}
  .mt-skel{height:14px;border-radius:7px;background:linear-gradient(90deg,#f4f4f4,#ececec,#f4f4f4);background-size:200% 100%;animation:mtShimmer 1.2s linear infinite;margin-top:8px}
  .mt-stepper{display:flex;align-items:center;justify-content:center;gap:22px;margin-top:18px}
  .mt-stepper button{width:44px;height:44px;border-radius:50%;border:1.5px solid #f0f0f0;background:#f7f7f7;font:inherit;font-size:22px;font-weight:600;cursor:pointer;color:#111}
  .mt-stepper span{font-size:24px;font-weight:700;min-width:28px;text-align:center}
  .mt-heard{margin-top:14px;padding:14px;border-radius:18px;background:#f7f7f7}
  .mt-heard-og{font-size:14px;color:#888}
  .mt-heard-tr{font-size:18px;font-weight:700;margin-top:6px;line-height:1.4}
  .mt-toast{position:fixed;top:calc(14px + env(safe-area-inset-top));left:50%;transform:translateX(-50%) translateY(-12px);background:#111;color:#fff;padding:9px 16px;border-radius:40px;font-size:13px;font-weight:600;opacity:0;pointer-events:none;transition:opacity 200ms ease,transform 200ms ease;z-index:1000;max-width:calc(100% - 32px);text-align:center}
  .mt-toast.is-visible{opacity:1;transform:translateX(-50%) translateY(0)}
  .mt-loading{position:fixed;inset:0;z-index:950;background:rgba(255,255,255,.94);display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:30px;text-align:center;font-size:15px;font-weight:600;white-space:pre-line}
  .mt-loading.is-open{display:flex}
  .mt-spinner{width:52px;height:52px;border-radius:16px;background:#111;display:grid;place-items:center}
  .mt-spinner::after{content:'';width:22px;height:22px;border-radius:50%;border:2.5px solid #effeae;border-right-color:transparent;animation:mtSpin .8s linear infinite}
  @keyframes mtSpin{to{transform:rotate(360deg)}}
  @keyframes mtShimmer{to{background-position:-200% 0}}
  /* 真的手機上：用系統狀態列，不顯示設計稿的 9:41 假狀態列 */
  @media (max-width:430px){.status-bar{display:none!important}.app-shell{padding-top:env(safe-area-inset-top)}}
  `;
  let ui = null;
  function ensureUI() {
    if (ui) return ui;
    const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
    const wrap = document.createElement('div'); wrap.className = 'mt-ui';
    wrap.innerHTML = `<div class="mt-backdrop"></div><div class="mt-sheet" role="dialog" aria-modal="true"></div><div class="mt-toast" role="status" aria-live="polite"></div>
      <div class="mt-loading"><div class="mt-spinner"></div><div class="mt-loading-text"></div></div>`;
    document.body.append(wrap);
    ui = {backdrop: wrap.querySelector('.mt-backdrop'), sheet: wrap.querySelector('.mt-sheet'), toast: wrap.querySelector('.mt-toast'), loading: wrap.querySelector('.mt-loading')};
    ui.backdrop.onclick = closeSheet;
    return ui;
  }
  let toastTimer;
  function toast(msg) { const u = ensureUI(); u.toast.textContent = msg; u.toast.classList.add('is-visible'); clearTimeout(toastTimer); toastTimer = setTimeout(() => u.toast.classList.remove('is-visible'), 3200); }
  function loading(msg) { const u = ensureUI(); u.loading.querySelector('.mt-loading-text').textContent = msg || ''; u.loading.classList.toggle('is-open', !!msg); }
  function openSheet(html, onClick) { const u = ensureUI(); u.sheet.innerHTML = '<div class="mt-handle"></div>' + html; u.sheet.onclick = onClick || null; u.backdrop.classList.add('is-open'); u.sheet.classList.add('is-open'); return u.sheet; }
  function closeSheet() { if (!ui) return; ui.backdrop.classList.remove('is-open'); ui.sheet.classList.remove('is-open'); }

  /* 菜色詳情：放大原文、播放原文、照片與在地故事、加點 */
  function openDish(itemId) {
    const vw = view(), it = vw.sections.flatMap(s => s.items).find(i => i.id === itemId);
    if (!it) return;
    const draw = () => {
      const q = order()[itemId] || 0;
      const sheet = openSheet(`
        <div class="mt-label">原文 · ${esc(vw.srcName)}</div>
        <div class="mt-orig">${esc(it.orig)}</div>
        ${it.origDesc ? `<div class="mt-orig-desc">${esc(it.origDesc)}</div>` : ''}
        <button type="button" class="mt-btn" data-mt="speak">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>
          <span>播放原文</span></button>
        <div class="mt-divider"></div>
        <div class="mt-row" style="margin-top:0"><div class="mt-name">${esc(it.name)}</div>${it.price ? `<div class="mt-price">${esc(it.price)}</div>` : ''}</div>
        ${it.desc ? `<div class="mt-desc">${esc(it.desc)}</div>` : ''}
        ${it.tags.length ? `<div class="mt-tags">${it.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
        <div class="mt-divider"></div>
        <div class="mt-story" id="mtStory"><div class="mt-photo"></div><div class="mt-skel" style="width:40%"></div><div class="mt-skel"></div><div class="mt-skel" style="width:85%"></div></div>
        <div class="mt-stepper"><button type="button" data-mt="dec" aria-label="減一份">−</button><span>${q}</span><button type="button" data-mt="inc" aria-label="加一份">＋</button></div>
        <button type="button" class="mt-btn" data-mt="done">${q ? '完成' : '加入點餐'}</button>`, e => {
          const b = e.target.closest('[data-mt]'); if (!b) return;
          const a = b.dataset.mt;
          if (a === 'speak') speakOriginal(it.orig, b);
          if (a === 'inc' || a === 'dec') { addQty(itemId, a === 'inc' ? 1 : -1); const n = order()[itemId] || 0; sheet.querySelector('.mt-stepper span').textContent = n; sheet.querySelector('[data-mt="done"]').textContent = n ? '完成' : '加入點餐'; }
          if (a === 'done') { if (!order()[itemId]) addQty(itemId, 1); closeSheet(); }
        });
      fillStory(sheet.querySelector('#mtStory'), itemId);
    };
    draw();
  }
  async function fillStory(box, itemId) {
    try {
      const d = await dishStory(itemId);
      if (!box.isConnected) return;
      box.innerHTML = `${d.image ? `<img class="mt-photo" src="${esc(d.image)}" alt="" loading="lazy">` : ''}
        ${d.badge ? `<div class="mt-badge">★ ${esc(d.badge)}</div>` : ''}
        ${d.story ? `<p style="font-size:14px;line-height:1.65;margin:${d.badge ? 0 : 12}px 0 0">${esc(d.story)}</p>` : ''}
        <div class="mt-credit">${d.image ? `照片：<a href="${esc(d.page)}" target="_blank" rel="noopener">Wikipedia</a> · ` : ''}介紹由 AI 整理，僅供參考</div>`;
    } catch (e) {
      if (box.isConnected) box.innerHTML = `<div class="mt-credit">${esc(e.message)}</div>`;
    }
  }

  window.MT = {store, LANGS, STYLES, TAGS, settings, saveSettings, visits, getVisit, saveVisit, deleteVisit, currentId, setCurrent,
    view, onChange, setQty, addQty, clearOrder, setStyle, styleFile, openVisit, goHome, setLang, scan,
    speak, speakOriginal, speakOrder, orderSentence, listen, dishStory, openDish, openSheet, closeSheet, toast, loading, esc, langOf, t};
  // 菜單頁的設計稿是以巴黎那間示範餐廳畫的：換成別間餐廳時，把寫死的店名與巴黎字樣換成這間的
  function adaptMenuPage() {
    if (!/menu-/.test(location.pathname)) return;
    const v = getVisit(currentId()) || SAMPLE;
    if (v.id === 'sample') return;
    const name = v.restaurant || '';
    document.title = document.title.replace('Chez Lumière', name);
    document.querySelectorAll('[aria-label*="Chez Lumière"]').forEach(e => e.setAttribute('aria-label', e.getAttribute('aria-label').replace('Chez Lumière', name)));
    const eyebrow = document.querySelector('.menu-eyebrow'); if (eyebrow) eyebrow.textContent = v.city || name;
    const sub = document.querySelector('.board-sub'); if (sub) sub.textContent = '✦ 今日菜單 ✦';
  }
  document.addEventListener('DOMContentLoaded', () => { ensureUI(); adaptMenuPage(); startI18n(); });
})();
