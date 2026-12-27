# 随想发布与翻译

[返回主页维护指南](README.md) · [查看线上随想](https://yaowenhu.cn/thoughts/)

## 先确定公开范围

只同步已经检查过、可公开的文字。新增和修改过的随想都要重新筛选。读取来源失败时停止发布，不能拿旧快照冒充本轮更新。

## 从原文生成页面

- “随想”每条仅有 `id`、原始发表日期 `date`、阅读标题 `title`、原文 `content`。按日期倒序，默认展开最新一篇，其余点击展开。全部正文也会预渲染，单条可用 `#note-…` 定位。展示时去掉段落间空行，保留正常换行及文字中的空格，源数据仍保留原文。
- 英文页翻译每篇的标题、折叠摘要和完整正文。点击语言按钮时保留展开状态，切回中文仍显示原文。译文随预渲染 HTML 一起缓存，读者无需翻译插件，也不需要向翻译服务发请求。
- 每次朋友圈同步应用筛选结果后、发布前，都必须运行 `node build.js`。构建从已有 `thoughts/index.html` 读取英文缓存，只翻译新增/原文修改的条目，重新生成摘要。删除条目不会保留旧译文。中文源数据仍只有四个公开字段，纯内容同步仍只提交原来的两个文件。
- 自动翻译使用 [MyMemory 的 HTTPS Get 接口](https://mymemory.translated.net/doc/spec.php)，只发送已经筛选可公开的标题和正文，按 UTF-8 字节上限拆段，保留原链接和段落。无需密钥或依赖。匿名接口目前限 [每日 5,000 字符](https://mymemory.translated.net/doc/usagelimits.php)。已有缓存的普通构建不访问服务。网络错误、额度用尽、中文残留、缺段或链接改变时，构建报错，任何页面都不写入，不得继续发布。
- 需要核对或改进译文时，可提供本机 JSON：`node build.js --translations=/absolute/path/reviewed.json`。结构为 `{ "note-…": { "sourceHash": "…", "title": "English title", "content": "Full English text" } }`。指纹由 `scripts/thought-translations.mjs` 的 `sourceHash(note)` 生成。构建仍执行完整校验，并把结果写回随想 HTML。JSON、私有资料和运行日志不要提交。

## 发布前验证

单独同步随想时，预期变更只有 `js/thoughts-data.js` 和 `thoughts/index.html`。其他文件若有变化，先确认是否同时修改了公共组件。

运行 `node --test tests/*.test.mjs`，再核对 `/thoughts/?lang=en`。展开一条随想，切换语言，检查标题、摘要、正文和展开位置。删除后重新构建，旧译文也应消失。不要提交同步日志、访问凭据、翻译输入文件或私人来源标识。
