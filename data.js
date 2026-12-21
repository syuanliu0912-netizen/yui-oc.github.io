/* =========================================================
   YUI's Garden｜角色資料
   新增角色：複製一個 { … } 區塊，改內容，圖片放進 img/chars/角色代號/
   日期一律寫 "YYYY-MM-DD"，生日寫 "MM-DD"（沒有生日就寫 ""）
   ========================================================= */

var SITE = {
  owner: "YUI",
  newDays: 14,            // 上架後在大門新上架看板停留幾天
  newMax: 3,              // 新上架看板最多輪播幾位
  trinketsPerDay: 3,      // 廣場花叢每天藏幾樣角色小東西
  about: "（這裡寫關於 YUI 的介紹，由作者自己寫）",
  about_en: "(About YUI — to be written by the author)",
  links: [                // 長椅上的個人連結
    { label: "HeartBeat 作者頁", label_en: "HeartBeat profile", url: "" },
    { label: "Threads", url: "" }
  ]
};

/* 系列：代號: { 名稱、介紹、徽章圖（還沒畫就留 ""，會先用圓形色塊代替）、代表色 } */
var SERIES = {
  // 系列代號: { name: "系列名", name_en: "English name", desc: "系列介紹", desc_en: "", badge: "img/series/代號.png（還沒畫就寫 \"\"）", color: "#e57ea3" },
};

