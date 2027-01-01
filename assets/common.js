/* YUI's Garden｜共用程式（ES5，Notion/舊瀏覽器也能跑） */
var G = (function () {
  /* ---------- 語言：?lang=en 或玩家選過的；預設中文 ---------- */
  var LANG = (function () {
    var m = /[?&]lang=(zh|en)/.exec(location.search), v;
    if (m) { v = m[1]; try { localStorage.setItem("yui_lang", JSON.stringify(v)); } catch (e) {} return v; }
    try { v = JSON.parse(localStorage.getItem("yui_lang")); } catch (e) {}
    return v === "en" ? "en" : "zh";
  })();
  /* 介面文字：中文原句 → 英文。{n} 之類是變數 */
  var DICT = {
    "春天花區": "Spring Garden", "夏天花區": "Summer Garden", "秋天花區": "Autumn Garden", "冬天花區": "Winter Garden",
    "3–5 月": "Mar–May", "6–8 月": "Jun–Aug", "9–11 月": "Sep–Nov", "12–2 月": "Dec–Feb",
    "🎂 今天生日": "🎂 Birthday today", "🎉 來花園 {n} 週年": "🎉 {n} year(s) in the garden",
    "關閉": "Close", "春": "Spring", "夏": "Summer", "秋": "Autumn", "冬": "Winter", "種子": "Seed", "發芽": "Sprout", "花苞": "Bud", "開花": "Bloom", "兩朵": "Two blooms", "盛開": "Full bloom",
    "長出花苞": "grow a bud", "開第二朵": "grow a second bloom", "發芽2": "sprout",
    /* 大門 */
    "新上架": "NEW", "最近住進來": "RECENTLY MOVED IN", "NEW 新上架": "NEW ARRIVAL", "{d} 上架": "Arrived {d}", "認識他": "Meet him", "最近沒有新角色": "No new arrivals lately",
    "推開門，進花園逛逛吧": "Open the gate and take a walk inside", "即將發芽": "Sprouting soon", "{d} 發芽": "Sprouts on {d}", "下一顆種子還在土裡": "The next seed is still underground", "門上好像有什麼在發光……": "Something on the gate is glowing…",
    "門開著，點拱門走回花園": "The gate is open. Tap the arch to go back in", "門上的小瓢蟲": "Ladybug on the gate", "走進花園": "Enter the garden", "種子包": "Seed packet", "花園大門": "Garden gate",
    /* 廣場 */
    "許願池": "Wishing Well", "丟一枚硬幣，看看今天誰出現": "Toss a coin and see who appears today", "丟一枚硬幣": "Toss a coin",
    "溫室": "Greenhouse", "押花冊和角色寄來的信": "Pressed flowers and letters", "花束攤": "Flower Stall", "今天的花束是誰呢": "Whose bouquet is it today?", "看今天的花束": "See today's bouquet",
    "長椅": "Bench", "花園的主人 {n}": "The gardener, {n}", "坐一下": "Sit for a while", "回大門": "To the Gate", "看新上架和預告": "New arrivals and previews", "走出去": "Walk out", "進去": "Go in",
    "{r}生日的角色・住了 {n} 位": "Born {r} · {n} living here", "・當季": " · In season",
    "點地上或點地點，小黑貓會走過去": "Tap the ground or a place and the black cat will walk there", "電腦也可以用方向鍵／WASD": "Arrow keys / WASD work too",
    "今天的花束": "Today's Bouquet", "花束攤今天沒開": "The flower stall is closed today", "池子裡今天很安靜": "The well is quiet today",
    "（今天已經許過願了）": "(You already made a wish today)", "收下": "Keep it", "花園的主人": "The gardener",
    "押花冊": "Pressed Flowers", "信箱": "Mailbox", "失物招領": "Lost & Found", "收到的禮物": "Gifts",
    "遇見過的角色會變成押花，收進這本冊子。已收集 {a} / {b}": "Everyone you meet becomes a pressed flower in this book. Collected {a} / {b}",
    "廣場花叢裡撿到的東西都放在這裡。已撿到 {a} / {b}": "Things you found in the flower bushes. Found {a} / {b}",
    "幫角色澆水，澆到一定次數他會回禮。已收到 {a} / {b}": "Water their flowers and they'll give you something back. Received {a} / {b}",
    "還沒有收到禮物。去角色頁幫他澆水吧。": "No gifts yet. Go water someone's flower.", "還沒撿到": "Not found yet",
    "{n} 的": "{n}'s", "？？？的": "Someone's", "{n} 送的": "From {n}", "{n} 寄來的信": "A letter from {n}", "信箱是空的。": "The mailbox is empty.",
    "← 回信箱": "← Mailbox", "去找他": "Visit him",
    "你在花叢裡撿到了東西": "You found something in the bushes", "又在花叢裡撿到了": "Found it again", "好像是 {n} 的東西": "Looks like it belongs to {n}",
    "拿去還他": "Return it", "這是誰的呢……": "Whose could this be…", "認識更多角色，也許就知道了": "Meet more of them and you might find out", "先收著": "Keep it for now",
    "收進溫室的「失物招領」了": "Added to Lost & Found in the greenhouse", "沙沙……什麼都沒有": "Rustle… nothing here",
    /* 花區 */
    "← 回廣場": "← Plaza", "全部": "All", "單人": "Solo", "單人角色": "Solo", "生日 {d}": "Birthday {d}",
    "這一區還沒有角色住進來": "No one lives here yet", "這一區正在休眠，{r}會再開花・還是可以點點看": "Dormant for now. It blooms again in {r} · you can still look around",
    "{s}・{r}生日的角色": "{s} · Born {r}",
    /* 角色頁 */
    "找不到這位角色": "Character not found", "也許他還沒發芽。": "Maybe he hasn't sprouted yet.", "← 回{s}": "← {s}", "廣場": "Plaza",
    "{s}居民": "Lives in {s}", "{d} 上架2": "Arrived {d}", "開場選擇": "Opening Scenes", "去找他聊天": "Chat with him", "澆水": "Water", "同系列的角色": "Same Series",
    "今天已經澆過水了，明天再來。": "Already watered today. Come back tomorrow.", "幫他澆點水吧。": "Give it some water.", "（共 {n} 次）": "({n} total)",
    "　再澆 {n} 次會{v}": "  {n} more to {v}", "花已經盛開了。你已經陪他澆了 {n} 天": "It's in full bloom. You've watered it for {n} days",
    "，明天見。": ". See you tomorrow.", "。": ".", "澆水 {n} 次解鎖一句悄悄話": "Water {n}× to unlock a whisper", "回禮": "Gifts", "澆 {n} 次": "Water {n}×",
    "{n} 送了你一樣東西": "{n} gave you something", "調一包花種": "Mix a seed", "調配花種": "Mix a seed", "選一種土": "Pick the soil", "澆水的方式": "How to water", "要什麼樣的光": "What kind of light", "最後，加一把肥料": "Last, a handful of fertilizer", "霓虹和雨的城市": "A city of neon and rain", "深海的鹽": "Salt from the deep sea", "古老的燭火": "Old candlelight", "叢林的煙": "Jungle smoke", "一滴一滴，慢慢來": "Drop by drop, slowly", "一口氣澆透": "All at once, soak it", "嘴硬心軟": "Sharp tongue, soft heart", "溫柔，會照顧人": "Gentle, takes care of you", "危險，看不透": "Dangerous, unreadable", "冷冷的，只看著你": "Cold, but only watching you", "素不相識": "Total strangers", "早就認識": "Known each other a while", "互不相讓": "At odds", "種子發芽了……": "The seed is sprouting…", "你調出來的是": "Your seed grew into", "你也可能喜歡": "You might also like", "再調一次": "Mix again", "上次調出來的：": "Last time you grew: ", "第 {n} / 4 步": "Step {n} / 4", "🎂 生日悄悄話": "🎂 Birthday whisper", "今天幫他澆水，會聽到一句生日的悄悄話": "Water him today to hear a birthday whisper", "{n} 的生日回禮": "{n}'s birthday gift", "生日限定，一年只有一次": "Birthday only, once a year", "🎉 週年悄悄話": "🎉 Anniversary whisper", "{n} 的週年回禮": "{n}'s anniversary gift", "週年限定，一年只有一次": "Anniversary only, once a year", "{y} 年": "{y}", "收進溫室的「收到的禮物」了": "Added to Gifts in the greenhouse",
    /* 系列頁 */
    "← 返回": "← Back", "找不到這個系列": "Series not found", "？？？": "???"
  };
  function t(zh, v) { var s = LANG === "en" && DICT[zh] ? DICT[zh] : zh.replace(/2$/, ""); if (v) for (var k in v) s = s.split("{" + k + "}").join(v[k]); return s; }
  /* 資料文字：有 xxx_en 而且是英文版就用英文，否則用中文 */
  function L(o, f) { if (!o) return ""; return (LANG === "en" && o[f + "_en"] != null && o[f + "_en"] !== "") ? o[f + "_en"] : o[f]; }
  function setLang(l) { try { localStorage.setItem("yui_lang", JSON.stringify(l)); } catch (e) {} var u = location.href.replace(/([?&])lang=(zh|en)&?/, "$1").replace(/[?&]$/, ""); location.href = u; }
  var SEASONS = {
    spring: { name: t("春天花區"), months: [3, 4, 5], range: t("3–5 月") },
    summer: { name: t("夏天花區"), months: [6, 7, 8], range: t("6–8 月") },
    autumn: { name: t("秋天花區"), months: [9, 10, 11], range: t("9–11 月") },
    winter: { name: t("冬天花區"), months: [12, 1, 2], range: t("12–2 月") }
  };
  function param(k) { var m = new RegExp("[?&]" + k + "(=([^&]*))?").exec(location.search); return m ? (m[2] === undefined ? "" : decodeURIComponent(m[2])) : null; }
  function today() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function parseDate(s) { if (!s) return null; var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function ymd(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
  function seasonOfMonth(m) { for (var k in SEASONS) if (SEASONS[k].months.indexOf(m) >= 0) return k; }
  function seasonOf(c) {
    if (c.season && SEASONS[c.season]) return c.season;   // 自己指定的季節優先
    var m = c.birthday ? +c.birthday.split("-")[0] : (c.launch ? +c.launch.split("-")[1] : 0);
    return seasonOfMonth(m);
  }
  /* 特別的日子：有生日看生日；沒生日看上架週年 */
  function specialDay(c, d) {
    d = d || new Date(); var mmdd = ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    if (c.birthday) return c.birthday === mmdd ? { type: "bd", label: t("🎂 今天生日") } : null;
    if (c.launch && c.launch.slice(5) === mmdd) { var y = d.getFullYear() - +c.launch.slice(0, 4); if (y > 0) return { type: "anniv", label: t("🎉 來花園 {n} 週年", { n: y }) }; }
    return null;
  }
  function currentSeason() { return seasonOfMonth(new Date().getMonth() + 1); }
  function live() { return CHARACTERS.filter(function (c) { return c.status === "live" && (!c.launch || parseDate(c.launch) <= today()); }); }
  function pending() {
    /* 待上架：status 寫 pending 的，加上 live 但上架日還沒到的（自動變成種子包，上架日當天自己發芽） */
    return CHARACTERS.filter(function (c) { return c.status === "pending" || (c.status === "live" && c.launch && parseDate(c.launch) > today()); })
      .map(function (c) {
        if (c.seed) return c;
        var p = c.launch.split("-"), d = (+p[1]) + "/" + (+p[2]);
        return { id: c.id, name: c.name, series: c.series, seed: { color: c.flower || "#e57ea3",
          clues: [L(c, "tagline"), t("{d} 發芽", { d: d })] } };
      });
  }
  function byId(id) { for (var i = 0; i < CHARACTERS.length; i++) if (CHARACTERS[i].id === id) return CHARACTERS[i]; return null; }
  function img(c, f) { return "img/chars/" + c.id + "/" + f; }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function daily(list, salt) { if (!list.length) return null; return list[hash(ymd(new Date()) + "|" + salt) % list.length]; }
  function load(k, def) { try { var v = localStorage.getItem("yui_" + k); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function save(k, v) { try { localStorage.setItem("yui_" + k, JSON.stringify(v)); } catch (e) {} }
  function meet(id) { var m = load("met", {}); if (!m[id]) { m[id] = ymd(new Date()); save("met", m); } }
  function bday(c) { if (!c.birthday) return ""; var p = c.birthday.split("-"); return (+p[0]) + "/" + (+p[1]); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (ch) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]; }); }

  /* 天色：夜晚 19–6、傍晚 16–19；網址加 ?night 或 ?dusk 或 ?day 強制 */
  function timeOfDay() {
    if (param("night") !== null) return "night";
    if (param("dusk") !== null) return "dusk";
    if (param("day") !== null) return "day";
    var h = new Date().getHours();
    return (h >= 19 || h < 6) ? "night" : (h >= 16 ? "dusk" : "day");
  }
  /* 換頁時保留測試參數 */
  function link(url) {
    var keep = ["night", "dusk", "day"], q = [];
    keep.forEach(function (k) { if (param(k) !== null) q.push(k); });
    if (!q.length) return url;
    return url + (url.indexOf("?") >= 0 ? "&" : "?") + q.join("&");
  }
  function go(url) { document.body.classList.add("leaving"); setTimeout(function () { location.href = link(url); }, 350); }

  /* 像素花（大波斯菊），color＝花瓣色；bud＝花苞（休眠） */
  var FLOWER = ["....pp.pp....", "...pPPpPPp...", "..pp.ppp.pp..", ".pPPpyyypPPp.", "..ppyYYYypp..", ".pPPpyyypPPp.", "..pp.ppp.pp..", "...pPPpPPp...", "....pp.pp....", "......g......", "...ll.g......", "..lLl.g..ll..", "...ll.g.lLl..", "......g..ll..", "......g......", "......g......"];
  var BUD = [".............", ".............", ".............", ".............", ".....ppp.....", "....pPPPp....", "....pPPPp....", ".....lgl.....", "......g......", "......g......", "...ll.g......", "..lLl.g..ll..", "...ll.g.lLl..", "......g..ll..", "......g......", "......g......"];
  function shade(hex, f) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; function c(v) { return Math.max(0, Math.min(255, Math.round(v * f))); } return "rgb(" + c(r) + "," + c(g) + "," + c(b) + ")"; }
  function flowerSVG(color, bud) {
    var rows = bud ? BUD : FLOWER, pal = { p: color, P: shade(color, 1.18), y: "#f5c842", Y: "#fbe07a", g: "#4f8f4d", l: "#6db36a", L: "#97c459" }, r = "";
    for (var y = 0; y < rows.length; y++) for (var x = 0; x < rows[y].length; x++) { var ch = rows[y][x]; if (ch !== ".") r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + pal[ch] + '"/>'; }
    /* 外框：在有色格子四周補深色 */
    return '<svg viewBox="-1 -1 15 18" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><g filter="url(#o)">' + r + '</g><defs><filter id="o" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius=".5" result="d"/><feFlood flood-color="#5a3236"/><feComposite in2="d" operator="in" result="ol"/><feMerge><feMergeNode in="ol"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg>';
  }
  /* 種子包 */
  function seedSVG(color) {
    var rows = ["oooooooooo", "owwwwwwwwo", "owwppwwwwo", "owpPPpwwwo", "owwpywwwwo", "owwwgwwwwo", "owwwgwwwwo", "occcccccco", "owwwwwwwwo", "owcwcwcwwo", "oooooooooo"];
    var pal = { o: "#5a3236", w: "#fdebc8", p: color, P: shade(color, 1.18), y: "#f5c842", g: "#6db36a", c: "#c98b5a" }, r = "";
    for (var y = 0; y < rows.length; y++) for (var x = 0; x < rows[y].length; x++) { var ch = rows[y][x]; if (ch !== ".") r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + pal[ch] + '"/>'; }
    return '<svg viewBox="0 0 10 11" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">' + r + '</svg>';
  }
  /* 系列徽章：有圖用圖，沒圖先用色塊 */
  function badge(sid, c) {
    var s = SERIES[sid];
    /* 沒系列的單人角色也能掛自己的徽章（例：之後的聖誕角色） */
    if (!s) return (c && c.badge) ? '<img class="badge" src="' + img(c, c.badge) + '" alt="" title="' + esc(L(c, "name")) + '">' : "";
    var sn = L(s, "name");
    /* 角色有自己的徽章（同系列不同圖案）就用角色的，放在 img/chars/角色代號/ */
    if (c && c.badge) return '<img class="badge" src="' + img(c, c.badge) + '" alt="' + esc(sn) + '" title="' + esc(sn) + '">';
    if (s.badge) return '<img class="badge" src="' + s.badge + '" alt="' + esc(sn) + '" title="' + esc(sn) + '">';
    return '<span class="badge" style="background:' + s.color + '" title="' + esc(sn) + '">' + esc(sn.charAt(0)) + '</span>';
  }
  /* 彈出視窗 */
  function modal(html, cls) {
    var m = document.createElement("div"); m.className = "modal " + (cls || "");
    m.innerHTML = '<div class="box"><button class="x" aria-label="' + t("關閉") + '">×</button>' + html + '</div>';
    function close() { m.classList.remove("on"); setTimeout(function () { m.remove(); }, 250); }
    m.addEventListener("pointerdown", function (e) { e.stopPropagation(); if (e.target === m) close(); });
    m.querySelector(".x").addEventListener("click", close);
    document.body.appendChild(m); void m.offsetWidth; m.classList.add("on");
    m.close = close; return m;
  }
  /* 馬賽克變照片 */
  function mosaic(canvas, src, done) {
    var im = new Image(); im.onload = function () {
      var ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height, steps = [4, 6, 10, 16, 28, 48, 0], i = 0;
      ctx.imageSmoothingEnabled = false;
      (function step() {
        var n = steps[i];
        if (!n) { ctx.imageSmoothingEnabled = true; ctx.drawImage(im, 0, 0, W, H); if (done) done(); return; }
        var t = document.createElement("canvas"); t.width = n; t.height = Math.round(n * H / W);
        t.getContext("2d").drawImage(im, 0, 0, t.width, t.height);
        ctx.drawImage(t, 0, 0, W, H); i++; setTimeout(step, 110);
      })();
    }; im.src = src;
  }

  /* 角色小物：內建像素圖示（之後也可以放 img/chars/角色/trinket.png 取代） */
  var ITEMS={
    watch:{pal:{o:"#5a3236",y:"#f5c842",Y:"#c99a2e",w:"#fff6e4",k:"#3b3035"},rows:["....oo....","...oyyo...","..oooooo..",".oyyyyyyo.","oywwkwwwyo","oywwkwwwyo","oywwkkkwyo","oywwwwwwyo",".oyyyyyyo.","..oooooo.."]},
    key:{pal:{o:"#5a3236",y:"#f5c842",Y:"#c99a2e"},rows:["..oooo....",".oyyyyo...","oyyooyyo..","oyo..oyo..","oyyooyyo..",".oyyyyo...","..oyyo....","..oyyooo..","..oyyyyo..","..oyyoo...","..oyyyyo..","..oooo...."]},
    note:{pal:{o:"#5a3236",w:"#fff6e4",l:"#c9b8a8",p:"#e57ea3"},rows:["oooooooo..","owwwwwwoo.","owlllwwwwo","owwwwwwwwo","owllllllwo","owwwwwwwwo","owlllllwwo","owwwwwwpwo","owwwwwwwwo","oooooooooo"]},
    lighter:{pal:{o:"#5a3236",s:"#c9ccd2",S:"#8e939c",r:"#e24b4a",f:"#f5c842"},rows:["...of.....","..ofro....","...oro....","..oooooo..","..osssSo..","..osssSo..","..osssSo..","..osssSo..","..osssSo..","..oooooo.."]},
    ring:{pal:{o:"#5a3236",y:"#f5c842",b:"#bfe3ef",w:"#ffffff"},rows:["....oo....","...obwo...","....oo....","..oyyyyo..",".oyo..oyo.","oyo....oyo","oyo....oyo",".oyo..oyo.","..oyyyyo..","...oooo..."]},
    ribbon:{pal:{o:"#5a3236",p:"#e57ea3",P:"#f3a7c1"},rows:["oo......oo","oPpo..opPo","oPPpooPPPo","oPPppppPPo",".oPpppPPo.","..oppppo..","..opooPo..",".opo..oPo.",".oo....oo."]},
    coin:{pal:{o:"#5a3236",y:"#f5c842",Y:"#c99a2e"},rows:["..oooooo..",".oyyyyyyo.","oyyYYYYyyo","oyYyyyyYyo","oyYyyyyYyo","oyYyyyyYyo","oyyYYYYyyo",".oyyyyyyo.","..oooooo.."]},
    box:{pal:{o:"#5a3236",b:"#e8c9a0",B:"#c98b5a",r:"#e57ea3"},rows:["..........","oooooooooo","obbbrrbbbo","oBBBrrBBBo","obbbrrbbbo","oooooooooo","obbbrrbbbo","obbbrrbbbo","obbbrrbbbo","oooooooooo"]},
    cube:{pal:{o:"#5a3236",w:"#ffffff",g:"#e6e0d6",G:"#c9c1b4"},rows:["...oooo...","..owwwwo..",".owwwwwwo.","oowwwwwwoo","ogoowwoogo","ogggooGGGo","ogggoGGGGo","ogggoGGGGo",".oggoGGGo.","..oooooo.."]},
    lemon:{pal:{o:"#5a3236",y:"#f5d442",Y:"#fbe98a",d:"#d4a92a",g:"#6db36a",G:"#4f8f4d"},rows:[".....oo...","....ogGo..","..ooogoo..",".oyyyyyyo.","oyYYyyyydo","oyYyyyyydo","oyyyyyyydo",".oyyyyydo.","..oddddo..","...oooo..."]},
    leaf:{pal:{o:"#5a3236",g:"#6db36a",G:"#4f8f4d",l:"#97c459"},rows:["......oo..",".....oggo.","....ogllgo","...ogglgo.","..oggGgo..",".ogglgo...",".oglgo....","oGgo......","oGo.......","oo........"]},
    gum:{pal:{o:"#5a3236",s:"#c9ccd2",S:"#8e939c",w:"#ffffff",g:"#6db36a"},rows:["oooooooooo","osssssssSo","owwwwwwwSo","oggggggggo","owwwwwwwSo","osssssssSo","oooooooooo"]},
    bell:{pal:{o:"#5a3236",y:"#f5c842",Y:"#fbe07a",d:"#c99a2e",r:"#e24b4a"},rows:["....oo....","...orro...","...oooo...","..oyYyyo..",".oyYyyyyo.",".oyyyyyyo.","oyyyyyyydo","oooooooooo","....od....","....oo...."]},
    coal:{pal:{o:"#2a1f24",k:"#3b3035",K:"#5a5058",r:"#e24b4a"},rows:["...rr.....","..oroo....",".okkkkoo..","okKkkkkko.","okkkKkkkko","okkkkkkKko",".okkkkkko.","..oooooo.."]},
    candy:{pal:{o:"#5a3236",y:"#f5c842",Y:"#fbe07a",b:"#c98b5a"},rows:["..........","oo......oo","oyo.oo.oyo","oyyoYYoyyo","oyyyyYyyyo","oyyoyyoyyo","oyo.oo.oyo","oo......oo"]},
    glove:{pal:{o:"#5a3236",r:"#d9443a",R:"#a32d2d",w:"#fff6e4"},rows:["..o.o.o...",".oroRoro..",".ororoRo..",".ororoRo.o",".orrrrrRoro","orrrrrrrro.","orrrrrrRo..",".orrrrRo...",".owwwwwo...",".ooooooo..."]},
    fan:{pal:{o:"#5a3236",w:"#fdebc8",W:"#f3d9a8",b:"#5b5fc7",B:"#8a8ee0",g:"#6db36a",d:"#a8693f"},rows:["...oooooooo...","..owWwWbWwWo..",".owWwWbBbWwWo.","owWwWwWgWwWwWo","owWwWwWgWwWwWo",".ooWwWwgwWwoo.","...ooWwWwoo...",".....oddo.....",".....oddo.....","......oo......"]},
    pin:{pal:{o:"#5a3236",y:"#f5c842",Y:"#c99a2e",b:"#5b5fc7",B:"#8a8ee0"},rows:["..obbo....",".obBbbo...",".obbbbo...","..obbo....","...oyo....","....oyo...",".....oyo..","......oyo.",".......oYo","........oo"]},
    shell:{pal:{o:"#5a3236",c:"#fdebc8",C:"#e8c9a0",b:"#c98b5a"},rows:["....oo....","...ocCo...","..ocCcbo..",".ocCcCcbo.",".occCccbo.","ocCcCcCcbo","occccccbbo",".obbbbbbo.","..oooooo.."]},
    sweater:{pal:{o:"#5a3236",g:"#9aa0a8",G:"#7b818a",w:"#c9ccd2"},rows:["...oooo...",".oogwwgoo.","oggggggggo","oggGgggGgo","ogoggggogo","ogogGgGogo","ogoggggogo","oo.oggo.oo","...oggo...","...oooo..."]},
    hanky:{pal:{o:"#5a3236",g:"#7a7a84",G:"#56565e",w:"#a8a8b0"},rows:["oooooooooooo","owwwwwwwwwwo",".owgggggggo.",".ogwgggggGo.","..ogwgggGo..","..oggwgGgo..","...oggGgo...","....oggo....",".....oo....."]},
    radio:{pal:{o:"#5a3236",k:"#2a2a30",K:"#45454f",g:"#6db36a",r:"#e24b4a"},rows:["..o.......","..o.......","..o.......",".ooooooo..",".okkkkko..",".okgggko..",".okkkkko..",".okKkKko..",".okkkkko..",".okKkKko..",".okkkrko..",".ooooooo.."]},
    cufflink:{pal:{o:"#5a3236",k:"#2a2a30",K:"#5a5a64",s:"#c0c0c8"},rows:[".oooooooo.",".osssssso.",".oskKkkso.",".osKkkkso.",".oskkkkso.",".oskkkkso.",".osssssso.",".oooooooo."]},
    mask:{pal:{o:"#5a3236",k:"#2a2a30",K:"#5fd6c8"},rows:[".oooooooo.","oKkkkkkkko","okoookoooo","ok..oko..o","okoookoooo","okkkkkkkko",".okkkkkko.","..okkkko..","...oooo..."]},
    tag:{pal:{o:"#5a3236",k:"#2a2a30",K:"#45454f",g:"#6db36a",w:"#e8e4dc"},rows:["....g.....","....g.....","...ooo....","..okokoo..",".okkKkkko.",".okwwwkko.",".okkkkkko.",".okwwkkko.",".okkkkKko.",".okkkkkko.","..oooooo.."]},
    vial:{pal:{o:"#5a3236",c:"#8a6a50",w:"#e6f4f9",W:"#c9e3ec",y:"#f3eebc"},rows:["...oooo...","...occo...","...oooo...","....ow o..".replace(" ","o"),"...owWWo..","..owWWWWo.","..owyyyWo.","..owyyyWo.","..owyyyWo.","..oWyyyWo.","...oooooo."]},
    rose:{pal:{o:"#5a3236",r:"#8c2f3f",R:"#b8475a",g:"#7a8a4a",G:"#5a6a34"},rows:["...oooo...","..oRrRro..",".oRrrRrro.",".orRrrRro.","..orrrro..","...oooo...","....og....","..oo.go...",".ogGogo...","..oo.og...",".....og...","......o..."]},
    brooch:{pal:{o:"#5a3236",y:"#d9a53a",Y:"#a8782a",r:"#c0392b",R:"#7a1f2a",w:"#f3c0c0"},rows:["...oooo...","..oyYyYo..",".oyorrroy.",".oYrwrRoY.","oyorrRRoyo","oYorRRRoYo",".oyoRRoyo.",".oYyooyYo.","..oyYyYo..","...oooo..."]},
    straw:{pal:{o:"#5a3236",y:"#e8c86a",Y:"#c9a24a",d:"#a8782a"},rows:["........o.",".......oyo","......oyYo",".....oyYo.","....oyYo..","...oyYo...","..oyYo....",".oyYo.....","oyYo......","oYo.......",".o........"]},
    wheat:{pal:{o:"#5a3236",y:"#e8c86a",Y:"#c9a24a",g:"#a8782a"},rows:["....oo....","...oyyo...","..oyYYyo..","...oyyo...","..oyYYyo..","...oyyo...","..oyYYyo..","...oyyo...","....og....","....og....","....og....","....oo...."]},
    candle:{pal:{o:"#5a3236",y:"#f5c842",Y:"#f08a3c",p:"#f8cddc",P:"#e57ea3",w:"#fff6e4"},rows:["....oo....","...oyYo...","...oyYo...","....oo....","....oo....","...oppo...","...owPo...","...opPo...","...owPo...","...opPo...","...owPo...","...opPo...","...oooo..."]},
    bean:{pal:{o:"#5a3236",b:"#8a4a2c",B:"#6a3420",l:"#b06a42"},rows:["...oooo...","..oblbbo..",".oblbbbBo.",".olbbBbBo.","obbbBbbBBo","obbBbbbBBo","obbBbbbBBo",".obBbbBBo.",".obBbBBBo.","..oBBBBo..","...oooo..."]},
    jade:{pal:{o:"#5a3236",g:"#5cc98a",G:"#3e9a66",w:"#c9f0d8"},rows:["...oooo...","..owggGo..",".owgggggo.","owggooggGo","ogo....oGo","ogo....oGo","oggooogGGo",".oggggGGo.","..ogGGGo..","...oooo..."]},
    tassel:{pal:{o:"#5a3236",s:"#ece6da",S:"#b8b0a2",r:"#e24b4a",g:"#5cc98a"},rows:["....oo....","...ogo....","...ogo....","..oorroo..",".oSsssSSo.",".oSsssSSo.","..osSsSo..","..osSsSo..","..osSsSo..","..osSsSo..","..oSoSoo..","..o.o.o..."]},
    cap:{pal:{o:"#5a3236",s:"#c9ccd2",S:"#8e939c",r:"#e24b4a"},rows:["..oooooo..",".osSsSsSo.","osrrrrrrSo","oSrrrrrrso","osrrrrrrSo",".oSsSsSso.","..oooooo.."]},
    photo:{pal:{o:"#5a3236",w:"#fff6e4",b:"#8fb8c9",B:"#5b7f99",s:"#e8c9a0",g:"#9aa0a8"},rows:["oooooooooo","owwwwwwwwo","owbbbbbbwo","owbbssbbwo","owbBssBbwo","owBgggBBwo","owggggggwo","owwwwwwwwo","owwwwwwwwo","oooooooooo"]},
    tube:{pal:{o:"#5a3236",w:"#e6f4f9",W:"#c9e3ec",c:"#9adbd6",r:"#e24b4a"},rows:["..oooooo..","..orrrro..","...owWo...","...oWwo...","...owWo...","...oocoo..","...occco..","...oocco..","...occoo..","....oco...","....ooo..."]},
    unknown:{pal:{o:"#5a3236",w:"#fdebc8",p:"#e57ea3"},rows:["..oooooo..",".owwwwwwo.","owwwoowwwo","owwowwowwo","owwwwowwwo","owwwowwwwo","owwwowwwwo","owwwwwwwwo",".owwowwwo.","..oooooo.."]}
  };
  function itemSVG(name){
    var it=ITEMS[name]||ITEMS.unknown, rows=it.rows, r="", w=0;
    for(var y=0;y<rows.length;y++){w=Math.max(w,rows[y].length);for(var x=0;x<rows[y].length;x++){var ch=rows[y][x];if(ch!==".")r+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+it.pal[ch]+'"/>';}}
    return '<svg viewBox="0 0 '+w+' '+rows.length+'" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">'+r+'</svg>';
  }
  function itemHTML(c,t){
    t=t||{}; if(t.img) return '<img class="px" src="'+img(c,t.img)+'" alt="'+esc(L(t,"name"))+'">';
    return itemSVG(t.icon);
  }
  function trinketHTML(c){ return itemHTML(c,c.trinket); }
  /* 澆水成長階段 */
  var STAGES=[{at:0,name:t("種子"),v:""},{at:1,name:t("發芽"),v:t("發芽2")},{at:3,name:t("花苞"),v:t("長出花苞")},{at:7,name:t("開花"),v:t("開花")},{at:14,name:t("兩朵"),v:t("開第二朵")},{at:30,name:t("盛開"),v:t("盛開")}];
  function stageOf(n){var k=0;for(var i=0;i<STAGES.length;i++)if(n>=STAGES[i].at)k=i;return k;}
  function waterCount(id){var W=load("water",{});return (W[id]&&W[id].n)||0;}
  var SEED=["............","............","............","............","............","............","............","............",".....ss.....","....sSSs....","..dddddddd..",".dDDDDDDDDd."];
  var SPROUT=["............","............","............","............","...ll..ll...","..lLLllLLl..","...llggll...",".....gg.....",".....gg.....",".....gg.....","..dddddddd..",".dDDDDDDDDd."];
  function plantSVG(color,stage){
    var pal={s:"#c98b5a",S:"#a8693f",d:"#8a5a3c",D:"#6e4630",l:"#6db36a",L:"#97c459",g:"#4f8f4d"};
    function grid(rows,ox,oy){var r="";for(var y=0;y<rows.length;y++)for(var x=0;x<rows[y].length;x++){var ch=rows[y][x];if(ch!==".")r+='<rect x="'+(x+ox)+'" y="'+(y+oy)+'" width="1" height="1" fill="'+pal[ch]+'"/>';}return r;}
    if(stage<=1) return '<svg viewBox="0 0 12 12" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">'+grid(stage?SPROUT:SEED,0,0)+'</svg>';
    if(stage===2||stage===3) return flowerSVG(color,stage===2);
    var one=flowerSVG(color,false);
    if(stage===4) return '<span class="duo"><i>'+one+'</i><i>'+one+'</i></span>';
    return '<span class="trio"><i>'+one+'</i><i>'+one+'</i><i>'+one+'</i><b class="bfly"></b></span>';
  }

  function init() {
    document.documentElement.lang = LANG === "en" ? "en" : "zh-Hant";
    var lb = document.createElement("div"); lb.className = "langsw";
    lb.innerHTML = '<button data-l="zh"' + (LANG === "zh" ? ' class="on"' : '') + '>中</button><button data-l="en"' + (LANG === "en" ? ' class="on"' : '') + '>EN</button>';
    lb.addEventListener("click", function (e) { var b = e.target.closest("[data-l]"); if (b && b.getAttribute("data-l") !== LANG) setLang(b.getAttribute("data-l")); });
    lb.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
    document.body.appendChild(lb);
    var tod = timeOfDay(); document.body.classList.add(tod);
    var s = document.createElement("div"); s.className = "sky-shade"; document.body.appendChild(s);
    requestAnimationFrame(function () { document.body.classList.add("ready"); });
  }
  return { LANG: LANG, t: t, L: L, setLang: setLang, SEASONS: SEASONS, param: param, today: today, parseDate: parseDate, ymd: ymd, seasonOf: seasonOf, specialDay: specialDay, currentSeason: currentSeason,
    live: live, pending: pending, byId: byId, img: img, hash: hash, daily: daily, load: load, save: save, meet: meet, bday: bday, esc: esc,
    timeOfDay: timeOfDay, link: link, go: go, flowerSVG: flowerSVG, seedSVG: seedSVG, badge: badge, modal: modal, mosaic: mosaic, itemSVG: itemSVG, itemHTML: itemHTML, trinketHTML: trinketHTML, STAGES: STAGES, stageOf: stageOf, waterCount: waterCount, plantSVG: plantSVG, init: init };
})();
