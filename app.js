(function () {
'use strict';

var D = window.LINGNAN;
if (!D) { return; }

/* 照片：倉庫主用 assets-svg/*.svg（內嵌 base64 JPEG），失敗時回退 assets/*.jpg */
function photoPath(name) { return 'assets-svg/' + name + '.svg'; }
function setPhoto(img, name) {
  if (!img) { return; }
  img.addEventListener('error', function () {
    if (img.getAttribute('data-photo-fallback') === '1') { img.removeAttribute('src'); return; }
    img.setAttribute('data-photo-fallback', '1');
    img.src = 'assets/' + name + '.jpg';
  });
  img.src = photoPath(name);
}

/* ------------------------------------------------------------------
   文案擴展：data.js 未收錄、但 SPEC 指定要出現的詞條（同樣中英雙份）
   data.js 裏已有的文案一律直接讀 data.js，不在這裏重複。
   ------------------------------------------------------------------ */
var UI_EXT = {
  'brand.name':   { zh: '嶺南慢行', en: 'Lingnan Slow Walks' },
  'brand.claim':  { zh: '先選一個心情，路線自己畫出來。',
                    en: 'Pick a mood. The route draws itself.' },
  'brand.claim2': { zh: '路線是有人行出來的，不是算出來的。',
                    en: 'Someone walked this route. Nobody computed it.' },
  'ui.skip':      { zh: '跳到內容', en: 'Skip to content' },
  'ui.nav_main':  { zh: '章節導航', en: 'Sections' },
  'ui.micro_route':   { zh: '路線', en: 'Route' },
  'ui.micro_shop':    { zh: '街坊店', en: 'Shop' },
  'ui.micro_about':   { zh: '這個網站', en: 'About' },
  'ui.micro_source':  { zh: '來源與隱私', en: 'Sources' },
  'ui.laying_map': { zh: '正在鋪開地圖…', en: 'Laying out the map…' },
  'ui.route_ready':{ zh: '路線已生成', en: 'Route ready' },
  'ui.map_failed':{ zh: '地圖沒畫出來。刷新一次，或者直接看下面的路線文字版。',
                    en: 'The map did not render. Refresh, or read the text route below.' },
  'ui.no_route':  { zh: '先在上面選一個心情，路線會自己畫出來。',
                    en: 'Pick a mood above and the route draws itself.' },
  'ui.why_label': { zh: '為什麼給你這條：', en: 'Why this route: ' },
  'ui.why_mood_cheap':  { zh: '要吃 30 塊以內', en: 'a cheap bowl' },
  'ui.why_mood_sunset': { zh: '要看日落', en: 'a sunset' },
  'ui.why_mood_quiet':  { zh: '要避開人多的地方', en: 'quieter streets' },
  'ui.why_mood_solo':   { zh: '要一個人待着', en: 'an hour alone' },
  'ui.why_mood_rainy':  { zh: '下雨不想走遠', en: 'staying close' },
  'ui.why_mood_late':   { zh: '要吃宵夜', en: 'a late bite' },
  'ui.why_start':   { zh: '建議 {t} 出發', en: 'leave at {t}' },
  'ui.why_evening':  { zh: '傍晚出發', en: 'evening start' },
  'ui.why_night':    { zh: '夜裏出發', en: 'night start' },
  'ui.why_morning':  { zh: '早上出發', en: 'morning start' },
  'ui.why_afternoon':{ zh: '下午出發', en: 'afternoon start' },
  'ui.why_quiet':    { zh: '少人優先', en: 'quieter streets' },
  'ui.why_budget':   { zh: '預算以內', en: 'within budget' },
  'ui.change_mood': { zh: '換一個心情', en: 'Change mood' },
  'ui.prev_stop':   { zh: '上一站', en: 'Previous stop' },
  'ui.next_stop':   { zh: '下一站', en: 'Next stop' },
  'ui.reset_view':  { zh: '重置視圖', en: 'Reset view' },
  'ui.see_stop':    { zh: '看這一站', en: 'See this stop' },
  'ui.see_shop':    { zh: '看這家店', en: 'See this shop' },
  'ui.walk':        { zh: '步行', en: 'Walk' },
  'ui.stay':        { zh: '停留', en: 'Stay' },
  'ui.start':       { zh: '建議出發', en: 'Leave at' },
  'ui.total_time':  { zh: '總時間', en: 'Total time' },
  'ui.distance':    { zh: '距離', en: 'Distance' },
  'ui.map_label':   { zh: '手繪示意地圖 · 非實測', en: 'Hand-drawn schematic · not surveyed' },
  'ui.kind':        { zh: '類型', en: 'Kind' },
  'ui.hours':       { zh: '營業時間', en: 'Hours' },
  'ui.cash':        { zh: '收付方式', en: 'Payment' },
  'ui.note':        { zh: '備註', en: 'Note' },
  'ui.students':    { zh: '學生校正', en: 'Student corrections' },
  'ui.updated':     { zh: '更新', en: 'Updated' },
  'ui.total':       { zh: '合計', en: 'Total' },
  'ui.to_verify':   { zh: '待核實', en: 'to be verified' },
  'ui.ledger_note': { zh: '待核實 · 金額為演示估算，真實價格以店鋪當日標價為準',
                      en: 'To be verified · demo estimates; real prices follow the shop on the day' },
  'ui.money_split': { zh: '錢是怎麼被分走的？', en: 'Where does the money go?' },
  'ui.calibrated':  { zh: '已校正 · 只存在本機', en: 'Corrected · stored on this device' },
  'ui.saved':       { zh: '已記錄在本機瀏覽器', en: 'Saved in this browser' },
  'ui.close':       { zh: '關閉', en: 'Close' },
  'ui.noscript_note': { zh: '語言切換需要 JavaScript；所有中文內容在無腳本時依然可讀。',
                        en: 'Language switching needs JavaScript; all Chinese content still reads without it.' },
  'ui.map_title':   { zh: '屯門一帶的手繪示意地圖', en: 'Hand-drawn schematic map of Tuen Mun' },
  'ui.film_title':  { zh: '沿路一站一站行', en: 'Walk it, stop by stop' },
  'ui.film_label':  { zh: '路線膠片條', en: 'Route film strip' },
  'ui.film_hint':   { zh: '方向鍵左右切換，或者直接點一格', en: 'Arrow keys to move, or click a frame' },
  'ui.film_fig':    { zh: '圖', en: 'Fig.' },
  'ui.film_start':  { zh: '起點', en: 'Start' },
  'ui.film_stop':   { zh: '第 {n} 站 · {t}', en: 'Stop {n} · {t}' },
  /* 同行卡文案：data.js 的 ui 為主，此處為資料層被重新生成時的兜底副本 */
  'ui.card_make'      : { zh: '做一張卡', en: 'Make a card' },
  'ui.card_sub'       : { zh: '同行卡 · COMPANY CARD', en: 'Company card' },
  'ui.card_title'     : { zh: '嶺南慢行 · 同行卡', en: 'Lingnan Slow Walks · Company Card' },
  'ui.card_note'      : { zh: '卡上冇人氣分數。只有一個人、一個時間。', en: 'No scores on this card. One person, one time.' },
  'ui.card_with'      : { zh: '和誰', en: 'With whom' },
  'ui.card_leave'     : { zh: '幾點出發', en: 'Leaving at' },
  'ui.card_end'       : { zh: '落腳', en: 'End at' },
  'ui.card_each'      : { zh: '每人預算', en: 'Budget each' },
  'ui.card_slot_label' : { zh: '幾點集合', en: 'Meet at' },
  'ui.card_shop_label' : { zh: '落腳邊', en: 'End at' },
  'ui.card_route_label' : { zh: '路線', en: 'Route' },
  'ui.card_ppl1'      : { zh: '一個人', en: 'Myself' },
  'ui.card_ppl2'      : { zh: '兩個人', en: 'Two of us' },
  'ui.card_ppl3'      : { zh: '三四個', en: 'Three or four' },
  'ui.card_pax1'      : { zh: '1 PAX', en: '1 PAX' },
  'ui.card_pax2'      : { zh: '2 PAX', en: '2 PAX' },
  'ui.card_pax3'      : { zh: '4 PAX', en: '4 PAX' },
  'ui.card_leave_sub' : { zh: '出發', en: 'LEAVE' },
  'ui.card_end_sub'   : { zh: '落腳', en: 'END AT' },
  'ui.card_each_sub'  : { zh: '每人', en: 'EACH' },
  'ui.card_budget_any' : { zh: '唔理價錢', en: 'Any price' },
  'ui.card_people_n'  : { zh: '{n} 人', en: '{n} people' },
  'ui.card_meet'      : { zh: '集合', en: 'Meet' },
  'ui.card_stay'      : { zh: '停', en: 'stay' },
  'ui.card_min'       : { zh: '分鐘', en: 'min' },
  'ui.card_km'        : { zh: '公里', en: 'km' },
  'ui.card_walk'      : { zh: '行過去', en: 'Walk over' },
  'ui.card_delivery'  : { zh: '叫外賣', en: 'Order in' },
  'ui.card_open_now'  : { zh: '而家開住', en: 'open now' },
  'ui.card_shut_now'  : { zh: '到咗閂咗', en: 'shut when we arrive' },
  'ui.card_open_txt'  : { zh: '仲開住', en: 'still open' },
  'ui.card_shut_txt'  : { zh: '已經閂咗', en: 'already shut' },
  'ui.card_why'       : { zh: '你揀咗 {slot} 出發，{shop}{status}，所以卡係咁排。', en: 'You picked {slot}; {shop} was {status}, so the card reads like this.' },
  'ui.card_delta'     : { zh: '多咗 {n}，夠食多 {m} 碗。', en: '{n} more — that is {m} extra bowls.' },
  'ui.card_tag_title' : { zh: '店舖人文標籤', en: 'Shop tags' },
  'ui.card_micro'     : { zh: '此卡由發起人自行填寫 · 不代表任何平台推薦 · 票上冇人氣分數', en: 'Written by the sender · not a platform pick · no popularity scores on this card' },
  'ui.card_stub_title' : { zh: '副券 · 這一趟的記錄', en: 'STUB · the record of this trip' },
  'ui.card_stub_body' : { zh: '碰面之後撕下呢半張。', en: 'Tear this half off when you meet.' },
  'ui.card_seal'      : { zh: '已撕開', en: 'TORN' },
  'ui.card_tear'      : { zh: '撕開，交畀佢', en: 'Tear it, hand it over' },
  'ui.card_tear_hint' : { zh: '按住票面或者「撕開」個拉片，向上一拉就撕得開；拉落副券一樣得。', en: 'Press the card or the pull tab and drag up to tear. Dragging the stub down works too.' },
  'ui.card_copy'      : { zh: '複製連結', en: 'Copy link' },
  'ui.card_copy2'     : { zh: '複製', en: 'Copy' },
  'ui.card_back'      : { zh: '收返張卡', en: 'Put it back' },
  'ui.card_share_title' : { zh: '卡已經撕開', en: 'Card torn' },
  'ui.card_share_body' : { zh: '把上半張發畀佢。對方打開連結，見到同一張卡。', en: 'Send the top half. When they open the link they see the same card.' },
  'ui.card_share_close' : { zh: '閂咗佢', en: 'Close' },
  'ui.card_copied'    : { zh: '連結已複製', en: 'Link copied' },
  'ui.card_archive'   : { zh: '你做過的卡', en: 'Cards you have made' },
  'ui.card_footer_line' : { zh: '嶺南慢行 · 由學生共建。沒有公司，沒有廣告，沒有演算法。', en: 'Lingnan Slow Walks · Built by students. No company, no ads, no algorithm.' },
  'ui.cardchapter_title': { zh: '同行卡', en: 'Company card' },
  'ui.cardchapter_sub': { zh: '一張卡，一個人，一個時間。撕開，交畀佢。', en: 'One card, one person, one time. Tear it and hand it over.' },
  'ui.cardchapter_body': { zh: '上面揀好嘅路線、時段、人數、預算同落腳店，會印成一張票。印好之後撕開：上半張交畀同路嘅人，下半張係你自己嘅記錄。票上冇人氣分數，亦冇廣告位。', en: 'The route, the hour, the number of people, the budget and the shop you end at are all printed on one ticket. Tear it: the top half goes to whoever is coming, the bottom half is your own record. No popularity scores on it, and no ad slots.' },
  'ui.cardchapter_note': { zh: '要先揀一個心情，路線先畫得出嚟。', en: 'Pick a mood first and the route draws itself.' },
  'ui.dp_title': { zh: '一日四頁', en: 'One day, four pages' },
  'ui.dp_sub': { zh: '同一條路，四個鐘數。一頁一格，慢慢揭。', en: 'One route, four hours of the day. One page at a time.' },
  'ui.dp_prev': { zh: '上一頁', en: 'Previous page' },
  'ui.dp_next': { zh: '下一頁', en: 'Next page' },
  'ui.dp_dots': { zh: '四個時刻', en: 'Four times of day' },
  'ui.dp_open': { zh: '呢個鐘數仲開住', en: 'Still open at this hour' },
  'ui.dp_open_short': { zh: '仲開住', en: 'Open' },
  'ui.dp_summary': { zh: '{at} · {n} 間仲開住', en: '{at} · {n} still open' },
  'ui.dp_page': { zh: '第 {n} 頁', en: 'Page {n}' },
  'ui.ledger_title': { zh: '街坊名錄', en: 'Neighbour directory' },
  'ui.ledger_sub': { zh: '24 家店，開關時間同地址都寫低。揀類別、限人均，慢慢睇。', en: '24 shops with hours and addresses. Filter by kind and by price.' },
  'ui.ledger_cat': { zh: '類別', en: 'Kind' },
  'ui.ledger_price': { zh: '人均上限', en: 'Price cap' },
  'ui.ledger_count': { zh: '顯示 {n} 間店', en: 'Showing {n} shops' },
  'ui.ledger_empty': { zh: '冇符合嘅店。放寬個人均上限先。', en: 'Nothing matches. Raise the price cap first.' },
  'ui.ledger_address': { zh: '地址', en: 'Address' },
  'ui.ledger_hours': { zh: '營業時間', en: 'Hours' },
  'ui.ledger_pp': { zh: '人均', en: 'Per head' },
  'ui.cat_all': { zh: '全部', en: 'All' },
  'ui.cat_coffee': { zh: '咖啡', en: 'Coffee' },
  'ui.cat_diner': { zh: '茶餐廳', en: 'Diner' },
  'ui.cat_soup': { zh: '糖水', en: 'Sweet soup' },
  'ui.cat_bakery': { zh: '麵包', en: 'Bakery' },
  'ui.cat_cart': { zh: '車仔麵', en: 'Cart noodles' },
  'ui.cat_herbal': { zh: '涼茶', en: 'Herbal tea' },
  'ui.cat_west': { zh: '西式', en: 'Western' },
  'ui.cat_dessert': { zh: '甜品', en: 'Dessert' },
  'ui.cat_matcha': { zh: '抹茶', en: 'Matcha' },
  'ui.price_all': { zh: '唔限價', en: 'Any price' },
  'ui.price_30': { zh: '30 蚊以內', en: 'Under HK$30' },
  'ui.price_50': { zh: '50 蚊以內', en: 'Under HK$50' },
  'ui.price_80': { zh: '80 蚊以內', en: 'Under HK$80' },
  'ui.onnow_title': { zh: '今晚仲開住', en: 'Still open tonight' },
  'ui.onnow_sub': { zh: '跟住你上面揀嘅時段計：呢個鐘數，邊幾間仲開住。', en: 'Based on the time slot you picked above: these are the shops still open.' },
  'ui.onnow_note': { zh: '{at} · {n} 間仲開住', en: '{at} · {n} still open' },
  'ui.onnow_none': { zh: '呢個鐘數全部閂咗。行去下一個時段啦。', en: 'Everything is shut at this hour. Try another time slot.' },
  'ui.money_title': { zh: '錢從哪來', en: 'Where the money goes' },
  'ui.money_sub': { zh: '同一碗粉麵，行過去食，或者叫外賣。差額去咗邊。', en: 'The same bowl of noodles: eat in, or order in. Here is where the difference goes.' },
  'ui.money_legend': { zh: '錢嘅拆解', en: 'How it splits up' },
  'ui.money_note': { zh: '{shop} 一碗 {food} 蚊，行過去食 {walk} 蚊，叫外賣要 {total} 蚊。當中 {diff} 蚊係平台抽成、配送、包裝同隱藏加價——冇一蚊係俾廚師。', en: 'A {food} HK$ bowl at {shop}: {walk} HK$ eating in, {total} HK$ delivered. {diff} HK$ of that is commission, delivery, packaging and mark-up — none of it reaches the cook.' },
  'ui.money_rates': { zh: '平台真實抽成', en: 'Real platform rates' },
  'ui.trails_title': { zh: '山徑檔案', en: 'Trail files' },
  'ui.trails_sub': { zh: '三條山徑：長度、需時、難度、沿途有咩，全部寫低。', en: 'Three trails: length, time, difficulty and what is along the way.' },
  'ui.trail_len': { zh: '長度', en: 'Length' },
  'ui.trail_time': { zh: '需時', en: 'Time' },
  'ui.trail_level': { zh: '難度', en: 'Difficulty' },
  'ui.trail_tip': { zh: '貼士', en: 'Tip' },
  'ui.shots_title': { zh: '拍照點', en: 'Photo spots' },
  'ui.shots_sub': { zh: '五個位，各自嘅最佳時間同點樣構圖。', en: 'Five spots, the best hour for each, and how to frame it.' },
  'ui.shots_when': { zh: '最佳時間', en: 'Best time' },
  'ui.shots_tip': { zh: '構圖提示', en: 'How to frame it' },
};

var LS_CALIB = 'lingnan_calibrated_v1';
var LS_MINE = 'lingnan_my_route_v1';
var LS_EGGS = 'lingnan_eggs_v1';
var LS_CARDS = 'lingnan_cards_v1';

var MOOD_BUDGET = { cheap: 30, sunset: 60, quiet: 30, solo: 60, rainy: 40, late: 40 };

var state = {
  lang: 'zh',
  phase: 'S0',
  moodId: null,
  routeId: null,
  stopIndex: 0,
  shopId: null,
  drawerOpener: null,
  modalOpen: false,
  modalOpener: null,
  zoom: 1,
  panX: 0,
  panY: 0,
  slot: 'dusk',
  budgetId: 'bany',
  myRoute: [],
  myRouteOpen: false,
  placeId: null,
  placeOpener: null,
  rollIds: [],
  foundEggs: {},
  rollTimer: null,
  currentRoute: null
};

var toastTimer = null;
var swapTimer = null;

/* ---------------- tiny helpers ---------------- */
function $(sel, root) { return (root || document).querySelector(sel); }
function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined && text !== null) n.textContent = text;
  return n;
}
function svg(tag, attrs) {
  var n = document.createElementNS('http://www.w3.org/2000/svg', tag);
  if (attrs) { Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); }); }
  return n;
}
function reduceMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function dig(root, path) {
  var parts = path.split('.'), cur = root;
  for (var i = 0; i < parts.length; i++) {
    if (cur === null || cur === undefined) { return undefined; }
    cur = cur[parts[i]];
  }
  return cur;
}
function pick(v, lang) {
  if (v === null || v === undefined) { return ''; }
  if (typeof v === 'object') {
    if (v[lang] !== undefined) { return v[lang]; }
    if (v.zh !== undefined) { return v.zh; }
    if (v.en !== undefined) { return v.en; }
    return '';
  }
  return v;
}
function t(path) {
  var v = (UI_EXT[path] !== undefined) ? UI_EXT[path] : dig(D, path);
  if (v === undefined) { v = dig(UI_EXT, path); }
  if (v === undefined) { return path; }
  var out = pick(v, state.lang);
  return typeof out === 'string' ? out : '';
}

