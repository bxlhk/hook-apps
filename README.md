# Hook Apps 文档站

CardTrace（卡迹）、ImgMark 和 目标存钱（JarNest） 的隐私政策、用户协议及技术支持文档集中维护在这里。Node.js 和 markdown-it 将 Markdown 构建成静态 HTML，由 Cloudflare Pages 托管。

## 目录

```text
hook-apps/
├── content/
│   ├── cardtrace/zh-hans/          # privacy、terms、support
│   ├── imgmark/zh-hans/            # privacy、support
│   └── goaljar/                    # zh-hans、en 各一份 privacy
├── templates/                      # 通用外壳、首页、文档页
├── public/                         # 样式、可选图标、404 页面
├── scripts/                        # 构建和本地预览
├── legacy/                         # 旧站的 _redirects 和 404 页面
├── dist/                           # 构建产物，已加入 .gitignore
├── apps.json                       # App 名称、默认语言和可选图标
├── locales.json                    # 语言名称、HTML lang 和界面文本
├── package.json
└── package-lock.json
```

## 安装、预览和构建

使用 Node.js 20.19 或更高版本以及 npm。

```sh
npm ci
npm run preview
```

打开 [本地首页](http://127.0.0.1:4173/)。预览命令会先生成 `dist/`，再启动本地静态服务器。保存 Markdown 后可在另一个终端执行 `npm run build` 并刷新浏览器。也可以用 `Ctrl+C` 停止预览后重新运行。需要更换端口时可执行 `PORT=4180 npm run preview`。

```sh
npm run build
```

每次成功构建都会替换整个 `dist/`。删除 Markdown 后，其页面和导航入口会在下次构建时移除。

## 维护文档

1. **新增 App**。在 `apps.json` 添加一项，键为小写 App 标识，属性为 `name` 和 `defaultLanguage`。首页显示 `name`。可通过 `localizedNames` 为各语言指定文档导航中的应用名称，未配置的语言沿用 `name`。文档标题和正文中的品牌名需在各语言的 Markdown 中维护。随后在 `content/<app>/<language>/` 放入已有的 Markdown。默认语言优先显示。该语言暂时没有文档时，首页使用实际存在的语言。
2. **新增语言**。在对应 App 下添加语言目录和该语言的 Markdown。已有界面语言为 `zh-hans`、`zh-hant` 和 `en`。新增其他语言时，在 `locales.json` 添加语言自称、BCP 47 格式的 `lang` 值及界面文本，可参照现有条目。
3. **新增或修改文档**。编辑相应的 `.md` 文件。第一行使用 `# 文档标题`，正文标题从 `##` 开始。生效日期、邮箱及外部链接同样写在 Markdown 中。构建会自动发现文档。增加自定义文档类型时，可在 `locales.json` 的 `documents` 中添加简短的导航名称，默认使用 Markdown 标题。语言切换仅指向同一 App、同一文档类型的已有译本。
4. **配置图标**。把图片放在 `public/assets/`，例如 `public/assets/icons/goaljar.png`，然后在 `apps.json` 的 目标存钱（JarNest） 条目中添加 `"icon": "/assets/icons/goaljar.png"`。省略该属性时，首页显示 App 名称。

公开路径为 `/<app>/<language>/<document>`。路径标识由小写英文字母、数字和连字符组成，以字母开头。常用文档名为 `privacy`（隐私政策）、`terms`（用户协议）和 `support`（技术支持）。例如 `content/goaljar/en/privacy.md` 生成 `dist/goaljar/en/privacy.html`，访问路径为 `/goaljar/en/privacy`。站内链接以 `/` 开头，省略域名及 `.html` 后缀。[Cloudflare Pages 路径匹配与 404](https://developers.cloudflare.com/pages/configuration/serving-pages/)

### 迁移内容核对

已逐篇对照旧站五份已发布 HTML。卡迹隐私政策第二节的 Markdown 在主动录入信息清单前写有「包括但不限于」，已发布 HTML 直接列出各项。迁移保留 Markdown 原句，发布前请确认该范围措辞。其余差异主要是段落、标题、列表及标点。构建页面保留生效日期、联系方式和现有链接。

## Cloudflare Pages 配置

两个项目使用同一个 GitHub 仓库，根目录均为仓库根目录。框架预设可选择 `None`。

| 配置 | 新站 | 旧站 |
| --- | --- | --- |
| 项目名 | `hook-apps` | `cardtrace-pages` |
| 域名 | `hook-apps.pages.dev`（计划） | `cardtrace-pages.pages.dev` |
| 生产分支 | `main` | `main` |
| 构建命令 | `npm run build` | 留空 |
| 构建输出目录 | `dist` | `legacy` |

新站如需显式选择 Node.js 版本，可将构建变量 `NODE_VERSION` 设为 `22`。[构建配置](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [构建环境版本](https://developers.cloudflare.com/pages/configuration/build-image/)

### 新旧 URL 对照

| 历史 URL | 新 URL |
| --- | --- |
| https://cardtrace-pages.pages.dev/privacy | https://hook-apps.pages.dev/cardtrace/zh-hans/privacy |
| https://cardtrace-pages.pages.dev/privacy.html | https://hook-apps.pages.dev/cardtrace/zh-hans/privacy |
| https://cardtrace-pages.pages.dev/terms | https://hook-apps.pages.dev/cardtrace/zh-hans/terms |
| https://cardtrace-pages.pages.dev/terms.html | https://hook-apps.pages.dev/cardtrace/zh-hans/terms |
| https://cardtrace-pages.pages.dev/support | https://hook-apps.pages.dev/cardtrace/zh-hans/support |
| https://cardtrace-pages.pages.dev/support.html | https://hook-apps.pages.dev/cardtrace/zh-hans/support |
| https://cardtrace-pages.pages.dev/imgmark-privacy | https://hook-apps.pages.dev/imgmark/zh-hans/privacy |
| https://cardtrace-pages.pages.dev/imgmark-privacy.html | https://hook-apps.pages.dev/imgmark/zh-hans/privacy |
| https://cardtrace-pages.pages.dev/imgmark-support | https://hook-apps.pages.dev/imgmark/zh-hans/support |
| https://cardtrace-pages.pages.dev/imgmark-support.html | https://hook-apps.pages.dev/imgmark/zh-hans/support |
| 无 | https://hook-apps.pages.dev/goaljar/zh-hans/privacy |
| 无 | https://hook-apps.pages.dev/goaljar/en/privacy |

### 上线顺序和测试

1. 在推送重构到 `main` 前，先暂停旧项目的生产分支自动部署，保留当前在用的线上版本。
2. 创建新项目并按上表配置。推送后先验证新站首页、七条无后缀文档路径、目标存钱（JarNest） 双向语言切换、CSS 及不存在的路径返回 HTTP 404。如果实际项目域名与计划不同，在 `legacy/_redirects` 一次替换全部目标域名，并同步更新本表。
3. 将旧项目的构建命令清空，输出目录指向 `legacy`，恢复生产分支部署并使用包含该配置的版本重新部署。旧站规则的每行格式为 `来源路径 完整目标 URL 状态码`。[Cloudflare Pages 重定向规则](https://developers.cloudflare.com/pages/configuration/redirects/)
4. 检查上表全部十条旧链接。先核对原请求返回 302 和正确的 `Location`，再跟随跳转，确认最终返回 200 并显示对应文档。

   ```sh
   curl -sS -D - -o /dev/null https://cardtrace-pages.pages.dev/privacy.html
   curl -fsSL -o /dev/null -w '%{http_code} %{url_effective}\n' https://cardtrace-pages.pages.dev/privacy.html
   ```

5. 确认迁移成功后，将 `legacy/_redirects` 每条规则末尾的 `302` 改为 `301`，重新部署旧项目并复测。

本地可验证无后缀访问、页面内容、站内链接、HTTP 404 及十条重定向的源路径和目标。旧域名实际返回的 HTTP 状态及 `Location` 以 Cloudflare 部署后的响应为准。
