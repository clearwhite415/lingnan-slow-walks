# 施工说明书 V3 — 主站改造：去公地 · 并入同行卡 · 手绘贴纸

主站正在从「夜色长卷」改造为「日式手帐 / 清新文艺」主页面。视觉层由主会话用 styles-journal.css 完成，**你不要写主视觉样式**，只做下面三件事的结构与逻辑。

## A. 去掉「數字公地」
- index.html：删除 <section class="commons"> 整段（feed-grid、上传表单、empty state 都要删）。
- app.js：移除 renderFeed / initUpload / loadUserPosts / saveUserPosts / LS_COMMONS 与 state.userPosts 的使用；
  **保留页脚的「我們不做什麼」拒绝清单**（refuseList、renderRefuse）。
- 页面任何位置都不应再出现公地文案与 lingnan_commons_v1 这个键。

## B. 把「同行卡」并进主页面
- 参考实现：/workspace/lingnan-main/app-ticket.js（功能完整、独立可跑）。把它的能力搬进主站。
- 触发：在路线卡（#routeHead 附近）加一个按钮「做一張卡」/「Make a route card」。
- 打开后是**全屏卡片层**（不跳页），票面内容来自**当前路线**：
  · 分站（集合点 → 中途点 → 落脚店）、集合时间、每站停留/步行分钟
  · 落脚店取 route.endShop；「行過去 vs 叫外賣」两行账（人数 × 人均 vs 人数 × 外賣合计）
  · 四个章：和誰 / 幾點出發 / 落腳 / 每人預算（沿用 app-ticket.js 的橡皮章写法）
- **必须把 app-ticket.js 里的 <filter id="rough"> / <filter id="rough-soft"> 两个 SVG defs 带进主页面 index.html**（主页面没有这个滤镜，章会没有毛边）。
- 撕票四种手势全部照搬：抓拉片拖 / 票面长按 0.26 秒拖 / 副券往下拉 / 慢拖松手不误还原。
- 链接分享：hash 编码「路线 id + 时段 + 人数 + 预算 + 落点」，对方打开看到同一张票；主页面自己也要能读 hash。
- 归档：localStorage 'lingnan_cards_v1'，显示最近 6 张，点击恢复该状态。
- 卡片层样式写在 index.html 的 <style> 里，或新建 styles-card.css 并自己加 <link>；**不要创建/修改 styles-journal.css**。

## C. 手绘贴纸
- index.html 内联一个 SVG 符号库（defs + symbol），至少 8 个手绘风图形：mountain / cat / star / arrow / coffee / train / leaf / sun。
  线条要不规则、带手抖感；**不要用图标字体、不要用 emoji**。
- 把它们当**贴纸**插进页面：章节标题旁、路线卡角落、胶片条首尾、票面（每处 1–2 个）。
- 贴纸样式：轻微旋转（-8°~8°）、半透明墨色（currentColor）、浅色纸片底 + 细边 + 轻微阴影；pointer-events:none。
- 贴纸不得遮挡文字或按钮。

## 硬约束
- 零第三方请求、不引库、原生 ES6、file:// 可开。
- 中文繁体港式；新文案进 data.js 的 ui（**只允许新增键**）。
- 卡片层可 ESC 关闭、焦点进入、:focus-visible 可见、prefers-reduced-motion 关闭撕票动画。
- 不用 emoji、不用渐变汤、不用 backdrop-filter、圆角 ≤ 8px。

## 自检
起 http.server，用 Playwright 截：首页（有时段/预算控件、有手绘贴纸、**没有数字公地**）/ 点心情后的路线页 / 点「做一張卡」的卡片层 / 撕开后的样子 / 新开链接看到同一张票 / 英文态 / 375px 移动端。
存 /workspace/lingnan-main/qa/main/；console 必须 0 error；关掉 server。

## 回报
不超过 300 字：A/B/C 各自做在哪些函数与选择器、QA 截图路径、console 是否干净、已知问题。