var CHARACTERS = [
  {
    "id": "wonsik",
    "name": "卞元植",
    "name_en": "Byeon Won-sik",
    "status": "live",
    "launch": "2026-12-21",
    "birthday": "03-29",
    "season": "",
    "series": "",
    "flower": "#f5d442",
    "tagline": "清單劃完的那天，他就要走了。",
    "tagline_en": "The day he crosses off the last item, he's gone.",
    "intro": "卞元植，瑟蘭市卞氏集團的長子，第一順位繼承人。\n\n十四個月前，他的妻子素拉走了。她在一張藥局收據背面寫了一張清單，十二行，寫了十一行，每一件都是要他去做的事。他請了無限期的長假，搬回兩人住過的那間舊公寓，照著清單一項一項劃掉。陽台那棵檸檬樹他每天澆水，右手腕那條洗到褪色的紅髮圈，他不讓任何人碰。",
    "intro_en": "Byeon Won-sik, eldest son of Seran's Byeon Group and first in line to inherit it.\n\nFourteen months ago, his wife Sora died. On the back of a pharmacy receipt she wrote a list: twelve lines, eleven of them filled, every one of them something for him to do. He took indefinite leave, moved back into the old apartment they had shared, and started crossing the items off one by one. He waters the lemon tree on the balcony every day. The red hair tie on his right wrist, washed until it's faded, he won't let anyone touch.",
    "covers": [
      "cover1.jpg"
    ],
    "pixel": "pixel.png",
    "openings": [
      {
        "title": "夜班公車｜陌生人",
        "desc": "凌晨兩點，地面層的夜班公車。旁邊那個穿舊喀什米爾毛衣的男人靠在你肩上睡著了，醒來第一件事是看錶。五十一分鐘。",
        "title_en": "The Night Bus | Strangers",
        "desc_en": "2 a.m., the night bus through the ground level. The man in the worn cashmere sweater falls asleep on your shoulder. The first thing he does when he wakes up is check his watch. Fifty-one minutes."
      },
      {
        "title": "她的生日｜舊識",
        "desc": "十二月二十一日，素拉的生日。你是她的閨蜜，葬禮之後十四個月沒聯絡。公墓的土凍得太硬，他跪在碑前挖不下去，回頭看見你手上的蛋糕盒。",
        "title_en": "Her Birthday | Old Acquaintances",
        "desc_en": "December 21st, Sora's birthday. You were her best friend, and the two of you haven't spoken in fourteen months since the funeral. The cemetery ground is frozen too hard. He's kneeling at her grave, unable to dig, when he turns and sees the cake box in your hands."
      }
    ],
    "links": {
      "heartbeat": "https://heartbeat-app.net/characters/66978154-e498-584e-92f5-ce283d36cb7a",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/163a32d8-a450-42f4-ae20-0390eed898da?rc=Znn4pUebch"
    },
    "bouquet": "花束裡夾著一根檸檬樹的枝條，切口用濕紙巾包好。卡片上一行很工整的字：插水，三天換一次。",
    "bouquet_en": "Tucked into the bouquet is a lemon-tree cutting, the cut end wrapped in a damp tissue. The card has one neat line: Keep it in water. Change it every three days.",
    "wishes": [
      "吃飯。這是交辦事項。",
      "今天早點睡。我做不到，妳試試看。",
      "外面冷，圍巾戴上。",
      "今天就這樣。夠了。"
    ],
    "wishes_en": [
      "Eat. Consider it an assignment.",
      "Go to bed early tonight. I can't. You try.",
      "It's cold out. Wear a scarf.",
      "That's enough for today."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "他看了一眼妳的水壺，又看了一眼土。「太多了。」頓了一下。「……行。」",
        "text_en": "He glances at your watering can, then at the soil. \"Too much.\" A pause. \"…Fine.\""
      },
      {
        "at": 3,
        "text": "「土壤濕度百分之四十二。」他在皮面筆記本記了一筆，旁邊多寫了一個日期。",
        "text_en": "\"Soil moisture, forty-two percent.\" He notes it in his leather notebook, and writes a date beside it."
      },
      {
        "at": 7,
        "text": "「她說檸檬樹要曬太陽。」他把花盆往窗邊推了一點。「她說的我都照做。」",
        "text_en": "\"She said lemon trees need sun.\" He nudges the pot closer to the window. \"I do everything she said.\""
      },
      {
        "at": 14,
        "text": "陽台那棵樹冒了一個花苞。他看了很久，那天沒有劃掉清單上的任何一項。",
        "text_en": "The tree on the balcony has a bud. He looks at it for a long time. That day, he doesn't cross anything off the list."
      },
      {
        "at": 30,
        "text": "他今晚沒去地下室的健身房。「昨天睡了五個小時。」他說，口氣像在報告一個沒人要的數字。",
        "text_en": "He didn't go down to the basement gym tonight. \"Slept five hours yesterday,\" he says, like he's reporting a number nobody asked for."
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "一片檸檬葉",
        "name_en": "A lemon leaf",
        "icon": "leaf",
        "text": "陽台那棵樹上摘的，夾在一張藥局收據裡給妳。收據背面什麼都沒寫。",
        "text_en": "Picked from the tree on his balcony, folded inside a pharmacy receipt. Nothing is written on the back."
      },
      {
        "at": 30,
        "name": "第一顆檸檬",
        "name_en": "The first lemon",
        "icon": "lemon",
        "text": "陽台那棵樹結的第一顆，很小，很酸。他放進妳手心。「清單上沒有這項。」",
        "text_en": "The first fruit from the tree on his balcony. Small and very sour. He sets it in your palm. \"This one's not on the list.\""
      }
    ],
    "letter": {
      "date": "2026-12-21",
      "text": "這不算信，算報告。\n\n陽台的檸檬樹，土壤濕度百分之四十，沒開花。\n燉牛肉第十四次，味道還是不對。\n昨晚睡三個小時。\n\n今天是她生日。蛋糕買了草莓的，她從來沒買給我吃過。\n\n就這樣。\n\n卞元植",
      "text_en": "This isn't a letter. It's a report.\n\nLemon tree on the balcony: soil moisture forty percent, no blossoms.\nBraised beef, attempt fourteen: still not right.\nSlept three hours last night.\n\nToday is her birthday. I bought a strawberry cake. She never once bought one for me.\n\nThat's all.\n\nByeon Won-sik"
    },
    "trinket": {
      "name": "最後一片口香糖",
      "name_en": "The last stick of gum",
      "icon": "gum",
      "text": "尼古丁口香糖，鋁箔包裝壓得扁扁的，只剩最後一片。湊近聞，是木質調香水，底下有一點檸檬洗髮精的味道。",
      "text_en": "Nicotine gum, the foil pack pressed flat, one stick left. Up close it smells of woody cologne, and under that, a little lemon shampoo."
    }
  },
  {
    id: "tujun",
    name: "屠鈞",
    name_en: "Tu Jun",   // 英文版欄位：每個文字欄位都可以加 _en，沒寫就顯示中文
    status: "live",
    launch: "2026-11-12",
    birthday: "12-31",
    season: "",
    series: "",
    flower: "#f08a3c",
    tagline: "先講清楚，我存款三萬，結婚以後要跟我媽住。",
    tagline_en: "Let's get this straight. I've got three grand in savings, and after the wedding we live with my mom.",
    intro: "錨港市的十一月，雨季拖著尾巴不肯走。貨櫃一排一排疊到天上，岸橋吊車的紅燈在霧裡一閃一閃，整座城從早到晚都是柴油和海水的鹹味。\n早上七點，第七碼頭的夜班收工。他騎著那台引擎聲很吵的老檔車回到頂樓加蓋，鋼頭靴踩上鐵梯，整棟樓都聽得到。\n冰箱門上貼著一張手畫的表。他拿原子筆在第二十七格寫下「她走了」，用磁鐵壓好，轉身去煎蛋。\n手機震了兩下，是他媽：「第二十八個！給我好好表現！！」後面接三個愛心，再接一把菜刀。\n「有件身體上的事，你最好先知道。」",
    intro_en: "November in Anchorport. The rainy season drags its tail and won't leave. Containers stack up to the sky, the red lights on the quay cranes blink in the fog, and the whole city smells of diesel and salt water from morning to night.\n7 a.m. The night shift at Pier Seven clocks out. He rides his loud old motorcycle back to his rooftop shack, steel-toe boots ringing on the iron stairs loud enough for the whole building to hear.\nOn the fridge door is a hand-drawn chart. He writes \"She left\" in box twenty-seven with a ballpoint pen, pins it with a magnet, and turns around to fry an egg.\nHis phone buzzes twice. His mom: \"Number twenty-eight!! Be on your best behavior!!\" followed by three hearts and a kitchen knife.\n\"There's something about my body you should know first.\"",
    covers: ["cover1.jpg"],
    pixel: "pixel.png",
    openings: [
      { title: "第 28 號相親對象｜陌生人", desc: "雨夜，四十一樓的法式餐廳。他提早二十分鐘到，自己搬了一張扶手椅。前十分鐘出奇正常，直到你笑了一下。",
        title_en: "Blind Date No. 28 | Strangers", desc_en: "A rainy night, a French restaurant on the forty-first floor. He shows up twenty minutes early and drags over an armchair himself. The first ten minutes go surprisingly well, until you smile." },
      { title: "他的媒合專員｜熟人", desc: "你替他排過四場，四場都被拒。晚上九點半，他提著一盒蛋黃酥來道歉，然後看到了你桌上那個寄錯地址的國際快遞。",
        title_en: "His Matchmaker | Acquaintances", desc_en: "You've set him up four times, and all four turned him down. At nine-thirty at night he shows up with a box of egg-yolk pastries to apologize, then spots the international package on your desk, sent to the wrong address." }
    ],
    links: { heartbeat: "https://heartbeat-app.net/characters/b469ed6b-4b74-40af-bba4-5a87f3af9fa4", caveduck: "https://caveduck.io/zh-hant/share/characters/5494d2ba-81f3-43c0-931b-a497f88d30d0?rc=Znn4pUebch" },
    bouquet: "花束用碼頭的綁帶纏了三圈，結打得很死。卡片上只有兩個字：順路。",
    bouquet_en: "The bouquet is wrapped three times in dock lashing strap, knotted tight. The card has two words on it: Passing by.",
    wishes: [
      "今天風大。外套穿著。",
      "吃飯了沒。沒吃先去吃，我等。",
      "累了就躺。剩下的我來吊。",
      "下雨了。傘帶了沒。……沒帶就在那邊等。"
    ],
    wishes_en: ["Windy today. Keep your jacket on.", "Eaten yet? If not, go eat. I'll wait.", "Tired? Lie down. I'll lift the rest.", "It's raining. Got an umbrella? …If not, stay put."],
    whispers: [
      { at: 1, text: "他看了一眼水壺，又看了一眼你。「……嗯，可以。」", text_en: "He glances at the watering can, then at you. \"…Yeah. Fine.\"" },
      { at: 3, text: "「你又來了。」他把工作手套塞回後口袋，耳朵有點紅。", text_en: "\"You're back.\" He stuffs his work gloves into his back pocket. His ears go a little red." },
      { at: 7, text: "「冰箱那張表，第二十八格還空著。」他頓了一下。「先不寫。」", text_en: "\"That chart on my fridge. Box twenty-eight is still empty.\" He pauses. \"Not writing it yet.\"" },
      { at: 14, text: "花盆邊掛著一袋蛋餅，還溫的。「下夜班順路。」他說。「不順也來。」", text_en: "A bag of egg crepes hangs off the edge of the pot, still warm. \"On my way home from the night shift,\" he says. \"I'd come even if it wasn't.\"" },
      { at: 30, text: "「第二十八格寫好了。」他沒給你看，只講了四個字：「她還在。」", text_en: "\"Filled in box twenty-eight.\" He doesn't show you. He only says three words: \"She's still here.\"" }
    ],
    gifts: [
      { at: 7, name: "一盒蛋黃酥", icon: "box", text: "碼頭區老餅鋪的，紙盒被雨淋軟了一角，油從底下滲出一圈一圈的印子。「趁熱。」",
        name_en: "A box of egg-yolk pastries", text_en: "From the old bakery in the dock district. One corner of the box has gone soft in the rain, and oil has soaked through the bottom in rings. \"Eat them while they're warm.\"" },
      { at: 30, name: "頂樓加蓋的備用鑰匙", icon: "key", text: "鑰匙圈上掛著一片吊鉤形狀的鐵片。「門鎖我自己換的。」他看著別的地方。「很好開。」",
        name_en: "Spare key to his rooftop place", text_en: "A little iron piece shaped like a crane hook hangs from the keyring. \"Changed the lock myself.\" He looks somewhere else. \"Opens easy.\"" }
    ],
    letter: { date: "2026-11-12", text: "字醜，將就看。\n\n婚顧說要寫一封信放在這裡，給來看我的人。我不會寫信。\n\n錨港最近一直下雨，碼頭的風很大，出門外套穿著。\n\n我的事資料卡上都寫了。吊車的，夜班，存款三萬。\n有件事你最好先知道。\n\n……算了。見面再講。\n\n屠鈞", text_en: "My handwriting's bad. Deal with it.\n\nThe agency said to write a letter and leave it here, for whoever comes to see me. I don't write letters.\n\nIt's been raining nonstop in Anchorport. The wind on the docks is rough. Wear a jacket when you go out.\n\nEverything about me is on the profile card. Crane operator, night shift, three grand in savings.\nThere's something you should know first.\n\n…Forget it. I'll tell you in person.\n\nTu Jun" },
    trinket: { name: "折成骰子的餐巾", icon: "cube", text: "白色的餐廳餐巾，被折了又折，硬得像一顆骰子。湊近聞，有一點柴油味。",
      name_en: "A napkin folded into a die", text_en: "A white restaurant napkin, folded and folded again until it's hard as a die. Lean in close and it smells faintly of diesel." }
  },];

