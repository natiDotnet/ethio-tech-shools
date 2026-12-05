/**
 * EthioTech Schools — Automated Quality & Compliance Gate.
 *
 * Validates:
 *   1. `content/courses.json` & per-course `chapters.json` schemas
 *   2. Chapter Markdown standards (H1, top `> ` summary, balanced `:::`, valid JSON)
 *   3. Compiled `site/js/tutorial-data.js` parity & HTML tag safety
 *   4. `escapeHtml()` usage in `site/js/app.js`
 *   5. Presence of SEO/GEO artifacts (`robots.txt`, `sitemap.xml`, `llms.txt`, static HTML)
 *
 * @module scripts/validate
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const CATALOG_PATH = path.join(ROOT, 'content', 'courses.json');
const COURSES_DIR = path.join(ROOT, 'content', 'courses');
const BUNDLE_PATH = path.join(ROOT, 'site', 'js', 'tutorial-data.js');
const APP_JS_PATH = path.join(ROOT, 'site', 'js', 'app.js');

const errors = [];
const warnings = [];

const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

let catalog;
try {
  catalog = JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8'));
} catch (err) {
  fail(`Invalid content/courses.json: ${err.message}`);
  reportAndExit(0, 0);
}

if (!Array.isArray(catalog.courses) || catalog.courses.length === 0) {
  fail('content/courses.json must define a non-empty "courses" array.');
}

const seenCourseIds = new Set();
const courseChapterCounts = {};
let totalChapters = 0;

for (const course of catalog.courses || []) {
  if (!/^[a-z0-9-]+$/.test(course.id)) {
    fail(`Course ID "${course.id}" must match /^[a-z0-9-]+$/.`);
  }
  if (seenCourseIds.has(course.id)) {
    fail(`Duplicate course ID "${course.id}".`);
  }
  seenCourseIds.add(course.id);

  const courseDir = path.join(COURSES_DIR, course.path);
  const manifestPath = path.join(courseDir, 'chapters.json');
  const chaptersDir = path.join(courseDir, 'chapters');

  if (!fs.existsSync(manifestPath)) {
    fail(`Missing chapters.json for course "${course.id}" at ${manifestPath}`);
    continue;
  }

  let manifest;
  try {
    manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  } catch (err) {
    fail(`[${course.id}] Invalid chapters.json: ${err.message}`);
    continue;
  }

  const seenIds = new Set();
  const registeredFiles = new Set();

  for (const sec of manifest.sections || []) {
    if (!sec.title || !Array.isArray(sec.chapters)) {
      fail(`[${course.id}] Section missing title or chapters array.`);
      continue;
    }
    for (const ch of sec.chapters) {
      if (!/^ch\d{2,}$/.test(ch.id)) {
        fail(`[${course.id}] Chapter ID "${ch.id}" must match /^ch\\d{2,}$/.`);
      }
      if (seenIds.has(ch.id)) {
        fail(`[${course.id}] Duplicate chapter ID "${ch.id}".`);
      }
      seenIds.add(ch.id);

      if (!/^\d{2}-[a-z0-9-]+\.md$/.test(ch.file)) {
        fail(`[${course.id}] File "${ch.file}" must match /^\\d{2}-[a-z0-9-]+\\.md$/.`);
      }
      registeredFiles.add(ch.file);

      const filePath = path.join(chaptersDir, ch.file);
      if (!fs.existsSync(filePath)) {
        fail(`[${course.id}] Missing file: chapters/${ch.file}`);
        continue;
      }

      const content = fs.readFileSync(filePath, 'utf8');
      const lines = content.replace(/\r\n/g, '\n').split('\n');

      if (!lines[0] || !lines[0].startsWith('# ')) {
        fail(`[${course.id}] ${ch.file}: Line 1 must be an H1 heading (# ...).`);
      }
      if (!lines.slice(1, 6).some((l) => l.startsWith('> '))) {
        fail(`[${course.id}] ${ch.file}: Missing short explanation blockquote (> ...) in lines 2-6.`);
      }

      const fenceOpens = (content.match(/^:::(tryit|note|tip)$/gm) || []).length;
      const fenceCloses = (content.match(/^:::$/gm) || []).length;
      if (fenceOpens !== fenceCloses) {
        fail(`[${course.id}] ${ch.file}: Unbalanced ::: directive blocks.`);
      }

      const tryItRegex = /:::tryit\n([\s\S]*?)\n:::/g;
      let match;
      while ((match = tryItRegex.exec(content)) !== null) {
        const dataMatch = match[1].match(/data:\s*\|\s*\n([\s\S]*)$/);
        if (dataMatch) {
          const jsonStr = dataMatch[1]
            .split('\n')
            .map((l) => (l.startsWith('  ') ? l.slice(2) : l))
            .join('\n')
            .trim();
          try {
            JSON.parse(jsonStr || '{}');
          } catch (err) {
            fail(`[${course.id}] ${ch.file}: Invalid JSON in :::tryit data (${err.message}).`);
          }
        }
      }
    }
  }

  if (fs.existsSync(chaptersDir)) {
    for (const file of fs.readdirSync(chaptersDir)) {
      if (file.endsWith('.md') && !registeredFiles.has(file)) {
        warn(`[${course.id}] Orphan markdown file not in chapters.json: ${file}`);
      }
    }
  }

  courseChapterCounts[course.id] = seenIds.size;
  totalChapters += seenIds.size;
}

if (!seenCourseIds.has(catalog.defaultCourse)) {
  fail(`defaultCourse "${catalog.defaultCourse}" is not in courses list.`);
}

// Validate compiled bundle
if (!fs.existsSync(BUNDLE_PATH)) {
  fail('Missing site/js/tutorial-data.js. Run "npm run build".');
} else {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(BUNDLE_PATH, 'utf8'), sandbox);
  const bundle = sandbox.window.MACLE_TUTORIAL;
  if (!bundle || !bundle.courses) {
    fail('site/js/tutorial-data.js did not initialize window.MACLE_TUTORIAL.courses.');
  } else {
    const allowedTag = /^<\/?(h1|h2|h3|p|ul|ol|li|div|table|thead|tbody|tr|th|td|code|strong|em|a|button|hr|span)(\s|>|$)/i;
    for (const [courseId, expectedCount] of Object.entries(courseChapterCounts)) {
      const c = bundle.courses[courseId];
      if (!c) {
        fail(`Bundle missing course "${courseId}". Run "npm run build".`);
        continue;
      }
      const actualCount = Object.keys(c.chapters).length;
      if (actualCount !== expectedCount) {
        fail(`[${courseId}] Bundle has ${actualCount} chapters, expected ${expectedCount}.`);
      }
      for (const [chId, ch] of Object.entries(c.chapters)) {
        const tags = ch.html.match(/<[^>]+>/g) || [];
        for (const t of tags) {
          if (!allowedTag.test(t)) {
            fail(`[${courseId}/${chId}] Unexpected/unescaped HTML tag: ${t}`);
          }
        }
      }
    }
  }
}

const appJs = fs.readFileSync(APP_JS_PATH, 'utf8');
if (!appJs.includes('escapeHtml(ch.title)')) {
  fail('site/js/app.js must escape ch.title with escapeHtml() in renderSidebar().');
}

// 6. Validate SEO & GEO / Agent artifacts
const SITE_DIR = path.join(ROOT, 'site');
for (const artifact of ['robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt']) {
  if (!fs.existsSync(path.join(SITE_DIR, artifact))) {
    fail(`Missing SEO/GEO artifact: site/${artifact}. Run "npm run build".`);
  }
}
for (const course of catalog.courses || []) {
  const c = JSON.parse(fs.readFileSync(path.join(COURSES_DIR, course.path, 'chapters.json'), 'utf8'));
  for (const sec of c.sections || []) {
    for (const ch of sec.chapters || []) {
      const staticHtml = path.join(SITE_DIR, 'courses', course.id, `${ch.id}.html`);
      if (!fs.existsSync(staticHtml)) {
        fail(`Missing static SEO page: site/courses/${course.id}/${ch.id}.html`);
      }
    }
  }
}

function reportAndExit(courseTotal, chapterTotal) {
  if (warnings.length > 0) {
    console.log('WARNINGS:');
    warnings.forEach((w) => console.log('  ⚠', w));
  }
  if (errors.length > 0) {
    console.error('VALIDATION FAILED:');
    errors.forEach((e) => console.error('  ✖', e));
    process.exit(1);
  }
  console.log(`✔ Validation passed: ${courseTotal} courses, ${chapterTotal} total chapters.`);
  process.exit(0);
}

reportAndExit(seenCourseIds.size, totalChapters);
