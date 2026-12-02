# yaowenhu-pm.github.io

胡耀文（Yaowen Hu）的[个人主页](https://yaowenhu.cn/)。我在电子科技大学读行政管理，做 AI 产品，目前专注一级市场投研工具。

零框架、零依赖的静态站，原生 ES Module 直接跑在 GitHub Pages 上。`build.js` 为三个独立网址生成各自的 HTML，搜索引擎和不执行 JS 的抓取工具也能直接读到正文。设计采用 760px 窄版心、黑白基调和文字优先的布局。

## 页面结构

三个页面共享导航和页脚，导航标明当前页面，手机端同样可用：

| 网址 | 内容 |
|---|---|
| `/` | 自我介绍、头像与联系方式、教育经历、工作经历 |
| `/work/` | 作品、在别处找我 |
| `/thoughts/` | 随想 |

原来的 `/#work`、`/#thoughts`、`/#elsewhere`、`/#note-…` 会转到对应新页面，保留单篇定位。经历首页保留原有的个人简介、头像、邮件/微信联系方式和教育经历，置于工作经历之前。

## 目录

| 路径 | 职责 |
|---|---|
| `index.html` | 文档骨架、防闪主题脚本、模块入口；`#app` 内是 `build.js` 生成的预渲染正文，不要手改 |
| `work/index.html`、`thoughts/index.html` | 根据首页文档骨架生成的独立页面，不要手改 |
| `build.js` | 预渲染脚本（零依赖 Node 18+），同步时自动补齐英文，再生成页面 |
| `scripts/thought-translations.mjs` | 增量翻译、原文指纹、英文完整性与链接/段落校验 |
| `js/pages.js` | 三页配置与共享渲染逻辑，以及旧链接迁移规则 |
| `js/data.js` | 个人资料与作品内容，并统一导出随想数据 |
| `js/thoughts-data.js` | 精选随想数据，由 `js/data.js` 统一导出；独立于个人资料编辑器，避免相互覆盖 |
| `js/components/` | 各区块渲染器（hero、education、experience、projects、elsewhere、footer、header、theme） |
| `js/editor.js` | 可视化编辑器（`?edit=1` 进入，GitHub OAuth 仅限本人） |
| `styles/` | `tokens.css`（设计变量 + 深浅色）→ base → layout → components → responsive |
| `assets/` | 头像、公众号二维码、简历 PDF（与投递版保持一致） |
| `workers/` | Cloudflare Worker：访问计数（Durable Objects）+ 编辑器登录 |

## 本地开发

```bash
python3 -m http.server 4173
```

改过 `js/data.js` 或 `js/components/` 后，必须重新预渲染再提交：

```bash
node build.js
```

提交前检查（详见 AGENTS.md）：

```bash
find js -name '*.js' -print0 | xargs -0 -n1 node --check
git diff --check
```

并在桌面与 375px 视口下人工核对布局、深浅色切换和控制台。

## 部署

- **站点**：推到 `main` 后 GitHub Pages 自动发布。
- **Worker**：改动 `workers/` 后需手动 `npx wrangler deploy`。注意 worker 内有 Origin 白名单与 GitHub 登录白名单，域名或用户名变更时必须同步修改。

## 特性

- 深浅色模式：默认跟随系统，导航栏按钮手动覆盖并记忆（localStorage）。
- 三个独立页面支持直接打开、刷新、浏览器前进后退；CSS、JS 和本地二维码均使用站点根路径。
- 编辑模式保留在当前页面重新渲染的能力，进入方式为各页的 `?edit=1`。
- 随想页普通访问直接使用预渲染正文，JS 只绑定交互，避免缓存中的旧数据覆盖新页面。经历、作品页保留从数据渲染的能力，兼容现有网页编辑器的资料更新。构建为 JS 依赖生成内容版本映射，并按 `styles/main.css` 的顺序直接引用带版本的样式文件；资源更新不依赖强制刷新。

## 更新约定

- 个人资料改动在 `js/data.js`，随想在 `js/thoughts-data.js`，样式改动遵循 `tokens.css` 的变量体系。
- “随想”每条仅有 `id`、原始发表日期 `date`、阅读标题 `title`、原文 `content`。按日期倒序，默认展开最新一篇，其余点击展开；全部正文也会预渲染，单条可用 `#note-…` 定位。展示时去掉段落间空行，保留正常换行及文字中的空格，源数据仍保留原文。
- 英文页翻译每篇的标题、折叠摘要和完整正文；点击语言按钮时保留展开状态，切回中文仍显示原文。译文随预渲染 HTML 一起缓存，读者无需翻译插件，也不需要向翻译服务发请求。
- 每次朋友圈同步应用筛选结果后、发布前，都必须运行 `node build.js`。构建从已有 `thoughts/index.html` 读取英文缓存，只翻译新增/原文修改的条目，重新生成摘要；删除条目不会保留旧译文。中文源数据仍只有四个公开字段，纯内容同步仍只提交原来的两个文件。
- 自动翻译使用 [MyMemory 的 HTTPS Get 接口](https://mymemory.translated.net/doc/spec.php)，只发送已经筛选可公开的标题和正文，按 UTF-8 字节上限拆段，保留原链接和段落。无需密钥或依赖；匿名接口目前限 [每日 5,000 字符](https://mymemory.translated.net/doc/usagelimits.php)。已有缓存的普通构建不访问服务。网络错误、额度用尽、中文残留、缺段或链接改变时，构建报错，任何页面都不写入，不得继续发布。
- 需要核对或改进译文时，可提供本机 JSON：`node build.js --translations=/absolute/path/reviewed.json`。结构为 `{ "note-…": { "sourceHash": "…", "title": "English title", "content": "Full English text" } }`；指纹由 `scripts/thought-translations.mjs` 的 `sourceHash(note)` 生成。构建仍执行完整校验，并把结果写回随想 HTML；JSON、私有资料和运行日志不要提交。
- 同步程序和源资料留在本机私有目录。这里只接收经过筛选的公开文字，不保存账号标识、数据库、朋友圈原始记录、互动、图片或同步日志。新增与正文修订都需重新筛选；读取失败不能发布旧快照。
- 新随想发布需同时提交 `js/thoughts-data.js` 与 `node build.js` 生成的 `thoughts/index.html`。仅更新随想时，首页和作品页的生成结果不变。内置 `node --test tests/*.test.mjs` 检查文本转义、公开字段、三页隔离、旧链接、预渲染、增量翻译、缓存失效、失败时保留旧页面以及中英切换；不需要安装依赖。
- 内容或组件改完必须跑 `node build.js`，使浏览器和爬虫读到更新后的正文与资源版本。资源版本不包含随想数据，纯随想同步仍只改随想数据文件与该页预渲染区块。
- 简历 PDF 与实际投递版本保持一致。
- 每次更新后检查本 README 是否需要同步。
