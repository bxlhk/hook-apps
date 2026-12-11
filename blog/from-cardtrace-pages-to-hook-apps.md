# 从一条技术支持链接开始：我怎样把三个 App 的文档迁到 Cloudflare Pages 新站

2026 年 12 月 12 日

这次重构最初只是想给两个文件改名。GoalJar 多了中英文两份隐私政策，我给文件名加上了 `goaljar-` 前缀。文件列表一下子清楚了，但如果照旧发布，用户打开 GoalJar 的隐私政策，地址栏里看到的仍然是 `cardtrace-pages.pages.dev`。

当初这个站确实只服务于卡迹（CardTrace）。一条 `/support` 就能表达“卡迹技术支持”。后来有了 ImgMark，我开始在文件名前面写 `imgmark-`。等到第三个 App 又带来了语言维度，我决定重新安排目录和网址。迁移有一个前提：已经安装的旧版 App 点开“技术支持”，用户仍然得看到正确的页面。

## 先盘点用户手里的地址

我最早想到的是旧站的五份 HTML。真正列测试清单时才发现，一份文档有两种入口：我平时分享的是无后缀地址，旧页面导航里写的却是带 `.html` 的链接。于是，五份旧文档对应十个需要兼容的地址。

| 旧站路径（每行还包含带 `.html` 的版本） | 新站路径 |
| --- | --- |
| `/privacy` | `/cardtrace/zh-hans/privacy` |
| `/terms` | `/cardtrace/zh-hans/terms` |
| `/support` | `/cardtrace/zh-hans/support` |
| `/imgmark-privacy` | `/imgmark/zh-hans/privacy` |
| `/imgmark-support` | `/imgmark/zh-hans/support` |

GoalJar 在这次迁移中首次发布，两份隐私政策直接使用 `/goaljar/zh-hans/privacy` 和 `/goaljar/en/privacy`。这样，旧站兼容测试覆盖五份文档，新站发布验收覆盖全部七份。

## 让目录直接说明文档属于谁

新仓库取名 `hook-apps`。我把 App、语言、文档类型依次写进路径，Markdown 文件和公开网址就有了直观的对应关系。以 GoalJar 英文隐私政策为例：

```text
content/goaljar/en/privacy.md        编辑这里
           ↓ npm run build
dist/goaljar/en/privacy.html         Cloudflare Pages 发布这个文件
           ↓
https://hook-apps.pages.dev/goaljar/en/privacy
```

我用 Node.js 和 markdown-it 扫描文档目录，生成首页、文档页和导航。`apps.json` 管理 App 名称及默认语言，`locales.json` 管理界面文案。新增译本时，把 Markdown 放进对应的语言目录，构建器就能为同一篇文档生成语言切换入口。本地运行 `npm ci` 和 `npm run preview`，就可以按上线后的路径检查页面。

改名还有个小插曲：本地文件夹改成 `hook-apps` 后，Codex 里的五个历史对话仍归在旧项目下。我先添加新目录，在侧边栏手动迁移当前对话并确认目录访问，再迁移其余四个。以后再给项目改名，我会分别核对本地目录、Git 的 `origin`、开发工具里的项目和对外域名；它们各自保存自己的关联。

## 最值得花时间的一步，是对照用户真正读过的原文

旧仓库同时有 Markdown 和手写 HTML。我原以为把 Markdown 转成网页就能还原旧站。第一次线上对比时，卡迹隐私政策里多出了六个字：**“包括但不限于”**。仓库的 Markdown 有这句话，已发布的 HTML 在同一处直接列举信息类型。即使后面的清单完全一样，这六个字也会改变读者对清单范围的理解。

于是我用**旧站已经发布的正文**作为这次迁移的基准，逐篇恢复措辞。验收时只取新旧页面的正文区域，按顺序比较标题、段落、列表项和表格单元格，归一化 HTML 排版产生的空白，同时保留标点。邮箱链接和 Apple 隐私政策外链另外比较目标地址。最终，五对线上正文全部一致。