/* ---------------- 手繪貼紙 ---------------- */
function stickerEl(id, variant, corner) {
  var wrap = el('span', 'sticker ' + variant + ' sticker-corner ' + (corner || ''));
  wrap.setAttribute('aria-hidden', 'true');
  var fig = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  fig.setAttribute('viewBox', '0 0 48 48');
  fig.setAttribute('focusable', 'false');
  var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', '#st-' + id);
  fig.appendChild(use);
  wrap.appendChild(fig);
  return wrap;
}

/* ---------------- i18n ---------------- */
function applyI18n(root) {
  var scope = root || document;
  $$('[data-i18n]', scope).forEach(function (node) {
    var val = t(node.getAttribute('data-i18n'));
    if (typeof val === 'string' && val) { node.textContent = val; }
  });
  $$('[data-i18n-attr]', scope).forEach(function (node) {
    node.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var bits = pair.split(':');
      if (bits.length === 2) {
        var val = t(bits[1].trim());
        if (val) { node.setAttribute(bits[0].trim(), val); }
      }
    });
  });
}
function renderBadge() {
  var badge = $('#badge');
  if (!badge) { return; }
  var parts = String(pick(D.meta.promise, state.lang)).split('·');
  badge.textContent = parts.length >= 3 ? (parts[0].trim() + ' · ' + parts[2].trim()) : String(pick(D.meta.promise, state.lang));
}
function setLang(lang) {
  if (swapTimer) { clearTimeout(swapTimer); swapTimer = null; }
  document.body.classList.add('is-swapping');
  swapTimer = setTimeout(function () {
    state.lang = lang;
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-Hant-HK' : 'en-HK');
    document.documentElement.setAttribute('data-lang', lang);
    document.title = t('brand.name') + ' · ' + (state.lang === 'en' ? 'Anti-algorithm walking map for Lingnan students' : '給嶺大學生的反套路找飯搭子與散步地圖');
    applyI18n(document);
    renderBadge();
    renderMoods();
    renderSlots();
    renderBudgets();
    renderRefuse();
    renderRoute();
    renderMyRoute();
    renderPlaceCard();
    updateEggCounter();
    drawRoll();
    renderEras();
    buildDayPages();
    renderShopLedger();
    renderOpenNow();
    renderMoney();
    renderTrails();
    renderShots();
    announce('');
    var mt = $('#mapTitle');
    if (mt) { mt.textContent = t('ui.map_title'); }
    if (state.shopId) { renderDrawer(); }
    if (state.modalOpen) { renderModal(); }
    if (cardState.open) {
      renderCard();
      renderCardArchive();
      var cardLang = $('#cardLangBtn');
      if (cardLang) { cardLang.textContent = state.lang === 'zh' ? 'EN' : '中'; }
    }
    document.body.classList.remove('is-swapping');
  }, 80);
}

/* ---------------- toast ---------------- */
function toast(msg, isError) {
  var node = $('#toast');
  if (!node) { return; }
  node.textContent = msg;
  node.classList.toggle('is-error', !!isError);
  node.hidden = false;
  if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
  if (!isError) {
    toastTimer = setTimeout(function () { node.hidden = true; }, 3500);
  }
}
function announce(msg) {
  var live = $('#liveRegion');
  if (live) { live.textContent = msg; }
}

/* ---------------- moods ---------------- */
function renderMoods() {
  var host = $('#moodGrid');
  if (!host) { return; }
  host.innerHTML = '';
  D.moods.forEach(function (m, i) {
    var b = el('button', 'sticky tone-' + (i % 4) + (i === 0 ? ' is-lead' : '') + (m.id === state.moodId ? ' is-on' : ''));
    b.type = 'button';
    b.setAttribute('data-mood', m.id);
    b.setAttribute('aria-pressed', m.id === state.moodId ? 'true' : 'false');
    b.appendChild(el('span', 'mood-num', (i + 1 < 10 ? '0' : '') + (i + 1)));
    b.appendChild(el('span', 'mood-label reveal-line', pick(m.label, state.lang)));
    b.appendChild(el('span', 'mood-sub', pick(m.sub, state.lang)));
    b.addEventListener('click', function () { onMoodPick(m); });
    host.appendChild(b);
  });
  if (state.moodId) { host.classList.add('has-selection'); } else { host.classList.remove('has-selection'); }
  stagger('.mood-grid > *');
  observeReveals(host);
}

function timeBand(hhmm) {
  var v = String(hhmm || '12:00');
  var parts = v.split(':');
  var h = parseInt(parts[0], 10);
  var m = parseInt(parts[1] || '0', 10);
  var mins = h * 60 + m;
  if (mins >= 16 * 60 + 30 && mins <= 19 * 60 + 30) { return 'evening'; }
  if (mins > 19 * 60 + 30) { return 'night'; }
  if (mins < 11 * 60) { return 'morning'; }
  return 'afternoon';
}
function moodForRoute(routeId) {
  for (var i = 0; i < D.moods.length; i++) {
    var m = D.moods[i];
    if (m.byTime && m.byTime[state.slot] === routeId) { return m; }
  }
  for (var j = 0; j < D.moods.length; j++) {
    if (D.moods[j].route === routeId) { return D.moods[j]; }
  }
  return null;
}
function routeShopPrice(route) {
  var shop = D.shops[route.endShop];
  if (!shop || !shop.menu || !shop.menu.length) { return Infinity; }
  var min = Infinity;
  shop.menu.forEach(function (m) { if (m.price < min) { min = m.price; } });
  return min;
}
function routeReasons(mood, route) {
  var reasons = [];
  var moodLabel = String(pick(mood.label, state.lang));
  if (state.lang === 'zh') { moodLabel = moodLabel.replace('我想', '要'); }
  if (route.id === 'roll') {
    reasons.push(t('ui.roll_reason').replace('{time}', route.start)
      .replace('{shop}', route.firstShopName ? pick(route.firstShopName, state.lang) : ''));
    reasons.push(t('ui.why_start').replace('{t}', route.start));
    return reasons.slice(0, 3);
  }
  reasons.push(state.lang === 'zh' ? moodLabel : t('ui.why_mood_' + mood.id));
  reasons.push(t('ui.why_start').replace('{t}', route.start));
  if (route.crowd <= 2) {
    reasons.push(t('ui.why_quiet'));
  } else {
    var budget = MOOD_BUDGET[mood.id];
    if (budget && routeShopPrice(route) <= budget) { reasons.push(t('ui.why_budget')); }
  }
  return reasons.slice(0, 3);
}
function chooseRoute(moodId) {
  for (var i = 0; i < D.moods.length; i++) {
    var m = D.moods[i];
    if (m.id !== moodId) { continue; }
    if (m.byTime && m.byTime[state.slot] && D.routes[m.byTime[state.slot]]) { return m.byTime[state.slot]; }
    if (m.route) { return m.route; }
  }
  var candidates = D.moods.filter(function (m) { return m.route; }).map(function (m) { return m.route; });
  return candidates[0] || null;
}
function selectedMood() {
  for (var i = 0; i < D.moods.length; i++) {
    if (D.moods[i].id === state.moodId) { return D.moods[i]; }
  }
  return moodForRoute(state.routeId);
}
function onMoodPick(mood) {
  state.moodId = mood.id;
  state.routeId = chooseRoute(mood.id);
  state.rollIds = [];
  state.stopIndex = 0;
  state.phase = 'S1';
  renderMoods();
  var loading = $('#mapLoading');
  if (loading) { loading.hidden = false; }
  window.setTimeout(function () {
    try {
      renderRoute();
      state.phase = 'S2';
      if (loading) { loading.hidden = true; }
      animateRoute();
      announce(t('ui.route_ready'));
      focusRouteTitle();
      var route = $('#route');
      if (route && route.scrollIntoView) {
        route.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
      }
    } catch (err) {
      state.phase = 'S10';
      if (loading) { loading.hidden = true; }
      announce(t('ui.map_failed'));
      var fail = $('#routeFail');
      if (fail) { fail.hidden = false; }
    }
  }, 120);
}
function focusRouteTitle() {
  var node = $('#routeTitle');
  if (!node) { return; }
  try { node.focus({ preventScroll: true }); } catch (e) { node.focus(); }
}

/* ---------------- 時段 / 預算 ---------------- */
function toMin(hhmm) {
  var parts = String(hhmm || '0:00').split(':');
  return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
}
function slotDef() {
  var list = D.times || [];
  for (var i = 0; i < list.length; i++) { if (list[i].id === state.slot) { return list[i]; } }
  return list[0] || { id: 'dusk', at: '12:00', min: 720, label: { zh: '而家', en: 'Now' }, note: { zh: '', en: '' }, crowd: 3 };
}
function budgetDef() {
  var list = D.budgets || [];
  for (var i = 0; i < list.length; i++) { if (list[i].id === state.budgetId) { return list[i]; } }
  return list[list.length - 1] || { id: 'bany', max: 999, label: { zh: '唔理價錢', en: 'Price no object' } };
}
/* 營業時間：資料層喺 pois 上（shop id 同 poi id 一致），冇就退返去 shops */
function poiWindows(key) {
  var p = D.pois[key];
  if (p && p.windows && p.windows.length) { return p.windows; }
  var s = D.shops[key];
  if (s && s.windows && s.windows.length) { return s.windows; }
  return null;
}
function openState(key) {
  var w = poiWindows(key);
  if (!w) { return null; }
  var min = slotDef().min;
  for (var i = 0; i < w.length; i++) {
    if (min >= w[i][0] && min <= w[i][1]) { return true; }
  }
  return false;
}
function priceOf(key) {
  var p = D.pois[key];
  if (p && p.price !== null && p.price !== undefined) { return p.price; }
  return null;
}
function overBudget(key) {
  var price = priceOf(key);
  if (price === null) { return false; }
  return price > budgetDef().max;
}
function renderSlots() {
  var host = $('#timeSlots');
  if (!host) { return; }
  host.innerHTML = '';
  (D.times || []).forEach(function (t) {
    var on = t.id === state.slot;
    var b = el('button', 'slot-btn' + (on ? ' is-on' : ''));
    b.type = 'button';
    b.setAttribute('data-slot', t.id);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.appendChild(el('span', 'slot-at', t.at));
    b.appendChild(el('span', 'slot-name', pick(t.label, state.lang)));
    b.addEventListener('click', function () { setSlot(t.id); });
    host.appendChild(b);
  });
}
function renderBudgets() {
  var host = $('#budgetRow');
  if (!host) { return; }
  host.innerHTML = '';
  (D.budgets || []).forEach(function (bg) {
    var on = bg.id === state.budgetId;
    var b = el('button', 'budget-btn' + (on ? ' is-on' : ''));
    b.type = 'button';
    b.setAttribute('data-budget', bg.id);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.textContent = pick(bg.label, state.lang);
    b.addEventListener('click', function () { setBudget(bg.id); });
    host.appendChild(b);
  });
}
function focusSlot(id) {
  var btn = $('#timeSlots .slot-btn[data-slot="' + id + '"]');
  if (btn && btn.focus) { try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); } }
}
function focusBudget(id) {
  var btn = $('#budgetRow .budget-btn[data-budget="' + id + '"]');
  if (btn && btn.focus) { try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); } }
}
function setSlot(id) {
  if (state.slot === id) { return; }
  state.slot = id;
  applySlot();
  renderSlots();
  focusSlot(id);
  if (state.moodId) {
    state.routeId = chooseRoute(state.moodId);
    state.stopIndex = 0;
  }
  renderRoute();
  renderPlaceCard();
  updateEggCounter();
  renderOpenNow();
  renderShopLedger();
  var s = slotDef();
  announce(t('ui.slot_changed') + ' ' + s.at + ' ' + pick(s.label, state.lang));
}
function setBudget(id) {
  if (state.budgetId === id) { return; }
  state.budgetId = id;
  renderBudgets();
  focusBudget(id);
  renderRoute();
  renderMyRoute();
  renderPlaceCard();
  announce(t('ui.budget_label') + ' ' + pick(budgetDef().label, state.lang));
}
function buildHint(route) {
  var slot = slotDef();
  var start = toMin(route.start);
  if (slot.min < start) {
    return { cls: 'is-early', text: t('ui.hint_early').replace('{n}', String(start - slot.min)) };
  }
  if (slot.min > start + route.minutes) {
    return { cls: 'is-late', text: t('ui.hint_late') };
  }
  return { cls: 'is-now', text: t('ui.hint_now') };
}
function buildAfford(route) {
  var budget = budgetDef();
  var food = 0, ok = 0;
  route.stops.forEach(function (s) {
    var p = D.pois[s.poi];
    if (!p || p.kind !== '食') { return; }
    food++;
    var pr = priceOf(s.poi);
    if (pr === null || pr <= budget.max) { ok++; }
  });
  var line = el('p', 'afford-line');
  line.appendChild(el('span', 'afford-tag', pick(budget.label, state.lang)));
  var txt = '';
  if (food === 0 || ok === food) { txt = t('ui.afford_all'); }
  else if (ok === 0) { txt = t('ui.afford_none'); }
  else { txt = t('ui.afford_n').replace('{n}', String(ok)); }
  line.appendChild(document.createTextNode(txt));
  return line;
}

/* ---------------- 地點小卡 ---------------- */
function openPlace(key, opener) {
  var p = D.pois[key];
  if (!p) { return; }
  state.placeId = key;
  state.placeOpener = opener || document.activeElement;
  renderPlaceCard();
  var card = $('#placeCard');
  if (card) {
    card.hidden = false;
    try { card.focus({ preventScroll: true }); } catch (e) { card.focus(); }
  }
  announce(pick(p.name, state.lang));
}
function closePlace() {
  var card = $('#placeCard');
  if (!card || card.hidden) { return; }
  card.hidden = true;
  state.placeId = null;
  if (state.placeOpener && state.placeOpener.focus) {
    try { state.placeOpener.focus({ preventScroll: true }); } catch (e) { state.placeOpener.focus(); }
  }
  state.placeOpener = null;
}
function renderPlaceCard() {
  var card = $('#placeCard');
  if (!card) { return; }
  if (!state.placeId) { card.hidden = true; card.innerHTML = ''; return; }
  var p = D.pois[state.placeId];
  if (!p) { return; }
  card.innerHTML = '';
  card.hidden = false;

  var media = el('div', 'place-media');
  if (p.photo) {
    var img = el('img');
    setPhoto(img, p.photo);
    img.alt = pick(p.name, state.lang);
    img.loading = 'lazy';
    media.appendChild(img);
  }
  card.appendChild(media);

  var body = el('div', 'place-body');
  var top = el('div', 'place-top');
  top.appendChild(el('span', 'micro', kindLabel(p.kind) + ' · ' + t('ui.place_head')));
  var close = el('button', 'icon-btn place-close');
  close.type = 'button';
  close.setAttribute('aria-label', t('ui.close'));
  close.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  close.addEventListener('click', closePlace);
  top.appendChild(close);
  body.appendChild(top);

  var title = el('h3', 'place-title', pick(p.name, state.lang));
  title.id = 'placeCardTitle';
  body.appendChild(title);

  var meta = el('div', 'place-meta');
  var pr = priceOf(state.placeId);
  if (pr !== null) {
    meta.appendChild(el('span', 'chip', t('ui.price_avg') + ' HK$' + pr));
  }
  var op = openState(state.placeId);
  if (op === true) { meta.appendChild(el('span', 'chip is-open', t('ui.open_now'))); }
  else if (op === false) { meta.appendChild(el('span', 'chip is-closed', t('ui.closed_now'))); }
  body.appendChild(meta);

  if (p.tip) { body.appendChild(el('p', 'place-tip', pick(p.tip, state.lang))); }
  if (p.note) { body.appendChild(el('p', 'place-note', pick(p.note, state.lang))); }

  var inMine = state.myRoute.indexOf(state.placeId) >= 0;
  var actions = el('div', 'place-actions');
  var add = el('button', 'btn magnetic' + (inMine ? '' : ' primary'), inMine ? t('ui.remove') : t('ui.add_to_mine'));
  add.type = 'button';
  if (overBudget(state.placeId)) {
    add.disabled = true;
    actions.appendChild(el('p', 'place-warn', t('ui.over_budget')));
  } else {
    add.addEventListener('click', function () {
      if (inMine) { removeFromMine(state.placeId); } else { addToMine(state.placeId); }
    });
  }
  actions.appendChild(add);
  body.appendChild(actions);
  card.appendChild(body);
}

