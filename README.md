# YUI's Garden｜網站使用說明

## 頁面
| 檔案 | 是什麼 |
|---|---|
| index.html | 大門。新上架看板（上架 14 天內，最多 3 位輪播）、預告板（待上架角色的種子包）、小瓢蟲開門 |
| plaza.html | 噴水池廣場。小黑貓走路，許願池、溫室（押花冊＋信箱）、花束攤、長椅、四季花區入口 |
| zone.html?s=spring | 四季花區（spring／summer／autumn／winter）。18 個土坑，超過 18 位會出現左右箭頭 |
| character.html?id=角色代號 | 角色頁，所有角色共用這一個檔案 |
| series.html?id=系列代號 | 系列頁 |
| data.js | **所有角色資料都在這裡**，平常只要改這個檔案 |

## 新增一位角色
1. 在 `img/chars/` 裡開一個資料夾，名稱就是角色代號（英文小寫、可用 -），例如 `tujun`。
2. 放進圖片（檔名可以自己取，跟 data.js 寫的一樣就好）：
   - `pixel.png`：像素頭像（正方形，花區小卡、花束、許願池都用它）
   - `cover1.jpg`、`cover2.jpg`…：角色頁輪播大圖（3:4）
   - **全部都要是全年齡安全圖。**
3. 打開 `data.js`，複製一個角色區塊貼在 `CHARACTERS` 裡，改內容。每一格的意思寫在範例角色 A 旁邊的註解。
4. 上傳到 GitHub。

## 待上架角色（預告板）
- `status: "pending"`，只要寫 `seed`（種子包顏色＋線索），**不要上傳圖片**（GitHub 資料夾是公開的）。
- 預告板一次最多掛 3 包。
- 正式上架那天：補上圖片和其他欄位，`status` 改成 `"live"`，`launch` 寫上架日。

## 系列
- 在 `SERIES` 裡加一行。`badge` 先留 `""`，會用色塊加系列第一個字代替；徽章畫好後放 `img/series/`，填路徑。

## 角色住哪一季
- 有寫 `season` 就照它；沒寫的話，有生日看生日月份，沒有生日看上架日月份。春 3–5、夏 6–8、秋 9–11、冬 12–2。
- 當季的花區花會開，其他季節是花苞（休眠），但一樣可以點。
- 角色生日當天，他的花會跳、旁邊閃星星，角色頁上方掛「🎂 今天生日」。
- 沒有生日的角色改在上架週年那天，標「🎉 來花園 N 週年」。

## 每天一次的東西（同一天所有人看到的一樣）
- 花束攤：抽一位角色，顯示 `bouquet` 那句話。
- 許願池：抽一位有寫 `wishes` 的角色，從裡面抽一句。
- 花叢小東西：每天在廣場 12 叢花裡藏 3 樣角色的 `trinket`（數量改 `SITE.trinketsPerDay`）。藏東西的花叢會偶爾抖一下、閃一點光。撿到收進溫室「失物招領」；玩家認識那位角色之前，只會顯示「？？？的」。
  - 內建圖示：watch 懷錶、key 鑰匙、note 紙條、lighter 打火機、ring 戒指、ribbon 緞帶、coin 硬幣。想用自己畫的圖就寫 `img: "trinket.png"`。
- 澆水：每位角色每天能澆一次。花會長大：1 次發芽、3 花苞、7 開花、14 兩朵、30 盛開（有蝴蝶）。
  - `whispers`：澆到 `at` 次解鎖一句悄悄話，建議門檻 1、3、7、14、30。
  - `gifts`：澆到 `at` 次角色送一樣回禮（圖示寫法跟 trinket 一樣），收進溫室「收到的禮物」。
  - 測試：角色頁網址加 `?water` 可以無限澆，例：`character.html?id=sample-a&water`
- 這些紀錄存在玩家自己的瀏覽器，換手機或清除資料就會重來。

## 測試用網址
- 加 `?night`：強制夜晚；`?dusk`：傍晚；`?day`：白天。例：`index.html?night`
- 大門開過一次後，同一個分頁回來門會是開著的；想再看開門動畫，開新分頁。

## 換圖
- 地點道具和背景在 `img/gate`、`img/plaza`、`img/zone`、`img/ui`。換圖保持同檔名、差不多的比例就不用改程式。
- 長椅的 YUI 頭像：`img/ui/yui.jpg`；介紹文字和連結在 `data.js` 最上面的 `SITE`。

## 中英雙語
- 每頁右上角「中／EN」切換，玩家選過會記住；網址加 `?lang=en` 直接開英文版（例：貼到英文社群用 `index.html?lang=en`）。
- 介面文字已經翻好，在 `assets/common.js` 最上面的 `DICT`，想改英文措辭改那裡。
- 角色資料：任何文字欄位後面加 `_en` 就是英文版，沒寫就顯示中文。例：
  - `name_en`、`tagline_en`、`intro_en`、`bouquet_en`、`wishes_en`（陣列）
  - `openings` 每則的 `title_en`、`desc_en`
  - `whispers` 每句的 `text_en`；`gifts`、`trinket` 的 `name_en`、`text_en`；`letter` 的 `text_en`
  - 待上架的 `seed.clues_en`；`SERIES` 的 `name_en`、`desc_en`；`SITE` 的 `about_en`、連結的 `label_en`
- 屠鈞是完整雙語的範例，照他的寫法做。
