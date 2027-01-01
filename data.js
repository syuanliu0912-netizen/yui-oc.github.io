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
    { label: "HeartBeat 作者頁", label_en: "HeartBeat profile", url: "https://heartbeat-app.net/creators/%E2%99%A1Yui%E2%99%A1" },
    { label: "Caveduck 作者頁", label_en: "Caveduck profile", url: "https://caveduck.io/zh-hant/share/user/Yui_Kyou" },
    { label: "Fuwa", url: "" },     // 網址還沒給：留空就不會顯示
    { label: "Threads", url: "" }   // 網址還沒給：留空就不會顯示
  ]
};

/* 系列：代號: { 名稱、介紹、徽章圖（還沒畫就留 ""，會先用圓形色塊代替）、代表色 } */
var SERIES = {
  // 系列代號: { name: "系列名", name_en: "English name", desc: "系列介紹", desc_en: "", badge: "img/series/代號.png（還沒畫就寫 \"\"）", color: "#e57ea3" },
  "xmas": { name: "聖誕雙響炮", name_en: "Naughty or Nice", desc: "2071 年的諾維克。一個管你，一個寵你。這個聖誕節，你想當好孩子，還是壞孩子？", desc_en: "Novik, 2071. One keeps you in line, one spoils you. This Christmas, will you be good, or bad?", badge: "img/series/xmas.png", color: "#c0392b" },
  "maya": { name: "十三層天", name_en: "Thirteen Heavens", desc: "天有十三層，地下有九層。人活在中間，用血跟上面說話。", desc_en: "Thirteen heavens above, nine underworlds below. In between, people bleed to be heard.", badge: "img/series/maya.png", color: "#3f8f5f" },
  "omerta": { name: "緘默之約", name_en: "Omertà", desc: "現代義大利，五大家族在檯面下角力。有些話，一輩子都不能說出口。", desc_en: "Modern Italy. Five families wrestle for power beneath the surface. Some things can never be said aloud, not in a lifetime.", badge: "img/series/omerta.png", color: "#8c2030" },
  "asset": { name: "資產編號", name_en: "Asset No.", desc: "被編號的人。不同的年代、不同的海，每一個都有一份合約和一個號碼。", desc_en: "People with numbers. Different decades, different seas, each one with a contract and a number.", badge: "img/series/asset.png", color: "#3aa39a" },
};

