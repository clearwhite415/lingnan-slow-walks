# 施工说明书 V4 — 主站扩容与改造

主站 = /workspace/lingnan-main（已上线）。本轮三件事：**改掉 04「一天」的交互**、**加 6 个栏目**、**章节编号重排**。

## 你只能改
- /workspace/lingnan-main/index.html
- /workspace/lingnan-main/app.js

**不要改**：data.js（我已加好 trails / shotSpots；除非要新增 ui 文案键）、styles*.css（我在并行改 styles-journal.css）。
新文案加进 data.js 的 ui（只允许新增键），并在 index.html 用 data-i18n 绑定。

## A. 04「一天」改成「一日四頁」（重点）
现在交互很奇怪：一个滚动钉住的长段，滚动时时间在变。用户不知道要滚很久，也没把握。
改成**翻页式**：四张「时刻页」叠成一叠，像翻手账。

结构（class 名不要改，我已按此写 CSS）：

    <section class="daypages" id="daypages">
      <div class="wrap">
        <div class="chapter reveal"> … 04 一日四頁 … </div>
        <div class="dp-stack" id="dpStack"></div>
        <div class="dp-nav">
          <button class="dp-btn" id="dpPrev">上一頁</button>
          <div class="dp-dots" id="dpDots"></div>
          <button class="dp-btn" id="dpNext">下一頁</button>
        </div>
      </div>
    </section>

每张卡 = data.js 的 D.times[i]（dawn / noon / dusk / night）：
- 照片：dawn→wet-market、noon→old-shop、dusk→hero-overpass、night→dessert-bowl
- 大字时间（at）、时段名（label）、该时段的一句说明（note）
- **该时刻还开着的店**：遍历 D.shops，用 shop.windows 判断 D.times[i].min 是否落在营业窗口内，列出开着的店（最多 5 家），关着的不要列
- 一条人流条（crowd 1-5）
- 一行小结：例如「22:30 · 6 間仲開住」

交互：
- 点「下一頁 / 上一頁」翻页；键盘 ← → 翻页；**触屏左右滑动**也能翻（横向位移 > 40px 才算，避免误触）
- 翻页时旧卡移出、新卡进来（用 .dp-card.is-current / .is-left / .is-right 三个 class，CSS transition 我写）
- 圆点指示当前页，可点击直达
- **不再滚动钉住**，整段高度 = 卡片高度 + 导航条
- 翻页后用 aria-live 播报当前时间

## B. 新增 6 个栏目（class 名照抄）
1. **05 街坊名錄**：section.ledger-book#shops
   - .shop-filters#shopFilters：类别（全部 / 咖啡 / 茶餐廳 / 糖水 / 麵包 / 車仔麵 / 涼茶 / 西式 / 甜品 / 抹茶）+ 人均上限
   - .shop-grid#shopGrid：每家一张名录卡（店名、类别、人均、营业时间、地址、1 条人文标签），共 24 家
   - 筛选要即时生效（点类别 / 人均即重绘）
2. **06 今晚仲開住**：section.open-now#opennow
   - 用当前选中的时段（D.times[state.slot]）算出该时刻开着的店
   - .on-note#onNote：例如「22:30 · 6 間仲開住」
   - .on-list#onList 里放 .on-card
3. **07 錢從哪來**：section.money#money
   - .mn-row#mnRows：把一次外卖的钱拆成条（餐價 / 平台抽成 / 配送 / 包裝 / 隱藏加價），用 D.shops.tsuiho.delivery
   - .mn-bar#mnBar：一条堆叠条，每段不同颜色 + 图例
   - .mn-note#mnNote：一句结论 + 引用 D.platformExplainer.rates 的真实抽成区间
   - 数字进入视口时 count-up 滚一次
4. **08 山徑檔案**：section.trails#trails，.tr-grid#trGrid，D.trails 三条，每张卡：照片、名称、长度、时间、难度、三个沿途点、一句 tip
5. **09 拍照點**：section.shots#shots，.sh-grid#shGrid，D.shotSpots 五条，每张卡：照片、名称、最佳时间、构图提示
6. **同行卡独立成章**：section.cardchapter#cardchapter
   - 放在路线区之后、「一日四頁」之前
   - 一个章节页眉 + 一段说明 + 「做一張卡」主按钮（点击仍打开现有 #cardLayer，不要重写卡片层）

## C. 章节编号重排
01 選心情（hero 不编号）/ 02 看風景導航 / 03 同行卡 / 04 一日四頁 / 05 街坊名錄 / 06 今晚仲開住 / 07 錢從哪來 / 08 山徑檔案 / 09 拍照點 / 10 這條路走了四十年。
章节页眉沿用现有 .chapter 结构（.mega 数字 + .chapter-title + .chapter-sub + .vmark）。

## D. 硬约束
- 零第三方请求、不引库、原生 ES6、file:// 可开；中文繁体港式。
- 不破坏：心情 / 时段 / 预算 / 地图 / 胶片条 / 同行卡（撕票·分享·归档·hash 链接格式·localStorage 键）/ 四十年 / 页脚拒绝清单。
- 无障碍：新章节可 Tab；翻页按钮有 aria-label；翻页后有 aria-live 播报。
- 不用 emoji、不用渐变汤、不用 backdrop-filter，圆角 ≤ 8px。

## 自检
起 http.server，Playwright 截：首页 / 同行卡入口章节 / 一日四頁（点下一頁看翻页动画）/ 街坊名錄（筛选后）/ 今晚仲開住 / 錢從哪來 / 山徑檔案 / 拍照點 / 英文态 / 375px 移动端。
存 /workspace/lingnan-main/qa/v4/；console 必须 0 error；375px 无横向滚动；关掉 server。

## 回报
不超过 300 字：A/B/C 各自实现位置、QA 截图路径、console 是否干净、已知问题。