/* ---------------- 我嘅路 ---------------- */
function loadMyRoute() {
  try {
    var raw = localStorage.getItem(LS_MINE);
    var arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) { return []; }
    return arr.filter(function (k) { return !!D.pois[k]; });
  } catch (e) { return []; }
}
function saveMyRoute() {
  try { localStorage.setItem(LS_MINE, JSON.stringify(state.myRoute)); } catch (e) { }
}
function addToMine(key) {
  if (state.myRoute.indexOf(key) >= 0) { return; }
  if (overBudget(key)) { toast(t('ui.afford_note'), true); return; }
  state.myRoute.push(key);
  saveMyRoute();
  renderMyRoute();
  renderMap();
  renderPlaceCard();
  announce(pick(D.pois[key].name, state.lang) + ' · ' + t('ui.add_to_mine'));
}
function removeFromMine(key) {
  var i = state.myRoute.indexOf(key);
  if (i < 0) { return; }
  state.myRoute.splice(i, 1);
  saveMyRoute();
  renderMyRoute();
  renderMap();
  renderPlaceCard();
}
function moveInMine(key, dir) {
  var i = state.myRoute.indexOf(key);
  var j = i + dir;
  if (i < 0 || j < 0 || j >= state.myRoute.length) { return; }
  var tmp = state.myRoute[i];
  state.myRoute[i] = state.myRoute[j];
  state.myRoute[j] = tmp;
  saveMyRoute();
  renderMyRoute();
  renderMap();
}
function myRouteTotals() {
  var walk = 0, spend = 0;
  for (var i = 1; i < state.myRoute.length; i++) {
    var a = D.pois[state.myRoute[i - 1]], b = D.pois[state.myRoute[i]];
    if (!a || !b) { continue; }
    var dx = b.x - a.x, dy = b.y - a.y;
    walk += Math.round(Math.sqrt(dx * dx + dy * dy) / 100 * 3);
  }
  state.myRoute.forEach(function (k) {
    var pr = priceOf(k);
    if (pr !== null) { spend += pr; }
  });
  return { walk: walk, spend: spend };
}
function miniIcon(paths, label) {
  var b = el('button', 'icon-btn mr-btn');
  b.type = 'button';
  b.setAttribute('aria-label', label);
  b.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false">' + paths + '</svg>';
  return b;
}
function renderMyRoute() {
  var list = $('#myRouteList');
  var totals = $('#myRouteTotals');
  if (!list) { return; }
  list.innerHTML = '';
  if (!state.myRoute.length) {
    var empty = el('li', 'mr-empty');
    empty.appendChild(el('p', null, t('ui.my_route_empty')));
    empty.appendChild(el('p', 'dim', t('ui.my_route_hint')));
    list.appendChild(empty);
  } else {
    state.myRoute.forEach(function (key, i) {
      var p = D.pois[key];
      if (!p) { return; }
      var li = el('li', 'mr-item');
      li.appendChild(el('span', 'mr-num', String(i + 1)));
      var mid = el('div', 'mr-mid');
      mid.appendChild(el('p', 'mr-name', pick(p.name, state.lang)));
      var bits = [];
      if (p.kind) { bits.push(kindLabel(p.kind)); }
      var pr = priceOf(key);
      if (pr !== null) { bits.push('HK$' + pr); }
      if (bits.length) { mid.appendChild(el('p', 'mr-meta', bits.join(' · '))); }
      li.appendChild(mid);
      var acts = el('div', 'mr-acts');
      var up = miniIcon('<path d="M6 14 L12 8 L18 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>', t('ui.move_up'));
      up.addEventListener('click', function () { moveInMine(key, -1); });
      var down = miniIcon('<path d="M6 10 L12 16 L18 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>', t('ui.move_down'));
      down.addEventListener('click', function () { moveInMine(key, 1); });
      var del = miniIcon('<path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>', t('ui.remove'));
      del.addEventListener('click', function () { removeFromMine(key); });
      acts.appendChild(up);
      acts.appendChild(down);
      acts.appendChild(del);
      li.appendChild(acts);
      list.appendChild(li);
    });
  }
  if (totals) {
    totals.innerHTML = '';
    var tt = myRouteTotals();
    var w = el('div', 'mr-total');
    w.appendChild(el('span', 'mr-total-k', t('ui.total_walk')));
    w.appendChild(el('span', 'mr-total-v', String(tt.walk) + ' ' + t('ui.route_min')));
    totals.appendChild(w);
    var s = el('div', 'mr-total');
    s.appendChild(el('span', 'mr-total-k', t('ui.total_spend')));
    s.appendChild(el('span', 'mr-total-v', 'HK$' + tt.spend));
    totals.appendChild(s);
  }
}
function toggleMyRoute(open) {
  state.myRouteOpen = (open === undefined) ? !state.myRouteOpen : !!open;
  var panel = $('#myRoutePanel');
  var btn = $('#myRouteBtn');
  if (panel) { panel.hidden = !state.myRouteOpen; }
  if (btn) { btn.setAttribute('aria-expanded', state.myRouteOpen ? 'true' : 'false'); }
  renderMyRoute();
}

/* ---------------- 隨便是就行行 ---------------- */
function rollRoute() {
  var pool = Object.keys(D.pois).filter(function (k) { return !!D.pois[k].photo; });
  var foods = pool.filter(function (k) { return D.pois[k].kind === '食'; });
  var rest = pool.filter(function (k) { return D.pois[k].kind !== '食'; });
  var want = 2 + Math.floor(Math.random() * 3);
  var picks = [];
  if (foods.length) { picks.push(foods[Math.floor(Math.random() * foods.length)]); }
  for (var i = rest.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = rest[i]; rest[i] = rest[j]; rest[j] = tmp;
  }
  while (picks.length < want && rest.length) {
    var next = rest.shift();
    if (picks.indexOf(next) < 0) { picks.push(next); }
  }
  picks.sort(function (a, b) { return D.pois[a].x - D.pois[b].x; });
  state.rollIds = picks;
  renderRoute();
  var btn = $('#rollBtn');
  if (btn) {
    btn.textContent = t('ui.rolling');
    btn.classList.add('is-rolling');
    if (state.rollTimer) { clearTimeout(state.rollTimer); }
    state.rollTimer = setTimeout(function () {
      btn.textContent = t('ui.roll');
      btn.classList.remove('is-rolling');
      state.rollTimer = null;
    }, 400);
  }
  announce(t('ui.roll_stops') + ' · ' + state.rollIds.length);
}

/* ---------------- 彩蛋 ---------------- */
function loadEggs() {
  try {
    var raw = localStorage.getItem(LS_EGGS);
    var o = raw ? JSON.parse(raw) : {};
    return (o && typeof o === 'object') ? o : {};
  } catch (e) { return {}; }
}
function saveEggs() {
  try { localStorage.setItem(LS_EGGS, JSON.stringify(state.foundEggs)); } catch (e) { }
}
function foundCount() {
  var n = 0;
  Object.keys(state.foundEggs).forEach(function (k) { if (state.foundEggs[k]) { n++; } });
  return n;
}
function updateEggCounter() {
  var box = $('#eggCounter');
  if (!box) { return; }
  box.innerHTML = '';
  box.appendChild(el('span', 'egg-count', t('ui.eggs_found').replace('{n}', String(foundCount()))));
  box.setAttribute('title', t('ui.eggs_hint'));
  box.setAttribute('aria-label', t('ui.eggs_found').replace('{n}', String(foundCount())) + ' · ' + t('ui.eggs_hint'));
}
function showEggHint(egg) {
  var box = $('#eggHint');
  if (!box) { return; }
  box.innerHTML = '';
  box.appendChild(el('strong', 'egg-name', pick(egg.name, state.lang)));
  box.appendChild(el('p', 'egg-text', pick(egg.hint, state.lang)));
  box.hidden = false;
}
function hideEggHint() {
  var box = $('#eggHint');
  if (box) { box.hidden = true; }
}
function revealEgg(egg) {
  var first = !state.foundEggs[egg.id];
  state.foundEggs[egg.id] = true;
  saveEggs();
  drawEggs();
  updateEggCounter();
  showEggHint(egg);
  announce(pick(egg.name, state.lang) + ' · ' + pick(egg.hint, state.lang));
  if (first) { toast(t('ui.eggs_found').replace('{n}', String(foundCount()))); }
}

/* ---------------- route ---------------- */
function buildRollRoute() {
  var ids = state.rollIds.slice();
  var slot = slotDef();
  var stops = [];
  var dist = 0;
  for (var i = 0; i < ids.length; i++) {
    var poi = D.pois[ids[i]];
    if (!poi) { continue; }
    var walk = 0;
    if (i > 0) {
      var a = D.pois[ids[i - 1]], b = poi;
      if (a && b) {
        var dx = b.x - a.x, dy = b.y - a.y;
        var seg = Math.round(Math.sqrt(dx * dx + dy * dy) / 100 * 3);
        walk = seg;
        dist += Math.sqrt(dx * dx + dy * dy) / 100;
      }
    }
    stops.push({
      poi: ids[i], stay: poi.kind === '食' ? 20 : 8, walk: walk,
      title: { zh: poi.name.zh, en: poi.name.en },
      desc: { zh: poi.tip.zh, en: poi.tip.en }
    });
  }
  var minutes = stops.reduce(function (a, s) { return a + s.walk + s.stay; }, 0);
  var endShop = null;
  for (var k = 0; k < ids.length; k++) {
    if (D.pois[ids[k]] && D.pois[ids[k]].kind === '食') { endShop = ids[k]; break; }
  }
  var firstShop = endShop ? D.pois[endShop] : null;
  return {
    id: 'roll',
    title: { zh: '隨便行行 · ' + stops.length + ' 個位', en: 'A rolled route · ' + stops.length + ' stops' },
    lead: { zh: '唔係排好嘅，係抽返嚟嘅。行到邊算邊。',
            en: 'Not sorted, just rolled. Walk as far as it takes you.' },
    minutes: minutes, distance: Math.round(dist * 10) / 10, calm: 3,
    crowd: slot.crowd, start: slot.at, endShop: endShop, stops: stops,
    firstShopName: firstShop ? { zh: firstShop.name.zh, en: firstShop.name.en } : null
  };
}
function renderRoute() {
  var rolled = (state.rollIds && state.rollIds.length) ? buildRollRoute() : null;
  var route = rolled || (state.routeId ? D.routes[state.routeId] : null);
  state.currentRoute = route;
  var head = $('#routeHead');
  var stops = $('#stops');
  if (!route) {
    if (head) {
      head.innerHTML = '';
      head.appendChild(el('span', 'micro', t('ui.micro_route')));
      head.appendChild(el('h2', 'route-title', t('ui.no_route')));
    }
    if (stops) { stops.innerHTML = ''; }
    renderMap();
    renderFilmStrip(null);
    return;
  }
  var mood = selectedMood();
  if (head) {
    head.innerHTML = '';
    head.appendChild(el('span', 'micro', t('ui.micro_route')));
    var title = el('h2', 'route-title', pick(route.title, state.lang));
    title.id = 'routeTitle';
    title.setAttribute('tabindex', '-1');
    head.appendChild(title);
    head.appendChild(el('p', 'route-lead', pick(route.lead, state.lang)));
    head.appendChild(el('p', 'slot-note', pick(slotDef().note, state.lang)));
    var hint = buildHint(route);
    head.appendChild(el('p', 'slot-hint ' + hint.cls, hint.text));
    var why = el('p', 'why', t('ui.why_label') + routeReasons(mood, route).join(' + '));
    head.appendChild(why);
    head.appendChild(buildMetrics(route));
    head.appendChild(buildAfford(route));
    var change = el('button', 'link-btn', t('ui.change_mood'));
    change.type = 'button';
    change.addEventListener('click', changeMood);
    head.appendChild(change);
    var makeCard = el('button', 'btn card-make', cardT('card_make'));
    makeCard.type = 'button';
    makeCard.id = 'makeCardBtn';
    makeCard.addEventListener('click', function () { openCard(makeCard); });
    head.appendChild(makeCard);
    head.appendChild(stickerEl('coffee', 'st-8', 'tr'));
  }
  renderStops(route);
  renderMap();
  selectStop(state.stopIndex, false, true);
  renderFilmStrip(route);
}
function buildMetrics(route) {
  var wrap = el('div', 'metrics');
  var minute = el('div', 'metric');
  minute.appendChild(el('div', 'metric-k', t('ui.total_time')));
  var mv = el('div', 'metric-v');
  mv.appendChild(document.createTextNode(String(route.minutes)));
  mv.appendChild(el('small', null, t('ui.route_min')));
  minute.appendChild(mv);
  wrap.appendChild(minute);

  var km = el('div', 'metric');
  km.appendChild(el('div', 'metric-k', t('ui.distance')));
  var kv = el('div', 'metric-v');
  kv.appendChild(document.createTextNode(String(route.distance)));
  kv.appendChild(el('small', null, t('ui.route_km')));
  km.appendChild(kv);
  wrap.appendChild(km);

  var calm = el('div', 'metric');
  calm.appendChild(el('div', 'metric-k', t('ui.route_calm')));
  var cv = el('div', 'metric-v');
  cv.appendChild(document.createTextNode(String(route.calm) + '/5'));
  calm.appendChild(cv);
  var cm = el('div', 'meter');
  for (var i = 0; i < 5; i++) { cm.appendChild(el('i', i < route.calm ? 'on' : null)); }
  calm.appendChild(cm);
  wrap.appendChild(calm);

  var crowd = el('div', 'metric');
  crowd.appendChild(el('div', 'metric-k', t('ui.crowd_now')));
  var slotCrowd = slotDef().crowd || route.crowd;
  var cvv = el('div', 'metric-v');
  cvv.appendChild(document.createTextNode(String(slotCrowd) + '/5'));
  crowd.appendChild(cvv);
  var xm = el('div', 'meter is-crowd');
  for (var j = 0; j < 5; j++) { xm.appendChild(el('i', j < slotCrowd ? 'on' : null)); }
  crowd.appendChild(xm);
  wrap.appendChild(crowd);

  var start = el('div', 'metric');
  start.appendChild(el('div', 'metric-k', t('ui.start')));
  var sv = el('div', 'metric-v', String(route.start));
  start.appendChild(sv);
  wrap.appendChild(start);
  return wrap;
}
function renderStops(route) {
  var host = $('#stops');
  if (!host) { return; }
  host.innerHTML = '';
  route.stops.forEach(function (stop, i) {
    var li = el('li', 'stop');
    li.setAttribute('data-idx', String(i));
    li.appendChild(el('span', 'stop-num', (i + 1 < 10 ? '0' : '') + (i + 1)));
    li.appendChild(el('h3', 'stop-title reveal-line', pick(stop.title, state.lang)));
    li.appendChild(el('p', 'stop-desc reveal-line', pick(stop.desc, state.lang)));
    var meta = el('div', 'stop-meta');
    if (stop.walk > 0) {
      meta.appendChild(el('span', 'chip', t('ui.walk') + ' ' + stop.walk + ' ' + t('ui.route_min')));
    }
    if (stop.stay > 0) {
      meta.appendChild(el('span', 'chip', t('ui.stay') + ' ' + stop.stay + ' ' + t('ui.route_min')));
    }
    li.appendChild(meta);
    var isEnd = i === route.stops.length - 1;
    var link = el('button', 'link-btn stop-link', isEnd ? t('ui.see_shop') : t('ui.see_stop'));
    link.type = 'button';
    link.addEventListener('click', function () {
      selectStop(i, true);
      if (isEnd) { openShop(route.endShop, link); }
    });
    li.appendChild(link);
    li.addEventListener('click', function (e) {
      if (e.target === link || link.contains(e.target)) { return; }
      selectStop(i, false);
    });
    li.style.opacity = '0';
    li.style.transform = 'translateY(8px)';
    host.appendChild(li);
    revealCard(li, 80 * i);
  });
  selectStop(0, false, true);
  stagger('#stops > *');
  observeReveals(host);
}
function revealCard(card, delay) {
  window.setTimeout(function () {
    card.style.transition = 'opacity ' + (reduceMotion() ? '0ms' : '320ms') + ' cubic-bezier(0.22,0.61,0.36,1), transform ' + (reduceMotion() ? '0ms' : '320ms') + ' cubic-bezier(0.22,0.61,0.36,1)';
    card.style.opacity = '1';
    card.style.transform = 'none';
  }, reduceMotion() ? 0 : delay);
}
function selectStop(idx, scroll, silent) {
  var route = currentRoute();
  if (!route) { return; }
  state.stopIndex = Math.max(0, Math.min(route.stops.length - 1, idx));
  state.phase = 'S3';
  $$('.stop').forEach(function (li) {
    li.classList.toggle('is-on', Number(li.getAttribute('data-idx')) === state.stopIndex);
  });
  $$('.m-stop').forEach(function (g) {
    g.classList.toggle('is-on', Number(g.getAttribute('data-idx')) === state.stopIndex);
  });
  if (scroll) {
    var li = $('.stop[data-idx="' + state.stopIndex + '"]');
    if (li && li.scrollIntoView) {
      li.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
    }
  }
  filmSetActive(state.stopIndex, !silent && !filmFromScroll);
  if (!silent) {
    var poi = D.pois[route.stops[state.stopIndex].poi];
    if (poi) { announce(pick(poi.name, state.lang)); }
  }
}
function changeMood() {
  state.phase = 'S0';
  state.routeId = null;
  state.moodId = null;
  state.stopIndex = 0;
  renderMoods();
  renderRoute();
  var mood = $('#mood');
  if (mood && mood.scrollIntoView) {
    mood.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
  }
}