页头则有意做了调整。每个文档页从“App 文档 / 当前 App”开始，下面依次是标题、日期、同一 App 的文档导航和正文。技术支持统一使用“更新日期”，协议保留已有的“生效日期”和“更新日期”。这次重新部署没有改变这些日期。把正文与页头分开验收后，既能恢复旧站的阅读层次，也能明确哪些文字确实发生了变化。

## 用同一个仓库部署两个站点

我先暂停旧项目的生产分支自动部署，让已上线的旧页面继续提供服务。这样，新站可以独立构建，两个版本也能同时打开做对照。等新站的七个文档页面全部通过检查，再切换旧站。

| Cloudflare Pages 配置 | 新项目 `hook-apps` | 旧项目 `cardtrace-pages` |
| --- | --- | --- |
| 生产分支 | `main` | `main` |
| 构建命令 | `npm run build` | 留空 |
| 输出目录 | `dist` | `legacy` |
| 发布内容 | 首页、文档、样式 | `_redirects`、404 页面 |

创建新项目时，我一度走进了 Workers 的配置页面。看到默认部署命令 `npx wrangler deploy` 才发现走错了。回到 Pages 的 **Import an existing Git repository** 入口后，就能选择仓库并填写输出目录 `dist`。新站构建环境里设置的 `NODE_VERSION=22` 用来运行生成脚本，读者打开页面时只需浏览器。[Cloudflare Pages Git 部署指南](https://developers.cloudflare.com/pages/get-started/git-integration/)

## 最后才让旧链接跳转

旧站的构建命令可以留空，因为 `legacy/` 里已经有可直接发布的文件。下面是 `legacy/_redirects` 中卡迹技术支持的两条规则：

```text
/support      https://hook-apps.pages.dev/cardtrace/zh-hans/support 302
/support.html https://hook-apps.pages.dev/cardtrace/zh-hans/support 302
```

用户点击旧链接时，请求先到 `cardtrace-pages.pages.dev`。旧站返回 HTTP 302，并把完整的新地址写入 `Location` 响应头。浏览器随后向 `hook-apps.pages.dev` 请求页面。两个域名可以不同，规则要放在接收第一次请求的旧站。[Cloudflare Pages 重定向规则](https://developers.cloudflare.com/pages/configuration/redirects/)

这里还有个容易漏掉的动作：在控制台点 **Save** 只是保存构建配置，线上仍在提供上一次部署的内容。由于旧项目已暂停自动部署，我为它创建了一个指向 `main` 的 **Deploy Hook**，在本地执行一次控制台给出的 POST 命令。部署记录显示，旧项目使用提交 `221edb4` 完成了生产部署。Hook 地址能触发部署，应当作为密钥保存。[Cloudflare Deploy Hooks 文档](https://developers.cloudflare.com/pages/configuration/deploy-hooks/)

## 我怎样确认迁移真的完成了

控制台出现绿色勾号后，我又从用户会点击的旧地址发起请求。复查某一条链接时，可以直接运行：

```sh
# 检查第一跳的状态码和 Location
curl -sS -D - -o /dev/null https://cardtrace-pages.pages.dev/support

# 跟随跳转，打印最终状态码和地址
curl -sSL -o /dev/null -w '%{http_code} %{url_effective}\n' \
  https://cardtrace-pages.pages.dev/support
```

第一条应看到 `302` 和指向新站卡迹技术支持的 `Location`。第二条应输出：

```text
200 https://hook-apps.pages.dev/cardtrace/zh-hans/support
```

这次对十个历史入口逐一实测，每个都经过一次 302，最终在对应 App 的正确页面返回 200。**先比正文，再切旧站**这个顺序很重要：一旦跳转生效，直接访问新旧域名，看到的就已经是同一份新站内容了。

迁移完成后，我保留了旧项目和 302 规则，旧项目的自动部署也继续暂停。302 本身没有到期时间。以后只改正文，更新新站即可；如果目标网址变化，才需要调整旧站规则并重新部署。下次再做类似迁移，我会先准备两份材料：一份是用户手里可能还保存着的链接清单，另一份是切换前实际在线的页面快照。这两份材料，分别回答了“还能不能找到”和“找到的还是不是原来的内容”。