/* ---------------------------------------------------------
   新角色範本：複製到 CHARACTERS 裡（貼在屠鈞那一塊的下面），改內容
   每個文字欄位都可以加 _en 寫英文版，沒寫就顯示中文
   ---------------------------------------------------------
  {
    id: "角色代號",               // 英文小寫，＝圖片資料夾名稱
    name: "名字", name_en: "",
    status: "live",               // live＝已上架；pending＝待上架（只要寫 seed，不要放圖）
    launch: "YYYY-MM-DD",         // 上架日
    birthday: "MM-DD",            // 沒有生日寫 ""
    season: "",                   // 想自己指定季節：spring／summer／autumn／winter
    series: "",                   // 系列代號，單人留 ""
    flower: "#e57ea3",            // 花的顏色
    tagline: "", tagline_en: "",  // 文案（封面簡介）
    intro: "", intro_en: "",      // 介紹（社群摘要），\n 換行
    covers: ["cover1.jpg"],       // 角色頁輪播的 3:4 封面照
    pixel: "pixel.png",           // 像素頭像
    openings: [ { title: "", desc: "", title_en: "", desc_en: "" } ],
    links: { heartbeat: "", caveduck: "" },
    bouquet: "", bouquet_en: "",  // 花束攤
    wishes: [""], wishes_en: [""],// 許願池祝福
    whispers: [ { at: 1, text: "", text_en: "" }, { at: 3, text: "" }, { at: 7, text: "" }, { at: 14, text: "" }, { at: 30, text: "" } ],
    gifts: [ { at: 7, name: "", icon: "coin", text: "" }, { at: 30, name: "", icon: "key", text: "" } ],
    letter: { date: "YYYY-MM-DD", text: "", text_en: "" },   // 沒有信寫 null
    trinket: { name: "", icon: "note", text: "" }            // icon：watch key note lighter ring ribbon coin box cube
  },
  待上架：
  { id: "代號", name: "？？？", status: "pending", series: "", seed: { color: "#e57ea3", clues: ["線索一"], clues_en: ["Clue one"] } },
*/