/* ---------------- map ---------------- */
var MAP = {
  hillsFar: 'M 452 118 L 524 74 L 600 102 L 672 60 L 756 90 L 836 54 L 918 82 L 1000 54 L 1000 132 L 452 106 Z',
  hills: 'M 486 152 L 548 108 L 622 132 L 700 90 L 778 118 L 856 78 L 936 108 L 1000 84 L 1000 208 L 486 196 Z',
  reservoir: 'M 686 128 C 714 100 782 94 826 114 C 862 130 858 164 816 174 C 768 186 700 168 686 128 Z',
  sea: 'M 1000 296 C 946 328 908 396 886 466 C 864 536 834 618 802 700 L 1000 700 Z',
  coast: 'M 1000 296 C 946 328 908 396 886 466 C 864 536 834 618 802 700',
  roads: [
    'M 70 608 L 126 540 L 186 470 L 250 430 L 332 458 L 420 480 L 498 458 L 566 428 L 624 396 L 664 420 L 700 452 L 742 500 L 790 556',
    'M 250 430 L 214 388 L 190 360 L 178 336 L 168 318 L 146 288 L 120 270 L 96 262',
    'M 250 430 L 278 446 L 306 462',
    'M 560 364 L 686 354',
    'M 566 392 L 696 392',
    'M 596 356 L 596 430',
    'M 648 356 L 648 428',
    'M 654 452 L 748 474',
    'M 648 480 L 740 502',
    'M 962 300 L 908 392 L 866 478 L 824 568 L 790 648',
    'M 300 404 L 356 380 L 420 392',
    'M 306 462 L 356 494 L 412 520'
  ],
  trail: 'M 470 624 L 512 528 L 556 418 L 588 300 L 610 230 L 618 186 L 664 168 L 716 156 L 762 148 L 822 132 L 880 112',
  rail: 'M 188 676 L 340 650 L 486 616 L 600 568 L 700 520 L 786 482',
  zones: [
    { x0: 92, y0: 292, x1: 236, y1: 424 },
    { x0: 258, y0: 486, x1: 452, y1: 636 },
    { x0: 528, y0: 336, x1: 690, y1: 428 },
    { x0: 636, y0: 432, x1: 786, y1: 528 }
  ]
};
function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function buildBlocks() {
  var rnd = mulberry32(20261204);
  var out = [];
  MAP.zones.forEach(function (z) {
    for (var x = z.x0; x < z.x1 - 16; x += 22 + rnd() * 14) {
      for (var y = z.y0; y < z.y1 - 12; y += 18 + rnd() * 12) {
        if (rnd() < 0.22) { continue; }
        var w = 12 + rnd() * 24, h = 9 + rnd() * 15;
        if (x + w > z.x1 || y + h > z.y1) { continue; }
        out.push({ x: x + rnd() * 3, y: y + rnd() * 3, w: w, h: h });
      }
    }
  });
  return out;
}
function drawBase() {
  var ground = $('#mapGround');
  var roads = $('#mapRoads');
  if (!ground || !roads) { return; }
  ground.innerHTML = '';
  roads.innerHTML = '';

  ground.appendChild(svg('path', { d: MAP.hillsFar, class: 'm-hill-far' }));
  ground.appendChild(svg('path', { d: MAP.hills, class: 'm-hill' }));
  ground.appendChild(svg('path', { d: MAP.reservoir, class: 'm-water' }));
  ground.appendChild(svg('path', { d: MAP.sea, class: 'm-water' }));
  ground.appendChild(svg('path', { d: MAP.coast, class: 'm-coast' }));
  ground.appendChild(svg('circle', { cx: 936, cy: 92, r: 13, class: 'm-sun' }));

  buildBlocks().forEach(function (b) {
    ground.appendChild(svg('rect', { x: b.x, y: b.y, width: b.w, height: b.h, class: 'm-block' }));
  });

  MAP.roads.forEach(function (d) {
    roads.appendChild(svg('path', { d: d, class: 'm-road' }));
  });
  roads.appendChild(svg('path', { d: MAP.trail, class: 'm-trail' }));
  roads.appendChild(svg('path', { d: MAP.rail, class: 'm-rail' }));
}
function bowPoints(pts) {
  var out = [];
  for (var i = 0; i < pts.length - 1; i++) {
    out.push(pts[i]);
    var a = pts[i], b = pts[i + 1];
    var dx = b.x - a.x, dy = b.y - a.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var bow = (i % 2 === 0 ? 1 : -1) * Math.min(20, len * 0.14);
    out.push({ x: (a.x + b.x) / 2 + (-dy / len) * bow, y: (a.y + b.y) / 2 + (dx / len) * bow });
  }
  out.push(pts[pts.length - 1]);
  return out;
}
function catmullRomPath(pts) {
  var d = 'M ' + pts[0].x + ' ' + pts[0].y;
  for (var i = 0; i < pts.length - 1; i++) {
    var p0 = pts[i - 1] || pts[i];
    var p1 = pts[i];
    var p2 = pts[i + 1];
    var p3 = pts[i + 2] || p2;
    var c1x = p1.x + (p2.x - p0.x) / 6;
    var c1y = p1.y + (p2.y - p0.y) / 6;
    var c2x = p2.x - (p3.x - p1.x) / 6;
    var c2y = p2.y - (p3.y - p1.y) / 6;
    d += ' C ' + c1x + ' ' + c1y + ', ' + c2x + ' ' + c2y + ', ' + p2.x + ' ' + p2.y;
  }
  return d;
}
var KIND_KEY = { '校': 'ui.kind_campus', '食': 'ui.kind_food', '景': 'ui.kind_view', '行': 'ui.kind_trail',
                  '街': 'ui.kind_street', '區': 'ui.kind_estate', '市': 'ui.kind_market', '站': 'ui.kind_station' };
function kindLabel(kind) {
  if (!kind) { return ''; }
  if (state.lang === 'zh') { return kind; }
  return t(KIND_KEY[kind] || '') || kind;
}
function shortName(poi, key) {
  var ml = key && D.mapLabels && D.mapLabels[key];
  if (ml) { return String(pick(ml, state.lang)); }
  var n = String(pick(poi.name, state.lang));
  var parts = n.split(/[·,，]/);
  return (parts[0] || n).trim();
}
function estLabelWidth(text, fs) {
  var w = 0;
  for (var i = 0; i < text.length; i++) {
    w += (/[⺀-鿿＀-￯]/.test(text.charAt(i))) ? fs : fs * 0.56;
  }
  return w;
}
function labelFontSize() {
  return (window.innerWidth && window.innerWidth <= 767) ? 26 : 20;
}
function resolveLabelCollisions(items) {
  var fs = labelFontSize();
  var placed = [];
  items.forEach(function (it) {
    var w = estLabelWidth(it.text, fs);
    var x0 = it.anchor === 'end' ? it.x - w : (it.anchor === 'middle' ? it.x - w / 2 : it.x);
    var h = fs * 1.2;
    var shift = 0;
    for (var tries = 0; tries < 9; tries++) {
      var y0 = it.y + it.dy + shift - fs * 0.82;
      var clash = false;
      for (var j = 0; j < placed.length; j++) {
        var r = placed[j];
        if (!(x0 + w < r.x0 || r.x0 + r.w < x0 || y0 + h < r.y0 || r.y0 + r.h < y0)) { clash = true; break; }
      }
      if (!clash) { break; }
      var step = Math.floor(tries / 2) + 1;
      shift = (tries % 2 === 0) ? -step * fs * 1.28 : step * fs * 1.28;
    }
    it.dy += shift;
    placed.push({ x0: x0, y0: it.y + it.dy - fs * 0.82, w: w, h: h });
  });
  return items;
}
function labelPos(x, y) {
  if (x > 740) { return { anchor: 'end', dx: -17, dy: 4 }; }
  if (x < 250) { return { anchor: 'start', dx: 17, dy: 4 }; }
  return { anchor: 'middle', dx: 0, dy: 24 };
}
function renderMap() {
  drawBase();
  var route = state.routeId ? D.routes[state.routeId] : null;
  drawRouteLine(route);
  drawPois(route);
  drawMine();
  drawRoll();
  drawEggs();
}
function drawRouteLine(route) {
  var routeLayer = $('#mapRoute');
  if (!routeLayer) { return; }
  routeLayer.innerHTML = '';
  if (!route || !route.stops || route.stops.length < 2) { return; }
  var pts = route.stops.map(function (s) {
    var p = D.pois[s.poi];
    return { x: p.x, y: p.y };
  });
  var d = catmullRomPath(bowPoints(pts));
  routeLayer.appendChild(svg('path', { d: d, class: 'route-line', id: 'routeLine' }));
  routeLayer.appendChild(svg('circle', { cx: pts[0].x, cy: pts[0].y, r: 4.5, class: 'route-dot', id: 'routeDot' }));
}
function drawPois(route) {
  var poiLayer = $('#mapPois');
  if (!poiLayer) { return; }
  poiLayer.innerHTML = '';
  var stopIdx = {};
  if (route) {
    route.stops.forEach(function (s, i) { stopIdx[s.poi] = i; });
  }
  var labelItems = [];
  Object.keys(D.pois).forEach(function (key) {
    var p = D.pois[key];
    if (stopIdx[key] === undefined) { return; }
    var lp0 = labelPos(p.x, p.y);
    labelItems.push({ key: key, x: p.x, y: p.y, dx: lp0.dx, dy: lp0.dy, anchor: lp0.anchor,
                      text: shortName(p, key) });
  });
  resolveLabelCollisions(labelItems);
  var labelDy = {};
  labelItems.forEach(function (it) { labelDy[it.key] = it.dy; });
  Object.keys(D.pois).forEach(function (key) {
    var p = D.pois[key];
    var idx = (stopIdx[key] === undefined) ? -1 : stopIdx[key];
    var cls = 'm-poi-g';
    if (idx >= 0) { cls += ' m-stop'; }
    if (openState(key) === false) { cls += ' is-closed'; }
    if (overBudget(key)) { cls += ' is-over'; }
    if (state.myRoute.indexOf(key) >= 0) { cls += ' is-mine'; }
    var g = svg('g', { class: cls, 'data-poi': key, tabindex: '0', role: 'button' });
    g.setAttribute('aria-label', pick(p.name, state.lang));
    if (idx >= 0) {
      g.setAttribute('data-idx', String(idx));
      g.appendChild(svg('circle', { cx: p.x, cy: p.y, r: 12, class: 'm-stop-ring' }));
      var num = svg('text', { x: p.x, y: p.y, class: 'm-stop-num' });
      num.textContent = String(idx + 1);
      g.appendChild(num);
      var lp = labelPos(p.x, p.y);
      var dy = (labelDy[key] === undefined) ? lp.dy : labelDy[key];
      var label = svg('text', { x: p.x + lp.dx, y: p.y + dy, class: 'm-label', 'text-anchor': lp.anchor });
      label.textContent = shortName(p, key);
      g.appendChild(label);
    } else {
      g.appendChild(svg('circle', { cx: p.x, cy: p.y, r: 4.5, class: 'm-poi' }));
    }
    g.appendChild(svg('circle', { cx: p.x, cy: p.y, r: 30, class: 'm-poi-hit' }));
    g.addEventListener('click', function () { onPoiActivate(key, g); });
    g.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') {
        ev.preventDefault();
        onPoiActivate(key, g);
      }
    });
    poiLayer.appendChild(g);
  });
}
function onPoiActivate(key, node) {
  var cur = currentRoute();
  if (cur && cur.stops) {
    var stops = cur.stops;
    for (var i = 0; i < stops.length; i++) {
      if (stops[i].poi === key) { selectStop(i, false); break; }
    }
  }
  openPlace(key, node);
}
function drawMine() {
  var layer = $('#mapMine');
  if (!layer) { return; }
  layer.innerHTML = '';
  if (!state.myRoute.length) { return; }
  var pts = [];
  state.myRoute.forEach(function (key) {
    var p = D.pois[key];
    if (p) { pts.push({ x: p.x, y: p.y }); }
  });
  if (pts.length > 1) {
    layer.appendChild(svg('path', { d: catmullRomPath(bowPoints(pts)), class: 'm-mine-line' }));
  }
  state.myRoute.forEach(function (key, i) {
    var p = D.pois[key];
    if (!p) { return; }
    layer.appendChild(svg('circle', { cx: p.x, cy: p.y, r: 17, class: 'm-mine-ring' }));
    var num = svg('text', { x: p.x, y: p.y + 4, class: 'm-mine-num' });
    num.textContent = String(i + 1);
    layer.appendChild(num);
  });
}
function drawRoll() {
  var layer = $('#mapRoll');
  var banner = $('#rollBanner');
  if (banner) { banner.innerHTML = ''; }
  if (!layer) { return; }
  layer.innerHTML = '';
  if (!state.rollIds.length) {
    if (banner) { banner.hidden = true; banner.innerHTML = ''; }
    return;
  }
  var pts = state.rollIds.map(function (k) {
    var p = D.pois[k];
    return { x: p.x, y: p.y };
  });
  if (pts.length > 1) {
    layer.appendChild(svg('path', { d: catmullRomPath(bowPoints(pts)), class: 'roll-line' }));
  }
  state.rollIds.forEach(function (k, i) {
    var p = D.pois[k];
    var num = svg('text', { x: p.x, y: p.y - 14, class: 'roll-num' });
    num.textContent = String(i + 1);
    layer.appendChild(num);
  });
  if (banner) {
    banner.innerHTML = '';
    banner.appendChild(el('span', 'micro', t('ui.roll_stops')));
    var firstFood = null;
    for (var i = 0; i < state.rollIds.length; i++) {
      if (D.pois[state.rollIds[i]].kind === '食') { firstFood = state.rollIds[i]; break; }
    }
    if (!firstFood) { firstFood = state.rollIds[0]; }
    banner.appendChild(el('p', 'roll-reason', t('ui.roll_reason')
      .replace('{time}', slotDef().at)
      .replace('{shop}', shortName(D.pois[firstFood]))));
    var names = el('p', 'roll-names');
    state.rollIds.forEach(function (k, i) {
      names.appendChild(el('span', 'roll-chip', (i + 1) + '. ' + shortName(D.pois[k])));
    });
    banner.appendChild(names);
    banner.hidden = false;
  }
}
function drawEggs() {
  var layer = $('#mapEggs');
  if (!layer) { return; }
  layer.innerHTML = '';
  (D.eggs || []).forEach(function (egg) {
    var found = !!state.foundEggs[egg.id];
    var g = svg('g', { class: 'm-egg' + (found ? ' is-found' : ''), 'data-egg': egg.id, tabindex: '0', role: 'button' });
    g.setAttribute('aria-label', found
      ? (pick(egg.name, state.lang) + ' · ' + pick(egg.hint, state.lang))
      : t('ui.egg_aria'));
    g.appendChild(svg('circle', { cx: egg.x, cy: egg.y, r: 7, class: 'm-egg-ring' }));
    g.appendChild(svg('circle', { cx: egg.x, cy: egg.y, r: 16, class: 'm-egg-hit' }));
    g.addEventListener('mouseenter', function () { showEggHint(egg); });
    g.addEventListener('mouseleave', hideEggHint);
    g.addEventListener('focus', function () { showEggHint(egg); });
    g.addEventListener('blur', hideEggHint);
    g.addEventListener('click', function () { revealEgg(egg); });
    g.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ' || ev.key === 'Spacebar') {
        ev.preventDefault();
        revealEgg(egg);
      }
    });
    layer.appendChild(g);
  });
}
function cubicBezier(x1, y1, x2, y2) {
  function A(a, b) { return 1 - 3 * b + 3 * a; }
  function B(a, b) { return 3 * b - 6 * a; }
  function C(a) { return 3 * a; }
  function calc(t, a, b) { return ((A(a, b) * t + B(a, b)) * t + C(a)) * t; }
  function slope(t, a, b) { return 3 * A(a, b) * t * t + 2 * B(a, b) * t + C(a); }
  return function (x) {
    if (x <= 0) { return 0; }
    if (x >= 1) { return 1; }
    var t = x;
    for (var i = 0; i < 8; i++) {
      var s = slope(t, x1, x2);
      if (s === 0) { break; }
      t -= (calc(t, x1, x2) - x) / s;
    }
    return calc(t, y1, y2);
  };
}
var easeRoute = cubicBezier(0.4, 0, 0.2, 1);
function animateRoute() {
  var path = $('#routeLine');
  var dot = $('#routeDot');
  if (!path) { return; }
  var len = 0;
  try { len = path.getTotalLength(); } catch (e) { len = 0; }
  if (!len) { return; }
  if (reduceMotion()) {
    path.style.strokeDasharray = 'none';
    path.style.strokeDashoffset = '0';
    if (dot) {
      var p = path.getPointAtLength(len);
      dot.setAttribute('cx', p.x);
      dot.setAttribute('cy', p.y);
    }
    return;
  }
  path.style.strokeDasharray = String(len);
  path.style.strokeDashoffset = String(len);
  var start = null;
  var dur = 2400;
  function frame(ts) {
    if (start === null) { start = ts; }
    var prog = Math.min(1, (ts - start) / dur);
    var e = easeRoute(prog);
    path.style.strokeDashoffset = String(len * (1 - e));
    if (dot) {
      var pt = path.getPointAtLength(len * e);
      dot.setAttribute('cx', pt.x);
      dot.setAttribute('cy', pt.y);
    }
    if (prog < 1) { requestAnimationFrame(frame); }
  }
  requestAnimationFrame(frame);
}

/* map zoom / pan */
function applyView() {
  var view = $('#mapView');
  if (!view) { return; }
  view.setAttribute('transform', 'translate(' + state.panX + ',' + state.panY + ') scale(' + state.zoom + ')');
}
function clampPan() {
  var lim = 160;
  state.panX = Math.max(-lim, Math.min(lim, state.panX));
  state.panY = Math.max(-lim, Math.min(lim, state.panY));
}
function setZoom(z) {
  state.zoom = Math.max(1, Math.min(2.5, z));
  if (state.zoom === 1) { state.panX = 0; state.panY = 0; }
  clampPan();
  applyView();
}
function initMapGestures() {
  var frame = $('#mapFrame');
  if (!frame) { return; }
  var drag = null;
  frame.addEventListener('dblclick', function (e) {
    e.preventDefault();
    var steps = [1, 1.6, 2.2];
    var idx = steps.indexOf(state.zoom);
    if (idx === -1) { idx = 0; }
    setZoom(steps[(idx + 1) % steps.length]);
  });
  frame.addEventListener('pointerdown', function (e) {
    if (state.zoom <= 1) { return; }
    drag = { x: e.clientX, y: e.clientY, px: state.panX, py: state.panY };
    frame.setPointerCapture(e.pointerId);
  });
  frame.addEventListener('pointermove', function (e) {
    if (!drag) { return; }
    var scale = frame.getBoundingClientRect().width / 1000;
    state.panX = drag.px + (e.clientX - drag.x) / scale;
    state.panY = drag.py + (e.clientY - drag.y) / scale;
    clampPan();
    applyView();
  });
  function endDrag() { drag = null; }
  frame.addEventListener('pointerup', endDrag);
  frame.addEventListener('pointercancel', endDrag);
  var pinch = null;
  frame.addEventListener('touchstart', function (e) {
    if (e.touches.length === 2) {
      pinch = { d: touchDist(e), z: state.zoom };
    }
  }, { passive: true });
  frame.addEventListener('touchmove', function (e) {
    if (pinch && e.touches.length === 2) {
      e.preventDefault();
      var d = touchDist(e);
      setZoom(pinch.z * (d / pinch.d));
    }
  }, { passive: false });
  frame.addEventListener('touchend', function () { pinch = null; }, { passive: true });
}
function touchDist(e) {
  var a = e.touches[0], b = e.touches[1];
  return Math.sqrt(Math.pow(a.clientX - b.clientX, 2) + Math.pow(a.clientY - b.clientY, 2)) || 1;
}

