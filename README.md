# 岭南慢行 · Lingnan Slow Walks

给岭南大学（香港·屯门）学生的**反套路找饭搭子与散步地图**。

不用评分、不接广告、不追位置。它只做一件事：**你选一个心情，它给你一条走得完、路上有东西看的路**，
顺便告诉你——这顿饭，走过去吃是 HK$32，叫外卖是 HK$65。

## 站点结构

| 章节 | 内容 |
|---|---|
| 01 選心情 | 六个心情按钮（30 块以内 / 看日落 / 避开人多的地方 / 一个人待着 / 下雨天 / 吃宵夜） |
| 02 看風景導航 | 手绘 SVG 地图 + 分站时间轴 + 数据条（时间/距离/安静度/人流/建议出发） |
| 03 同行卡 | 做一张可以撕开、发给一个具体的人的票：盖四个章、撕票、条码、分享链接、做过的卡归档 |
| 04 一日四頁 | 翻页式的屯门一天：每个钟数一个地点、该时刻还开着的店、人流 |
| 05 街坊名錄 | 24 家店，可按类别与人均筛选 |
| 06 今晚仲開住 | 按当前时段实时计算还开着的店 |
| 07 錢從哪來 | 一次外卖的钱拆成五段，附真实抽成区间 |
| 08 山徑檔案 | 麦理浩径 / 虎地郊游径 / 屯门径 |
| 09 拍照點 | 5 个拍摄点的最佳时间与构图提示 |
| 10 這條路走了四十年 | 1957 水塘 → 1980s 富泰邨 → 2000s 彩虹栏杆 → 2026 抽成 |

全站中英双语一键切换，无外部请求、无追踪、无第三方脚本。

## 技术

- 纯静态：**零依赖、零构建**。HTML + CSS + 原生 ES6。
- 字体只用系统栈（Noto Serif SC / Songti SC / Georgia / system-ui），不外链任何字体。
- 照片全部本地托管，共 19 张，**零外链**：仓库内 `assets-svg/` 是 19 个内嵌 base64 的 SVG（浏览器直接当图片渲染），`assets/` 是同一批照片的原始 JPG 作回退；页面优先用 SVG，取不到时自动回退 JPG。
- 数据集中在 `data.js`（`window.LINGNAN`）：地点 POI、路线、店铺、时段、落脚点、山径、拍照点。
- 样式分四层：`styles.css`（基础）→ `styles-v3*.css`（夜色版交互层）→ `styles-journal.css`（手帐风覆盖层）→ `styles-card.css`（同行卡层）。

## 本地运行

```bash
python3 -m http.server 8080
# 打开 http://localhost:8080
```

直接双击 `index.html` 也能打开（不需要服务器）。

## 发布到 GitHub Pages

### 方式 A：有 gh CLI（推荐）

```bash
gh auth login
./publish.sh 你的用户名 lingnan-slow-walks
```

### 方式 B：只有令牌

```bash
GITHUB_TOKEN=ghp_xxxxxxxxxxxx ./publish.sh 你的用户名 lingnan-slow-walks
```

脚本会：创建公开仓库 → 通过 Git Data API 一次性上传全部文件 → 开启 Pages（main 分支 / 根目录）→ 打印访问地址。
访问地址形如 `https://你的用户名.github.io/lingnan-slow-walks/`。

### 方式 C：手动

```bash
git init && git add -A && git commit -m init
git remote add origin https://github.com/你的用户名/lingnan-slow-walks.git
git push -u origin main
# 然后在仓库 Settings → Pages → Source 选 main 分支 / 根目录
```

### 令牌需要什么权限

- classic PAT：勾 `repo` 与 `pages`
- fine-grained：给这个仓库 `Contents: Read and write` + `Pages: Read and write`

推送完成后**请立刻到 GitHub → Settings → Developer settings → Personal access tokens 撤销该令牌**。

## 本仓库的 GitHub Pages 发布

仓库：`clearwhite415/lingnan-slow-walks`（公开，main 分支）。仓库内已经放齐站点全部文件：
`index.html`、`app.js`、`data.js`、5 个 CSS、`README.md`、`.nojekyll`、`assets-svg/`（19 张照片）、
`assets/`（19 张原始 JPG）、`docs/`、以及部署工作流 `.github/workflows/pages.yml`。

开启 Pages 有两种走法，任选其一：

**走法 1：分支发布（不需要任何 CI）**

1. 仓库 → **Settings → Pages**
2. **Source** 选 **Deploy from a branch**，Branch 选 `main`，Folder 选 `/ (root)`
3. 保存后等 1–2 分钟，访问 `https://clearwhite415.github.io/lingnan-slow-walks/`

**走法 2：GitHub Actions（需给 GitHub App「Workflows: 读写」权限）**

工作流会从线上源站拉取 19 张原始 JPG 提交进仓库、开启 Pages（build_type=workflow）并部署。
权限未开通时，推送 `.github/workflows/*` 会被 GitHub 拒绝（403 Resource not accessible by integration）。

## 数据来源与声明

请在转发这个站时一并说明：

- **店名与地址**：来自公开资料（OpenRice、feehk、媒体报导等），整理自 24 家屯门店家与食肆，包括 Kaleido Coffee、翠河茶餐廳、新興麵家、噹噦冰室、高富甜品小食、永年士多、地茂館等。**营业时间与人均消费为整理与估算**，界面内已标注「待核实」。
- **地点史实**：藍地灌溉水塘（1957 年落成、面积 17,000 平方米、港督葛量洪揭幕）、麥理浩徑第十段入口、200 米彩虹栏杆（可俯瞰屯门、青山与深圳湾大桥）、虎地郊游径（长 4 公里、约 2 小时）、屯门公路行人天桥日落位等。
- **平台抽成区间**：Keeta 送餐 27–30%、Foodpanda 送餐 25–28% / 自取 20–25%、OpenRice 自取约 8%（据 2026-09 公开报道）。页面上的 18% 是演示口径。
- **价格与算账**：所有金额为**演示估算**，用于说明「同一碗面，走过去 32，叫外卖 65」的差额结构，不代表任何店家实际定价。
- **照片**：全部为 AI 生成的胶片感图像，用于演示版式与气质，**不是真实拍摄**；公地示例内容已标注「示例」。
- 站内上传的照片与留言只存在访客自己的浏览器（localStorage），不上传任何服务器。

## 目录

```
index.html          页面结构
app.js              全部交互逻辑
data.js             数据层（地点/路线/店铺/时段/山径/拍照点）
styles.css          基础样式
styles-v3*.css      交互层（地图/胶片条/模拟器/时代条）
styles-journal.css  手帐风覆盖层（纸/胶带/贴纸/对比度）
styles-card.css     同行卡层
assets/             19 张原始 JPG（回退用）
assets-svg/         19 个内嵌 base64 的 SVG（站点实际使用）
docs/               施工说明书
publish.py/.sh      一键发布到 GitHub Pages
```

## 许可

代码与图片可自由用于学习与非商业用途。店家资料属公开信息整理，商标与店名归各店家所有。