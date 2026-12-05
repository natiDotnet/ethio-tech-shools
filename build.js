const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const CONTENT_DIR = path.join(ROOT, 'content');
const COURSES_DIR = path.join(CONTENT_DIR, 'courses');
const SITE_JS_DIR = path.join(ROOT, 'site', 'js');

const catalog = JSON.parse(
  fs.readFileSync(path.join(CONTENT_DIR, 'courses.json'), 'utf8')
);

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

const compiledCourses = {};
let totalChapters = 0;

for (const courseMeta of catalog.courses) {
  const courseDir = path.join(COURSES_DIR, courseMeta.path);
  const chaptersDir = path.join(courseDir, 'chapters');
  const manifest = JSON.parse(
    fs.readFileSync(path.join(courseDir, 'chapters.json'), 'utf8')
  );

  const compiledChapters = {};
  for (const section of manifest.sections) {
    for (const ch of section.chapters) {
      const mdPath = path.join(chaptersDir, ch.file);
      const md = fs.readFileSync(mdPath, 'utf8');
      compiledChapters[ch.id] = {
        id: ch.id,
        title: ch.title,
        section: section.title,
        html: markdownToHtml(md, `${courseMeta.id}-${ch.id}`)
      };
      totalChapters++;
    }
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

console.log(
  `Built ${catalog.courses.length} courses, ${totalChapters} chapters, and ${Object.keys(tryItExamples).length} Try-It examples.`
);