/* ---------------- shop drawer ---------------- */
function ledgerCol(cls, heading, items) {
  var box = el('div', 'ledger-col ' + cls);
  box.appendChild(el('div', 'ledger-h', heading));
  var total = 0;
  items.forEach(function (it) {
    var row = el('div', 'ledger-li');
    row.appendChild(el('span', null, pick(it.label, state.lang)));
    var b = el('b', null, 'HK$' + it.amount);
    row.appendChild(b);
    box.appendChild(row);
    total += it.amount;
  });
  var tot = el('div', 'ledger-total');
  tot.appendChild(el('span', null, t('ui.total')));
  tot.appendChild(el('b', null, 'HK$' + total));
  box.appendChild(tot);
  return box;
}
function countUp(node, to, dur) {
  if (reduceMotion()) { node.textContent = String(to); return; }
  var start = null;
  function frame(ts) {
    if (start === null) { start = ts; }
    var p = Math.min(1, (ts - start) / dur);
    var e = 1 - Math.pow(1 - p, 3);
    node.textContent = String(Math.round(to * e));
    if (p < 1) { requestAnimationFrame(frame); }
  }
  requestAnimationFrame(frame);
}
function renderDrawer() {
  var shop = D.shops[state.shopId];
  var body = $('#drawerBody');
  if (!shop || !body) { return; }
  $('#drawerTitle').textContent = pick(shop.name, state.lang);
  body.innerHTML = '';

  var op = openState(state.shopId);
  if (op !== null) {
    var status = el('p', 'shop-status');
    status.appendChild(el('span', 'chip ' + (op ? 'is-open' : 'is-closed'), op ? t('ui.open_now') : t('ui.closed_now')));
    status.appendChild(el('span', 'shop-status-at', slotDef().at + ' · ' + pick(slotDef().label, state.lang)));
    body.appendChild(status);
  }

  var dl = el('dl', 'shop-meta');
  function addMeta(k, v) {
    dl.appendChild(el('dt', null, k));
    dl.appendChild(el('dd', null, v));
  }
  addMeta(t('ui.kind'), pick(shop.kind, state.lang));
  addMeta(t('ui.hours'), pick(shop.hours, state.lang));
  addMeta(t('ui.cash'), pick(shop.cash, state.lang));
  addMeta(t('ui.note'), pick(shop.since, state.lang));
  addMeta(t('ui.students'), String(shop.students));
  addMeta(t('ui.updated'), pick(shop.updated, state.lang));
  body.appendChild(dl);
  body.appendChild(el('p', 'shop-demo', t('ui.shop_demo_note')));

  var ledger = el('div', 'ledger');
  ledger.appendChild(ledgerCol('is-delivery', t('ui.tabs.delivery'), shop.delivery));
  ledger.appendChild(ledgerCol('is-walkin', t('ui.tabs.walkin'), shop.walkIn));
  body.appendChild(ledger);
  body.appendChild(el('p', 'ledger-note', t('ui.ledger_note')));

  var dTotal = 0, wTotal = 0;
  shop.delivery.forEach(function (i) { dTotal += i.amount; });
  shop.walkIn.forEach(function (i) { wTotal += i.amount; });
  var saved = dTotal - wTotal;
  var pct = dTotal ? Math.round((saved / dTotal) * 100) : 0;
  var waitSaved = Math.max(0, shop.wait.delivery - shop.wait.walk);

  var stats = el('div', 'ledger-stats');
  function addStat(cls, label, prefix, suffix) {
    var s = el('div', 'lstat ' + cls);
    s.appendChild(el('div', 'lstat-k', label));
    var v = el('div', 'lstat-v');
    if (prefix) { v.appendChild(el('small', null, prefix)); }
    var num = el('span', null, '0');
    v.appendChild(num);
    if (suffix) { v.appendChild(el('small', null, suffix)); }
    s.appendChild(v);
    stats.appendChild(s);
    return num;
  }
  body.appendChild(stats);
  var n1 = addStat('is-save', t('ui.saving'), 'HK$', null);
  var n2 = addStat('is-take', t('ui.saving_pct'), null, '%');
  var n3 = addStat('is-wait', t('ui.time_saved'), null, t('ui.minutes'));

  var moneyLink = el('button', 'link-btn ledger-link', t('ui.money_split'));
  moneyLink.type = 'button';
  moneyLink.addEventListener('click', function () { openModal(moneyLink); });
  body.appendChild(moneyLink);

  var tabs = el('div', 'tabs');
  var panel = el('div', 'tab-panel');
  var tabMenu = el('button', 'tab is-active', t('ui.tabs.menu'));
  var tabTags = el('button', 'tab', t('ui.tabs.tags'));
  tabMenu.type = 'button';
  tabTags.type = 'button';
  tabs.appendChild(tabMenu);
  tabs.appendChild(tabTags);
  body.appendChild(tabs);
  body.appendChild(panel);

  function showMenu() {
    tabMenu.classList.add('is-active');
    tabTags.classList.remove('is-active');
    panel.innerHTML = '';
    shop.menu.forEach(function (m) {
      var row = el('div', 'menu-row');
      row.appendChild(el('span', null, pick(m, state.lang)));
      var price = el('span', 'menu-price', 'HK$' + m.price);
      price.appendChild(el('span', 'verdict', t('ui.to_verify')));
      row.appendChild(price);
      panel.appendChild(row);
    });
  }
  function showTags() {
    tabTags.classList.add('is-active');
    tabMenu.classList.remove('is-active');
    panel.innerHTML = '';
    panel.appendChild(el('p', 'tags-note', t('ui.tags_sample_note')));
    var wrap = el('div', 'tags');
    shop.tags.forEach(function (tag) {
      wrap.appendChild(el('span', 'htag', pick(tag, state.lang)));
    });
    panel.appendChild(wrap);
  }
  tabMenu.addEventListener('click', showMenu);
  tabTags.addEventListener('click', showTags);
  showMenu();

  var calib = el('div', 'calib');
  var btn = el('button', 'btn magnetic', t('ui.calibrate'));
  btn.type = 'button';
  calib.appendChild(btn);
  calib.appendChild(el('p', 'calib-note', t('ui.calibrate_note')));
  body.appendChild(calib);

  var done = false;
  try {
    var raw = localStorage.getItem(LS_CALIB);
    if (raw) {
      var parsed = JSON.parse(raw);
      done = parsed && parsed.shop === state.shopId;
    }
  } catch (e) { done = false; }
  if (done) {
    calib.classList.add('is-done');
    btn.textContent = t('ui.calibrated');
    btn.disabled = true;
  }
  btn.addEventListener('click', function () {
    try {
      localStorage.setItem(LS_CALIB, JSON.stringify({ shop: state.shopId, at: Date.now() }));
      calib.classList.add('is-done');
      btn.textContent = t('ui.calibrated');
      btn.disabled = true;
      toast(t('ui.saved'));
    } catch (err) {
      toast(t('ui.saved'), true);
    }
  });

  countUp(n1, saved, 600);
  countUp(n2, pct, 600);
  countUp(n3, waitSaved, 600);
}
function openShop(shopId, opener) {
  state.shopId = shopId;
  state.drawerOpener = opener || document.activeElement;
  state.phase = 'S4';
  renderDrawer();
  var root = $('#drawerRoot');
  root.hidden = false;
  var drawer = $('#drawer');
  drawer.classList.remove('is-closing');
  var first = drawer.querySelector('button, [href], input, textarea');
  if (first) { first.focus(); }
  announce(pick(D.shops[shopId].name, state.lang));
}
function closeDrawer() {
  var root = $('#drawerRoot');
  var drawer = $('#drawer');
  if (!root || root.hidden) { return; }
  drawer.classList.add('is-closing');
  state.phase = 'S2';
  window.setTimeout(function () {
    root.hidden = true;
    drawer.classList.remove('is-closing');
    if (state.drawerOpener && state.drawerOpener.focus) {
      try { state.drawerOpener.focus({ preventScroll: true }); } catch (e) { state.drawerOpener.focus(); }
    }
    state.drawerOpener = null;
  }, 200);
}

/* ---------------- money modal ---------------- */
function renderModal() {
  var body = $('#modalBody');
  if (!body) { return; }
  body.innerHTML = '';
  $('#modalTitle').textContent = t('ui.money_split');
  var ex = D.platformExplainer;
  var rows = el('div', 'exp-rows');
  ex.rows.forEach(function (r) {
    var row = el('div', 'exp-row');
    row.appendChild(el('span', null, pick(r, state.lang)));
    var bar = el('div', 'exp-bar');
    var fill = el('i');
    fill.style.width = r.pct + '%';
    bar.appendChild(fill);
    row.appendChild(bar);
    row.appendChild(el('span', 'exp-pct', r.pct + '%'));
    rows.appendChild(row);
  });
  body.appendChild(rows);
  if (ex.rates && ex.rates.length) {
    var rb = el('div', 'exp-rates');
    rb.appendChild(el('h4', 'exp-h', pick(ex.tvb, state.lang)));
    ex.rates.forEach(function (r) { rb.appendChild(el('div', 'exp-rate', pick(r, state.lang))); });
    rb.appendChild(el('p', 'exp-src', pick(ex.rates_src, state.lang)));
    body.appendChild(rb);
  }
  body.appendChild(el('p', 'exp-foot', pick(ex.foot, state.lang)));
  body.appendChild(el('p', 'exp-demo', pick(ex.demo, state.lang)));
}
function openModal(opener) {
  state.modalOpen = true;
  state.modalOpener = opener || document.activeElement;
  renderModal();
  var root = $('#modalRoot');
  root.hidden = false;
  var first = $('#modal').querySelector('button, [href]');
  if (first) { first.focus(); }
}
function closeModal() {
  var root = $('#modalRoot');
  if (!root || root.hidden) { return; }
  root.hidden = true;
  state.modalOpen = false;
  if (state.modalOpener && state.modalOpener.focus) {
    try { state.modalOpener.focus({ preventScroll: true }); } catch (e) { state.modalOpener.focus(); }
  }
  state.modalOpener = null;
}

function renderRefuse() {
  var host = $('#refuseList');
  if (!host) { return; }
  host.innerHTML = '';
  var list = pick(D.ui.refused, state.lang) || [];
  list.forEach(function (item) {
    host.appendChild(el('li', null, item));
  });
}

/* ---------------- keyboard + overlays ---------------- */
function focusables(container) {
  return $$( 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select, [tabindex]:not([tabindex="-1"])', container);
}
function trap(container, e) {
  var nodes = focusables(container);
  if (!nodes.length) { return; }
  var first = nodes[0];
  var last = nodes[nodes.length - 1];
  if (e.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}
function initKeys() {
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (state.modalOpen) { e.preventDefault(); closeModal(); return; }
      if (!$('#drawerRoot').hidden) { e.preventDefault(); closeDrawer(); return; }
      if (state.placeId) { e.preventDefault(); closePlace(); return; }
    }
    var ckShare = $('#ckShare');
    if (ckShare && !ckShare.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeCardShare(); return; }
      trap(ckShare, e);
      return;
    }
    if (cardState.open) {
      if (e.key === 'Escape') { e.preventDefault(); closeCard(); return; }
      trap($('#cardLayer'), e);
      return;
    }
    if (state.modalOpen) { trap($('#modal'), e); return; }
    if (!$('#drawerRoot').hidden) { trap($('#drawer'), e); return; }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      var inFilmDP = (e.target && e.target.closest) ? e.target.closest('#filmStrip') : null;
      if (!inFilmDP && dayPagesInView()) {
        e.preventDefault();
        goDayPage(dpIndex + (e.key === 'ArrowRight' ? 1 : -1));
        return;
      }
    }
    if (state.routeId && state.phase !== 'S0') {
      var inFilm = (e.target && e.target.closest) ? e.target.closest('#filmStrip') : null;
      if (inFilm) { return; }
      var route = currentRoute();
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectStop(state.stopIndex + 1, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectStop(state.stopIndex - 1, true);
      } else if (e.key === 'Enter' && document.activeElement && document.activeElement.classList.contains('stop-link')) {
        e.preventDefault();
        openShop(route.endShop, document.activeElement);
      }
    }
  });
}

