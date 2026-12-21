import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';

// Independent rendered verification: parse the author's archived HTML in the
// browser. Do not import the publication converter or its text projection.
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.LEGAL_QA_PLAYWRIGHT_PATH || 'playwright');
const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
const IMPORT = path.join(ROOT, 'content/legal-insights-20261221');
const OUT = path.join(ROOT, 'temp/legal-insights-20261221-qa');
const ORIGIN = 'https://stt-003.vercel.app';
const PUBLISHER = 'STT Governance｜策略智庫智慧治理';
const SELECTED_SOURCE_ARCHIVE = { filename: 'STT_36_new_layout (1)(1).zip', sha256: '787c6f731ba787e4d72ab0bedbc251f490f9d2beccdb096dbe9d75744ad22f4e' };
const VIEWPORTS = [{ width: 1440, height: 1000 }, { width: 768, height: 1024 }, { width: 390, height: 844 }];
const REPRESENTATIVES = new Set([1, 13, 25, 36]);
const sha256 = value => createHash('sha256').update(value).digest('hex');
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const manifest = readJson(path.join(IMPORT, 'manifest.json'));
const articles = manifest.articles;
const rewriteMap = new Map(readJson(path.join(ROOT, 'vercel.json')).rewrites
  .filter(item => !item.source.includes(':')).map(item => [item.source, item.destination]));
fs.mkdirSync(OUT, { recursive: true });
const report = {
  startedAt: new Date().toISOString(),
  commit: process.env.GITHUB_SHA || execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim(),
  scope: 'The 36 supplied legal articles, supplied original images and poster, their source links and legal-column listing. No form submissions or unrelated site-wide QA claim.',
  mode: 'Built candidate served locally with the existing Vercel article and SEO rewrites.',
  manifestSha256: sha256(fs.readFileSync(path.join(IMPORT, 'manifest.json'))),
  selectedSourceArchive: manifest.sourceArchive,
  viewports: VIEWPORTS,
  sources: [], assets: [], cases: [], requestFailures: [], globalChecks: [],
};

