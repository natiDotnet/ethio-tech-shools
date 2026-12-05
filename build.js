/**
 * EthioTech Schools — Static Site & Multi-Course Bundle Compiler.
 *
 * Reads `content/courses.json` and each course's `chapters.json` + Markdown
 * lessons, then emits:
 *   1. `site/js/tutorial-data.js` (SPA runtime bundle)
 *   2. `site/courses/<courseId>/<chapterId>.html` (SEO/GEO static pages + JSON-LD)
 *   3. `site/llms.txt` & `site/llms-full.txt` (AI agent knowledge exports)
 *   4. `site/sitemap.xml` & `site/robots.txt` (crawler discovery)
 *
 * @module build
 */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const CONTENT_DIR = path.join(ROOT, 'content');
const COURSES_DIR = path.join(CONTENT_DIR, 'courses');
const SITE_JS_DIR = path.join(ROOT, 'site', 'js');

const catalog = JSON.parse(
  fs.readFileSync(path.join(CONTENT_DIR, 'courses.json'), 'utf8')
);

/**
 * Parses a custom `:::tryit` directive block into `{ title, maml, mass, data }`.
 * @param {string} blockText - Raw lines inside the `:::tryit ... :::` fence.
 * @returns {{ title: string, maml: string, mass: string, data: string }}
 */
function parseTryItBlock(blockText) {
  const lines = blockText.split('\n');
  const result = { title: 'Try it Yourself', maml: '', mass: '', data: '{}' };
  let currentKey = null;
  let buffer = [];

  const flush = () => {
    if (currentKey) {
      result[currentKey] = buffer.join('\n').replace(/\n+$/, '');
    }
    buffer = [];
  };

  for (const line of lines) {
    const titleMatch = line.match(/^title:\s*(.+)$/);
    const blockMatch = line.match(/^(maml|mass|data):\s*\|\s*$/);
    if (titleMatch && !currentKey) {
      result.title = titleMatch[1].trim();
    } else if (blockMatch) {
      flush();
      currentKey = blockMatch[1];
    } else if (currentKey) {
      buffer.push(line.startsWith('  ') ? line.slice(2) : line);
    }
  }
  flush();
  return result;
}

const tryItExamples = {};
let exampleCounter = 0;

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function inlineFormat(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, '<code class="w3-codespan">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}

/**
 * Converts a chapter Markdown document into sanitized HTML with `w3-example`,
 * `w3-panel`, and `ws-table-all` markup.
 * @param {string} md - Raw Markdown file contents.
 * @param {string} chapterId - Unique scoped ID (e.g. `macle-dsl-ch01`).
 * @returns {string} Rendered HTML fragment.
 */
function markdownToHtml(md, chapterId) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Custom :::tryit block
    if (line.trim() === ':::tryit') {
      i++;
      const buf = [];
      while (i < lines.length && lines[i].trim() !== ':::') {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing :::
      const exId = `${chapterId}-ex-${++exampleCounter}`;
      const ex = parseTryItBlock(buf.join('\n'));
      tryItExamples[exId] = ex;
      out.push(`
        <div class="w3-example">
          <h3>Example: ${escapeHtml(ex.title)}</h3>
          <div class="w3-code notranslate htmlHigh">${escapeHtml(ex.maml)}</div>
          <button class="w3-btn tryit-btn" onclick="openTryIt('${exId}')">Try it Yourself &raquo;</button>
        </div>
      `);
      continue;
    }

    // Custom :::note or :::tip block
    if (line.trim() === ':::note' || line.trim() === ':::tip') {
      const kind = line.trim().slice(3);
      i++;
      const buf = [];
      while (i < lines.length && lines[i].trim() !== ':::') {
        buf.push(lines[i]);
        i++;
      }
      i++;
      const cls = kind === 'tip' ? 'w3-panel w3-tip' : 'w3-panel w3-note';
      out.push(`<div class="${cls}"><p>${inlineFormat(buf.join(' '))}</p></div>`);
      continue;
    }

    // Fenced code block
    const fenceMatch = line.match(/^```(\w*)$/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || 'text';
      i++;
      const buf = [];
      while (i < lines.length && !lines[i].startsWith('```')) {
        buf.push(lines[i]);
        i++;
      }
      i++;
      out.push(`
        <div class="w3-example">
          <div class="w3-code notranslate lang-${escapeHtml(lang)}">${escapeHtml(buf.join('\n'))}</div>
        </div>
      `);
      continue;
    }

    // Horizontal rule
    if (line.trim() === '---') {
      out.push('<hr class="w3-hr" />');
      i++;
      continue;
    }

    // Headings
    const hMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      out.push(`<h${level}>${inlineFormat(hMatch[2])}</h${level}>`);
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith('> ')) {
      const buf = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        buf.push(lines[i].slice(2));
        i++;
      }
      out.push(`<div class="w3-panel w3-intro"><p>${inlineFormat(buf.join(' '))}</p></div>`);
      continue;
    }

    // Table
    if (line.includes('|') && i + 1 < lines.length && /^\s*\|?\s*[:\-| ]+\s*\|?\s*$/.test(lines[i + 1])) {
      const parseRow = (r) =>
        r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      const headers = parseRow(line);
      i += 2; // skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
        rows.push(parseRow(lines[i]));
        i++;
      }
      let tbl = '<div class="w3-responsive"><table class="ws-table-all"><thead><tr>';
      for (const h of headers) tbl += `<th>${inlineFormat(h)}</th>`;
      tbl += '</tr></thead><tbody>';
      for (const row of rows) {
        tbl += '<tr>';
        for (const cell of row) tbl += `<td>${inlineFormat(cell)}</td>`;
        tbl += '</tr>';
      }
      tbl += '</tbody></table></div>';
      out.push(tbl);
      continue;
    }

    // Unordered list
    if (/^\s*[-*]\s+/.test(line)) {
      out.push('<ul class="w3-ul-disc">');
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        out.push(`<li>${inlineFormat(lines[i].replace(/^\s*[-*]\s+/, ''))}</li>`);
        i++;
      }
      out.push('</ul>');
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      out.push('<ol class="w3-ol">');
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        out.push(`<li>${inlineFormat(lines[i].replace(/^\s*\d+\.\s+/, ''))}</li>`);
        i++;
      }
      out.push('</ol>');
      continue;
    }

    // Blank line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Paragraph
    const pBuf = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('#') &&
      !lines[i].startsWith('```') &&
      !lines[i].startsWith(':::') &&
      !lines[i].startsWith('> ') &&
      lines[i].trim() !== '---' &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      pBuf.push(lines[i]);
      i++;
    }
    out.push(`<p>${inlineFormat(pBuf.join(' '))}</p>`);
  }

  return out.join('\n');
}