/* ---------------- reveal + topbar ---------------- */
function initObservers() {
  observeReveals(document);
  // 兜底：滾動時把已進入視口嘅揭示元素強制顯現，避免觀察器漏判令內容永久隱藏
  var sweepTimer = null;
  var sweep = function () {
    sweepTimer = null;
    sweepReveals();
  };
  window.addEventListener('scroll', function () {
    if (sweepTimer) { return; }
    sweepTimer = window.setTimeout(sweep, 120);
  }, { passive: true });
  window.addEventListener('resize', sweep);
  window.setTimeout(sweep, 400);
  var routeSection = $('#route');
  var topbar = $('.topbar');
  if (routeSection && topbar) {
    var onScroll = function () {
      var y = window.scrollY || 0;
      var top = routeSection.offsetTop || 0;
      topbar.classList.toggle('is-solid', y > top - 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}

/* ---------------- 光色引擎 ---------------- */
function applySlot() {
  document.documentElement.setAttribute('data-slot', state.slot);
}

/* ---------------- 揭示動效 ---------------- */
var revealIO = null;
function initRevealIO() {
  if (!window.IntersectionObserver) { return false; }
  revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) { return; }
      entry.target.classList.add('is-visible');
      if (revealIO) { revealIO.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  return true;
}
/* 任何時候新增嘅 .reveal / .reveal-line / .reveal-mask 都補一個觀察者 */
function observeReveals(root) {
  var scope = root || document;
  $$('.reveal, .reveal-line, .reveal-mask', scope).forEach(function (n) {
    if (n.getAttribute('data-reveal-seen') === '1') { return; }
    n.setAttribute('data-reveal-seen', '1');
    if (revealIO) { revealIO.observe(n); } else { n.classList.add('is-visible'); }
  });
}
/* 兜底：滾動時把已進入視口嘅揭示元素強制顯現，避免觀察器漏判令內容永久隱藏 */
function sweepReveals() {
  var h2 = window.innerHeight || 800;
  $$('.reveal, .reveal-line, .reveal-mask').forEach(function (n) {
    if (n.classList.contains('is-visible')) { return; }
    var r = n.getBoundingClientRect();
    if (r.top < h2 * 0.94 && r.bottom > 0) { n.classList.add('is-visible'); }
  });
}
/* 錯峰序號：網格裏嘅兄弟元素逐個排隊 */
function stagger(sel) {
  $$(sel).forEach(function (n, i) { n.style.setProperty('--i', String(i)); });
}

/* ---------------- 視差 ---------------- */
function initParallax() {
  if (reduceMotion()) { return; }
  var hero = $('.mood-media');
  var ticking = false;
  function apply() {
    ticking = false;
    var y = window.scrollY || 0;
    if (hero) { hero.style.transform = 'translate3d(0,' + (y * 0.18).toFixed(2) + 'px,0)'; }
  }
  function onScroll() {
    if (ticking) { return; }
    ticking = true;
    window.requestAnimationFrame(apply);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('load', onScroll);
  onScroll();
}

/* ---------------- 磁吸按鈕 ---------------- */
function initMagnetic() {
  if (reduceMotion()) { return; }
  $$('.lang-toggle, .btn, #rollBtn').forEach(function (n) { n.classList.add('magnetic'); });
  var current = null;
  document.addEventListener('pointermove', function (e) {
    var node = (e.target && e.target.closest) ? e.target.closest('.magnetic') : null;
    if (!node) {
      if (current) { current.style.transform = ''; current = null; }
      return;
    }
    var r = node.getBoundingClientRect();
    var dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
    var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    dx = Math.max(-7, Math.min(7, dx));
    dy = Math.max(-7, Math.min(7, dy));
    if (current && current !== node) { current.style.transform = ''; }
    current = node;
    node.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0)';
  }, { passive: true });
  document.addEventListener('pointerout', function (e) {
    var node = (e.target && e.target.closest) ? e.target.closest('.magnetic') : null;
    if (!node) { return; }
    if (e.relatedTarget && node.contains(e.relatedTarget)) { return; }
    node.style.transform = '';
    if (current === node) { current = null; }
  }, { passive: true });
}

/* ---------------- 路線膠片條 ---------------- */
var filmLock = false;
var filmFromScroll = false;
var filmScrollTimer = null;

function currentRoute() {
  if (state.currentRoute) { return state.currentRoute; }
  if (state.routeId && D.routes[state.routeId]) { return D.routes[state.routeId]; }
  return null;
}
function filmPhoto(stop) {
  var p = (stop && stop.poi) ? D.pois[stop.poi] : null;
  return photoPath((p && p.photo) ? p.photo : 'hill-path');
}
function filmShell() {
  var sec = $('#filmStripSec');
  if (sec) { return sec; }
  var grid = $('.route-grid');
  if (!grid || !grid.parentNode) { return null; }
  sec = el('section', 'filmstrip-sec');
  sec.id = 'filmStripSec';

  var head = el('div', 'filmstrip-head');
  var kicker = el('span', 'micro film-kicker', t('ui.micro_route'));
  kicker.id = 'filmKicker';
  head.appendChild(kicker);
  var title = el('h3', 'filmstrip-title', t('ui.film_title'));
  title.id = 'filmTitle';
  head.appendChild(title);
  var folio = el('span', 'folio film-folio', '00 / 00');
  folio.id = 'filmFolio';
  head.appendChild(folio);
  sec.appendChild(head);

  var hint = el('p', 'filmstrip-hint', t('ui.film_hint'));
  hint.id = 'filmHint';
  sec.appendChild(hint);

  var strip = el('div', 'filmstrip');
  strip.id = 'filmStrip';
  strip.setAttribute('role', 'list');
  strip.setAttribute('aria-label', t('ui.film_label'));
  strip.addEventListener('keydown', onFilmKey);
  strip.addEventListener('scroll', onFilmScroll, { passive: true });
  sec.appendChild(strip);

  var prog = el('div', 'film-progress');
  prog.id = 'filmProgress';
  prog.appendChild(el('i'));
  sec.appendChild(prog);

  grid.parentNode.insertBefore(sec, grid.nextSibling);
  return sec;
}
function renderFilmStrip(route) {
  var sec = filmShell();
  var strip = $('#filmStrip');
  if (!sec || !strip) { return; }
  strip.innerHTML = '';
  var kicker = $('#filmKicker');
  if (kicker) { kicker.textContent = t('ui.micro_route'); }
  var title = $('#filmTitle');
  if (title) { title.textContent = t('ui.film_title'); }
  var hint = $('#filmHint');
  if (hint) { hint.textContent = t('ui.film_hint'); }
  strip.setAttribute('aria-label', t('ui.film_label'));
  if (!route || !route.stops || !route.stops.length) {
    sec.hidden = true;
    var empty = $('#filmFolio');
    if (empty) { empty.textContent = '00 / 00'; }
    return;
  }
  sec.hidden = false;
  route.stops.forEach(function (stop, i) {
    var cell = el('article', 'film-cell');
    cell.setAttribute('role', 'listitem');
    cell.setAttribute('tabindex', '0');
    cell.setAttribute('data-idx', String(i));
    var poi = stop.poi ? D.pois[stop.poi] : null;
    var name = poi ? pick(poi.name, state.lang) : pick(stop.title, state.lang);
    cell.setAttribute('aria-label', t('ui.film_stop').replace('{n}', String(i + 1)).replace('{t}', name));

    var media = el('div', 'film-media');
    var img = el('img');
    img.src = filmPhoto(stop);
    img.alt = '';
    img.loading = 'lazy';
    media.appendChild(img);
    media.appendChild(el('span', 'mega film-num', (i + 1 < 10 ? '0' : '') + (i + 1)));
    var cap = el('p', 'figcap film-figcap');
    cap.appendChild(el('b', null, t('ui.film_fig') + ' ' + (i + 1 < 10 ? '0' : '') + (i + 1)));
    cap.appendChild(document.createTextNode(name));
    media.appendChild(cap);
    cell.appendChild(media);

    var body = el('div', 'film-body');
    body.appendChild(el('h4', 'film-title', pick(stop.title, state.lang)));
    var meta = el('div', 'film-meta');
    if (stop.walk > 0) {
      meta.appendChild(el('span', 'chip', t('ui.walk') + ' ' + stop.walk + ' ' + t('ui.route_min')));
    }
    if (stop.stay > 0) {
      meta.appendChild(el('span', 'chip', t('ui.stay') + ' ' + stop.stay + ' ' + t('ui.route_min')));
    }
    if (stop.walk <= 0 && stop.stay <= 0) {
      meta.appendChild(el('span', 'chip', t('ui.film_start')));
    }
    body.appendChild(meta);
    body.appendChild(el('p', 'film-desc', pick(stop.desc, state.lang)));
    cell.appendChild(body);

    cell.addEventListener('click', function () { filmGo(i); });
    cell.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        filmGo(i);
      }
    });
    strip.appendChild(cell);
  });
  var cells = $$('.film-cell', strip);
  if (cells.length) {
    var firstMedia = cells[0].querySelector('.film-media');
    var lastMedia = cells[cells.length - 1].querySelector('.film-media');
    if (firstMedia) { firstMedia.appendChild(stickerEl('cat', 'st-5', 'tl')); }
    if (lastMedia && cells.length > 1) { lastMedia.appendChild(stickerEl('leaf', 'st-3', 'tr')); }
  }
  strip.scrollLeft = 0;
  filmSetActive(state.stopIndex, false);
}
function filmGo(idx) {
  var route = currentRoute();
  if (!route || !route.stops.length) { return; }
  var n = route.stops.length;
  selectStop(((idx % n) + n) % n, false);
}
function filmStep(dir) {
  var route = currentRoute();
  if (!route || !route.stops.length) { return; }
  var n = route.stops.length;
  var next = state.stopIndex + dir;
  if (next < 0) { next = n - 1; }
  if (next >= n) { next = 0; }
  selectStop(next, false);
}
function onFilmKey(e) {
  if (e.key === 'ArrowRight') { e.preventDefault(); filmStep(1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); filmStep(-1); }
  else if (e.key === 'Home') { e.preventDefault(); filmGo(0); }
  else if (e.key === 'End') {
    e.preventDefault();
    var route = currentRoute();
    if (route && route.stops.length) { filmGo(route.stops.length - 1); }
  }
}
function onFilmScroll() {
  if (filmLock) { return; }
  if (filmScrollTimer) { window.clearTimeout(filmScrollTimer); }
  filmScrollTimer = window.setTimeout(filmSyncFromScroll, 160);
}
/* 淨係喺膠片條停晒、而且吸咗位嘅時候先跟住改選中站，避免動畫途中跳站 */
function filmSyncFromScroll() {
  filmScrollTimer = null;
  var strip = $('#filmStrip');
  if (!strip) { return; }
  var cells = $$('.film-cell', strip);
  if (!cells.length) { return; }
  var sr = strip.getBoundingClientRect();
  var best = 0, bestD = Infinity;
  cells.forEach(function (c, i) {
    var d = Math.abs(c.getBoundingClientRect().left - sr.left);
    if (d < bestD) { bestD = d; best = i; }
  });
  var w = cells[0].getBoundingClientRect().width || 1;
  if (strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2) {
    best = cells.length - 1;
  } else if (bestD > w * 0.45) {
    return;
  }
  if (best === state.stopIndex) { return; }
  filmFromScroll = true;
  selectStop(best, false);
  filmFromScroll = false;
}
function filmSetActive(idx, scroll) {
  var strip = $('#filmStrip');
  if (!strip) { return; }
  var cells = $$('.film-cell', strip);
  if (!cells.length) { return; }
  idx = Math.max(0, Math.min(cells.length - 1, idx));
  cells.forEach(function (c, i) { c.classList.toggle('is-on', i === idx); });
  var folio = $('#filmFolio');
  if (folio) {
    folio.textContent = (idx + 1 < 10 ? '0' : '') + (idx + 1) + ' / ' + (cells.length < 10 ? '0' : '') + cells.length;
  }
  var prog = $('#filmProgress');
  if (prog && prog.firstChild) {
    prog.firstChild.style.width = (((idx + 1) / cells.length) * 100).toFixed(2) + '%';
  }
  if (!scroll) { return; }
  var cell = cells[idx];
  if (!cell) { return; }
  /* scrollIntoView 會頂走正在行緊嘅捲動動畫，並且自然吸位 */
  filmLock = true;
  try {
    cell.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'nearest', inline: 'start' });
  } catch (err) {
    cell.scrollIntoView(false);
  }
  window.setTimeout(function () { filmLock = false; }, reduceMotion() ? 80 : 700);
}

/* ---------------- 四十年：时代条 ---------------- */
function renderEras() {
  var strip = $('#eraStrip');
  if (!strip || !D.eras) { return; }
  strip.innerHTML = '';
  D.eras.forEach(function (e, i) {
    var li = el('li', 'era');
    var fig = el('figure', 'era-media reveal-mask');
    var img = el('img');
    setPhoto(img, e.photo);
    img.alt = pick(e.title, state.lang);
    img.loading = 'lazy';
    fig.appendChild(img);
    li.appendChild(fig);
    var body = el('div', 'era-body');
    body.appendChild(el('span', 'era-year mega', e.year));
    body.appendChild(el('p', 'folio', '0' + (i + 1) + ' / 0' + D.eras.length));
    body.appendChild(el('h3', 'era-title', pick(e.title, state.lang)));
    body.appendChild(el('p', 'era-text', pick(e.body, state.lang)));
    li.appendChild(body);
    strip.appendChild(li);
  });
}

/* ============================================================
   V4 新章節：03 同行卡 · 04 一日四頁 · 05 街坊名錄 · 06 今晚仲開住
              07 錢從哪來 · 08 山徑檔案 · 09 拍照點
   ============================================================ */

/* ---------------- 共用：營業窗口 ---------------- */
function shopOpenAt(shop, min) {
  var wins = (shop && shop.windows) || [];
  for (var i = 0; i < wins.length; i++) {
    if (min >= wins[i][0] && min < wins[i][1]) { return true; }
  }
  return false;
}
function openShopKeys(min) {
  var out = [];
  Object.keys(D.shops).forEach(function (k) {
    if (shopOpenAt(D.shops[k], min)) { out.push(k); }
  });
  return out;
}
function shopAddress(shop) {
  var kind = String(pick(shop.kind, state.lang) || '');
  var parts = kind.split('\u00b7');
  return (parts.length > 1 ? parts.slice(1).join('\u00b7') : kind).trim();
}
/* 英文態：資料層有啲店冇英文種類，呢度退返去名錄嘅英文類別，避免中英混雜 */
function shopKindLabel(shop, key) {
  var kind = String(pick(shop.kind, state.lang) || '');
  if (state.lang === 'en' && /[\u4e00-\u9fff]/.test(kind)) {
    return shopCatLabel(SHOP_CAT_MAP[key]);
  }
  return kind.split('\u00b7')[0].trim();
}

/* ---------------- 04 一日四頁（翻頁式，唔再滾動釘住） ---------------- */
var dpIndex = 0;
var DP_PHOTOS = { dawn: 'wet-market', noon: 'old-shop', dusk: 'hero-overpass', night: 'dessert-bowl' };

