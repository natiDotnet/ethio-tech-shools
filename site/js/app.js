(function () {
  const catalog = window.MACLE_TUTORIAL;

  const topnavEl = document.getElementById('topnav');
  const sidebarEl = document.getElementById('sidebar');
  const sidebarBackdrop = document.getElementById('sidebarBackdrop');
  const chapterBreadcrumbEl = document.getElementById('chapterBreadcrumb');
  const chapterBodyEl = document.getElementById('chapterBody');
  const tocRailEl = document.getElementById('tocRail');
  const topNavBtnsEl = document.getElementById('topNavBtns');
  const bottomNavBtnsEl = document.getElementById('bottomNavBtns');
  const searchInput = document.getElementById('searchInput');
  const menuToggle = document.getElementById('menuToggle');
  const themeToggle = document.getElementById('themeToggle');
  const readingProgress = document.getElementById('readingProgress');

  // --- Google Analytics 4 (GA4) ---
  const gaId = catalog.analyticsId || '';
  if (gaId && /^G-[A-Z0-9]+$/i.test(gaId)) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', gaId, { send_page_view: false });
  }

  function trackEvent(name, params = {}) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    }
  }

  // --- Preferences & Per-Course Progress (localStorage) ---
  const COMPLETED_KEY = 'macle_completed_v2';
  const THEME_KEY = 'macle_dark_mode';
  const FONT_KEY = 'macle_font_size';

  let completedMap = JSON.parse(localStorage.getItem(COMPLETED_KEY) || '{}');
  let collapsedModules = new Set();

  if (localStorage.getItem(THEME_KEY) === 'true') {
    document.body.classList.add('dark-mode');
  }
  let fontSize = parseFloat(localStorage.getItem(FONT_KEY) || '16.5');
  document.documentElement.style.setProperty('--reader-font-size', `${fontSize}px`);

  function getCompletedSet(courseId) {
    return new Set(completedMap[courseId] || []);
  }

  function saveCompletedSet(courseId, set) {
    completedMap[courseId] = Array.from(set);
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(completedMap));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getFlatChapters(course) {
    const list = [];
    course.sections.forEach((sec) => {
      sec.chapters.forEach((ch) => list.push(ch));
    });
    return list;
  }

  function parseRoute() {
    const raw = window.location.hash.replace(/^#/, '');
    if (raw.includes('/')) {
      const [cId, chId] = raw.split('/');
      const course = catalog.courses[cId] || catalog.courses[catalog.defaultCourse];
      const flat = getFlatChapters(course);
      const chapterId = course.chapters[chId] ? chId : flat[0].id;
      return { course, chapterId, flat };
    }
    const course = catalog.courses[catalog.defaultCourse];
    const flat = getFlatChapters(course);
    const chapterId = course.chapters[raw] ? raw : flat[0].id;
    return { course, chapterId, flat };
  }

  function renderTopnav(activeCourseId) {
    const pills = catalog.courseList
      .map((c) => {
        const cls = c.id === activeCourseId ? 'course-pill active' : 'course-pill';
        return `<a href="#${c.id}/ch01" class="${cls}">${escapeHtml(c.shortTitle)}</a>`;
      })
      .join('');
    topnavEl.innerHTML = `<span class="course-bar-label">Tracks</span>${pills}`;
  }

  function renderSidebar(course, activeChapterId, flat, filterText = '') {
    const q = filterText.trim().toLowerCase();
    const completedSet = getCompletedSet(course.id);
    const total = flat.length;
    const done = completedSet.size;
    const pct = total ? Math.round((done / total) * 100) : 0;

    let html = `
      <div class="sidebar-progress">
        <div style="font-weight:700;color:var(--w3-text);margin-bottom:4px;">${escapeHtml(course.title)}</div>
        <div style="display:flex;justify-content:space-between;">
          <span><strong>Progress:</strong> ${done} / ${total}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
    `;

    course.sections.forEach((sec, idx) => {
      const matching = sec.chapters.filter((ch) =>
        ch.title.toLowerCase().includes(q)
      );
      if (matching.length === 0) return;

      const hasActive = matching.some((c) => c.id === activeChapterId);
      const isCollapsed = !q && !hasActive && collapsedModules.has(`${course.id}-${idx}`);

      html += `<div class="mod-group ${isCollapsed ? 'collapsed' : ''}" data-mod-key="${course.id}-${idx}">`;
      html += `<button class="mod-header" type="button"><span>${escapeHtml(sec.title)}</span><span class="mod-chevron">&#9662;</span></button>`;
      html += `<div class="mod-links">`;
      matching.forEach((ch) => {
        const cls = ch.id === activeChapterId ? 'active' : '';
        const check = completedSet.has(ch.id) ? '<span class="done-check">&#10003;</span>' : '';
        html += `<a href="#${course.id}/${ch.id}" class="${cls}"><span>${escapeHtml(ch.title)}</span>${check}</a>`;
      });
      html += `</div></div>`;
    });

    sidebarEl.innerHTML = html || '<p style="padding:16px;font-size:13px;">No matching chapters.</p>';

    sidebarEl.querySelectorAll('.mod-header').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.mod-group');
        const key = group.dataset.modKey;
        if (group.classList.toggle('collapsed')) {
          collapsedModules.add(key);
        } else {
          collapsedModules.delete(key);
        }
      });
    });
  }

  function renderNavButtons(course, flat, currentIndex, chId) {
    const prev = currentIndex > 0 ? flat[currentIndex - 1] : null;
    const next = currentIndex < flat.length - 1 ? flat[currentIndex + 1] : null;
    const completedSet = getCompletedSet(course.id);
    const isDone = completedSet.has(chId);

    const prevBtn = prev
      ? `<a class="w3-btn" href="#${course.id}/${prev.id}">&#10094; Previous</a>`
      : `<span class="w3-btn disabled">&#10094; Previous</span>`;
    const completeBtn = `<button type="button" class="complete-btn ${isDone ? 'completed' : ''}" data-complete-btn>${isDone ? '&#10003; Completed' : 'Mark Complete'}</button>`;
    const nextBtn = next
      ? `<a class="w3-btn" href="#${course.id}/${next.id}">Next &#10095;</a>`
      : `<span class="w3-btn disabled">Next &#10095;</span>`;

    const html = `${prevBtn}${completeBtn}${nextBtn}`;
    topNavBtnsEl.innerHTML = html;
    bottomNavBtnsEl.innerHTML = html;

    document.querySelectorAll('[data-complete-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const set = getCompletedSet(course.id);
        if (set.has(chId)) set.delete(chId);
        else set.add(chId);
        saveCompletedSet(course.id, set);
        if (set.has(chId)) trackEvent('complete_chapter', { course_id: course.id, chapter_id: chId });
        renderNavButtons(course, flat, currentIndex, chId);
        renderSidebar(course, chId, flat, searchInput.value);
      });
    });
  }

  function enhanceCodeBlocks() {
    chapterBodyEl.querySelectorAll('.w3-code').forEach((block) => {
      const raw = block.textContent;
      const wrap = document.createElement('div');
      wrap.className = 'code-wrap';
      block.parentNode.insertBefore(wrap, block);
      wrap.appendChild(block);

      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-btn';
      copyBtn.type = 'button';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(raw);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = 'Copy'), 1500);
      });
      wrap.appendChild(copyBtn);

      let html = block.innerHTML;
      html = html.replace(/(\{\{[^}]+\}\})/g, '<span class="hl-must">$1</span>');
      html = html.replace(/(&lt;\/?)([a-zA-Z0-9-]+)/g, '$1<span class="hl-tag">$2</span>');
      block.innerHTML = html;
    });

    chapterBodyEl.querySelectorAll('.tryit-btn').forEach((btn) => {
      btn.innerHTML = 'Launch Live Lab &#9656;';
    });
  }

  function renderTocRail() {
    if (!tocRailEl) return;
    const headings = Array.from(chapterBodyEl.querySelectorAll('h2'));
    if (headings.length === 0) {
      tocRailEl.style.display = 'none';
      return;
    }
    tocRailEl.style.display = '';
    const items = headings
      .map((h, i) => {
        const id = `sec-${i}`;
        h.id = id;
        return `<li><a href="javascript:void(0)" data-toc-target="${id}">${escapeHtml(h.textContent)}</a></li>`;
      })
      .join('');
    tocRailEl.innerHTML = `<div class="toc-title">On This Page</div><ul class="toc-list">${items}</ul>`;
    tocRailEl.querySelectorAll('[data-toc-target]').forEach((link) => {
      link.addEventListener('click', () => {
        document.getElementById(link.dataset.tocTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  let currentRoute = null;

  function loadRoute() {
    currentRoute = parseRoute();
    const { course, chapterId, flat } = currentRoute;
    const chapter = course.chapters[chapterId];
    const idx = flat.findIndex((c) => c.id === chapterId);

    renderTopnav(course.id);
    if (chapterBreadcrumbEl) {
      chapterBreadcrumbEl.textContent = `${course.shortTitle} • ${chapter.section}`;
    }
    chapterBodyEl.innerHTML = chapter.html;
    enhanceCodeBlocks();
    renderTocRail();
    renderNavButtons(course, flat, idx, chapterId);
    renderSidebar(course, chapterId, flat, searchInput.value);
    document.title = `${chapter.title} — ${catalog.platformTitle || 'EthioTech Schools'}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && chapter.summary) metaDesc.setAttribute('content', chapter.summary);
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) canonicalLink.setAttribute('href', `https://ethiotech.schools/courses/${course.id}/${chapter.id}.html`);
    trackEvent('page_view', {
      page_title: document.title,
      page_path: `/courses/${course.id}/${chapter.id}.html`
    });
    sidebarEl.classList.remove('open');
    sidebarBackdrop?.classList.remove('open');
    window.scrollTo(0, 0);
    readingProgress.style.width = '0%';
  }

  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.round((window.scrollY / docH) * 100)) : 0;
    readingProgress.style.width = `${pct}%`;
  });

  window.addEventListener('hashchange', loadRoute);
  searchInput.addEventListener('input', (e) => {
    if (!currentRoute) return;
    renderSidebar(currentRoute.course, currentRoute.chapterId, currentRoute.flat, e.target.value);
  });
  menuToggle.addEventListener('click', () => {
    const isOpen = sidebarEl.classList.toggle('open');
    sidebarBackdrop?.classList.toggle('open', isOpen);
  });
  sidebarBackdrop?.addEventListener('click', () => {
    sidebarEl.classList.remove('open');
    sidebarBackdrop.classList.remove('open');
  });

  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem(THEME_KEY, String(isDark));
  });

  document.getElementById('fontUpBtn').addEventListener('click', () => {
    fontSize = Math.min(21, fontSize + 1);
    document.documentElement.style.setProperty('--reader-font-size', `${fontSize}px`);
    localStorage.setItem(FONT_KEY, String(fontSize));
  });

  document.getElementById('fontDownBtn').addEventListener('click', () => {
    fontSize = Math.max(13.5, fontSize - 1);
    document.documentElement.style.setProperty('--reader-font-size', `${fontSize}px`);
    localStorage.setItem(FONT_KEY, String(fontSize));
  });

  // --- Interactive Try It Yourself Simulator ---
  const modal = document.getElementById('tryitModal');
  const editor = document.getElementById('tryitEditor');
  const phoneScreen = document.getElementById('phoneScreen');
  const tryitTitle = document.getElementById('tryitTitle');
  const tabs = document.querySelectorAll('.tryit-tab');

  let activeTab = 'maml';
  let initialExample = null;
  let currentState = { maml: '', mass: '', data: '{}' };
  let liveDataObj = {};

  function evalExpr(expr, scope) {
    try {
      const keys = Object.keys(scope);
      const vals = Object.values(scope);
      const fn = new Function(...keys, `return (${expr});`);
      return fn(...vals);
    } catch {
      return '';
    }
  }

  function interpolate(str, scope) {
    return str.replace(/\{\{([^}]+)\}\}/g, (_, expr) => {
      const val = evalExpr(expr.trim(), scope);
      return val !== undefined && val !== null ? String(val) : '';
    });
  }

  function massToCss(mass) {
    return mass.replace(/([\d.]+)rpx/g, (_, n) => `${parseFloat(n) * 0.5}px`);
  }

  function renderMamlToHtml(maml, scope) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(`<root>${maml}</root>`, 'text/html');
    const root = doc.body.querySelector('root') || doc.body;

    function walk(node, localScope) {
      if (node.nodeType === Node.TEXT_NODE) return interpolate(node.textContent, localScope);
      if (node.nodeType !== Node.ELEMENT_NODE) return '';

      const tag = node.tagName.toLowerCase();
      const forAttr = node.getAttribute('ma:for');
      if (forAttr) {
        const arr = evalExpr(forAttr.replace(/^\{\{|\}\}$/g, '').trim(), localScope);
        if (!Array.isArray(arr)) return '';
        const itemVar = node.getAttribute('ma:for-item') || 'item';
        const indexVar = node.getAttribute('ma:for-index') || 'index';
        return arr
          .map((item, index) => {
            const clone = node.cloneNode(true);
            clone.removeAttribute('ma:for');
            clone.removeAttribute('ma:for-item');
            clone.removeAttribute('ma:for-index');
            clone.removeAttribute('ma:key');
            return walk(clone, { ...localScope, [itemVar]: item, [indexVar]: index });
          })
          .join('');
      }

      const ifAttr = node.getAttribute('ma:if');
      if (ifAttr && !evalExpr(ifAttr.replace(/^\{\{|\}\}$/g, '').trim(), localScope)) {
        return '';
      }

      if (tag === 'icon') {
        const type = node.getAttribute('type') || 'success';
        const size = node.getAttribute('size') || '24';
        const color = type === 'warn' ? '#e64340' : type === 'info' ? '#10aeff' : '#04AA6D';
        return `<span style="display:inline-flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:50%;background:${color};color:#fff;font-size:${Math.round(size * 0.6)}px;font-weight:bold;">&#10003;</span>`;
      }
      if (tag === 'progress') {
        const pct = node.getAttribute('percent') || '50';
        return `<div style="display:flex;align-items:center;gap:8px;"><div style="flex:1;height:6px;background:#e5e7eb;border-radius:4px;overflow:hidden;"><div style="width:${pct}%;height:100%;background:#04AA6D;"></div></div><span style="font-size:12px;">${pct}%</span></div>`;
      }
      if (tag === 'switch') {
        const checked = node.getAttribute('checked') === 'true' ? 'checked' : '';
        return `<input type="checkbox" ${checked} style="width:20px;height:20px;accent-color:#04AA6D;" />`;
      }

      const tagMap = {
        view: 'div', 'scroll-view': 'div', swiper: 'div', 'swiper-item': 'div',
        block: 'div', text: 'span', button: 'button', image: 'img', input: 'input',
        textarea: 'textarea', navigator: 'a'
      };
      const htmlTag = tagMap[tag] || 'div';
      const attrs = [];
      for (const attr of Array.from(node.attributes)) {
        if (attr.name.startsWith('ma:')) continue;
        if (attr.name === 'bindtap') {
          attrs.push(`data-bindtap="${attr.value}"`);
          continue;
        }
        attrs.push(`${attr.name}="${interpolate(attr.value, localScope)}"`);
      }
      if (htmlTag === 'img' || htmlTag === 'input') return `<${htmlTag} ${attrs.join(' ')} />`;
      const inner = Array.from(node.childNodes).map((c) => walk(c, localScope)).join('');
      return `<${htmlTag} ${attrs.join(' ')}>${inner}</${htmlTag}>`;
    }

    return Array.from(root.childNodes).map((c) => walk(c, scope)).join('');
  }

  function showToast(msg) {
    const existing = phoneScreen.querySelector('.macle-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'macle-toast';
    toast.textContent = msg;
    phoneScreen.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  }

  function runSimulator() {
    currentState[activeTab] = editor.value;
    try {
      liveDataObj = JSON.parse(currentState.data || '{}');
    } catch (err) {
      phoneScreen.innerHTML = `<div style="color:#b91c1c;padding:12px;font-size:13px;">Invalid Page.data JSON: ${escapeHtml(err.message)}</div>`;
      return;
    }

    const css = massToCss(currentState.mass);
    const html = renderMamlToHtml(currentState.maml, liveDataObj);
    phoneScreen.innerHTML = `<style>.phone-screen { font-family: sans-serif; } ${css}</style>${html}`;

    phoneScreen.querySelectorAll('[data-bindtap]').forEach((el) => {
      el.addEventListener('click', () => {
        const fnName = el.getAttribute('data-bindtap');
        if (fnName === 'increment' && typeof liveDataObj.count === 'number') {
          liveDataObj.count += 1;
          currentState.data = JSON.stringify(liveDataObj, null, 2);
          if (activeTab === 'data') editor.value = currentState.data;
          runSimulator();
        } else if (fnName === 'showDemoToast') {
          showToast('Saved! (ma.showToast)');
        } else if (fnName === 'pick') {
          showToast(`Selected: ${el.getAttribute('data-name') || 'Item'}`);
        } else {
          showToast(`Triggered bindtap="${fnName}"`);
        }
      });
    });
  }

  window.openTryIt = function (exId) {
    const ex = catalog.tryItExamples[exId];
    if (!ex) return;
    initialExample = ex;
    currentState = { maml: ex.maml, mass: ex.mass, data: ex.data || '{}' };
    tryitTitle.textContent = ex.title;
    activeTab = 'maml';
    tabs.forEach((t) => t.classList.toggle('active', t.dataset.tab === 'maml'));
    editor.value = currentState.maml;
    modal.classList.add('open');
    trackEvent('open_live_lab', { example_id: exId, example_title: ex.title });
    runSimulator();
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      currentState[activeTab] = editor.value;
      activeTab = tab.dataset.tab;
      tabs.forEach((t) => t.classList.toggle('active', t === tab));
      editor.value = currentState[activeTab];
    });
  });

  document.getElementById('resetTryItBtn').addEventListener('click', () => {
    if (!initialExample) return;
    currentState = { maml: initialExample.maml, mass: initialExample.mass, data: initialExample.data || '{}' };
    editor.value = currentState[activeTab];
    runSimulator();
  });

  document.getElementById('runTryItBtn').addEventListener('click', runSimulator);
  document.getElementById('closeTryItBtn').addEventListener('click', () => modal.classList.remove('open'));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      modal.classList.remove('open');
      return;
    }
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) || !currentRoute) return;
    if (e.key === '/') {
      e.preventDefault();
      searchInput.focus();
      return;
    }
    const { course, chapterId, flat } = currentRoute;
    const idx = flat.findIndex((c) => c.id === chapterId);
    if (e.key === 'ArrowRight' && idx < flat.length - 1) {
      window.location.hash = `#${course.id}/${flat[idx + 1].id}`;
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      window.location.hash = `#${course.id}/${flat[idx - 1].id}`;
    }
  });

  loadRoute();
})();