function check(result, name, passed, evidence = {}) {
  result.checks.push({ name, passed: Boolean(passed), evidence });
}
function globalCheck(name, passed, evidence = {}) {
  report.globalChecks.push({ name, passed: Boolean(passed), evidence });
}
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};
function serve(req, res) {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname); }
  catch { res.writeHead(400).end('Bad request'); return; }
  if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405).end(); return; }
  if (pathname.startsWith('/api/')) { res.writeHead(404).end('API outside static QA scope'); return; }
  if (/^\/columns\/articles\/[^/]+\/$/.test(pathname)) {
    res.writeHead(308, { Location: pathname.slice(0, -1) }).end(); return;
  }
  const article = pathname.match(/^\/columns\/articles\/([a-z0-9-]+)$/);
  let requested = article ? `/seo-columns-articles-${article[1]}.html` : rewriteMap.get(pathname) || pathname;
  if (requested === '/') requested = '/index.html';
  let filename = path.resolve(DIST, '.' + requested);
  if (!filename.startsWith(DIST + path.sep)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(filename) && fs.statSync(filename).isDirectory()) filename = path.join(filename, 'index.html');
  let status = 200;
  if (!fs.existsSync(filename) || !fs.statSync(filename).isFile()) {
    if (article) { status = 404; filename = path.join(DIST, 'index.html'); }
    else if (path.extname(pathname)) { res.writeHead(404).end('Not found'); return; }
    else filename = path.join(DIST, 'index.html');
  }
  res.writeHead(status, { 'Content-Type': mime[path.extname(filename)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  if (req.method === 'HEAD') res.end();
  else fs.createReadStream(filename).on('error', () => res.destroy()).pipe(res);
}

async function capture(page, result, label) {
  const filename = `${result.id}-${result.viewport.width}-${label}.png`;
  await page.screenshot({ path: path.join(OUT, filename), fullPage: false });
  result.screenshots.push(filename);
}
async function settle(page) {
  await page.evaluate(async () => {
    let previous = window.scrollY, stable = 0;
    for (let frame = 0; frame < 180 && stable < 6; frame++) {
      await new Promise(resolve => requestAnimationFrame(resolve));
      const next = window.scrollY;
      stable = Math.abs(next - previous) < 0.1 ? stable + 1 : 0;
      previous = next;
    }
  });
}
function watch(page, result) {
  page.setDefaultTimeout(15000);
  page.on('pageerror', error => result.pageErrors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') result.consoleErrors.push(message.text()); });
  page.on('requestfailed', request => {
    const failure = { id: result.id, width: result.viewport.width, url: request.url(), reason: request.failure()?.errorText };
    report.requestFailures.push(failure);
    result.requestFailures.push(failure);
  });
}
async function imageFacts(locator) {
  await locator.scrollIntoViewIfNeeded();
  await locator.evaluate(async img => { if (!img.complete) await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; }); });
  return locator.evaluate(img => {
    const rect = img.getBoundingClientRect(), parent = img.parentElement.getBoundingClientRect(), css = getComputedStyle(img);
    return { src: img.getAttribute('src'), alt: img.alt, naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight,
      width: rect.width, height: rect.height, objectFit: css.objectFit, clipPath: css.clipPath, maskImage: css.maskImage,
      contained: rect.width <= parent.width + 1 && rect.height <= parent.height + 1 };
  });
}

async function articleChecks(context, baseUrl, item, viewport) {
  const result = { id: item.id, n: item.n, viewport, checks: [], screenshots: [], pageErrors: [], consoleErrors: [], requestFailures: [] };
  report.cases.push(result);
  const page = await context.newPage();
  watch(page, result);
  try {
    const source = fs.readFileSync(path.join(IMPORT, item.sourceFile), 'utf8');
    const articleDocument = readJson(path.join(ROOT, 'public/data/articles', `${item.id}.json`));
    const response = await page.goto(baseUrl + item.path, { waitUntil: 'networkidle' });
    check(result, 'article HTTP 200', response?.status() === 200, { status: response?.status() });
    await page.locator('#archive-title').waitFor();
    await page.evaluate(() => document.fonts.ready);
    const facts = await page.evaluate(({ source, item }) => {
      const parsed = new DOMParser().parseFromString(source, 'text/html');
      const original = parsed.querySelector('#stt-legal-v2');
      const body = document.querySelector('.stt-article-body');
      const actual = body?.querySelector('#stt-legal-v2');
      if (!original || !actual || !body) throw new Error('The original source wrapper must be present in the rendered article');
      const normal = value => (value || '').replace(/\s+/gu, '');
      const title = document.querySelector('#archive-title')?.textContent || '';
      const subtitles = [...document.querySelectorAll('.stt-archive-subtitle')].map(node => node.textContent || '');
      const actualText = title + subtitles.join('') + actual.textContent;
      const actualVisibleText = title + subtitles.join('') + actual.innerText;
      const expectedText = original.textContent;
      const firstDifference = (expected, rendered) => {
        const left = normal(expected), right = normal(rendered);
        let index = 0;
        while (index < Math.min(left.length, right.length) && left[index] === right[index]) index++;
        return index === left.length && index === right.length ? null : {
          index, expected: left.slice(Math.max(0, index - 35), index + 80), rendered: right.slice(Math.max(0, index - 35), index + 80),
        };
      };
      const blocks = ['abstract', 'article-body', 'legal-zone', 'ai-full', 'author-shell'].map(name => {
        const expected = original.querySelector('.' + name), rendered = actual.querySelector('.' + name);
        return { name, expected: normal(expected?.textContent).length, actual: normal(rendered?.textContent).length,
          textEqual: !!expected && !!rendered && normal(expected.textContent) === normal(rendered.textContent),
          visibleEqual: !!expected && !!rendered && normal(expected.textContent) === normal(rendered.innerText) };
      });
      const tableValues = root => [...root.querySelectorAll('table')].map(table => [...table.querySelectorAll('tr')].map(row => [...row.querySelectorAll('th,td')].map(cell => normal(cell.textContent))));
      const sourceTables = tableValues(original), actualTables = tableValues(actual);
      const headingValues = root => [...root.querySelectorAll('h2,h3,h4,h5,h6')].map(node => [node.tagName, normal(node.textContent)]);
      const sourceHeadings = headingValues(original), actualHeadings = headingValues(actual);
      const sourceLinks = [...original.querySelectorAll('a[href]')].map(node => [node.getAttribute('href'), normal(node.textContent)]);
      const actualLinks = [...actual.querySelectorAll('a[href]')].map(node => [node.getAttribute('href'), normal(node.textContent)]);
      const imageMap = new Map(item.sourceImages.map(image => [image.sourceUrl, image.path]));
      const sourceImages = [...original.querySelectorAll('img')].filter(img => !img.closest('.hero-art')).map(img => [imageMap.get(img.getAttribute('src')), img.getAttribute('alt') || '']);
      const actualImages = [...actual.querySelectorAll('img')].map(img => [img.getAttribute('src'), img.getAttribute('alt') || '']);
      const meta = selector => document.querySelector(selector)?.getAttribute('content');
      const schemas = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(node => {
        try { const data = JSON.parse(node.textContent); return Array.isArray(data) ? data : data['@graph'] || [data]; } catch { return []; }
      });
      const toc = [...document.querySelectorAll('.stt-archive-toc a')].map(node => {
        const id = node.getAttribute('href').slice(1);
        return { id, title: node.textContent.trim(), matches: document.querySelectorAll('[id="' + CSS.escape(id) + '"]').length, targetTitle: document.getElementById(id)?.textContent.trim() };
      });
      const idCounts = new Map();
      for (const node of document.querySelectorAll('.stt-archive [id]')) idCounts.set(node.id, (idCounts.get(node.id) || 0) + 1);
      const visible = node => { const r = node.getBoundingClientRect(), css = getComputedStyle(node); return r.width > 0 && r.height > 0 && css.visibility !== 'hidden' && css.display !== 'none'; };
      const locallyScrollable = node => {
        for (let parent = node.parentElement; parent && parent !== body; parent = parent.parentElement) {
          const css = getComputedStyle(parent);
          if (['auto', 'scroll'].includes(css.overflowX) && parent.scrollWidth > parent.clientWidth + 1) return true;
        }
        return false;
      };
      const overflow = [...document.querySelectorAll('.stt-archive *')].filter(node => {
        if (!visible(node) || locallyScrollable(node)) return false;
        const rect = node.getBoundingClientRect(); return rect.right > innerWidth + 1 || rect.left < -1;
      }).slice(0, 12).map(node => ({ tag: node.tagName, class: String(node.className), text: node.textContent?.trim().slice(0, 60) }));
      const linksWithoutNames = [...document.querySelectorAll('.stt-archive a[href]')].filter(node => visible(node) && !normal(node.textContent)
        && !node.getAttribute('aria-label') && !node.getAttribute('aria-labelledby') && ![...node.querySelectorAll('img')].some(img => img.alt)).map(node => node.getAttribute('href'));
      const poster = document.querySelector('.stt-archive-column-artwork img');
      const articleSchema = schemas.find(schema => schema['@type'] === 'Article');
      const navigation = performance.getEntriesByType('navigation')[0];
      return { title, subtitles, sourceTitle: original.querySelector('h1')?.textContent, sourceSubtitle: original.querySelector('.article-subtitle')?.textContent,
        sourceTextLength: normal(expectedText).length, actualTextLength: normal(actualText).length,
        completeTextEqual: normal(expectedText) === normal(actualText), completeVisibleTextEqual: normal(expectedText) === normal(actualVisibleText),
        textDifference: firstDifference(expectedText, actualText), visibleTextDifference: firstDifference(expectedText, actualVisibleText),
        blocks, sourceTables: sourceTables.length, actualTables: actualTables.length, tablesEqual: JSON.stringify(sourceTables) === JSON.stringify(actualTables),
        sourceHeadings: sourceHeadings.length, actualHeadings: actualHeadings.length, headingsEqual: JSON.stringify(sourceHeadings) === JSON.stringify(actualHeadings),
        sourceLinkCount: sourceLinks.length, actualLinkCount: actualLinks.length, linksEqual: JSON.stringify(sourceLinks) === JSON.stringify(actualLinks),
        expectedSourceImages: sourceImages, actualSourceImages: actualImages, sourceImagesEqual: JSON.stringify(sourceImages) === JSON.stringify(actualImages),
        h1Count: document.querySelectorAll('h1').length, mainCount: document.querySelectorAll('main').length,
        toc, duplicateIds: [...idCounts].filter(([, count]) => count !== 1), linksWithoutNames,
        documentTitle: document.title, description: meta('meta[name="description"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.href, canonicalCount: document.querySelectorAll('link[rel="canonical"]').length,
        ogTitle: meta('meta[property="og:title"]'), ogUrl: meta('meta[property="og:url"]'), ogImage: meta('meta[property="og:image"]'), ogType: meta('meta[property="og:type"]'),
        robots: meta('meta[name="robots"]'), language: document.documentElement.lang, articleSchema,
        scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, bodyScrollWidth: body.scrollWidth, bodyClientWidth: body.clientWidth, overflow,
        posterCount: [...document.images].filter(img => img.getAttribute('src') === item.columnArtwork.src).length,
        posterAfterBody: !!poster && Boolean(body.compareDocumentPosition(poster) & Node.DOCUMENT_POSITION_FOLLOWING),
        posterTop: poster?.getBoundingClientRect().top, bodyBottom: body.getBoundingClientRect().bottom,
        timings: navigation ? { domContentLoadedMs: navigation.domContentLoadedEventEnd, loadMs: navigation.loadEventEnd, transferredBytes: performance.getEntriesByType('resource').reduce((sum, entry) => sum + (entry.transferSize || 0), 0) } : {},
      };
    }, { source, item });
    check(result, 'source title and subtitle remain exact', facts.title === facts.sourceTitle && facts.title === item.title && JSON.stringify(facts.subtitles) === JSON.stringify([facts.sourceSubtitle]) && facts.sourceSubtitle === item.subtitle, { title: facts.title, subtitles: facts.subtitles });
    check(result, 'complete original text sequence retained and visible', facts.completeTextEqual && facts.completeVisibleTextEqual,
      { sourceCharacters: facts.sourceTextLength, renderedCharacters: facts.actualTextLength, textEqual: facts.completeTextEqual, visibleTextEqual: facts.completeVisibleTextEqual,
        firstDifference: facts.textDifference, firstVisibleDifference: facts.visibleTextDifference });
    check(result, 'abstract,正文,法源,聲明 and full author blocks retained', facts.blocks.every(block => block.textEqual && block.visibleEqual), { blocks: facts.blocks });
    check(result, 'every source table and heading retained', facts.tablesEqual && facts.headingsEqual,
      { sourceTables: facts.sourceTables, renderedTables: facts.actualTables, sourceHeadings: facts.sourceHeadings, renderedHeadings: facts.actualHeadings });
    check(result, 'every original source link retained', facts.linksEqual, { sourceLinks: facts.sourceLinkCount, renderedLinks: facts.actualLinkCount });
    check(result, 'every retained source image and alt matches source mapping', facts.sourceImagesEqual && facts.expectedSourceImages.every(image => image[0]),
      { expected: facts.expectedSourceImages, actual: facts.actualSourceImages });
    check(result, 'one H1, one main, unique IDs and named links', facts.h1Count === 1 && facts.mainCount === 1 && !facts.duplicateIds.length && !facts.linksWithoutNames.length,
      { h1: facts.h1Count, main: facts.mainCount, duplicateIds: facts.duplicateIds, linksWithoutNames: facts.linksWithoutNames });
    check(result, 'all TOC entries resolve to one matching heading', facts.toc.length === articleDocument.toc.length && facts.toc.length > 0 && facts.toc.every(entry => entry.matches === 1 && entry.title === entry.targetTitle), { expected: articleDocument.toc.length, actual: facts.toc.length });
    check(result, 'no page or article horizontal overflow', facts.scrollWidth <= facts.clientWidth + 1 && facts.bodyScrollWidth <= facts.bodyClientWidth + 1 && !facts.overflow.length,
      { page: [facts.scrollWidth, facts.clientWidth], body: [facts.bodyScrollWidth, facts.bodyClientWidth], elements: facts.overflow });
    check(result, 'exact title, description and canonical metadata', facts.documentTitle === `${item.title}｜STT Governance` && facts.description === (articleDocument.excerpt || item.title).slice(0, 160) && facts.canonical === ORIGIN + item.path && facts.canonicalCount === 1,
      { title: facts.documentTitle, description: facts.description, canonical: facts.canonical });
    check(result, 'Open Graph, indexability and document language', facts.ogTitle === facts.documentTitle && facts.ogUrl === ORIGIN + item.path && facts.ogImage === ORIGIN + item.cover.src && facts.ogType === 'article' && facts.language === 'zh-Hant-TW' && !!facts.robots && !facts.robots.includes('noindex'));
    check(result, 'Article schema identifies the correct author, date, image and publisher', facts.articleSchema?.headline === item.title && facts.articleSchema?.datePublished === item.date.replaceAll('/', '-') && facts.articleSchema?.url === ORIGIN + item.path
      && facts.articleSchema?.image === ORIGIN + item.cover.src && facts.articleSchema?.publisher?.name === PUBLISHER && facts.articleSchema?.author?.name === articleDocument.author && !('isBasedOn' in (facts.articleSchema || {})), { schema: facts.articleSchema });
    check(result, 'one supplied poster below the entire article', facts.posterCount === 1 && facts.posterAfterBody && facts.posterTop >= facts.bodyBottom - 1,
      { count: facts.posterCount, afterBody: facts.posterAfterBody, posterTop: facts.posterTop, bodyBottom: facts.bodyBottom });
    result.timings = facts.timings;
    if (REPRESENTATIVES.has(item.n)) await capture(page, result, 'top');

    const cover = await imageFacts(page.locator('.stt-archive-cover img'));
    check(result, 'news image is the supplied original and displays without cropping', cover.src === item.cover.src && cover.alt === item.cover.alt && cover.naturalWidth === item.cover.width && cover.naturalHeight === item.cover.height
      && cover.objectFit === 'contain' && cover.clipPath === 'none' && (!cover.maskImage || cover.maskImage === 'none') && cover.contained && Math.abs(cover.width / cover.height - item.cover.width / item.cover.height) < 0.005, cover);
    if (REPRESENTATIVES.has(item.n)) await capture(page, result, 'news');

    await page.locator('.stt-archive-toc summary').click();
    for (const index of [...new Set([0, Math.floor(facts.toc.length / 2), facts.toc.length - 1])]) {
      const entry = facts.toc[index];
      await page.locator(`.stt-archive-toc a[href="#${entry.id}"]`).click();
      await page.waitForURL(url => decodeURIComponent(url.hash) === '#' + entry.id);
      await settle(page);
      const geometry = await page.locator('#' + entry.id).evaluate(node => {
        const rect = node.getBoundingClientRect(), header = document.querySelector('.stt-g0-header')?.getBoundingClientRect();
        return { top: rect.top, headerBottom: Math.max(0, header?.bottom || 0), viewportHeight: innerHeight };
      });
      check(result, `TOC click leaves heading visible: ${entry.id}`, geometry.top >= geometry.headerBottom - 1 && geometry.top < geometry.viewportHeight - 24, geometry);
      if (index === 0 && REPRESENTATIVES.has(item.n)) await capture(page, result, 'reading');
    }

    const images = page.locator('img');
    for (let index = 0; index < await images.count(); index++) {
      if (await images.nth(index).isVisible()) await images.nth(index).scrollIntoViewIfNeeded();
    }
    await page.waitForFunction(() => [...document.images].filter(img => img.getBoundingClientRect().width > 0).every(img => img.complete), null, { timeout: 20000 });
    const badImages = await page.evaluate(() => [...document.images].filter(img => img.getBoundingClientRect().width > 0 && (!img.complete || !img.naturalWidth || !img.hasAttribute('alt'))).map(img => img.currentSrc || img.src));
    check(result, 'all displayed site and article images load and have alt attributes', badImages.length === 0, { badImages });
    const poster = await imageFacts(page.locator('.stt-archive-column-artwork img'));
    check(result, 'poster is the exact supplied WebP and displays completely', poster.src === item.columnArtwork.src && poster.alt === item.columnArtwork.alt && poster.naturalWidth === item.columnArtwork.width && poster.naturalHeight === item.columnArtwork.height
      && poster.objectFit === 'contain' && poster.clipPath === 'none' && (!poster.maskImage || poster.maskImage === 'none') && poster.contained && Math.abs(poster.width / poster.height - item.columnArtwork.width / item.columnArtwork.height) < 0.005, poster);
    if (REPRESENTATIVES.has(item.n)) await capture(page, result, 'poster');
  } catch (error) {
    check(result, 'article case completed', false, { error: error.stack || String(error) });
    try { await capture(page, result, 'failure'); } catch {}
  } finally {
    check(result, 'no JavaScript page or console errors', !result.pageErrors.length && !result.consoleErrors.length, { pageErrors: result.pageErrors, consoleErrors: result.consoleErrors });
    check(result, 'no failed resource requests during article verification', !result.requestFailures.length, { failures: result.requestFailures });
    result.passed = result.checks.every(entry => entry.passed);
    console.log(`${result.passed ? 'PASS' : 'FAIL'} ${item.n} ${item.id} ${viewport.width}px: ${result.checks.filter(entry => entry.passed).length}/${result.checks.length}`);
    if (!result.passed) console.error(JSON.stringify({ id: result.id, viewport: viewport.width, failures: result.checks.filter(entry => !entry.passed) }));
    await page.close();
  }
}

async function listingChecks(context, baseUrl, viewport) {
  const result = { id: 'legal-column-list', viewport, checks: [], screenshots: [], pageErrors: [], consoleErrors: [], requestFailures: [] };
  report.cases.push(result);
  const page = await context.newPage();
  watch(page, result);
  try {
    const response = await page.goto(baseUrl + '/columns/legal', { waitUntil: 'networkidle' });
    await page.locator('.stt-work').first().waitFor();
    check(result, 'legal archive HTTP 200', response?.status() === 200);
    await page.getByRole('combobox', { name: '發表來源', exact: true }).selectOption(PUBLISHER);
    const collected = [];
    for (let number = 1; number <= 4; number++) {
      await page.waitForFunction(expected => document.querySelector('.stt-library-pagination [aria-current="page"]')?.textContent === String(expected), number);
      collected.push(...await page.locator('.stt-work').evaluateAll(nodes => nodes.map(node => ({ id: node.getAttribute('data-work-id'), title: node.querySelector('h2')?.textContent,
        path: node.querySelector('h2 a')?.getAttribute('href'), source: node.querySelector('.stt-work-sources')?.textContent }))));
      const layout = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth }));
      check(result, `archive page ${number} has no horizontal overflow`, layout.scrollWidth <= layout.clientWidth + 1, layout);
      if (number < 4) await page.getByRole('button', { name: '下一頁', exact: true }).click();
    }
    check(result, 'all 45 STT articles remain in the legal archive', collected.length === 45 && new Set(collected.map(work => work.id)).size === 45, { total: collected.length });
    for (const item of articles) {
      const works = collected.filter(work => work.id === `stt-${item.id}`), work = works[0];
      check(result, `one current title and URL in archive: ${item.id}`, works.length === 1 && work.title === item.title && work.path === item.path && work.source.includes('STT 發表 · ' + PUBLISHER), work || {});
    }
    for (const item of articles.filter(article => [1, 13, 25].includes(article.n))) {
      await page.getByRole('searchbox', { name: '搜尋作品', exact: true }).fill(item.title);
      const titleLink = page.locator(`.stt-work[data-work-id="stt-${item.id}"] h2 a`);
      await titleLink.waitFor();
      await titleLink.click();
      await page.waitForURL(baseUrl + item.path);
      await page.locator('#archive-title').waitFor();
      check(result, `search and article navigation: ${item.id}`, await page.locator('#archive-title').textContent() === item.title);
      const copy = page.getByRole('button', { name: '複製本文網址', exact: true });
      await copy.click();
      await page.locator('.stt-article-share [role="status"]').filter({ hasText: '已複製本文網址' }).waitFor();
      const clipboard = await page.evaluate(() => navigator.clipboard.readText());
      check(result, `share copies the canonical URL: ${item.id}`, clipboard === ORIGIN + item.path, { clipboard });
      await page.locator('.stt-archive-actions').getByRole('link', { name: '返回法律專欄 →', exact: true }).click();
      await page.waitForURL(baseUrl + '/columns/legal');
      await page.locator('.stt-work').first().waitFor();
    }
    await page.locator('.stt-library-results').scrollIntoViewIfNeeded();
    await capture(page, result, 'listing');
  } catch (error) {
    check(result, 'listing and navigation case completed', false, { error: error.stack || String(error) });
    try { await capture(page, result, 'failure'); } catch {}
  } finally {
    check(result, 'no JavaScript page or console errors', !result.pageErrors.length && !result.consoleErrors.length, { pageErrors: result.pageErrors, consoleErrors: result.consoleErrors });
    result.passed = result.checks.every(entry => entry.passed);
    console.log(`${result.passed ? 'PASS' : 'FAIL'} legal-column-list ${viewport.width}px`);
    if (!result.passed) console.error(JSON.stringify({ id: result.id, viewport: viewport.width, failures: result.checks.filter(entry => !entry.passed) }));
    await page.close();
  }
}