function dpAnchor(slotId) {
  var list = D.dayAnchors || [];
  for (var i = 0; i < list.length; i++) { if (list[i].slot === slotId) { return list[i]; } }
  return null;
}
function dpSummary(slot) {
  return t('ui.dp_summary')
    .replace('{at}', slot.at)
    .replace('{n}', String(openShopKeys(slot.min).length));
}
function buildDayPages() {
  var stack = $('#dpStack');
  if (!stack) { return; }
  stack.innerHTML = '';
  (D.times || []).forEach(function (slot, i) {
    var card = el('article', 'dp-card');
    card.setAttribute('data-dp', String(i));

    var media = el('figure', 'dp-media');
    var img = el('img');
    setPhoto(img, DP_PHOTOS[slot.id] || 'wet-market');
    img.setAttribute('alt', pick(slot.label, state.lang));
    img.setAttribute('loading', 'lazy');
    media.appendChild(img);
    media.appendChild(el('span', 'dp-when', slot.at));
    card.appendChild(media);

    var body = el('div', 'dp-body');
    var anchor = dpAnchor(slot.id);
    body.appendChild(el('p', 'dp-eyebrow',
      pick(slot.label, state.lang) + ' \u00b7 ' + t('ui.dp_page').replace('{n}', String(i + 1))));
    body.appendChild(el('h3', 'dp-title',
      anchor ? pick(anchor.place, state.lang) : pick(slot.label, state.lang)));
    body.appendChild(el('p', 'dp-text', pick(slot.note, state.lang)));

    var meter = el('div', 'dp-meter');
    meter.appendChild(el('span', 'micro', t('ui.dw_crowd')));
    var bars = el('div', 'meter is-crowd');
    for (var k = 1; k <= 5; k++) { bars.appendChild(el('i', k <= (slot.crowd || 1) ? 'on' : null)); }
    meter.appendChild(bars);
    body.appendChild(meter);

    var keys = openShopKeys(slot.min);
    var list = el('ul', 'dp-open');
    if (!keys.length) {
      list.appendChild(el('li', 'dp-none', t('ui.dw_all_shut')));
    } else {
      keys.slice(0, 5).forEach(function (key) {
        var s = D.shops[key];
        var li = el('li', 'dp-open-li');
        var b = el('button', 'dp-shop-btn', pick(s.name, state.lang));
        b.type = 'button';
        b.setAttribute('data-shop', key);
        b.addEventListener('click', function () { openShop(key, b); });
        li.appendChild(b);
        li.appendChild(el('b', 'dp-shop-kind',
          shopKindLabel(s, key) + ' \u00b7 HK$' + (s.price || 0)));
        li.appendChild(el('i', 'dp-shop-open', t('ui.dp_open_short')));
        list.appendChild(li);
      });
    }
    body.appendChild(list);
    body.appendChild(el('p', 'dp-sum', dpSummary(slot)));
    card.appendChild(body);
    stack.appendChild(card);
  });
  buildDpDots();
  applyDpState();
  fitDpStack();
}
/* 四張卡疊成一疊：高度跟最高嗰張，內容唔會被切走 */
function fitDpStack() {
  var stack = $('#dpStack');
  if (!stack) { return; }
  stack.style.height = '';
  var max = 0;
  $$('#dpStack .dp-card').forEach(function (c) {
    if (c.scrollHeight > max) { max = c.scrollHeight; }
  });
  if (max > 0) { stack.style.height = max + 'px'; }
}
function buildDpDots() {
  var dots = $('#dpDots');
  if (!dots) { return; }
  dots.innerHTML = '';
  (D.times || []).forEach(function (slot, i) {
    var b = el('button', 'dp-dot');
    b.type = 'button';
    b.setAttribute('data-dp', String(i));
    b.setAttribute('title', slot.at + ' ' + pick(slot.label, state.lang));
    b.setAttribute('aria-label', t('ui.dp_page').replace('{n}', String(i + 1)) + ' \u00b7 ' +
      slot.at + ' ' + pick(slot.label, state.lang));
    dots.appendChild(b);
  });
}
function applyDpState() {
  $$('#dpStack .dp-card').forEach(function (c, i) {
    c.classList.remove('is-current', 'is-left', 'is-right');
    c.classList.add(i === dpIndex ? 'is-current' : (i < dpIndex ? 'is-left' : 'is-right'));
    c.setAttribute('aria-hidden', i === dpIndex ? 'false' : 'true');
  });
  $$('#dpDots .dp-dot').forEach(function (d, i) {
    d.classList.toggle('is-on', i === dpIndex);
    if (i === dpIndex) { d.setAttribute('aria-current', 'true'); }
    else { d.removeAttribute('aria-current'); }
  });
  var live = $('#dpLive');
  var slot = (D.times || [])[dpIndex];
  if (live && slot) {
    live.textContent = slot.at + ' ' + pick(slot.label, state.lang) + ' \u00b7 ' + dpSummary(slot);
  }
}
function goDayPage(i) {
  var times = D.times || [];
  if (!times.length) { return; }
  var n = ((i % times.length) + times.length) % times.length;
  if (n === dpIndex) { return; }
  dpIndex = n;
  applyDpState();
}
function dayPagesInView() {
  var sec = $('#daypages');
  if (!sec) { return false; }
  var r = sec.getBoundingClientRect();
  var vh = window.innerHeight || 0;
  return r.top < vh * 0.8 && r.bottom > vh * 0.2;
}
function initDayPages() {
  buildDayPages();
  var prev = $('#dpPrev'), next = $('#dpNext'), dots = $('#dpDots'), stack = $('#dpStack');
  if (prev) { prev.addEventListener('click', function () { goDayPage(dpIndex - 1); }); }
  if (next) { next.addEventListener('click', function () { goDayPage(dpIndex + 1); }); }
  if (dots) {
    dots.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('[data-dp]') : null;
      if (!btn) { return; }
      goDayPage(parseInt(btn.getAttribute('data-dp'), 10));
    });
  }
  if (stack) {
    var sx = 0, sy = 0, tracking = false;
    stack.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      tracking = true;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    stack.addEventListener('touchend', function (e) {
      if (!tracking) { return; }
      tracking = false;
      var touch = e.changedTouches[0];
      if (!touch) { return; }
      var dx = touch.clientX - sx;
      var dy = touch.clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        goDayPage(dpIndex + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
  }
  /* 側翻嘅卡片會被推出視口（translateX），剪走避免 375px 出現橫向滾動 */
  if (stack) { stack.style.overflowX = 'hidden'; }
  window.addEventListener('resize', fitDpStack);
  window.addEventListener('load', fitDpStack);
}

/* ---------------- 05 街坊名錄 ---------------- */
var SHOP_CATS = [
  { id: 'all', key: 'cat_all' },
  { id: 'coffee', key: 'cat_coffee' },
  { id: 'diner', key: 'cat_diner' },
  { id: 'soup', key: 'cat_soup' },
  { id: 'bakery', key: 'cat_bakery' },
  { id: 'cart', key: 'cat_cart' },
  { id: 'herbal', key: 'cat_herbal' },
  { id: 'west', key: 'cat_west' },
  { id: 'dessert', key: 'cat_dessert' },
  { id: 'matcha', key: 'cat_matcha' }
];
var SHOP_CAT_MAP = {
  tsuiho: 'diner', sanHing: 'cart', lnuHouse: 'diner', chaFong: 'diner',
  hidden: 'coffee', dangWing: 'diner', hoiFu: 'soup', leeWing: 'diner',
  fairwood: 'diner', kaleido: 'coffee', adShop: 'coffee', pal: 'west',
  firstStage: 'coffee', fantasy: 'west', byTray: 'west', bougel: 'bakery',
  douzi: 'dessert', kamakura: 'dessert', matcha: 'matcha', phi: 'west',
  andyou: 'west', yongNian: 'cart', diMao: 'soup', wongLoKat: 'herbal'
};
var SHOP_PRICES = [
  { id: 'all', key: 'price_all', max: 999 },
  { id: 'p30', key: 'price_30', max: 30 },
  { id: 'p50', key: 'price_50', max: 50 },
  { id: 'p80', key: 'price_80', max: 80 }
];
var shopFilter = { cat: 'all', max: 999 };

function shopCatLabel(id) {
  for (var i = 0; i < SHOP_CATS.length; i++) {
    if (SHOP_CATS[i].id === id) { return t('ui.' + SHOP_CATS[i].key); }
  }
  return '';
}
function renderShopFilters() {
  var host = $('#shopFilters');
  if (!host) { return; }
  host.innerHTML = '';
  var catBox = el('div', 'sf-group');
  catBox.appendChild(el('span', 'micro', t('ui.ledger_cat')));
  var catRow = el('div', 'sf-row');
  catRow.setAttribute('role', 'group');
  catRow.setAttribute('aria-label', t('ui.ledger_cat'));
  SHOP_CATS.forEach(function (c) {
    var b = el('button', 'sf-chip' + (shopFilter.cat === c.id ? ' is-on' : ''), t('ui.' + c.key));
    b.type = 'button';
    b.setAttribute('data-cat', c.id);
    b.setAttribute('aria-pressed', shopFilter.cat === c.id ? 'true' : 'false');
    catRow.appendChild(b);
  });
  catBox.appendChild(catRow);
  host.appendChild(catBox);

  var priceBox = el('div', 'sf-group');
  priceBox.appendChild(el('span', 'micro', t('ui.ledger_price')));
  var priceRow = el('div', 'sf-row');
  priceRow.setAttribute('role', 'group');
  priceRow.setAttribute('aria-label', t('ui.ledger_price'));
  SHOP_PRICES.forEach(function (p) {
    var on = (shopFilter.max === p.max);
    var b = el('button', 'sf-chip' + (on ? ' is-on' : ''), t('ui.' + p.key));
    b.type = 'button';
    b.setAttribute('data-price', p.id);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    priceRow.appendChild(b);
  });
  priceBox.appendChild(priceRow);
  host.appendChild(priceBox);
}
function renderShopLedger() {
  var grid = $('#shopGrid'), count = $('#shopCount');
  if (!grid) { return; }
  renderShopFilters();
  var keys = Object.keys(D.shops).filter(function (k) {
    var s = D.shops[k];
    if (shopFilter.cat !== 'all' && SHOP_CAT_MAP[k] !== shopFilter.cat) { return false; }
    if ((s.price || 0) > shopFilter.max) { return false; }
    return true;
  });
  grid.innerHTML = '';
  keys.forEach(function (k) {
    var s = D.shops[k];
    var card = el('article', 'shop-card');
    var head = el('h4');
    var nameBtn = el('button', 'shop-name', pick(s.name, state.lang));
    nameBtn.type = 'button';
    nameBtn.setAttribute('data-shop', k);
    nameBtn.addEventListener('click', function () { openShop(k, nameBtn); });
    head.appendChild(nameBtn);
    card.appendChild(head);
    card.appendChild(el('p', 'sc-kind', shopCatLabel(SHOP_CAT_MAP[k])));
    card.appendChild(el('p', 'sc-price', 'HK$' + (s.price || 0)));
    card.appendChild(el('p', 'sc-meta', t('ui.ledger_hours') + ' ' + pick(s.hours, state.lang)));
    card.appendChild(el('p', 'sc-meta', t('ui.ledger_address') + ' ' + shopAddress(s)));
    var op = openState(k);
    if (op !== null) {
      var stateLine = el('p', 'sc-meta shop-state',
        (op ? t('ui.open_now') : t('ui.closed_now')) + ' \u00b7 ' + slotDef().at);
      card.appendChild(stateLine);
    }
    var tag = (s.tags && s.tags[0]) ? pick(s.tags[0], state.lang) : '';
    if (tag) { card.appendChild(el('p', 'sc-tag', tag)); }
    grid.appendChild(card);
  });
  if (count) { count.textContent = t('ui.ledger_count').replace('{n}', String(keys.length)); }
  if (!keys.length) { grid.appendChild(el('p', 'shop-empty', t('ui.ledger_empty'))); }
}
function initShopLedger() {
  renderShopLedger();
  var host = $('#shopFilters');
  if (!host) { return; }
  host.addEventListener('click', function (ev) {
    var b = ev.target.closest ? ev.target.closest('button') : null;
    if (!b) { return; }
    if (b.hasAttribute('data-cat')) {
      shopFilter.cat = b.getAttribute('data-cat');
      renderShopLedger();
      announce(shopCatLabel(shopFilter.cat));
    } else if (b.hasAttribute('data-price')) {
      var pid = b.getAttribute('data-price');
      for (var i = 0; i < SHOP_PRICES.length; i++) {
        if (SHOP_PRICES[i].id === pid) { shopFilter.max = SHOP_PRICES[i].max; }
      }
      renderShopLedger();
      announce(b.textContent);
    }
  });
}

/* ---------------- 06 今晚仲開住 ---------------- */
function renderOpenNow() {
  var note = $('#onNote'), list = $('#onList');
  if (!note || !list) { return; }
  var slot = slotDef();
  var keys = openShopKeys(slot.min);
  note.textContent = t('ui.onnow_note')
    .replace('{at}', slot.at)
    .replace('{n}', String(keys.length));
  list.innerHTML = '';
  if (!keys.length) {
    list.appendChild(el('p', 'on-empty', t('ui.onnow_none')));
    return;
  }
  keys.forEach(function (k) {
    var s = D.shops[k];
    var card = el('article', 'on-card');
    var head = el('h4');
    var b = el('button', 'on-name', pick(s.name, state.lang));
    b.type = 'button';
    b.setAttribute('data-shop', k);
    b.addEventListener('click', function () { openShop(k, b); });
    head.appendChild(b);
    card.appendChild(head);
    card.appendChild(el('p', 'on-open', t('ui.dp_open_short')));
    card.appendChild(el('p', 'on-kind', shopKindLabel(s, k)));
    card.appendChild(el('p', 'on-meta', 'HK$' + (s.price || 0) + ' \u00b7 ' + pick(s.hours, state.lang)));
    list.appendChild(card);
  });
}
function initOpenNow() { renderOpenNow(); }

/* ---------------- 07 錢從哪來 ---------------- */
var moneyCounted = false;
var moneyIO = null;
function renderMoney() {
  var rows = $('#mnRows'), bar = $('#mnBar'), legend = $('#mnLegend'), note = $('#mnNote');
  if (!rows || !bar) { return; }
  var shop = D.shops.tsuiho;
  if (!shop) { return; }
  var delivery = shop.delivery || [];
  var total = 0;
  delivery.forEach(function (d) { total += d.amount; });
  var walk = 0;
  (shop.walkIn || []).forEach(function (d) { walk += d.amount; });

  rows.innerHTML = '';
  delivery.forEach(function (d, i) {
    var pct = total ? Math.round((d.amount / total) * 100) : 0;
    var row = el('div', 'mn-item');
    var amt = el('b', 'mn-amt');
    amt.appendChild(el('i', 'mn-cur', 'HK$'));
    var num = el('i', 'mn-num', moneyCounted ? String(d.amount) : '0');
    num.setAttribute('data-to', String(d.amount));
    amt.appendChild(num);
    row.appendChild(amt);
    row.appendChild(el('span', 'mn-k', pick(d.label, state.lang) + ' \u00b7 ' + pct + '%'));
    rows.appendChild(row);
  });

  bar.innerHTML = '';
  if (legend) { legend.innerHTML = ''; }
  delivery.forEach(function (d, i) {
    var pct = total ? Math.round((d.amount / total) * 100) : 0;
    var seg = el('span', 'mn-seg s' + (i + 1), pct >= 12 ? pct + '%' : '');
    seg.style.flex = '0 0 ' + pct + '%';
    seg.setAttribute('title', pick(d.label, state.lang) + ' HK$' + d.amount);
    bar.appendChild(seg);
    if (!legend) { return; }
    var item = el('span', 'mn-legend-item');
    var sw = el('i', 'mn-swatch s' + (i + 1));
    item.appendChild(sw);
    item.appendChild(el('span', null, pick(d.label, state.lang) + ' HK$' + d.amount));
    legend.appendChild(item);
  });
  bar.setAttribute('aria-label', t('ui.money_legend') + ' \u00b7 ' +
    pick(shop.name, state.lang) + ' \u00b7 HK$' + total);

  if (note) {
    var diff = total - walk;
    var tmpl = t('ui.money_note')
      .replace('{shop}', pick(shop.name, state.lang))
      .replace('{food}', String(shop.price || walk))
      .replace('{walk}', String(walk))
      .replace('{total}', String(total));
    var parts = tmpl.split('{diff}');
    note.innerHTML = '';
    note.appendChild(el('span', 'mn-text', parts[0]));
    note.appendChild(el('b', 'mn-diff', 'HK$' + diff));
    if (parts[1]) { note.appendChild(el('span', 'mn-text', parts[1])); }
  }
  var rates = $('#mnRates');
  if (rates) {
    var list = (D.platformExplainer && D.platformExplainer.rates) || [];
    rates.textContent = t('ui.money_rates') + '\uff1a' +
      list.map(function (r) { return pick(r, state.lang); }).join(' \u00b7 ');
  }
  initMoneyCount();
}
function initMoneyCount() {
  var sec = $('#money');
  if (!sec || !window.IntersectionObserver) { return; }
  if (moneyIO) { moneyIO.disconnect(); moneyIO = null; }
  moneyIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting || moneyCounted) { return; }
      moneyCounted = true;
      $$('#mnRows .mn-num').forEach(function (n) {
        countUp(n, parseInt(n.getAttribute('data-to'), 10) || 0, 700);
      });
      if (moneyIO) { moneyIO.disconnect(); moneyIO = null; }
    });
  }, { threshold: 0.2 });
  moneyIO.observe(sec);
}

/* ---------------- 08 山徑檔案 ---------------- */
function renderTrails() {
  var grid = $('#trGrid');
  if (!grid) { return; }
  grid.innerHTML = '';
  (D.trails || []).forEach(function (tr) {
    var card = el('article', 'tr-card');
    var img = el('img');
    setPhoto(img, tr.photo);
    img.setAttribute('alt', pick(tr.name, state.lang));
    img.setAttribute('loading', 'lazy');
    card.appendChild(img);

    var body = el('div', 'tr-body');
    body.appendChild(el('h4', 'tr-name', pick(tr.name, state.lang)));
    var facts = el('p', 'tr-facts');
    facts.appendChild(el('b', null, pick(tr.len, state.lang)));
    facts.appendChild(el('b', null, pick(tr.time, state.lang)));
    facts.appendChild(el('b', null, pick(tr.level, state.lang)));
    body.appendChild(facts);
    var stops = el('ul', 'tr-stops');
    (tr.stops || []).forEach(function (s) {
      var li = el('li');
      li.appendChild(el('b', null, pick(s.n, state.lang)));
      li.appendChild(el('span', 'tr-stop-d', ' \u2014 ' + pick(s.d, state.lang)));
      stops.appendChild(li);
    });
    body.appendChild(stops);
    body.appendChild(el('p', 'tr-tip', pick(tr.tip, state.lang)));
    card.appendChild(body);
    grid.appendChild(card);
  });
}

/* ---------------- 09 拍照點 ---------------- */
function renderShots() {
  var grid = $('#shGrid');
  if (!grid) { return; }
  grid.innerHTML = '';
  (D.shotSpots || []).forEach(function (sp) {
    var card = el('article', 'sh-card');
    var img = el('img');
    setPhoto(img, sp.photo);
    img.setAttribute('alt', pick(sp.n, state.lang));
    img.setAttribute('loading', 'lazy');
    card.appendChild(img);

    var body = el('div', 'sh-body');
    body.appendChild(el('h4', 'sh-name', pick(sp.n, state.lang)));
    body.appendChild(el('p', 'sh-when', pick(sp.when, state.lang)));
    body.appendChild(el('p', 'sh-tip', pick(sp.tip, state.lang)));
    card.appendChild(body);
    grid.appendChild(card);
  });
}

/* ---------------- 03 同行卡章節 ---------------- */
function initCardChapter() {
  var btn = $('#cardChapterBtn');
  if (!btn) { return; }
  btn.addEventListener('click', function () { openCard(btn); });
}

/* ---------------- 同行卡（company card） ---------------- */
var cardState = { people: 2, shop: null, torn: false, open: false, opener: null };
var CARD_TINT = {
  dawn: 'rgba(120,150,190,.10)', noon: 'rgba(255,236,190,.10)',
  dusk: 'rgba(215,120,60,.10)', night: 'rgba(70,90,150,.13)'
};

function cardT(key) {
  var v = dig(D.ui, key);
  if (v === undefined) { v = dig(UI_EXT, 'ui.' + key); }
  if (v === undefined) { return key; }
  var out = pick(v, state.lang);
  return typeof out === 'string' ? out : '';
}
function cardFmtTime(min) {
  var h = Math.floor(min / 60) % 24, m = Math.round(min) % 60;
  return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
}
function cardHash(str) {
  var h = 0;
  for (var i = 0; i < str.length; i++) { h = ((h << 5) - h + str.charCodeAt(i)) | 0; }
  return Math.abs(h);
}
function cardSlotMin(id) {
  var list = D.times || [];
  for (var i = 0; i < list.length; i++) { if (list[i].id === id) { return list[i].min; } }
  return 720;
}
function cardRouteName(id) {
  return (id && D.routes[id]) ? pick(D.routes[id].title, state.lang) : (id || '');
}
/* 可分享的路線 id：資料層的路線以 key 為 id，物件上未必有 id 欄 */
function cardRouteId() {
  if (state.routeId && D.routes[state.routeId]) { return state.routeId; }
  var r = currentRoute();
  if (r && r.id && D.routes[r.id]) { return r.id; }
  var mood = selectedMood();
  if (mood && mood.route && D.routes[mood.route]) { return mood.route; }
  return '';
}
/* 落腳邊：路線終點的店排頭，途中食店排後面 */
function cardShopKeys(route) {
  var keys = [];
  if (!route) { return keys; }
  if (route.endShop && D.shops[route.endShop]) { keys.push(route.endShop); }
  route.stops.forEach(function (s) {
    if (s.poi && D.shops[s.poi] && keys.indexOf(s.poi) === -1) { keys.push(s.poi); }
  });
  return keys;
}
function cardPerHead(shop) {
  var total = 0, n = 0;
  (shop.walkIn || []).forEach(function (i) { total += i.amount; n++; });
  if (n) { return Math.round(total / n); }
  var menu = shop.menu || [];
  if (!menu.length) { return 30; }
  var max = 0;
  menu.slice(0, 2).forEach(function (m) { if (m.price > max) { max = m.price; } });
  return max;
}
function cardDeliveryTotal(shop) {
  var total = 0;
  (shop.delivery || []).forEach(function (i) { total += i.amount; });
  return total;
}
function cardOpenAt(key, min) {
  var w = poiWindows(key);
  if (!w) { return null; }
  for (var i = 0; i < w.length; i++) { if (min >= w[i][0] && min <= w[i][1]) { return true; } }
  return false;
}
function cardCompute() {
  var route = currentRoute();
  var slot = slotDef();
  var rows = [];
  var clock = slot.min;
  var endArrive = slot.min;
  if (route) {
    route.stops.forEach(function (stop, i) {
      clock += stop.walk || 0;
      var poi = D.pois[stop.poi];
      var sub = pick(stop.title, state.lang);
      if (stop.stay) { sub += ' · ' + cardT('card_stay') + ' ' + stop.stay + ' ' + cardT('card_min'); }
      rows.push({
        time: cardFmtTime(clock),
        name: poi ? pick(poi.name, state.lang) : pick(stop.title, state.lang),
        sub: sub,
        stay: i === 0 ? cardT('card_meet') : (cardT('card_walk') + ' ' + (stop.walk || 0) + ' ' + cardT('card_min')),
        isStart: i === 0
      });
      endArrive = clock;
    });
  }
  var keys = cardShopKeys(route);
  var shopKey = cardState.shop;
  if (!shopKey || keys.indexOf(shopKey) === -1) { shopKey = keys.length ? keys[0] : null; }
  cardState.shop = shopKey;
  var shop = shopKey ? D.shops[shopKey] : null;
  var perHead = shop ? cardPerHead(shop) : 0;
  var deliver = shop ? cardDeliveryTotal(shop) : 0;
  var walkMoney = perHead * cardState.people;
  var takeMoney = deliver * cardState.people;
  return {
    route: route, slot: slot, rows: rows, endArrive: endArrive,
    shopKey: shopKey, shop: shop, perHead: perHead, deliver: deliver,
    walkMoney: walkMoney, takeMoney: takeMoney, delta: takeMoney - walkMoney,
    open: shopKey ? cardOpenAt(shopKey, endArrive) : null, keys: keys
  };
}