const SITE_DIR = path.join(ROOT, 'site');
const SITE_COURSES_DIR = path.join(SITE_DIR, 'courses');
const BASE_URL = process.env.SITE_BASE_URL || 'https://ethiotech.schools';
const GA_ID = process.env.GA_MEASUREMENT_ID || catalog.analyticsId || '';
const TODAY = new Date().toISOString().slice(0, 10);

function renderGaSnippet(id) {
  if (!id || !/^G-[A-Z0-9]+$/i.test(id)) return '';
  return `  <script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtml(id)}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${escapeHtml(id)}');
  </script>`;
}

function extractSummary(md) {
  const match = md.replace(/\r\n/g, '\n').match(/^>\s*(.+)$/m);
  return match ? match[1].replace(/`/g, '').trim() : 'Interactive developer tutorial on EthioTech Schools.';
}

function renderStaticChapterHtml(courseMeta, sectionTitle, ch, summary, bodyHtml) {
  const canonical = `${BASE_URL}/courses/${courseMeta.id}/${ch.id}.html`;
  const pageTitle = `${ch.title} — ${courseMeta.title} | ${catalog.platformTitle}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: ch.title,
    description: summary,
    proficiencyLevel: 'Beginner',
    isPartOf: {
      '@type': 'Course',
      name: courseMeta.title,
      description: courseMeta.description,
      provider: {
        '@type': 'Organization',
        name: catalog.platformTitle
      }
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: catalog.platformTitle, item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: courseMeta.title, item: `${BASE_URL}/#${courseMeta.id}/ch01` },
        { '@type': 'ListItem', position: 3, name: ch.title, item: canonical }
      ]
    }
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="description" content="${escapeHtml(summary)}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${escapeHtml(pageTitle)}" />
  <meta property="og:description" content="${escapeHtml(summary)}" />
  <meta property="og:url" content="${escapeHtml(canonical)}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}" />
  <meta name="twitter:description" content="${escapeHtml(summary)}" />
  <link rel="stylesheet" href="../../css/ethiotech.css" />
${renderGaSnippet(GA_ID)}
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <header class="top-header">
    <a href="../../index.html#${escapeHtml(courseMeta.id)}/${escapeHtml(ch.id)}" class="brand">
      <span class="brand-wordmark">
        <span class="brand-name">${escapeHtml(catalog.platformTitle)}</span>
        <span class="brand-sub">${escapeHtml(courseMeta.shortTitle)}</span>
      </span>
    </a>
    <a class="w3-btn" href="../../index.html#${escapeHtml(courseMeta.id)}/${escapeHtml(ch.id)}">Open Interactive Lab &#9656;</a>
  </header>
  <div class="content-stage">
    <main class="main-content">
      <div class="chapter-breadcrumb">${escapeHtml(courseMeta.shortTitle)} &bull; ${escapeHtml(sectionTitle)}</div>
      <article>${bodyHtml}</article>
    </main>
  </div>