const server = http.createServer(serve);
let browser;
try {
  assert.equal(manifest.edition, 'legal-insights-20261221');
  assert.equal(manifest.sourceArchive.filename, SELECTED_SOURCE_ARCHIVE.filename, 'Use the latest source ZIP explicitly selected by the owner');
  assert.equal(manifest.sourceArchive.sha256, SELECTED_SOURCE_ARCHIVE.sha256, 'Do not verify an earlier upload as the selected publication');
  assert.equal(articles.length, 36);
  assert.deepEqual(articles.map(item => item.n), Array.from({ length: 36 }, (_, index) => index + 1));
  assert.equal(new Set(articles.map(item => item.id)).size, 36);
  assert.deepEqual(articles.map(item => item.path), Array.from({ length: 36 }, (_, index) => '/columns/articles/' + String(index + 10).padStart(6, '0')));
  assert.equal(new Set(articles.map(item => item.cover.src)).size, 36);
  assert.equal(new Set(articles.map(item => item.columnArtwork.src)).size, 1);
  assert.equal(manifest.assets.length, 52);
  assert.equal(manifest.referencedAssets.length, 43);
  const checkedAssets = [...manifest.assets, ...manifest.referencedAssets];
  assert.equal(new Set(checkedAssets.map(asset => asset.path)).size, 95);
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  report.localOrigin = baseUrl;
  for (const item of articles) {
    const source = fs.readFileSync(path.join(IMPORT, item.sourceFile));
    const builtFile = `seo-${item.path.slice(1).replaceAll('/', '-')}.html`;
    const evidence = { id: item.id, sourceFile: item.sourceFile, bytes: source.length, sha256: sha256(source), builtFile, builtSha256: sha256(fs.readFileSync(path.join(DIST, builtFile))) };
    evidence.passed = evidence.bytes === item.sourceBytes && evidence.sha256 === item.sourceSha256;
    report.sources.push(evidence);
  }
  for (const asset of checkedAssets) {
    const response = await fetch(baseUrl + asset.path);
    const bytes = Buffer.from(await response.arrayBuffer());
    const evidence = { path: asset.path, status: response.status, bytes: bytes.length, sha256: sha256(bytes), contentType: response.headers.get('content-type') };
    evidence.passed = response.status === 200 && bytes.length === asset.bytes && evidence.sha256 === asset.sha256 && evidence.contentType?.startsWith('image/');
    report.assets.push(evidence);
  }
  globalCheck('all 36 archived original sources match their recorded bytes and hashes', report.sources.every(item => item.passed), { count: report.sources.length });
  globalCheck('all original image bytes survive HTTP delivery unchanged', report.assets.every(item => item.passed), { count: report.assets.length, failed: report.assets.filter(item => !item.passed) });
  const sitemap = await fetch(baseUrl + '/sitemap.xml'), sitemapText = await sitemap.text();
  globalCheck('all 36 canonical article URLs appear once in the sitemap', sitemap.status === 200 && articles.every(item => sitemapText.split(`<loc>${ORIGIN}${item.path}</loc>`).length === 2), { status: sitemap.status });
  const robots = await fetch(baseUrl + '/robots.txt'), robotsText = await robots.text();
  globalCheck('robots file permits the article archive and links the sitemap', robots.status === 200 && !/^Disallow:\s*\/(?:\s|$)/im.test(robotsText) && !/^Disallow:\s*\/columns/im.test(robotsText) && robotsText.includes(ORIGIN + '/sitemap.xml'), { status: robots.status, robots: robotsText });
  browser = await chromium.launch({ headless: true });
  report.browserVersion = browser.version();
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({ viewport, locale: 'zh-TW', timezoneId: 'Asia/Taipei', reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] });
    for (const item of articles) await articleChecks(context, baseUrl, item, viewport);
    await listingChecks(context, baseUrl, viewport);
    await context.close();
  }
  const missing = await fetch(baseUrl + '/columns/articles/legal-insights-nonexistent');
  globalCheck('unknown article returns 404 in the candidate static server', missing.status === 404, { status: missing.status });
} catch (error) {
  report.fatalError = error.stack || String(error);
} finally {
  if (browser) await browser.close();
  if (server.listening) await new Promise(resolve => server.close(resolve));
  report.finishedAt = new Date().toISOString();
  const checks = [...report.globalChecks, ...report.cases.flatMap(result => result.checks)];
  report.summary = { articleCases: report.cases.filter(result => result.n).length, listingCases: report.cases.filter(result => result.id === 'legal-column-list').length,
    checks: checks.length, passedChecks: checks.filter(entry => entry.passed).length, failedChecks: checks.filter(entry => !entry.passed).length,
    screenshots: report.cases.reduce((count, result) => count + result.screenshots.length, 0), assets: report.assets.length };
  report.passed = !report.fatalError && report.summary.articleCases === 108 && report.summary.listingCases === 3 && report.summary.failedChecks === 0;
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2) + '\n');
  if (report.globalChecks.some(entry => !entry.passed)) console.error(JSON.stringify({ globalFailures: report.globalChecks.filter(entry => !entry.passed) }));
  console.log(JSON.stringify({ passed: report.passed, ...report.summary, fatalError: report.fatalError }));
  if (!report.passed) process.exitCode = 1;
}
