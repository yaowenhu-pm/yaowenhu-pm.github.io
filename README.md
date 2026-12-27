# 胡耀文的个人主页

[经历](https://yaowenhu.cn/) · [作品](https://yaowenhu.cn/work/) · [随想](https://yaowenhu.cn/thoughts/)

我在成都做面向一级市场投资人的 AI 投研工具。作品页收录实践手册、可以体验的项目和有时间标记的历史案例，随想页记录我对产品与创业的思考。

## 修改哪一页

| 页面 | 编辑入口 | 检查重点 |
|---|---|---|
| 经历 | [个人资料](js/data.js) 的 `hero`、`education`、`experiences` | 任职时间、职责与英文对应 |
| 作品 | 同一文件中的 `projects` 和 `englishContent` | 说明读者打开后能做什么，检查外链和案例时间 |
| 随想 | [公开原文](js/thoughts-data.js) | 复核公开范围、英文摘要和展开状态，见[同步与翻译](TRANSLATION.md) |

三个页面由原生 JavaScript 生成，无需安装依赖。保留旧版 `/#work`、`/#thoughts`、`/#elsewhere`、`/#note-…` 的跳转。

## 预览与验证

在仓库根目录使用 Node.js 18 或更新版本。

```bash
node build.js
node --test tests/*.test.mjs
find js -name '*.js' -print0 | xargs -0 -n1 node --check
git diff --check
python3 -m http.server 4173 --bind 127.0.0.1
```

打开 [本机首页](http://127.0.0.1:4173/)，分别直接访问和刷新三页。在桌面和 375px 手机视口检查导航、深浅色、中英文、旧链接、外部项目入口及控制台。首次翻译新增随想需要网络或已审阅的译文，具体见[翻译说明](TRANSLATION.md)。

## 保存与发布

- **网页编辑**　`?edit=1` 供本人使用。保存只写入 `js/data.js`。随后从最新版本核对中英文，运行构建并提交生成页面，让无脚本访问者也能读到新内容。
- **站点发布**　GitHub Pages 跟随 `main` 发布。发布后用三个独立网址复查。只更新随想时，检查经历和作品页保持不变。
- **服务端**　`workers/` 目录下的 Cloudflare Worker 单独发布。修改后先按[仓库约定](AGENTS.md)验证，再核对登录账号与来源域名白名单。确认发布目标和权限后，在仓库根目录使用 `npx wrangler deploy`。GitHub Pages 发布不会自动更新 Worker。

## 目录

| 路径 | 职责 |
|---|---|
| `index.html` | 文档骨架、防闪主题脚本、模块入口。`#app` 内是 `build.js` 生成的预渲染正文，不要手改 |
| `work/index.html`、`thoughts/index.html` | 根据首页文档骨架生成的独立页面，不要手改 |
| `build.js` | 预渲染脚本（零依赖 Node 18+），同步时自动补齐英文，再生成页面 |
| `scripts/thought-translations.mjs` | 增量翻译、原文指纹、英文完整性与链接/段落校验 |
| `js/pages.js` | 三页配置与共享渲染逻辑，以及旧链接迁移规则 |
| `js/data.js` | 个人资料与作品内容，并统一导出随想数据 |
| `js/thoughts-data.js` | 精选随想数据，由 `js/data.js` 统一导出。独立于个人资料编辑器，避免相互覆盖 |
| `js/components/` | 各区块渲染器（hero、education、experience、projects、elsewhere、footer、header、theme） |
| `js/editor.js` | 可视化编辑器（`?edit=1` 进入，GitHub OAuth 仅限本人） |
| `styles/` | `tokens.css`（设计变量 + 深浅色）→ base → layout → components → responsive |
| `assets/` | 站点公开使用的头像与二维码 |
| `workers/` | Cloudflare Worker：访问计数（Durable Objects）+ 编辑器登录 |