</body>
</html>
`;
}

const compiledCourses = {};
const sitemapUrls = [
  { loc: `${BASE_URL}/`, priority: '1.0' },
  { loc: `${BASE_URL}/llms.txt`, priority: '0.9' },
  { loc: `${BASE_URL}/llms-full.txt`, priority: '0.8' }
];
const llmsIndexLines = [
  `# ${catalog.platformTitle}`,
  '',
  `> Developer tutorials for Ethiopian tech platforms (Macle Native DSL, Macle H5 + JSSDK).`,
  '',
  `- Interactive Platform: ${BASE_URL}/`,
  `- Full Knowledge Base: ${BASE_URL}/llms-full.txt`,
  ''
];
const llmsFullLines = [`# ${catalog.platformTitle} — Complete Knowledge Base\n`];
let totalChapters = 0;

for (const courseMeta of catalog.courses) {
  const courseDir = path.join(COURSES_DIR, courseMeta.path);
  const chaptersDir = path.join(courseDir, 'chapters');
  const outCourseDir = path.join(SITE_COURSES_DIR, courseMeta.id);
  fs.mkdirSync(outCourseDir, { recursive: true });

  const manifest = JSON.parse(
    fs.readFileSync(path.join(courseDir, 'chapters.json'), 'utf8')
  );

  llmsIndexLines.push(`## ${courseMeta.title} (\`${courseMeta.id}\`)`);
  llmsIndexLines.push(`${courseMeta.description}\n`);
  llmsFullLines.push(`\n# Course: ${courseMeta.title}\n${courseMeta.description}\n`);

  const compiledChapters = {};
  for (const section of manifest.sections) {
    llmsIndexLines.push(`### ${section.title}`);
    for (const ch of section.chapters) {
      const mdPath = path.join(chaptersDir, ch.file);
      const md = fs.readFileSync(mdPath, 'utf8');
      const summary = extractSummary(md);
      const bodyHtml = markdownToHtml(md, `${courseMeta.id}-${ch.id}`);

      compiledChapters[ch.id] = {
        id: ch.id,
        title: ch.title,
        section: section.title,
        summary,
        html: bodyHtml
      };

      // Write static crawlable HTML page
      fs.writeFileSync(
        path.join(outCourseDir, `${ch.id}.html`),
        renderStaticChapterHtml(courseMeta, section.title, ch, summary, bodyHtml),
        'utf8'
      );

      sitemapUrls.push({
        loc: `${BASE_URL}/courses/${courseMeta.id}/${ch.id}.html`,
        priority: '0.8'
      });

      llmsIndexLines.push(`- [${ch.title}](${BASE_URL}/courses/${courseMeta.id}/${ch.id}.html): ${summary}`);
      llmsFullLines.push(`\n---\nURL: ${BASE_URL}/courses/${courseMeta.id}/${ch.id}.html\n\n${md.trim()}\n`);
      totalChapters++;
    }
    llmsIndexLines.push('');
  }

  compiledCourses[courseMeta.id] = {
    id: courseMeta.id,
    shortTitle: courseMeta.shortTitle,
    title: courseMeta.title,
    description: courseMeta.description,
    sections: manifest.sections,
    chapters: compiledChapters
  };
}

const bundle = {
  platformTitle: catalog.platformTitle,
  analyticsId: GA_ID,
  defaultCourse: catalog.defaultCourse,
  courseList: catalog.courses.map((c) => ({
    id: c.id,
    shortTitle: c.shortTitle,
    title: c.title,
    description: c.description
  })),
  courses: compiledCourses,
  tryItExamples
};

fs.mkdirSync(SITE_JS_DIR, { recursive: true });
fs.writeFileSync(
  path.join(SITE_JS_DIR, 'tutorial-data.js'),
  `window.MACLE_TUTORIAL = ${JSON.stringify(bundle, null, 2)};\n`,
  'utf8'
);

// Write SEO & GEO artifacts
fs.writeFileSync(path.join(SITE_DIR, 'llms.txt'), llmsIndexLines.join('\n'), 'utf8');
fs.writeFileSync(path.join(SITE_DIR, 'llms-full.txt'), llmsFullLines.join('\n'), 'utf8');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(SITE_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

const robotsTxt = `User-agent: *
Allow: /

# Explicitly welcome AI Search & GEO Agents
User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(SITE_DIR, 'robots.txt'), robotsTxt, 'utf8');

console.log(
  `Built ${catalog.courses.length} courses, ${totalChapters} chapters (+ static HTML, sitemap.xml, robots.txt, llms.txt), and ${Object.keys(tryItExamples).length} Try-It examples.`
);
