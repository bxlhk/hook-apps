import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';

const root = fileURLToPath(new URL('../', import.meta.url));
const contentRoot = join(root, 'content');
const publicRoot = join(root, 'public');
const dist = join(root, 'dist');
const slugPattern = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const markdown = new MarkdownIt();
const escape = markdown.utils.escapeHtml;

markdown.renderer.rules.table_open = (_tokens, _index, _options, { tableLabel }) =>
  `<div class="table-scroll" tabindex="0" role="region" aria-label="${escape(tableLabel)}"><table>\n`;
markdown.renderer.rules.table_close = () => '</table></div>\n';

function fill(template, values) {
  return template.replace(/{{(\w+)}}/g, (_match, key) => {
    if (!Object.hasOwn(values, key)) throw new Error(`模板缺少变量 {{${key}}}`);
    return values[key];
  });
}

async function read(relativePath) {
  try {
    return await readFile(join(root, relativePath), 'utf8');
  } catch (error) {
    throw new Error(`${relativePath}：${error.message}`, { cause: error });
  }
}

async function readJson(path) {
  try {
    return JSON.parse(await read(path));
  } catch (error) {
    throw new Error(`${path}：${error.message}`, { cause: error });
  }
}

async function entries(path) {
  return (await readdir(path, { withFileTypes: true }))
    .filter((entry) => !entry.name.startsWith('.'))
    .sort((a, b) => a.name.localeCompare(b.name, 'en'));
}

async function collectDocuments(apps, locales) {
  for (const directory of (await entries(contentRoot)).filter((entry) => entry.isDirectory())) {
    if (!Object.hasOwn(apps, directory.name)) {
      throw new Error(`content/${directory.name}：请先在 apps.json 配置此 App`);
    }
  }

  const result = [];
  for (const [id, app] of Object.entries(apps)) {
    const label = `apps.json (${id})`;
    if (!slugPattern.test(id) || !app || typeof app.name !== 'string' || !app.name.trim()) {
      throw new Error(`${label}：需要合法的 App 标识和非空 name`);
    }
    if (!Object.hasOwn(locales, app.defaultLanguage)) {
      throw new Error(`${label}：defaultLanguage 必须在 locales.json 中配置`);
    }
    if (app.icon !== undefined) {
      const iconPattern = /^\/assets\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(?:png|jpe?g|webp|svg|avif|ico)$/i;
      if (typeof app.icon !== 'string' || !iconPattern.test(app.icon)) {
        throw new Error(`${label}：icon 必须是 /assets/ 下的本地图片路径`);
      }
      const icon = await stat(join(publicRoot, app.icon.slice(1))).catch((error) => {
        if (error.code !== 'ENOENT') throw error;
      });
      if (!icon?.isFile()) throw new Error(`${label}：找不到图标 public${app.icon}`);
    }

    const appPath = join(contentRoot, id);
    const languages = await entries(appPath).catch((error) => {
      if (error.code === 'ENOENT') return [];
      throw error;
    });
    const documents = [];
    for (const entry of languages.filter((item) => item.isDirectory())) {
      const language = entry.name;
      const files = (await entries(join(appPath, language)))
        .filter((file) => file.isFile() && file.name.endsWith('.md'));
      if (files.length === 0) continue;
      if (!slugPattern.test(language) || !Object.hasOwn(locales, language)) {
        throw new Error(`content/${id}/${language}：请在 locales.json 配置此语言`);
      }
      const locale = locales[language];
      for (const file of files) {
        const type = file.name.slice(0, -3);
        const route = `/${id}/${language}/${type}`;
        const source = relative(root, join(appPath, language, file.name));
        if (!slugPattern.test(type)) throw new Error(`${source}：文档文件名必须是小写标识`);
        const environment = { tableLabel: locale.table };
        const tokens = markdown.parse(await read(source), environment);
        if (tokens[0]?.tag !== 'h1' || !tokens[1]?.content.trim()) {
          throw new Error(`${source}：文档必须以一个非空的一级标题开头`);
        }
        const heading = tokens[1].children.map(({ type, content, children }) =>
          type === 'image' ? markdown.renderer.renderInlineAsText(children) : content
        ).join('');
        const body = tokens.slice(3);
        let metadata = '';
        if (body[0]?.type === 'paragraph_open') {
          const lines = body[1].content.split('\n');
          if (lines.every((line) => locale.metadataLabels.some((label) => line.startsWith(label)))) {
            metadata = `<div class="meta">${lines.map((line) => `<p>${escape(line)}</p>`).join('')}</div>`;
            body.splice(0, 3);
          }
        }
        const html = markdown.renderer.render(body, markdown.options, environment);
        documents.push({ type, route, language, heading, metadata, html });
      }
    }
    const documentOrder = Object.keys(locales[app.defaultLanguage].documents);
    const rank = (type) => {
      const index = documentOrder.indexOf(type);
      return index === -1 ? documentOrder.length : index;
    };
    documents.sort((a, b) =>
      Number(b.language === app.defaultLanguage) - Number(a.language === app.defaultLanguage)
      || rank(a.type) - rank(b.type)
    );
    if (documents.length) result.push({ ...app, id, documents });
  }
  return result;
}