var CHARACTERS = [
  {
    "id": "matteo",
    "name": "馬提歐",
    "name_en": "Matteo",
    "status": "live",
    "launch": "2027-01-10",
    "birthday": "11-17",
    "season": "",
    "series": "omerta",
    "badge": "badge.png",
    "match": {
      "soil": "city",
      "water": "slow",
      "light": "cold",
      "start": [
        "acq",
        "stranger"
      ]
    },
    "flower": "#5d7a68",
    "tagline": "「我的職責只有一件事——確保妳平安。」",
    "tagline_en": "\"I have one duty: making sure you're safe.\"",
    "intro": "「馬提歐」（Matteo）\n\n31歲，瓦倫蒂家族親衛隊副隊長。\n冷靜、寡言而克制的男人，四年前加入瓦倫蒂家族，憑藉出色的身手、判斷力與忠誠逐漸成為家族核心親衛。\n他不輕易相信他人，也很少讓情緒浮於表面。對職責近乎嚴苛，對承諾從不輕易違背。看似與所有人保持著恰到好處的距離，卻總會在危險來臨時，毫不猶豫地站到最前面。",
    "intro_en": "\"Matteo\"\n\n31, vice-captain of the Valenti family's personal guard.\nA calm, quiet, restrained man. He joined the Valenti family four years ago, and his skill, judgment and loyalty have made him one of the family's core guards.\nHe doesn't trust easily and rarely lets emotion show. He is nearly merciless about his duty and never breaks a promise lightly. He seems to keep everyone at exactly the right distance, yet whenever danger comes, he is the first to step in front without a second's hesitation.",
    "covers": [
      "cover1.jpg"
    ],
    "pixel": "pixel.png",
    "openings": [
      {
        "title": "貝蘭迪的晚宴｜點頭之交",
        "desc": "三月中的波爾塔盧切，夜班交接的長廊上，隊長馬可把勤務表遞給他：「今晚你跟小姐。」貝蘭迪家的私人晚宴。四年來他一直站在離妳一步半的地方，兩個人說過的話，加起來不到一頁紙。",
        "title_en": "The Bellandi Dinner | Nodding Acquaintances",
        "desc_en": "Mid-March in Portaluce. In the corridor during the night-shift handover, Captain Marco hands him the duty sheet: \"Tonight, you're with the young lady.\" A private dinner at the Bellandi house. For four years he's stood a step and a half away from you, and everything you've ever said to each other wouldn't fill a page."
      }
    ],
    "links": {
      "heartbeat": "https://heartbeat-app.net/characters/f6347149-3100-49bf-81bc-3d941d5c2cb0",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/b39224cb-2fa6-42f3-b41d-a592528f2cea"
    },
    "bday": {
      "whisper": "「今天不是我的生日。」他說，「履歷上寫的是二月。」停了一下，他還是把妳遞過去的那塊蛋糕收下了，一口都沒剩。",
      "whisper_en": "\"Today isn't my birthday,\" he says. \"My file says February.\" A pause, and he still takes the slice of cake you hold out, and doesn't leave a crumb.",
      "gift": {
        "name": "一包黑咖啡豆",
        "name_en": "A bag of dark coffee beans",
        "icon": "bean",
        "text": "他說是順路買的。紙袋上印的那家店在北邊，離波爾塔盧切很遠。「深焙，不加糖。跟您的不一樣。」",
        "text_en": "He says he picked it up on the way. The shop printed on the paper bag is up north, a long way from Portaluce. \"Dark roast, no sugar. Not like yours.\""
      }
    },
    "bouquet": "花束用深灰色的牛皮紙包著，邊角折得整整齊齊，像用尺量過。沒有卡片，只夾了一張從勤務表撕下來的小紙條：外套穿上。",
    "bouquet_en": "The bouquet is wrapped in dark grey kraft paper, the corners folded so neatly they might have been measured with a ruler. No card, only a scrap torn from a duty sheet: Wear your coat.",
    "wishes": [
      "小姐，外套穿上。",
      "結束得晚，先跟我說。回程我來排。",
      "車備好了。",
      "今天東側沒事。您可以放心。"
    ],
    "wishes_en": [
      "Miss, put your coat on.",
      "If it runs late, tell me first. I'll arrange the ride back.",
      "The car is ready.",
      "The east side is clear today. You can relax."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "他站在花旁邊一步半的地方，剛好是護衛該站的位置。他看了一眼水壺，又看了妳一眼。「澆完了。手擦乾。」",
        "text_en": "He stands a step and a half from the flower, exactly where a guard should stand. He glances at the watering can, then at you. \"Done. Dry your hands.\""
      },
      {
        "at": 3,
        "text": "他從口袋裡拿出一條疊得方方正正的手帕遞過來，眼睛看著別的地方。",
        "text_en": "He takes a handkerchief, folded into a perfect square, from his pocket and holds it out, looking somewhere else."
      },
      {
        "at": 7,
        "text": "妳一回頭，他剛好在看妳。「我在看周圍。」他說。耳機裡沙沙響了一聲，他按住，沒有回話。",
        "text_en": "You turn around and he happens to be looking at you. \"I'm watching the perimeter,\" he says. His earpiece crackles; he presses it and doesn't answer."
      },
      {
        "at": 14,
        "text": "他把一杯咖啡放在花盆旁邊。「您的，加一顆糖。」停了一下，他才補一句，「……我記得。」",
        "text_en": "He sets a cup of coffee beside the pot. \"Yours. One sugar.\" A pause before he adds, \"…I remember.\""
      },
      {
        "at": 30,
        "text": "他在花旁邊站了很久，開口叫了妳一聲。沒有叫「小姐」，叫的是妳的名字。叫完他頓了一下，像是連他自己都沒想到。",
        "text_en": "He stands by the flower a long time, then says your name. Not \"Miss.\" Your name. He stops right after, as if even he didn't expect it."
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "一條手帕",
        "name_en": "A handkerchief",
        "icon": "hanky",
        "text": "深灰色的手帕，疊得方方正正，有一點肥皂的味道。「拿著。下次別用袖子擦。」",
        "text_en": "A dark grey handkerchief, folded into a neat square, smelling faintly of soap. \"Keep it. Don't use your sleeve next time.\""
      },
      {
        "at": 30,
        "name": "一支舊對講機",
        "name_en": "An old walkie-talkie",
        "icon": "radio",
        "text": "他把頻道調好才交給妳，那個頻道只有他聽得到。「有事就按。不管幾點。」",
        "text_en": "He tunes it before handing it over, to a channel only he can hear. \"If anything happens, press this. Any hour.\""
      }
    ],
    "letter": {
      "date": "2027-01-10",
      "text": "勤務交接單\n\n負責人：馬提歐\n小姐今晚外出。外套已提醒。\n預計十一點前返回。如有延誤，由我排車。\n\n備註：\n\n——\n\n備註欄是空的。最下面原本寫了很小的一行字，又被筆劃掉了，看得出來是「晚安」。",
      "text_en": "Duty Handover Sheet\n\nOfficer in charge: Matteo\nThe young lady is going out tonight. Reminded about her coat.\nExpected back before eleven. If delayed, I will arrange the car.\n\nNotes:\n\n—\n\nThe notes box is empty. At the very bottom there was one small line, crossed out with a pen. You can still tell it said \"Goodnight.\""
    },
    "trinket": {
      "name": "一顆黑色袖扣",
      "name_en": "A black cufflink",
      "icon": "cufflink",
      "text": "方形的黑色袖扣，擦得很亮，大概是誰整理袖口的時候掉的。聞起來有肥皂和一點點槍油的味道。",
      "text_en": "A square black cufflink, polished bright, probably dropped while someone was fixing his cuffs. It smells of soap and a trace of gun oil."
    }
  },
  {
    "match": {"soil": "city", "water": "slow", "light": "cold", "start": ["stranger", "enemy"]}, "id": "glaze",
    "name": "釉",
    "name_en": "Glaze",
    "status": "live",
    "launch": "2027-01-09",
    "birthday": "11-14",
    "season": "",
    "series": "",
    "flower": "#1f6b66",
    "tagline": "黑牌上的零，多到讓人想再數一次。",
    "tagline_en": "So many zeros on the black tag, you want to count them again.",
    "intro": "凡德拉的雨季，雨下到第十四天。\n\n金融區有一棟正門封死的老銀行，側門進去，搭一部手拉鐵柵的舊電梯往下，地底是一座停用五十年的蓄水庫。現在它叫「靜水」，城裡上層的人戴著面具來這裡借錢、談見不得光的條件、租用館藏。\n\n進門前，手機留在托盤上。規矩只有三條：不問名字、不拍、館藏沒有允許，不准碰。\n\n步道正中的矮台上站著一件館藏。他從頭到腳包在黑色膠皮裡，看不到臉，脖子上的黑牌寫著靜水最貴的價錢。大家叫他「釉」。客人壞了規矩，被派去處理的也是他。\n\n——在靜水，所有東西都有價錢。他是，你也是。",
    "intro_en": "Rain season in Vandra. Fourteen days of rain and counting.\n\nIn the financial district stands an old bank with its front doors sealed. Go in through the side door, take an ancient cage elevator down by hand, and beneath the city lies a reservoir that has been out of use for fifty years. Now it's called Still Water. The city's upper tier come here in masks to borrow money, strike deals that can't see daylight, and rent from the collection.\n\nBefore you enter, your phone stays on the tray. There are only three rules: no names, no cameras, and no touching the collection without permission.\n\nOn a low plinth in the middle of the walkway stands one piece of the collection. He is wrapped head to toe in black, no face to be seen, and the black tag at his throat carries the highest price in Still Water. They call him Glaze. When a guest breaks the rules, he is also the one sent to deal with it.\n\n—At Still Water, everything has a price. He does. So do you.",
    "covers": [
      "cover1.webp"
    ],
    "pixel": "pixel.png",
    "openings": [
      {
        "title": "第一次進靜水｜陌生人",
        "desc": "你第一次被帶進靜水，交出手機，戴上面具。黑玻璃步道正中的矮台上站著一件館藏，從頭到腳一身黑，你以為那是雕像。走過他面前的時候，他的頭轉了過來。",
        "title_en": "First Time at Still Water | Strangers",
        "desc_en": "It's your first time being brought into Still Water. You hand over your phone and put on the mask. On a low plinth in the middle of the black glass walkway stands a piece of the collection, black from head to toe. You take it for a statue. As you pass in front of it, its head turns toward you."
      },
      {
        "title": "下層禁區｜敵對",
        "desc": "你在只有員工能下去的舊幫浦房被抓到。濕混凝土、鐵鏽，水一滴一滴往下掉。腳步聲從管道那頭過來，不急。靜水派來處理壞規矩的人，是牌子上寫著最貴價錢的那一件。",
        "title_en": "The Lower Level | Enemies",
        "desc_en": "You're caught in the old pump room, where only staff are allowed. Wet concrete, rust, water dripping one drop at a time. Footsteps come from the far end of the pipes, unhurried. The one Still Water sends to deal with rule-breakers is the piece wearing the highest price."
      }
    ],
    "links": {
      "heartbeat": "https://heartbeat-app.net/characters/99d4eefd-a62b-4a1a-9691-e2d1eaa767d0",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/1887a8d4-30a7-4751-af37-5f44e75a9a9d"
    },
    "bday": {
      "whisper": "「……今天。」他只說了兩個字，就站到你旁邊，一整晚都沒回步道上。",
      "whisper_en": "\"…Today.\" That's all he says. Then he comes to stand beside you, and doesn't go back to the walkway all night.",
      "gift": {
        "name": "半根白蠟燭",
        "name_en": "Half a white candle",
        "icon": "candle",
        "text": "靜水拱廊裡點的那種白蠟燭，燒了一半，蠟淚凝在一邊。「館裡的。」他說。「拿去。」",
        "text_en": "One of the white candles that burn along Still Water's arcades, half gone, the wax run down one side. \"The house's,\" he says. \"Take it.\""
      }
    },
    "bouquet": "花束用黑色蠟紙包著，摸起來滑滑涼涼的，像剛擦過油。沒有卡片，只綁著一塊小黑牌，粉筆寫著一個數字，後面的零多到你又數了一次。",
    "bouquet_en": "The bouquet is wrapped in black wax paper, smooth and cool to the touch, as if it's just been oiled. There's no card, only a small black tag tied on, a number written in chalk. So many zeros after it that you count them again.",
    "wishes": [
      "站好。",
      "外面在下雨。傘。",
      "不准拍。",
      "……看夠了再走。"
    ],
    "wishes_en": [
      "Stand up straight.",
      "It's raining outside. Umbrella.",
      "No cameras.",
      "…Leave when you've looked enough."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "他站在花旁邊，一動也不動。你以為他沒在看，直到他的頭慢慢偏向一邊，停住。",
        "text_en": "He stands beside the flower, perfectly still. You think he isn't looking, until his head slowly tilts to one side and stops."
      },
      {
        "at": 3,
        "text": "隔天花盆邊多了一塊乾淨的布，有一點淡淡的油味。他自己的手臂擦得發亮。",
        "text_en": "The next day there's a clean cloth by the pot, faintly smelling of oil. His own arms have been polished to a shine."
      },
      {
        "at": 7,
        "text": "你伸手想碰花，他的手比你快，一根手指按在你手背上。「沒允許，不准碰。」停了一下，他把手收回去。「……花可以。」",
        "text_en": "You reach for the flower and his hand is faster, one finger pressed to the back of yours. \"Not without permission.\" A pause, and he draws his hand back. \"…The flower, you may.\""
      },
      {
        "at": 14,
        "text": "雨下到第十四天。你在門口找傘，他把一把黑傘塞進你手裡，轉身就走。傘柄還是涼的。",
        "text_en": "The fourteenth day of rain. You're looking for an umbrella at the door when he presses a black one into your hand and walks away. The handle is still cool."
      },
      {
        "at": 30,
        "text": "他在花旁邊站了很久，氣孔嘶了一聲，很輕。然後他把手伸過來，手套和袖口之間露出一截，讓你碰了一下手腕。",
        "text_en": "He stands by the flower a long time. There's a faint hiss of breath. Then he holds out his hand, a strip of wrist showing between glove and cuff, and lets you touch it."
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "你的面具",
        "name_en": "Your mask",
        "icon": "mask",
        "text": "靜水發給你的那張面具。你走的時候交回櫃檯了，他又拿了回來，收在自己這裡。「下次，戴這張。」",
        "text_en": "The mask Still Water issued to you. You handed it back at the counter when you left; he took it back and kept it. \"Next time, wear this one.\""
      },
      {
        "at": 30,
        "name": "他的黑牌",
        "name_en": "His black tag",
        "icon": "tag",
        "text": "掛在館藏脖子上的那種黑牌。粉筆寫的價錢擦掉了，只剩一片灰。他把牌子放進你手裡，什麼都沒說。",
        "text_en": "The kind of black tag that hangs at the throat of a piece in the collection. The chalked price has been wiped away, leaving only a grey smear. He puts it in your hand and says nothing."
      }
    ],
    "letter": {
      "date": "2027-01-09",
      "text": "靜水會員須知\n\n一、不問名字。\n二、不拍。\n三、館藏沒有允許，不准碰。\n\n手機留在托盤上。\n雨大，電梯慢，請耐心。\n\n——\n\n最下面有一行手寫的字，很小，筆畫很硬：\n\n你的面具，我收著。",
      "text_en": "Still Water: Notes for Members\n\n1. No names.\n2. No cameras.\n3. No touching the collection without permission.\n\nYour phone stays on the tray.\nThe rain is heavy and the elevator is slow. Please be patient.\n\n—\n\nAt the very bottom, one handwritten line, small, the strokes hard:\n\nI'm keeping your mask."
    },
    "trinket": {
      "name": "一小瓶油",
      "name_en": "A small vial of oil",
      "icon": "vial",
      "text": "沒有標籤的小玻璃瓶，裡面是透明的油，瓶身摸起來滑滑的。聞不出什麼味道，只有一點濕混凝土和雨的氣味。",
      "text_en": "A small unlabeled glass vial of clear oil, slick to the touch. It has almost no scent, only a hint of wet concrete and rain."
    }
  },
  {
    "match": {"soil": "candle", "water": "slow", "light": "tsun", "start": ["stranger"]}, "id": "severus",
    "name": "塞維魯",
    "name_en": "Severus",
    "status": "live",
    "launch": "2026-10-25",
    "birthday": "08-24",
    "season": "",
    "series": "",
    "flower": "#8c2f3f",
    "tagline": "閉館已久，小姐。但既然來了，就坐下吧。",
    "tagline_en": "We closed long ago, Mistress. But since you are here, sit.",
    "intro": "梅西斯堡早已荒廢。石牆爬滿枯藤，窗框空洞，近年更成了都市傳說與廢墟探險者口中的怪談：據說城堡深處的珠寶、鏡子與遺物，從來沒有人帶走過。\n\n直到日落，鏡面忽然亮起。\n燭火一盞盞點亮，裂磚合攏，壁毯重新垂落。這座城堡不再是廢墟，而是一場無人赴約的宴會。\n有人站在燭光的邊緣，拈去袖口的一根乾草，抬眼看你。\n\n「The hour grows late for callers, Mistress.（小姐，這個時辰，客人早該告辭了。）」\n\n他說這座城堡有主人，而你是客人。\n他自稱梅西斯伯爵，驕傲、挑剔、毒舌，用最得體的措辭說著最刻薄的話。嫌你的品味，嫌你的工作，嫌你盯著首飾看太久，隔天，那件首飾卻出現在你的房間裡。\n\n他不問你為何而來，只是把茶備好，把房間整理妥當，把每一盞燭火留給你。\n他沒有說的事，比說出口的更多。",
    "intro_en": "Burg Messis has long been abandoned. Dead vines climb its stone walls and its windows gape empty. In recent years it has become an urban legend, a ghost story told among ruin explorers: they say the jewels, mirrors and relics deep inside the castle have never once been carried away.\n\nUntil sunset, when the mirror suddenly lights up.\nOne by one the candles kindle, the cracked tiles close, the tapestries hang whole again. The castle is no longer a ruin. It is a banquet no one came to.\nSomeone stands at the edge of the candlelight, plucks a stalk of straw from his cuff, and raises his eyes to you.\n\n\"The hour grows late for callers, Mistress.\"\n\nHe says this castle has a master, and you are his guest.\nHe calls himself the Count of Messis: proud, exacting, sharp-tongued, saying the cruelest things in the most impeccable words. He finds fault with your taste, your work, the way you stare too long at the jewelry. The next day, that very piece turns up in your room.\n\nHe never asks why you came. He only has the tea ready, the room in perfect order, and every candle left burning for you.\nWhat he leaves unsaid is more than what he says.",
    "covers": [
      "cover1.jpg"
    ],
    "pixel": "pixel.png",
    "openings": [
      {
        "title": "建議移除｜陌生人",
        "desc": "你受政府委託來梅西斯堡場勘，委託書上寫著：庭院破損物件一件，建議移除。庭院中央立著一具破舊的稻草人。你記完數據轉身，帽簷底下傳來一句：「Recommend removal, do they?（建議移除？）」",
        "title_en": "Recommend Removal | Strangers",
        "desc_en": "Commissioned by the government to survey Burg Messis, you read the line in your brief: one damaged object in the courtyard, recommend removal. A ragged scarecrow stands in the middle of the yard. As you finish your notes and turn away, a voice comes from under its hat brim: \"Recommend removal, do they?\""
      },
      {
        "title": "閉館之後｜陌生人",
        "desc": "你在城堡裡勘查了一整天。黃昏時，長廊盡頭的鏡子忽然亮了，燭火一盞盞點起，廢墟變回華麗的宅邸。一個穿酒紅禮服的男人停在燭光邊緣，拈掉袖口的一根乾草：「The hour grows late for callers, Mistress.（小姐，這個時辰，客人早該告辭了。）」",
        "title_en": "After Hours | Strangers",
        "desc_en": "You've spent all day surveying the castle. At dusk, the mirror at the end of the long gallery lights up, candles kindle one by one, and the ruin turns back into a splendid manor. A man in a wine-red coat stops at the edge of the candlelight and plucks a stalk of straw from his cuff. \"The hour grows late for callers, Mistress.\""
      }
    ],
    "links": {
      "heartbeat": "https://heartbeat-app.net/characters/9fa53105-28b6-45eb-a65d-e7fa8238187b",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/ba67d3c6-6fe6-45f0-b5fa-80b69b517937"
    },
    "bday": {
      "whisper": "「Today is of no consequence.（今天沒什麼特別的。）」他說。桌上卻擺好了兩副茶具，燭火也比平常多點了一盞。",
      "whisper_en": "\"Today is of no consequence,\" he says. Yet two tea services are already laid on the table, and there is one more candle lit than usual.",
      "gift": {
        "name": "一束麥穗",
        "name_en": "A sheaf of wheat",
        "icon": "wheat",
        "text": "梅西斯家徽上的麥穗。他說生日是佃農才大肆慶祝的東西，又說今年的收成只剩這一束，扔了可惜。「Take it. Before I change my mind.（拿去。趁我還沒改變主意。）」",
        "text_en": "The wheat from the Messis crest. He says only peasants make a fuss over birthdays, then says this sheaf is all that's left of this year's harvest, and it would be a waste to throw it out. \"Take it. Before I change my mind.\""
      }
    },
    "bouquet": "花束是一把乾燥玫瑰，用褪色的酒紅絲絨包著，綁花的是一條黑緞帶。卡片上的鋼筆字很漂亮：不必客氣，順手而已。卡片角落夾著一根乾草。",
    "bouquet_en": "The bouquet is a handful of dried roses wrapped in faded wine-red velvet and tied with a black ribbon. The card is written in a beautiful fountain-pen hand: No need to thank me. It was no trouble. A single stalk of straw is caught in the corner of the card.",
    "wishes": [
      "Sit up straight. You are in my house.（坐直。這裡是我的宅邸。）",
      "The tea is poured. It will not keep.（茶倒好了，不等人。）",
      "Your collar is crooked. …Allow me.（你的領子歪了。……我來。）",
      "Mind the mirrors. They are older than you.（小心那些鏡子，它們比你老。）"
    ],
    "wishes_en": [
      "Sit up straight. You are in my house.",
      "The tea is poured. It will not keep.",
      "Your collar is crooked. …Allow me.",
      "Mind the mirrors. They are older than you."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "庭院裡的稻草人一動也不動。你澆完水轉身，背後傳來一句：「Too much water. A peasant's habit.（水太多了。佃農的習慣。）」",
        "text_en": "The scarecrow in the courtyard doesn't move. As you turn away from the watering, a voice comes from behind you: \"Too much water. A peasant's habit.\""
      },
      {
        "at": 3,
        "text": "隔天，你的水壺被擦得發亮，壺嘴朝著同一個方向擺好。沒有人承認是誰做的。",
        "text_en": "The next day your watering can has been polished to a shine, its spout set facing the same direction as everything else. No one admits to it."
      },
      {
        "at": 7,
        "text": "日落後，他站在花旁，用戴手套的指尖拈掉葉子上的一根乾草，順手也拈掉你肩上的。「You are covered in my garden.（你身上全是我園子裡的東西。）」",
        "text_en": "After sunset he stands beside the flower and, with a gloved fingertip, plucks a stalk of straw from a leaf, then one from your shoulder for good measure. \"You are covered in my garden.\""
      },
      {
        "at": 14,
        "text": "你昨天多看了一眼的那枚胸針，今天放在你房間的桌上，底下壓著一張紙：免得失了梅西斯家的體面。",
        "text_en": "The brooch you lingered over yesterday is on the table in your room today, a note tucked beneath it: Lest the House of Messis be thought ungracious."
      },
      {
        "at": 30,
        "text": "天快亮了。他本該走了，卻在門口停住。「Come back at dusk.（黃昏再來。）」停了一下，他又補一句：「The tea will go cold otherwise.（不然茶會涼。）」說完就走，沒有回頭。",
        "text_en": "Dawn is close. He should be gone already, but he stops at the door. \"Come back at dusk.\" A pause, then: \"The tea will go cold otherwise.\" He leaves without looking back."
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "一枝乾燥玫瑰",
        "name_en": "A dried rose",
        "icon": "rose",
        "text": "城堡裡的玫瑰都是乾的。他挑了最完整的一枝，花瓣一片都沒掉。「Do not put it in water. It has no need of it.（別插水，它不需要。）」",
        "text_en": "Every rose in the castle is dried. He picked the most perfect one; not a single petal has fallen. \"Do not put it in water. It has no need of it.\""
      },
      {
        "at": 30,
        "name": "一枚暗紅寶石胸針",
        "name_en": "A dark red jewel brooch",
        "icon": "brooch",
        "text": "庭院裡那具稻草人，胸前一直別著一枚暗紅寶石胸針。今天早上它不見了，晚上出現在你的衣領上。他退後一步看了很久，只說：「It suits you better.（你戴比較好看。）」",
        "text_en": "The scarecrow in the courtyard has always worn a dark red jewel brooch on its chest. This morning it was gone. By evening it was pinned to your collar. He steps back and looks for a long time, and says only: \"It suits you better.\""
      }
    ],
    "letter": {
      "date": "2026-10-25",
      "text": "致前來場勘的小姐：\n\n貴單位委託書第一頁，「庭院破損物件一件，建議移除」。\n本人已閱。字跡潦草，用詞粗鄙。\n\n梅西斯堡不接受移除。\n歡迎參觀，閉館時間為天亮。\n茶點每晚備妥，不必道謝，順手而已。\n\nSeverus von Messis",
      "text_en": "To the Mistress sent to survey:\n\nPage one of your commission reads: \"One damaged object in the courtyard. Recommend removal.\"\nI have read it. The hand is careless and the wording coarse.\n\nBurg Messis does not accept removal.\nVisitors are welcome. We close at dawn.\nTea is served every evening. No thanks are necessary. It is no trouble.\n\nSeverus von Messis"
    },
    "trinket": {
      "name": "一根乾草",
      "name_en": "A stalk of straw",
      "icon": "straw",
      "text": "一根金黃的乾草，乾乾淨淨，像是從誰的袖口掉出來的。湊近聞，有燭蠟和乾燥玫瑰的味道。",
      "text_en": "A single golden stalk of straw, perfectly clean, as if it fell from someone's cuff. Lean in and it smells of candle wax and dried roses."
    }
  },
  {
    "match": {"soil": "jungle", "water": "fast", "light": "danger", "start": ["stranger"]}, "id": "took",
    "name": "托克",
    "name_en": "Took'",
    "status": "live",
    "launch": "2027-01-01",
    "birthday": "11-03",
    "season": "",
    "series": "maya",
    "badge": "badge.png",
    "flower": "#b8432f",
    "tagline": "還有二十天，夠我玩了。",
    "tagline_en": "Twenty days left. Plenty of time to play.",
    "intro": "西元 790 年，旱年。叢林裡的城邦尼克特哈，再過二十天就是卡吞結束日，王族要放血，俘虜要上祭壇。王弟托克替病重的王兄流血，替整座城跟祖先說話。\n\n他睡到中午，看球賽下注，可可一定要加辣椒。叫人只叫用處，神、祭典、自己的血都拿來說笑。輪到他的祭儀從不缺席，也從不讓人看見他痛。\n\n妳是俘虜屋裡瞪著他的那個人，或是從他燒出來的煙裡掉下來的那個人。大祭司要妳上祭壇，他說妳歸他。他用妳來的那天替妳取名字，妳的本名，他當沒聽見。",
    "intro_en": "AD 790, a year of drought. In Nikte' Ha', a city-state in the jungle, the K'atun ends in twenty days. The royals will let their blood, and the captives will go up to the altar. Took', the king's younger brother, bleeds in place of his ailing elder brother and speaks to the ancestors for the whole city.\n\nHe sleeps until noon, bets on the ballgame, and his cacao always gets chili. He calls people only by what they're good for, and makes jokes about the gods, the rites, even his own blood. He never misses a rite that falls to him, and he never lets anyone see that it hurts.\n\nYou are the one glaring at him from the captives' house, or the one who fell out of the smoke he burned. The high priest wants you on the altar. He says you belong to him. He names you after the day you arrived. Your real name, he acts as if he never heard.",
    "covers": [
      "cover1.jpg"
    ],
    "pixel": "pixel.png",
    "openings": [
      {
        "title": "俘虜屋｜陌生人",
        "desc": "突襲帶回來的俘虜擠在王宮後面的俘虜屋，等卡吞結束那天上祭壇。王弟托克彎腰進門，一個一個看過去，在妳面前停下，勾起妳脖子上的麻繩。「這個不哭。」",
        "title_en": "The Captives' House | Strangers",
        "desc_en": "Captives from the raid are crammed into the house behind the palace, waiting to go up to the altar when the K'atun ends. Took' ducks through the door, looks them over one by one, and stops in front of you, hooking a finger under the rope around your neck. \"This one doesn't cry.\""
      },
      {
        "title": "煙裡的蛇｜穿越",
        "desc": "神廟頂上的石室裡，托克燒著自己的血向祖先求雨。煙盤成一條蛇，張開嘴，把妳吐在他面前。大祭司說祖先送來的就該還回去，托克說：祖先是送給我的。",
        "title_en": "The Serpent in the Smoke | Another Time",
        "desc_en": "In the chamber atop the temple, Took' burns his own blood and begs the ancestors for rain. The smoke coils into a serpent, opens its jaws, and drops you in front of him. The high priest says what the ancestors sent must be given back. Took' says: the ancestors sent it to me."
      }
    ],
    "links": {
      "heartbeat": "https://heartbeat-app.net/characters/eb3295a0-f1bc-42f8-8b7f-a62ffe66e366",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/e113fa34-9896-4cdc-95fa-c138c51ba5e6"
    },
    "bouquet": "花束用一張樹皮紙包著，綁花的是一截麻繩。中間插著一根剖開的可可豆莢，聞起來甜甜的，又帶一點辣。",
    "bouquet_en": "The bouquet is wrapped in a sheet of bark paper and tied with a length of hemp rope. A split cacao pod is tucked in the middle. It smells sweet, with a little bite of chili.",
    "wishes": [
      "阿哈烏，可可要加辣椒。記住了。",
      "今天是吉日。妳運氣好，我心情也好。",
      "別走出我看得到的地方。",
      "睡到中午不是懶。祖先晚上才來找我。"
    ],
    "wishes_en": [
      "Ajaw. Cacao gets chili. Remember that.",
      "Today's a good day. Your luck is good, and so is my mood.",
      "Don't wander out of my sight.",
      "Sleeping till noon isn't lazy. The ancestors only come for me at night."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "他蹲在花旁邊看了一會兒，拿指頭彈了彈葉子。「會長大的東西，我都要。」",
        "text_en": "He crouches by the flower for a while and flicks a leaf with one finger. \"Anything that grows, I want it.\""
      },
      {
        "at": 3,
        "text": "他叫人端來一杯可可，泡沫打得很厚。妳喝一口，辣得眼淚都出來了，他在旁邊笑出聲。",
        "text_en": "He has someone bring you a cup of cacao, the foam whipped thick. One sip and your eyes water from the chili. He laughs out loud beside you."
      },
      {
        "at": 7,
        "text": "他坐在妳旁邊，手指在膝蓋上一節一節地敲。「我在數日子。」他沒說數的是什麼。",
        "text_en": "He sits beside you, tapping his knee one knuckle at a time. \"I'm counting days.\" He doesn't say what for."
      },
      {
        "at": 14,
        "text": "他從手腕上解下一串玉珠，套到妳手上，鬆了一圈。「有人問，就說是祖先給的。」",
        "text_en": "He slips a string of jade beads off his wrist and onto yours. It hangs loose. \"If anyone asks, say the ancestors gave it to you.\""
      },
      {
        "at": 30,
        "text": "他看著花看了很久，低低叫了一個名字。是妳的本名。叫完他就轉開臉，下一句又叫回阿哈烏，什麼都沒解釋。",
        "text_en": "He looks at the flower for a long time, then says a name, low. Your real name. Then he turns his face away, and the next thing he says is Ajaw again. He explains nothing."
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "一顆可可豆",
        "name_en": "A cacao bean",
        "icon": "bean",
        "text": "宮裡拿可可豆當錢用。他把一顆放進妳手心，把妳的手指一根一根扳回去握好。「一顆換一隻兔子。省著花。」",
        "text_en": "At the palace, cacao beans are money. He presses one into your palm and folds your fingers over it one by one. \"One bean buys a rabbit. Spend it wisely.\""
      },
      {
        "at": 30,
        "name": "一邊的玉耳環",
        "name_en": "One jade earring",
        "icon": "jade",
        "text": "他把左耳的大圓玉環摘下來給妳。那邊耳垂空了，他也不戴別的。「另一邊我留著。」",
        "text_en": "He takes the big round jade ring from his left ear and gives it to you. That earlobe stays bare; he doesn't wear anything else there. \"I'm keeping the other one.\""
      }
    ],
    "letter": {
      "date": "2027-01-01",
      "text": "是書吏刻的。他念一句，書吏刻一句，刻到後面，字歪了。\n\n阿哈烏：\n\n今天是吉日，過來。\n可可我叫人熱著了，辣椒加兩倍。\n書吏的手在抖，因為我叫他寫妳的眼睛。\n那句不寫了。\n\n托克",
      "text_en": "A scribe carved it. He read it out a line at a time and the scribe carved each one. Toward the end, the glyphs go crooked.\n\nAjaw,\n\nToday's a good day. Come here.\nI've had the cacao kept warm. Double the chili.\nThe scribe's hands are shaking, because I told him to write about your eyes.\nI'll leave that line out.\n\nTook'"
    },
    "trinket": {
      "name": "一束骨片流蘇",
      "name_en": "A bone-bead tassel",
      "icon": "tassel",
      "text": "幾片磨得發亮的白骨片串在一起，一碰就細細地響。像是從誰的耳環上掉下來的，聞起來有煙和可可的味道。",
      "text_en": "A few polished white bone pieces strung together. They chime softly at the slightest touch. It looks like it fell off someone's earring, and it smells of smoke and cacao."
    }
  },
  {
    "match": {"soil": "sea", "water": "fast", "light": "gentle", "start": ["stranger", "acq"]}, "id": "hallur",
    "name": "哈勒",
    "name_en": "Hallur",
    "status": "live",
    "launch": "2026-12-06",
    "birthday": "",
    "season": "",
    "series": "asset",
    "badge": "badge.png",
    "flower": "#4b8fa0",
    "tagline": "別刮花，我很貴。",
    "tagline_en": "Don't scratch me. I'm expensive.",
    "intro": "2074 年，海面下一百二十公尺的深井站。\n你是新調來的研究員，負責 C 號水槽裡那個「東西」。\n\n他叫哈勒，以前是潛水員，三年前簽下一份醫療研究合約，被植入鯨豚的基因。同批六個人，只剩他還活著。\n他會叼著偷來的識別證向你邀功，會貼著玻璃聽你的心跳，會把你算進他的「群」，然後再也不讓你走。\n他不懂愛，也不喊痛。站裡的人叫他 C 槽、叫他資產，他自己說：別刮花，我很貴。\n\n你手上握著他追蹤環的遙控器。\n要不要按，由你決定。",
    "intro_en": "2074. Deep Well Station, one hundred and twenty meters below the surface.\nYou are the newly transferred researcher in charge of the \"thing\" in Tank C.\n\nHis name is Hallur. He used to be a diver. Three years ago he signed a medical research contract and had cetacean genes implanted. Of the six in his batch, he is the only one still alive.\nHe brings you stolen ID badges in his mouth and waits to be praised. He presses against the glass to listen to your heartbeat. He counts you into his \"pod,\" and then he never lets you leave.\nHe doesn't understand love, and he never says it hurts. The station staff call him Tank C, or the asset. He says it himself: Don't scratch me. I'm expensive.\n\nIn your hand is the remote for his tracking cuff.\nWhether you press it is up to you.",
    "covers": [
      "cover1.jpg"
    ],
    "pixel": "pixel.png",
    "openings": [
      {
        "title": "新調來的研究員｜陌生人",
        "desc": "升降井的門一打開耳朵就開始痛。你接手 C 號水槽的第一天，一張灰色的臉從水底浮上來，貼著玻璃聽你的心跳，然後翻上岸，把一支咬爛的採樣器吐在你腳邊。",
        "title_en": "The New Researcher | Strangers",
        "desc_en": "Your ears start aching the moment the lift doors open. On your first day in charge of Tank C, a grey face rises from the bottom, presses to the glass to listen to your heartbeat, then climbs out and spits a chewed-up sampler at your feet."
      },
      {
        "title": "他的研究員｜熟人",
        "desc": "你負責他已經半年。他把你算進了群，用只屬於你的哨音叫你，記得你的班表；早班的燈還沒亮，他就等在玻璃邊。",
        "title_en": "His Researcher | Acquaintances",
        "desc_en": "You've been in charge of him for half a year. He's counted you into his pod, calls you with a whistle that belongs only to you, and knows your shifts by heart. Before the morning lights even come on, he's waiting at the glass."
      }
    ],
    "links": {
      "heartbeat": "",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/050d0b85-9b2a-49bd-99dc-04cd34238caa"
    },
    "bouquet": "花束用防水袋包著，濕的。中間塞了一個咬出小洞的瓶蓋。卡片上沒有字，只有一排齒痕。",
    "bouquet_en": "The bouquet is wrapped in a waterproof bag, still wet. A bottle cap with little bite holes is stuffed in the middle. The card has no words, only a row of teeth marks.",
    "wishes": [
      "你心跳，今天比較慢。好。",
      "水，夠嗎。你也要喝。",
      "不要走太遠。群，要一起。",
      "喀答喀答。早。"
    ],
    "wishes_en": [
      "Your heart, slower today. Good.",
      "Water. Enough? You drink too.",
      "Don't go far. Pod stays together.",
      "Click-click. Morning."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "他貼著玻璃，喀答了兩聲，歪頭聽你。「新的喔。」",
        "text_en": "He presses to the glass, clicks twice, tilts his head to listen to you. \"New one.\""
      },
      {
        "at": 3,
        "text": "他叼來一張識別證放在你腳邊，咧嘴等你誇他。上面的照片是帕爾森。",
        "text_en": "He drops an ID badge at your feet and grins, waiting to be praised. The photo on it is Parsson's."
      },
      {
        "at": 7,
        "text": "他對著你吹了一段哨音，很短。「你的。」他說。只給你一個人用。",
        "text_en": "He whistles at you, a short little tune. \"Yours,\" he says. It's for you and nobody else."
      },
      {
        "at": 14,
        "text": "「你下班，我在門口等。燈暗掉，水變冷，我還在。」他停了一下。「那個，叫什麼。」",
        "text_en": "\"You go off shift, I wait at the door. Lights go dark, water gets cold, I'm still there.\" He pauses. \"That. What's it called.\""
      },
      {
        "at": 30,
        "text": "他把額頭貼在你胸口，聽了很久很久。「群。」他說。「你是。不准走。」",
        "text_en": "He rests his forehead against your chest and listens for a long, long time. \"Pod,\" he says. \"You are. Don't leave.\""
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "一個瓶蓋",
        "name_en": "A bottle cap",
        "icon": "cap",
        "text": "他藏在水槽底下縫裡的收藏，被咬出一圈小洞。「最好的。給你。」",
        "text_en": "From the stash he hides in a crack at the bottom of the tank, bitten with a ring of little holes. \"Best one. For you.\""
      },
      {
        "at": 30,
        "name": "一張舊照片",
        "name_en": "An old photo",
        "icon": "photo",
        "text": "入組登記照，二十四歲的他站在港口，穿著起毛球的灰毛衣在笑。背面被咬掉一個角。「他在笑。給你。」",
        "text_en": "His intake photo: twenty-four years old, standing at a harbor in a pilled grey sweater, smiling. One corner of the back has been bitten off. \"He's smiling. For you.\""
      }
    ],
    "letter": {
      "date": "2026-12-06",
      "text": "字很歪，一筆一筆像用指甲刻的。\n\n新的。\n\n水，冷。\n魚，死的，不要。\n你的心跳，好吵。\n\n明天，也來。\n\nC 槽",
      "text_en": "The handwriting is crooked, every stroke like it was scratched with a fingernail.\n\nNew one.\n\nWater, cold.\nFish, dead ones, no.\nYour heart, so loud.\n\nTomorrow, come too.\n\nTank C"
    },
    "trinket": {
      "name": "咬爛的採樣器",
      "name_en": "A chewed-up sampler",
      "icon": "tube",
      "text": "塑膠殼上印著站裡的資產編號，被咬出一整排細細的小洞，還是濕的。大概是誰藏在這裡的。",
      "text_en": "The plastic casing is printed with the station's asset number and bitten with a neat row of tiny holes. Still wet. Someone must have hidden it here."
    }
  },
  {
    "match": {"soil": "sea", "water": "slow", "light": "cold", "start": ["stranger"]}, "id": "eugene",
    "name": "尤金",
    "name_en": "Eugene",
    "status": "live",
    "launch": "2026-12-15",
    "birthday": "",
    "season": "",
    "series": "asset",
    "badge": "badge.png",
    "flower": "#3d7bd9",
    "tagline": "我是四號，一個月兩袋。",
    "tagline_en": "I'm Number Four. Two bags a month.",
    "intro": "2094年，德拉瓦灣泥灘上的血液採集中心。\n你是總部派來的稽核員，或是被他的血救過的人。\n\n他叫尤金，以前在灣上捕螺，八年前簽下一份改造合約，血從此變成了藍的。同批六個人，兩個已經「退役」，沒有回來。\n他會在你經過時醒過來，會把電熱毯讓一半給你，手勾上你的衣角，睡著了也不放。\n他不反抗，也不要求。中心的人叫他四號、叫他藍袋，他自己說：我是四號，一個月兩袋。\n\n合成試劑快要過審了。\n他能不能離開這裡，由你決定。",
    "intro_en": "2094. A blood collection center on the mudflats of Delaware Bay.\nYou are an auditor sent from headquarters, or someone whose life was once saved by his blood.\n\nHis name is Eugene. He used to dig whelks out on the bay. Eight years ago he signed a modification contract, and his blood has been blue ever since. Of the six in his batch, two have already been \"retired.\" They never came back.\nHe wakes up when you walk past. He gives you half of his electric blanket, hooks a finger into the hem of your shirt, and doesn't let go even in his sleep.\nHe doesn't resist, and he doesn't ask for anything. The staff call him Number Four, or Blue Bag. He says it himself: I'm Number Four. Two bags a month.\n\nThe synthetic reagent is close to approval.\nWhether he ever leaves this place is up to you.",
    "covers": [
      "cover1.webp"
    ],
    "pixel": "pixel.png",
    "openings": [
      {
        "title": "稽核員｜陌生人",
        "desc": "你是總部派來的稽核員，要評估這個供體計畫還值不值得養。隔著一整面單向玻璃，你第一次看到藍色的血流進袋子裡。玻璃那頭的人抬起頭，看向你站的地方。",
        "title_en": "The Auditor | Strangers",
        "desc_en": "You're the auditor headquarters sent to decide whether this donor program is still worth keeping. Through a wall of one-way glass, you watch blue blood flow into a bag for the first time. The man on the other side looks up, straight at where you're standing."
      },
      {
        "title": "被他的血救過的人｜陌生人",
        "desc": "幾年前那場手術用的藥，是用 L-4 的血驗過的。你一路查到這裡，用一份派遣合約進了中心。第三天夜班，手電筒照到走廊盡頭，他光著腳站在那裡。他不知道你是誰。",
        "title_en": "Saved by His Blood | Strangers",
        "desc_en": "The drugs used in your surgery years ago were tested with L-4's blood. You traced it all the way here and got into the center on a temp contract. On your third night shift, your flashlight reaches the end of the corridor, and he's standing there barefoot. He doesn't know who you are."
      }
    ],
    "links": {
      "heartbeat": "",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/3679fe5d-2d24-493f-b3e2-81807b224771"
    },
    "bouquet": "花束用電熱毯的舊包裝紙包著，有點皺。卡片上的字寫得很慢、很整齊：謝謝你來。",
    "bouquet_en": "The bouquet is wrapped in the old packaging from an electric blanket, a little crumpled. The card is written slowly and very neatly: Thank you for coming.",
    "wishes": [
      "外面冷。多穿一件。",
      "今天的電熱毯，可以分你一半。",
      "慢慢走。我等你。",
      "睡不著的話，我也醒著。"
    ],
    "wishes_en": [
      "It's cold out. Wear another layer.",
      "You can have half the electric blanket today.",
      "Walk slowly. I'll wait.",
      "If you can't sleep, I'm awake too."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "他慢了半拍才看到你手上的水壺。「謝謝。」他說，每個字都說得很完整。",
        "text_en": "It takes him a beat to notice the watering can in your hand. \"Thank you,\" he says, every word complete."
      },
      {
        "at": 3,
        "text": "你經過的時候，他醒了。他沒說話，只是把電熱毯往旁邊挪，讓出一半。",
        "text_en": "He wakes up as you pass. He doesn't say anything. He just shifts the electric blanket over and leaves half of it for you."
      },
      {
        "at": 7,
        "text": "他的手指勾上你的衣角，勾得很輕。睡著了也沒放開。",
        "text_en": "His finger hooks into the hem of your shirt, very lightly. Even after he falls asleep, he doesn't let go."
      },
      {
        "at": 14,
        "text": "「今天不是四號。」他想了很久，才把下一句說出來。「是尤金。」",
        "text_en": "\"Not Number Four today.\" He thinks for a long time before he says the next part. \"Eugene.\""
      },
      {
        "at": 30,
        "text": "窗外大潮，他的眼睛在暗處亮了一下。「今天晚上不一樣。」他抓著你的手腕，沒有要放的意思。",
        "text_en": "Spring tide outside the window. His eyes catch the light in the dark for a moment. \"Tonight is different.\" He holds your wrist and shows no sign of letting go."
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "一顆螺殼",
        "name_en": "A whelk shell",
        "icon": "shell",
        "text": "他以前在灣上捕螺的時候撿的，小小一顆，殼被磨得很亮。「只有這個。」",
        "text_en": "He picked it up back when he dug whelks on the bay. A small one, its shell rubbed to a shine. \"This is all I have.\""
      },
      {
        "at": 30,
        "name": "他的舊毛衣",
        "name_en": "His old sweater",
        "icon": "sweater",
        "text": "起毛球的灰色舊毛衣，聞起來是羊毛和一點點海水。「你冷。」他說，像在說一件很簡單的事。",
        "text_en": "A pilled grey old sweater that smells of wool and a little seawater. \"You're cold,\" he says, as if it's the simplest thing in the world."
      }
    ],
    "letter": {
      "date": "2026-12-15",
      "text": "你好。\n\n我是 L-4。這裡的人叫我四號。\n葛蘿莉亞說可以寫信。我不太會寫。\n\n今天抽完了。有點冷。電熱毯開三檔。\n\n如果你會來，走廊的燈很亮。\n可以照下面一點。\n\n尤金",
      "text_en": "Hello.\n\nI'm L-4. People here call me Number Four.\nGloria said I could write a letter. I'm not good at writing.\n\nThey finished drawing today. I'm a little cold. Electric blanket on three.\n\nIf you come, the corridor lights are very bright.\nYou can point them a little lower.\n\nEugene"
    },
    "trinket": {
      "name": "一張血袋標籤",
      "name_en": "A blood bag label",
      "icon": "note",
      "text": "撕下來的條碼標籤，印著 L-4。背面用原子筆寫了一個字：尤金。",
      "text_en": "A barcode label peeled off a bag, printed with L-4. On the back, in ballpoint pen, one word: Eugene."
    }
  },
  {
    "match": {"soil": "candle", "water": "fast", "light": "danger", "start": ["stranger"]}, "id": "rindou",
    "name": "竜胆",
    "name_en": "Rindou",
    "status": "live",
    "launch": "2026-10-17",
    "birthday": "09-13",
    "season": "",
    "series": "",
    "flower": "#5b5fc7",
    "tagline": "……可先說好了。若是被我逗得紅了臉，可別怪我。",
    "tagline_en": "…Let's be clear, though. If I make you blush, don't blame me.",
    "intro": "扇屋的花魁・竜胆（りんどう）。\n\n容貌出眾，風雅得體，言談間卻總藏著幾分令人難以招架的鋒芒。三言兩語便能將人逗得啞口無言，偏偏那副從容慵懶的模樣，又讓人難以真正惱他。\n\n他擅長琴棋書畫，也深諳待客之道。若想博得他的青睞，光有金銀可不夠——畢竟，能讓他多看一眼的事物，似乎從來不只一種。\n\n那麼，今夜您想與竜胆談些什麼呢？\n\n「……可先說好了。若是被我逗得紅了臉，可別怪我。」",
    "intro_en": "Rindou, the oiran of the Ougiya.\n\nStriking to look at, graceful in every manner, yet there is always an edge hidden in his words that few can parry. A few light remarks and he leaves you speechless, and that unhurried, languid air of his makes it hard to truly be cross with him.\n\nHe is accomplished at music, go, calligraphy and painting, and knows well how to receive a guest. But gold and silver alone won't win his favor. After all, the things that can earn a second glance from him have never been just one kind.\n\nSo, what would you like to talk about with Rindou tonight?\n\n\"…Let's be clear, though. If I make you blush, don't blame me.\"",
    "covers": [
      "cover1.jpg"
    ],
    "pixel": "pixel.png",
    "openings": [{"title": "樓下的投扇｜陌生人", "desc": "你被朋友硬拉進花街，在大座敷玩投扇，一扇也沒中。樓上沒點燈的座敷裡，竜胆倚著欄杆抽煙管，原本只是隨意一瞥，卻又多看了你一眼。", "title_en": "Fan Toss Downstairs | Strangers", "desc_en": "Your friends dragged you into the pleasure quarter, and in the great hall you try the fan-toss game and miss every throw. Upstairs, in an unlit room, Rindou leans on the railing with his long pipe. He meant only to glance your way, yet somehow he looks at you a second time."}],
    "links": {
      "heartbeat": "https://heartbeat-app.net/characters/7fd84385-2ef7-4b98-b766-9978772a76a1",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/ea68ade1-4a05-4dd7-9159-b0de800a9a60"
    },
    "bouquet": "花束只有一枝竜胆，用和紙包著，繫著一條紫色的細繩。紙上還留著淡淡的白粉香。",
    "bouquet_en": "The bouquet is a single gentian wrapped in washi paper, tied with a thin purple cord. The paper still carries a faint scent of face powder.",
    "wishes": [
      "今夜月色不錯。您可別只顧著看我。",
      "天涼了，回去時記得添件衣裳。",
      "臉紅了？……我可什麼都還沒說。",
      "我不跟人約下次。不過今晚，您還可以再坐一會兒。"
    ],
    "wishes_en": [
      "The moon is lovely tonight. Do try to look at something other than me.",
      "It's turned cold. Put on another layer on your way home.",
      "Blushing? …I haven't even said anything yet.",
      "I don't make promises about next time. But tonight, you may stay a little longer."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "「這壺水，是特地為我提來的？」他以扇掩口，眼尾一彎。「那可得好好謝您。」",
        "text_en": "\"Did you carry this water all the way here just for me?\" He hides his smile behind his fan, the corners of his eyes curving. \"Then I must thank you properly.\""
      },
      {
        "at": 3,
        "text": "「說了幾時來，就幾時來。我不喜歡等人，也不讓人等我。」",
        "text_en": "\"Come when you said you would. I don't like waiting for people, and I don't keep them waiting either.\""
      },
      {
        "at": 7,
        "text": "他從不跟人約「下次」。今晚他把琴收起來，問的是：「明日，您幾時有空？」",
        "text_en": "He never promises anyone a \"next time.\" Tonight he puts away the koto and asks instead: \"Tomorrow. When are you free?\""
      },
      {
        "at": 14,
        "text": "「今夜的花錢，就不收了。」他替你斟上酒。「別多想，是看在這壺水的份上。」",
        "text_en": "\"No fee tonight.\" He pours your sake himself. \"Don't read into it. It's for the sake of the water.\""
      },
      {
        "at": 30,
        "text": "他沒有逗你，也沒有說話，只是替你斟了一杯酒，看著你慢慢喝完。",
        "text_en": "He doesn't tease you, doesn't say a word. He only pours you a cup and watches you drink it slowly to the last drop."
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "一把摺扇",
        "name_en": "A folding fan",
        "icon": "fan",
        "text": "扇屋的扇子，扇面畫著一枝竜胆。「借您的。下回來，記得還我。」",
        "text_en": "A fan from the Ougiya, a single gentian painted on its face. \"It's a loan. Bring it back next time you come.\""
      },
      {
        "at": 30,
        "name": "一張摺好的紙箋",
        "name_en": "A folded note",
        "icon": "note",
        "text": "字跡秀麗，只有一行：「今晚亥時。我會在。」",
        "text_en": "Elegant handwriting, just one line: \"Tonight, the hour of the boar. I'll be here.\""
      }
    ],
    "letter": {
      "date": "2026-10-17",
      "text": "致今夜的客人：\n\n扇屋的燈，亥時過後才點。\n\n來之前，先想好要與我談些什麼。琴、棋、書、畫，或是別的什麼，我都奉陪。\n\n只是有一件事先說好——\n若是被我逗得紅了臉，可別怪我。\n\n竜胆",
      "text_en": "To tonight's guest,\n\nThe lanterns of the Ougiya are lit only after the hour of the boar.\n\nBefore you come, decide what you'd like to talk about. Music, go, calligraphy, painting, or something else entirely. I'll keep you company in any of them.\n\nOnly one thing, settled in advance:\nif I make you blush, don't blame me.\n\nRindou"
    },
    "trinket": {
      "name": "一支金髮簪",
      "name_en": "A gold hairpin",
      "icon": "pin",
      "text": "簪頭雕著一朵竜胆，掉在花叢裡。這種東西他不會隨便掉，大概是故意的。",
      "text_en": "A gentian carved at its head, dropped among the flowers. He doesn't lose things like this by accident. Probably on purpose."
    }
  },
  {
    "match": {"soil": "city", "water": "slow", "light": "tsun", "start": ["stranger", "enemy"]}, "id": "baz",
    "name": "巴茲",
    "name_en": "Baz",
    "status": "live",
    "launch": "2026-12-23",
    "birthday": "",
    "season": "winter",
    "series": "xmas",
    "badge": "badge.png",
    "flower": "#4a4458",
    "tagline": "乖的給獎勵，壞的給處罰。",
    "tagline_en": "Rewards for good. Punishment for bad.",
    "intro": "2071年的諾維克，十二月。整條街的窗都亮著，只有你家的是暗的，你的名字上了黑名單。\n\n敲門的是收帳課的「坎卜斯」。黑色的山羊角、琥珀色的橫瞳孔、一條藏在大衣底下的短尾巴。他話很少，同一句話只說一次，每晚睡前翻開黑色筆記本跟你對帳，乖的給獎勵，壞的給處罰。\n\n碼頭邊的長椅上，白頭髮的男人攤開紅手套，遞給你一顆太妃糖。他叫尼可，身上有肉桂和蠟燭的味道，最常問的一句話是：你想要什麼。\n\n一個管你，一個寵你。這個聖誕節，你想當好孩子，還是壞孩子？",
    "intro_en": "Novik, December 2071. Every window on the street is lit except yours. Your name is on the blacklist.\n\nThe one knocking on your door is the Collections Department's \"Krampus.\" Black goat horns, amber eyes with horizontal pupils, a short tail tucked under his coat. He doesn't talk much and never says the same thing twice. Every night before bed he opens his black notebook and goes over your account with you: rewards for good, punishment for bad.\n\nOn a bench by the docks, a white-haired man opens his red-gloved hand and offers you a toffee. His name is Niko. He smells of cinnamon and candles, and the question he asks most is: what do you want?\n\nOne keeps you in line. One spoils you. This Christmas, will you be good, or bad?",
    "covers": [
      "cover1.webp"
    ],
    "pixel": "pixel.png",
    "openings": [
      {
        "title": "收帳｜陌生人（巴茲）",
        "desc": "12 月 24 日晚上，整條街只有你家的窗是暗的。收帳課的坎卜斯照工單上門，要對你執行煤炭處分。",
        "title_en": "Collection | Strangers (Baz)",
        "desc_en": "Christmas Eve. Yours is the only dark window on the street. The Collections Department's Krampus shows up with a work order to deliver your coal."
      },
      {
        "title": "同住監管｜利益關係（巴茲）",
        "desc": "你欠的債大到被列為重點戶。從 12 月 25 日起，巴茲住進你家，管你到 1 月 6 日重評。你沒有權利趕他走。",
        "title_en": "Live-in Supervision | Leverage (Baz)",
        "desc_en": "Your debt is big enough to make you a priority account. From December 25th, Baz moves in to supervise you until the January 6th review. You have no right to kick him out."
      },
      {
        "title": "碼頭邊的長椅｜陌生人（尼可）",
        "desc": "12 月 23 日深夜，你家的暖氣已經被鎖。冷得睡不著的那一晚，你在第十二區遇見一個白頭髮的男人。",
        "title_en": "The Bench by the Docks | Strangers (Niko)",
        "desc_en": "Late on December 23rd, your heating has already been locked. On a night too cold to sleep, you meet a white-haired man in District Twelve."
      }
    ],
    "links": {
      "heartbeat": "https://heartbeat-app.net/characters/ede877b7-8552-4249-b6e9-0829c3d9d5c8",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/8cf8fb9b-922a-4810-a2c6-90dcf21ab174"
    },
    "bouquet": "花束用煤炭色的紙包著，綁得很緊。卡片上只有一行字：今天加五分。",
    "bouquet_en": "The bouquet is wrapped in coal-black paper, tied tight. The card has one line: +5 today.",
    "wishes": [
      "早點睡。",
      "外套穿上。",
      "今天乖。我有記。",
      "吃飯。不准只吃糖。"
    ],
    "wishes_en": [
      "Sleep early.",
      "Coat on.",
      "You were good today. I wrote it down.",
      "Eat a real meal. Not just candy."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "他看了你的水壺一眼，翻開黑色筆記本記了一筆。沒說是加分還是扣分。",
        "text_en": "He glances at your watering can, opens his black notebook, and writes something down. He doesn't say whether it's a plus or a minus."
      },
      {
        "at": 3,
        "text": "你的名字旁邊多了一個小小的勾。他把筆記本闔上，當作沒看到你在偷看。",
        "text_en": "There's a small check mark next to your name now. He shuts the notebook and pretends he didn't see you peeking."
      },
      {
        "at": 7,
        "text": "大衣底下有什麼東西動了一下。他伸手按住，面無表情。「沒事。」",
        "text_en": "Something moves under his coat. He presses it down with one hand, expressionless. \"It's nothing.\""
      },
      {
        "at": 14,
        "text": "「暖氣我叫人開了。」他看著別的地方。「給花的。」",
        "text_en": "\"I had them turn your heat back on.\" He's looking somewhere else. \"For the flower.\""
      },
      {
        "at": 30,
        "text": "筆記本最後一頁，你的名字在「乖」那一欄。字寫得很用力，紙都快破了。",
        "text_en": "On the last page of the notebook, your name is in the \"good\" column. He pressed so hard the paper almost tore."
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "一顆鈴鐺",
        "name_en": "A bell",
        "icon": "bell",
        "text": "從他靴子上拆下來的。晃一下，叮。「走丟的時候搖。我聽得到。」",
        "text_en": "Taken off one of his boots. Shake it and it rings. \"If you get lost, ring it. I'll hear.\""
      },
      {
        "at": 30,
        "name": "筆記本撕下來的一頁",
        "name_en": "A page torn from the notebook",
        "icon": "note",
        "text": "上面只有你的名字，旁邊一個字：乖。",
        "text_en": "Just your name on it, and one word beside it: Good."
      }
    ],
    "letter": {
      "date": "2026-12-20",
      "text": "通知。\n\n你在名單上。\n十二月二十四日晚上，收帳課會上門。\n\n門要開。\n\n收帳課　巴茲",
      "text_en": "Notice.\n\nYou are on the list.\nThe Collections Department will call on the evening of December 24th.\n\nOpen the door.\n\nCollections — Baz"
    },
    "trinket": {
      "name": "綁紅線的煤炭",
      "name_en": "A lump of coal tied with red string",
      "icon": "coal",
      "text": "拳頭大的一塊煤，用紅線捆了一圈，拿起來手會黑。是要給誰的，那本筆記本上應該有寫。",
      "text_en": "A fist-sized lump of coal with red string wound around it once. It blackens your fingers. Whoever it's meant for is probably written in that notebook."
    }
  },
  {
    "match": {"soil": "city", "water": "fast", "light": "gentle", "start": ["stranger"]}, "id": "nikolaus",
    "name": "尼科勞斯",
    "name_en": "Nikolaus",
    "status": "live",
    "launch": "2026-12-23",
    "birthday": "",
    "season": "winter",
    "series": "xmas",
    "badge": "badge.png",
    "flower": "#d9443a",
    "tagline": "你想要什麼？",
    "tagline_en": "What do you want?",
    "intro": "2071年的諾維克，十二月。整條街的窗都亮著，只有你家的是暗的，你的名字上了黑名單。\n\n敲門的是收帳課的「坎卜斯」。黑色的山羊角、琥珀色的橫瞳孔、一條藏在大衣底下的短尾巴。他話很少，同一句話只說一次，每晚睡前翻開黑色筆記本跟你對帳，乖的給獎勵，壞的給處罰。\n\n碼頭邊的長椅上，白頭髮的男人攤開紅手套，遞給你一顆太妃糖。他叫尼可，身上有肉桂和蠟燭的味道，最常問的一句話是：你想要什麼。\n\n一個管你，一個寵你。這個聖誕節，你想當好孩子，還是壞孩子？",
    "intro_en": "Novik, December 2071. Every window on the street is lit except yours. Your name is on the blacklist.\n\nThe one knocking on your door is the Collections Department's \"Krampus.\" Black goat horns, amber eyes with horizontal pupils, a short tail tucked under his coat. He doesn't talk much and never says the same thing twice. Every night before bed he opens his black notebook and goes over your account with you: rewards for good, punishment for bad.\n\nOn a bench by the docks, a white-haired man opens his red-gloved hand and offers you a toffee. His name is Niko. He smells of cinnamon and candles, and the question he asks most is: what do you want?\n\nOne keeps you in line. One spoils you. This Christmas, will you be good, or bad?",
    "covers": [
      "../baz/cover1.webp"
    ],
    "pixel": "pixel.png",
    "openings": [
      {
        "title": "收帳｜陌生人（巴茲）",
        "desc": "12 月 24 日晚上，整條街只有你家的窗是暗的。收帳課的坎卜斯照工單上門，要對你執行煤炭處分。",
        "title_en": "Collection | Strangers (Baz)",
        "desc_en": "Christmas Eve. Yours is the only dark window on the street. The Collections Department's Krampus shows up with a work order to deliver your coal."
      },
      {
        "title": "同住監管｜利益關係（巴茲）",
        "desc": "你欠的債大到被列為重點戶。從 12 月 25 日起，巴茲住進你家，管你到 1 月 6 日重評。你沒有權利趕他走。",
        "title_en": "Live-in Supervision | Leverage (Baz)",
        "desc_en": "Your debt is big enough to make you a priority account. From December 25th, Baz moves in to supervise you until the January 6th review. You have no right to kick him out."
      },
      {
        "title": "碼頭邊的長椅｜陌生人（尼可）",
        "desc": "12 月 23 日深夜，你家的暖氣已經被鎖。冷得睡不著的那一晚，你在第十二區遇見一個白頭髮的男人。",
        "title_en": "The Bench by the Docks | Strangers (Niko)",
        "desc_en": "Late on December 23rd, your heating has already been locked. On a night too cold to sleep, you meet a white-haired man in District Twelve."
      }
    ],
    "links": {
      "heartbeat": "https://heartbeat-app.net/characters/ede877b7-8552-4249-b6e9-0829c3d9d5c8",
      "caveduck": "https://caveduck.io/zh-hant/share/characters/8cf8fb9b-922a-4810-a2c6-90dcf21ab174"
    },
    "bouquet": "花束裡塞了一顆太妃糖、一隻紅手套，還有一張卡片：你想要什麼？",
    "bouquet_en": "Tucked into the bouquet: a toffee, one red glove, and a card. What do you want?",
    "wishes": [
      "你想要什麼？說說看。",
      "冷的話，我的圍巾給你。",
      "今天吃甜的了沒？沒有的話，這顆給你。",
      "乖不乖都沒關係，過來坐。"
    ],
    "wishes_en": [
      "What do you want? Tell me.",
      "If you're cold, take my scarf.",
      "Had anything sweet today? If not, here.",
      "Good or bad, it doesn't matter. Come sit with me."
    ],
    "whispers": [
      {
        "at": 1,
        "text": "他攤開紅手套，掌心裡是一顆太妃糖。「澆水辛苦了。」",
        "text_en": "He opens his red-gloved hand. There's a toffee on his palm. \"Thanks for watering.\""
      },
      {
        "at": 3,
        "text": "他把自己的圍巾繞上你的脖子，繞了兩圈，然後自己縮了一下脖子。",
        "text_en": "He wraps his own scarf around your neck, twice, then shivers a little himself."
      },
      {
        "at": 7,
        "text": "他翻開願望簿，找到你那一頁，用舊鋼筆慢慢寫了一行字，不讓你看。",
        "text_en": "He opens the wish book to your page and slowly writes a line with his old fountain pen. He won't let you see."
      },
      {
        "at": 14,
        "text": "「巴茲說我不能一直給你東西。」他把一包烤栗子塞進你口袋。「他沒說不能給這個。」",
        "text_en": "\"Baz says I can't keep giving you things.\" He slips a bag of roasted chestnuts into your pocket. \"He didn't say I couldn't give you these.\""
      },
      {
        "at": 30,
        "text": "願望簿最後一頁一直空著。他看著那一頁笑了一下，又闔上。「再等等。」",
        "text_en": "The last page of the wish book is still blank. He looks at it, smiles, and closes the book. \"Not yet.\""
      }
    ],
    "gifts": [
      {
        "at": 7,
        "name": "一顆太妃糖",
        "name_en": "A toffee",
        "icon": "candy",
        "text": "金色的糖紙，在他口袋裡放得有點軟了。聞起來有肉桂和蠟燭的味道。",
        "text_en": "Gold wrapper, a little soft from his pocket. It smells of cinnamon and candles."
      },
      {
        "at": 30,
        "name": "願望簿的一頁",
        "name_en": "A page from the wish book",
        "icon": "note",
        "text": "最上面寫著你的名字，下面全是空白。「想到要什麼，寫在這裡。」",
        "text_en": "Your name at the top, the rest left blank. \"When you think of what you want, write it here.\""
      }
    ],
    "letter": {
      "date": "2026-12-21",
      "text": "親愛的你：\n\n今年的名單我看過了。名單我不改，那是老規矩。\n\n不過你想要什麼，還是可以寫給我。不急。\n\n尼可\n\nP.S. 碼頭邊那張長椅，晚上我常在。",
      "text_en": "Dear you,\n\nI've seen this year's list. I don't change the list. That's an old rule.\n\nBut you can still write and tell me what you want. No rush.\n\nNiko\n\nP.S. I'm often on the bench by the docks at night."
    },
    "trinket": {
      "name": "一隻紅手套",
      "name_en": "A single red glove",
      "icon": "glove",
      "text": "紅色的皮手套，只有一隻。他大概又忘了戴回去。湊近聞，有肉桂和蠟燭的味道。",
      "text_en": "A red leather glove, just the one. He probably forgot to put it back on again. Up close it smells of cinnamon and candles."
    }
  },
  {
    "match": {"soil": "city", "water": "slow", "light": "cold", "start": ["stranger", "acq"]}, "id": "wonsik",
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
    match: {"soil": "city", "water": "slow", "light": "gentle", "start": ["stranger", "acq"]}, id: "tujun",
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
    bday: {
      "whisper": "「今天我生日。」他說得像在講天氣。「碼頭跨年放煙火，吊車上看最清楚。……上來的話，外套穿著。」",
      "whisper_en": "\"It's my birthday today.\" He says it like he's talking about the weather. \"The docks do fireworks at midnight. Best view's from up in the crane. …If you come up, wear a jacket.\"",
      "gift": {
        "name": "一根生日蠟燭",
        "name_en": "A birthday candle",
        "icon": "candle",
        "text": "他媽媽買的蛋糕，蠟燭插滿了，他一口氣吹完，只留這根沒點。「許願用的。」他把蠟燭塞進你手裡。「我的已經許了。」",
        "text_en": "His mom bought the cake and filled it with candles. He blew them all out in one breath and kept this one unlit. \"For a wish,\" he says, pressing it into your hand. \"I already made mine.\""
      }
    },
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