/* ---- 蓋章 ---- */
function cardStamp(main, sub, variant) {
  var s = el('span', 'ck-stamp is-' + variant);
  s.appendChild(document.createTextNode(main));
  s.appendChild(el('b', null, sub));
  return s;
}
function renderCardStamps(c) {
  var host = $('#ckStamps');
  if (!host) { return; }
  host.innerHTML = '';
  var pi = cardState.people === 1 ? 1 : (cardState.people === 2 ? 2 : 3);
  host.appendChild(cardStamp(cardT('card_ppl' + pi), cardT('card_pax' + pi), '1'));
  host.appendChild(cardStamp(cardFmtTime(c.slot.min), cardT('card_leave_sub'), '2'));
  host.appendChild(cardStamp(c.shop ? pick(c.shop.name, state.lang) : '—', cardT('card_end_sub'), '3'));
  var max = budgetDef().max;
  host.appendChild(cardStamp(max >= 999 ? cardT('card_budget_any') : ('≤HK$' + max), cardT('card_each_sub'), '4'));
}
/* ---- 條碼 ---- */
function renderCardBarcode() {
  var host = $('#ckBarcode');
  if (!host) { return; }
  host.innerHTML = '';
  var seed = cardHash(cardLink());
  for (var i = 0; i < 46; i++) {
    seed = (seed * 9301 + 49297) % 233280;
    var bar = el('i');
    bar.style.width = (1 + (seed % 3)) + 'px';
    bar.style.height = (seed % 9 === 0) ? '78%' : '100%';
    host.appendChild(bar);
  }
}
/* ---- 票面 ---- */
function renderCard() {
  var c = cardCompute();
  var route = c.route;
  if (!route) { return; }
  var no = $('#ckNo');
  if (no) { no.textContent = 'No. ' + String(4000 + cardHash(cardRouteId() + '|' + c.slot.id) % 900); }
  renderCardStamps(c);

  var why = $('#ckWhy');
  if (why) {
    var status = c.open === null ? '' : (c.open ? cardT('card_open_txt') : cardT('card_shut_txt'));
    why.textContent = cardT('card_why')
      .replace('{slot}', pick(c.slot.label, state.lang))
      .replace('{shop}', c.shop ? pick(c.shop.name, state.lang) : '')
      .replace('{status}', status);
  }

  var rows = $('#ckRows');
  if (rows) {
    rows.innerHTML = '';
    c.rows.forEach(function (r) {
      var row = el('div', 'ck-row' + (r.isStart ? ' is-start' : ''));
      row.appendChild(el('span', 'ck-time', r.time));
      var n = el('div', 'ck-name', r.name);
      if (r.sub) { n.appendChild(el('small', null, r.sub)); }
      row.appendChild(n);
      row.appendChild(el('span', 'ck-stay', r.stay || ''));
      rows.appendChild(row);
    });
  }

  var sum = $('#ckSum');
  if (sum) {
    sum.innerHTML = '';
    function line(label, val, cls) {
      var l = el('div', 'ck-line' + (cls ? ' ' + cls : ''));
      l.appendChild(el('span', null, label));
      l.appendChild(el('b', null, val));
      sum.appendChild(l);
    }
    line(cardT('card_walk') + ' · ' + cardState.people, 'HK$' + c.walkMoney, 'is-walk');
    line(cardT('card_delivery') + ' · ' + cardState.people, 'HK$' + c.takeMoney, null);
    sum.appendChild(el('div', 'ck-delta', cardT('card_delta')
      .replace('{n}', 'HK$' + c.delta)
      .replace('{m}', String(Math.floor(c.delta / 32)))));
  }

  var tg = $('#ckTags');
  if (tg) {
    tg.innerHTML = '';
    tg.appendChild(el('b', null, cardT('card_tag_title') + '：'));
    if (c.shop && c.shop.tags && c.shop.tags.length) {
      tg.appendChild(document.createTextNode(' ' + pick(c.shop.tags[0], state.lang)));
    }
  }

  var stub = $('#ckStubBody');
  if (stub) {
    stub.innerHTML = '';
    stub.appendChild(document.createTextNode(cardT('card_stub_body')));
    stub.appendChild(el('em', null, cardFmtTime(c.slot.min) + ' · ' + route.minutes + ' ' +
      cardT('card_min') + ' · ' + route.distance + ' ' + cardT('card_km')));
  }

  var ticket = $('#ckTicket');
  if (ticket) { ticket.style.setProperty('--ck-tint', CARD_TINT[c.slot.id] || 'rgba(0,0,0,0)'); }

  var note = $('#ckNote');
  if (note) {
    note.textContent = cardState.torn
      ? cardT('card_note')
      : (route.minutes + ' ' + cardT('card_min') + ' · ' + route.distance + ' ' + cardT('card_km'));
  }
  var handle = $('#ckHandle');
  if (handle) {
    var span = handle.querySelector('span');
    if (span) { span.textContent = cardState.torn ? cardT('card_back') : cardT('card_tear'); }
    handle.setAttribute('aria-label', cardState.torn ? cardT('card_back') : cardT('card_tear'));
  }
  renderCardBarcode();
  renderCardControls(c);
}

/* ---- 印台 ---- */
function renderCardControls(c) {
  var people = $('#ckPeople');
  if (people) {
    people.innerHTML = '';
    [1, 2, 4].forEach(function (n) {
      var pi = n === 1 ? 1 : (n === 2 ? 2 : 3);
      var b = el('button', 'ck-chip' + (cardState.people === n ? ' is-on' : ''), cardT('card_ppl' + pi));
      b.type = 'button';
      b.appendChild(el('small', null, cardT('card_pax' + pi)));
      b.addEventListener('click', function () {
        cardState.people = n;
        renderCard();
      });
      people.appendChild(b);
    });
  }
  var slots = $('#ckSlots');
  if (slots) {
    slots.innerHTML = '';
    (D.times || []).forEach(function (tm) {
      var b = el('button', 'ck-chip' + (c.slot.id === tm.id ? ' is-on' : ''), tm.at);
      b.type = 'button';
      b.appendChild(el('small', null, pick(tm.label, state.lang)));
      b.addEventListener('click', function () { cardSetSlot(tm.id); });
      slots.appendChild(b);
    });
  }
  var buds = $('#ckBudgets');
  if (buds) {
    buds.innerHTML = '';
    (D.budgets || []).forEach(function (bg) {
      var b = el('button', 'ck-chip' + (state.budgetId === bg.id ? ' is-on' : ''), pick(bg.label, state.lang));
      b.type = 'button';
      b.appendChild(el('small', null, bg.max >= 999 ? '—' : ('≤HK$' + bg.max)));
      b.addEventListener('click', function () { cardSetBudget(bg.id); });
      buds.appendChild(b);
    });
  }
  var shops = $('#ckShops');
  if (shops) {
    shops.innerHTML = '';
    c.keys.forEach(function (k) {
      var b = el('button', 'ck-chip' + (c.shopKey === k ? ' is-on' : ''), pick(D.shops[k].name, state.lang));
      b.type = 'button';
      b.addEventListener('click', function () {
        cardState.shop = k;
        renderCard();
      });
      shops.appendChild(b);
    });
  }
}
function cardSetSlot(id) {
  if (state.slot === id) { return; }
  state.slot = id;
  applySlot();
  renderSlots();
  if (state.moodId) {
    state.routeId = chooseRoute(state.moodId);
    state.stopIndex = 0;
  }
  renderRoute();
  renderPlaceCard();
  updateEggCounter();
  renderCard();
}
function cardSetBudget(id) {
  if (state.budgetId === id) { return; }
  state.budgetId = id;
  renderBudgets();
  renderRoute();
  renderMyRoute();
  renderPlaceCard();
  renderCard();
}

/* ---- 開合卡片層 ---- */
function openCard(opener) {
  var layer = $('#cardLayer');
  if (!layer) { return; }
  if (!currentRoute()) {
    // 还没有路线：带用户回去先选一个心情，而不是只丢一句提示
    var moodSec = $('#mood');
    if (moodSec) {
      moodSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var first = document.querySelector('[data-mood]');
      if (first) { setTimeout(function () { first.focus({ preventScroll: true }); }, 520); }
      toast(cardT('card_note'));
    } else {
      toast(cardT('card_note'), true);
    }
    return;
  }
  cardState.open = true;
  cardState.opener = opener || document.activeElement;
  layer.hidden = false;
  document.body.classList.add('is-card-open');
  renderCard();
  renderCardArchive();
  var close = $('#cardClose');
  if (close) { close.focus(); }
  announce(cardT('card_make'));
}
function closeCard() {
  var layer = $('#cardLayer');
  if (!layer || layer.hidden) { return; }
  layer.hidden = true;
  document.body.classList.remove('is-card-open');
  cardState.open = false;
  closeCardShare();
  if (cardState.opener && cardState.opener.focus) {
    try { cardState.opener.focus({ preventScroll: true }); } catch (e) { cardState.opener.focus(); }
  }
  cardState.opener = null;
}

/* ---- 撕票 ---- */
function cardTear() {
  if (cardState.torn) { openCardShare(); return; }
  cardState.torn = true;
  var ticket = $('#ckTicket');
  if (ticket) { ticket.classList.add('is-torn'); }
  var back = $('#ckBackBtn');
  if (back) { back.hidden = false; }
  archiveCard();
  renderCard();
  openCardShare();
}
function cardUntear() {
  cardState.torn = false;
  var ticket = $('#ckTicket');
  if (ticket) { ticket.classList.remove('is-torn'); }
  var back = $('#ckBackBtn');
  if (back) { back.hidden = true; }
  renderCard();
}
/* 四種手勢：拉片拖 / 票面長按 0.26 秒拖 / 副券往下拉 / 慢拖松手唔會誤還原 */
function initCardTear() {
  var handle = $('#ckHandle'), ticket = $('#ckTicket'), top = $('#ckTop'), stub = $('#ckStub');
  if (!handle || !ticket || !top || !stub) { return; }
  var mode = null, startY = 0, moved = 0, holdTimer = null, justDragged = false;

  function begin(m) {
    mode = m;
    moved = 0;
    handle.classList.add('is-drag');
    document.body.classList.add('is-tearing');
  }
  function down(e, m) {
    if (cardState.torn) { return; }
    startY = (e.touches ? e.touches[0].clientY : e.clientY);
    if (m === 'handle') {
      begin(m);
      e.preventDefault();
    } else {
      holdTimer = setTimeout(function () { holdTimer = null; begin(m); }, 260);
    }
  }
  function move(e) {
    if (!mode) {
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
      return;
    }
    var y = (e.touches ? e.touches[0].clientY : e.clientY);
    moved = y - startY;
    var dy = (mode === 'stub') ? -moved : moved;
    if (dy > 0) { dy = 0; }
    top.style.transform = 'translateY(' + dy + 'px) rotate(' + (dy * 0.012) + 'deg)';
    e.preventDefault();
  }
  function up() {
    if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    document.body.classList.remove('is-tearing');
    if (!mode) { return; }
    var dy = (mode === 'stub') ? -moved : moved;
    mode = null;
    handle.classList.remove('is-drag');
    top.style.transform = '';
    if (dy < -46) {
      justDragged = true;
      setTimeout(function () { justDragged = false; }, 400);
      cardTear();
    }
  }
  function bind(node, m) {
    if (!node) { return; }
    node.addEventListener('mousedown', function (e) { down(e, m); });
    node.addEventListener('touchstart', function (e) { down(e, m); }, { passive: true });
  }
  bind(handle, 'handle');
  bind(top, 'top');
  bind(stub, 'stub');
  window.addEventListener('mousemove', move);
  window.addEventListener('touchmove', move, { passive: false });
  window.addEventListener('mouseup', up);
  window.addEventListener('touchend', up);
  window.addEventListener('touchcancel', up);
  handle.addEventListener('click', function () {
    if (justDragged) { return; }
    if (cardState.torn) { cardUntear(); }
  });
}

/* ---- 分享 ---- */
function cardLink() {
  var route = currentRoute();
  var q = 'card=' + encodeURIComponent(cardRouteId()) +
    '&s=' + encodeURIComponent(state.slot) +
    '&p=' + cardState.people +
    '&b=' + encodeURIComponent(state.budgetId) +
    '&e=' + encodeURIComponent(cardState.shop || '');
  return location.href.split('#')[0] + '#' + q;
}
function openCardShare() {
  var input = $('#ckLinkInput');
  if (input) { input.value = cardLink(); }
  var share = $('#ckShare');
  if (share) { share.hidden = false; }
  renderCardBarcode();
  var btn = $('#ckCopyBtn2');
  if (btn) { btn.focus(); }
  announce(cardT('card_share_title'));
}
function closeCardShare() {
  var share = $('#ckShare');
  if (share) { share.hidden = true; }
}
function copyCardLink() {
  var input = $('#ckLinkInput');
  if (input) {
    try { input.focus(); input.setSelectionRange(0, input.value.length); } catch (e) { input.select(); }
    try { document.execCommand('copy'); } catch (e) { }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try { navigator.clipboard.writeText(cardLink()); } catch (e) { }
  }
  toast(cardT('card_copied'));
  announce(cardT('card_copied'));
}

/* ---- 做過的卡 ---- */
function loadCardArchive() {
  try {
    var raw = localStorage.getItem(LS_CARDS);
    var arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}
function saveCardArchive(list) {
  try { localStorage.setItem(LS_CARDS, JSON.stringify(list.slice(0, 12))); } catch (e) { }
}
function archiveCard() {
  var route = currentRoute();
  if (!route) { return; }
  var list = loadCardArchive();
  list.unshift({
    r: cardRouteId(), s: state.slot, p: cardState.people,
    b: state.budgetId, e: cardState.shop, at: Date.now()
  });
  saveCardArchive(list);
  renderCardArchive();
}
function renderCardArchive() {
  var box = $('#ckArchive'), stack = $('#ckArchiveStack');
  if (!box || !stack) { return; }
  stack.innerHTML = '';
  var list = loadCardArchive();
  if (!list.length) { box.hidden = true; return; }
  box.hidden = false;
  list.slice(0, 6).forEach(function (it) {
    var b = el('button', 'ck-ar');
    b.type = 'button';
    b.appendChild(el('b', null, cardFmtTime(cardSlotMin(it.s)) + '  ' + cardT('card_people_n').replace('{n}', String(it.p))));
    b.appendChild(el('span', null, cardRouteName(it.r)));
    b.addEventListener('click', function () { restoreCard(it); });
    stack.appendChild(b);
  });
}
function restoreCard(it) {
  if (!it || !it.r || !D.routes[it.r]) { return; }
  state.routeId = it.r;
  var mood = moodForRoute(it.r);
  state.moodId = mood ? mood.id : null;
  if (cardSlotMin(it.s) !== 720 || it.s) {
    var hasSlot = (D.times || []).some(function (tm) { return tm.id === it.s; });
    if (hasSlot) { state.slot = it.s; }
  }
  var hasBudget = (D.budgets || []).some(function (b) { return b.id === it.b; });
  if (hasBudget) { state.budgetId = it.b; }
  if (it.p === 1 || it.p === 2 || it.p === 4) { cardState.people = it.p; }
  if (it.e && D.shops[it.e]) { cardState.shop = it.e; }
  cardState.torn = false;
  state.stopIndex = 0;
  renderMoods();
  renderSlots();
  renderBudgets();
  renderRoute();
  renderMyRoute();
  renderPlaceCard();
  var ticket = $('#ckTicket');
  if (ticket) { ticket.classList.remove('is-torn'); }
  var back = $('#ckBackBtn');
  if (back) { back.hidden = true; }
  renderCard();
  renderCardArchive();
  announce(cardT('card_archive'));
}

/* ---- 網址 hash：讀同一張卡 ---- */
function readCardHash() {
  var h = String(location.hash || '').replace(/^#/, '');
  if (!h || h.indexOf('card') !== 0) { return null; }
  var p = {};
  h.split('&').forEach(function (kv) {
    var a = kv.split('=');
    p[a[0]] = decodeURIComponent(String(a[1] || '').replace(/\+/g, ' '));
  });
  var routeId = p.card || p.r;
  if (!routeId || !D.routes[routeId]) { return null; }
  return { route: routeId, slot: p.s, people: parseInt(p.p, 10), budget: p.b, shop: p.e };
}
function applyCardHash() {
  var h = readCardHash();
  if (!h) { return false; }
  state.routeId = h.route;
  var mood = moodForRoute(h.route);
  state.moodId = mood ? mood.id : null;
  if (h.slot) {
    var hasSlot = (D.times || []).some(function (tm) { return tm.id === h.slot; });
    if (hasSlot) { state.slot = h.slot; }
  }
  if (h.budget) {
    var hasBudget = (D.budgets || []).some(function (b) { return b.id === h.budget; });
    if (hasBudget) { state.budgetId = h.budget; }
  }
  if (h.people === 1 || h.people === 2 || h.people === 4) { cardState.people = h.people; }
  if (h.shop && D.shops[h.shop]) { cardState.shop = h.shop; }
  state.stopIndex = 0;
  state.phase = 'S2';
  return true;
}

/* ---- 啟動 ---- */
function initCard() {
  var close = $('#cardClose');
  if (close) { close.addEventListener('click', closeCard); }
  var bg = $('#cardLayerBg');
  if (bg) { bg.addEventListener('click', closeCard); }
  var tearBtn = $('#ckTearBtn');
  if (tearBtn) { tearBtn.addEventListener('click', cardTear); }
  var backBtn = $('#ckBackBtn');
  if (backBtn) { backBtn.addEventListener('click', cardUntear); }
  var copyBtn = $('#ckCopyBtn');
  if (copyBtn) { copyBtn.addEventListener('click', copyCardLink); }
  var copyBtn2 = $('#ckCopyBtn2');
  if (copyBtn2) { copyBtn2.addEventListener('click', copyCardLink); }
  var shareClose = $('#ckShareClose');
  if (shareClose) { shareClose.addEventListener('click', closeCardShare); }
  var shareBg = $('#ckShareBg');
  if (shareBg) { shareBg.addEventListener('click', closeCardShare); }
  var langBtn = $('#cardLangBtn');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      setLang(state.lang === 'zh' ? 'en' : 'zh');
    });
  }
  initCardTear();
}

/* ---------------- init ---------------- */
function init() {
  state.myRoute = loadMyRoute();
  state.foundEggs = loadEggs();
  var fromCardHash = applyCardHash();
  applyI18n(document);
  document.title = t('brand.name') + ' · ' + (state.lang === 'en' ? 'Anti-algorithm walking map for Lingnan students' : '給嶺大學生的反套路找飯搭子與散步地圖');
  renderBadge();
  renderMoods();
  renderSlots();
  renderBudgets();
  renderRefuse();
  renderRoute();
  renderMyRoute();
  updateEggCounter();
  initKeys();
  initMapGestures();
  initRevealIO();
  renderEras();
  initObservers();
  initDayPages();
  initShopLedger();
  initOpenNow();
  renderMoney();
  renderTrails();
  renderShots();
  initCardChapter();
  initParallax();
  initMagnetic();
  applySlot();
  initCard();
  if (fromCardHash) {
    openCard(null);
    var routeSec = $('#route');
    if (routeSec && routeSec.scrollIntoView) {
      routeSec.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }

  var toggle = $('#langToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      setLang(state.lang === 'zh' ? 'en' : 'zh');
    });
  }
  var change = $('#changeMood');
  if (change) { change.addEventListener('click', changeMood); }
  var prev = $('#prevStop');
  if (prev) {
    prev.addEventListener('click', function () { selectStop(state.stopIndex - 1, true); });
  }
  var next = $('#nextStop');
  if (next) {
    next.addEventListener('click', function () { selectStop(state.stopIndex + 1, true); });
  }
  var reset = $('#resetView');
  if (reset) {
    reset.addEventListener('click', function () { setZoom(1); });
  }
  var roll = $('#rollBtn');
  if (roll) { roll.addEventListener('click', rollRoute); }
  var myRouteBtn = $('#myRouteBtn');
  if (myRouteBtn) { myRouteBtn.addEventListener('click', function () { toggleMyRoute(); }); }
  var clear = $('#clearRoute');
  if (clear) {
    clear.addEventListener('click', function () {
      state.myRoute = [];
      saveMyRoute();
      renderMyRoute();
      renderMap();
      renderPlaceCard();
    });
  }
  $$('[data-close-drawer]').forEach(function (n) {
    n.addEventListener('click', closeDrawer);
  });
  $$('[data-close-modal]').forEach(function (n) {
    n.addEventListener('click', closeModal);
  });
  var mt = $('#mapTitle');
  if (mt) { mt.textContent = t('ui.map_title'); }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
})();