function buildPages(apps, locales, layout, index, document) {
  function documentLink(doc, current = false, showLanguage = false) {
    const locale = locales[doc.language];
    const label = Object.hasOwn(locale.documents, doc.type) ? locale.documents[doc.type] : doc.heading;
    const language = showLanguage ? ` <span class="link-language">· ${escape(locale.name)}</span>` : '';
    return `<a href="${doc.route}" lang="${escape(locale.lang)}"${current ? ' aria-current="page"' : ''}>${escape(label)}${language}</a>`;
  }

  function renderNavigation(label, links, className) {
    return `<nav class="${className}" aria-label="${escape(label)}"><ul>
${links.map((link) => `<li>${link}</li>`).join('\n')}
</ul></nav>`;
  }

  const home = locales['zh-hans'];
  const cards = apps.map((app) => {
    const groups = [...new Set(app.documents.map((doc) => doc.language))].map((language) => {
      const locale = locales[language];
      const links = app.documents.filter((doc) => doc.language === language)
        .map((doc) => `<li>${documentLink(doc)}</li>`).join('\n');
      return `<div class="language-group" lang="${escape(locale.lang)}">
  <h3>${escape(locale.name)}</h3>
  <ul>${links}</ul>
</div>`;
    }).join('\n');
    const icon = app.icon ? `<img src="${escape(app.icon)}" alt="" width="40" height="40">` : '';
    return `<section class="app-card" id="${app.id}" aria-labelledby="${app.id}-name">
  <h2 id="${app.id}-name">${icon}${escape(app.name)}</h2>
  ${groups}
</section>`;
  }).join('\n');

  const pages = new Map([
    ['index.html', fill(layout, {
      lang: escape(home.lang),
      title: escape(home.home),
      stylesheet: 'document',
      body: fill(index, { title: escape(home.home), apps: cards }),
    })],
  ]);
  for (const app of apps) {
    const types = [...new Set(app.documents.map((doc) => doc.type))];
    for (const doc of app.documents) {
      const locale = locales[doc.language];
      const navigationLinks = types.map((type) => {
        const matches = app.documents.filter((item) => item.type === type);
        const target = matches.find((item) => item.language === doc.language) ?? matches[0];
        return documentLink(target, target === doc, target.language !== doc.language);
      });
      const translations = app.documents.filter((item) => item.type === doc.type);
      const languageLinks = translations.map((item) => {
        const { name, lang } = locales[item.language];
        return `<a href="${item.route}" lang="${escape(lang)}" hreflang="${escape(lang)}"${item === doc ? ' aria-current="page"' : ''}>${escape(name)}</a>`;
      });
      const navigation = renderNavigation(locale.navigation, navigationLinks, 'document-nav');
      const body = fill(document, {
        metadata: doc.metadata,
        home: escape(locale.home),
        appId: app.id,
        appName: escape(app.localizedNames?.[doc.language] ?? app.name),
        heading: escape(doc.heading),
        navigation,
        languages: languageLinks.length > 1 ? renderNavigation(locale.languages, languageLinks, 'language-nav') : '',
        content: doc.html,
      });
      pages.set(`${doc.route.slice(1)}.html`, fill(layout, {
        lang: escape(locale.lang),
        title: escape(doc.heading),
        stylesheet: app.classic ? 'classic' : 'document',
        body,
      }));
    }
  }
  return pages;
}

async function build() {
  const [appConfig, locales, layout, index, document] = await Promise.all([
    readJson('apps.json'),
    readJson('locales.json'),
    read('templates/layout.html'),
    read('templates/index.html'),
    read('templates/document.html'),
  ]);
  const apps = await collectDocuments(appConfig, locales);
  const pages = buildPages(apps, locales, layout, index, document);
  const staging = await mkdtemp(join(root, '.dist-build-'));
  try {
    await cp(publicRoot, staging, {
      recursive: true,
      filter: (path) => !relative(publicRoot, path).split('/').some((part) => part.startsWith('.')),
    });
    for (const [path, html] of pages) {
      const target = join(staging, path);
      await mkdir(dirname(target), { recursive: true });
      await writeFile(target, html);
    }
    await rm(dist, { recursive: true, force: true });
    await rename(staging, dist);
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
  console.log(`已生成首页、${pages.size - 1} 份文档和 404 页面，包含 ${apps.length} 个 App。输出目录：dist/`);
  for (const path of pages.keys()) {
    if (path !== 'index.html') console.log(`  /${path.slice(0, -5)}`);
  }
}

try {
  await build();
} catch (error) {
  console.error(`构建失败：${error.message}`);
  process.exitCode = 1;
}
