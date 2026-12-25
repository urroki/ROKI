import {
  RESEARCH_CATEGORIES,
  RESEARCH_ARCHIVE,
  SELECTED_WRITING
} from './portfolio-data.js';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   1. STICKY HEADER & SCROLL-SPY
   ========================================================================== */
function initHeaderAndScrollSpy() {
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('[data-nav-section]');
  const sections = document.querySelectorAll('section[id]');

  const updateHeaderBorder = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  updateHeaderBorder();
  window.addEventListener('scroll', updateHeaderBorder, { passive: true });

  if (!sections.length || !navLinks.length) return;

  const spyObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!visible.length) return;
      const activeId = visible[0].target.id;
      for (const link of navLinks) {
        if (link.dataset.navSection === activeId) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-22% 0px -58% 0px', threshold: [0, 0.25, 0.5] }
  );

  for (const section of sections) {
    spyObserver.observe(section);
  }
}

/* ==========================================================================
   2. MOBILE NAVIGATION DRAWER (<dialog>)
   ========================================================================== */
function initMobileDrawer() {
  const drawer = document.getElementById('nav-drawer');
  const openBtn = document.getElementById('drawer-open');
  const closeBtn = document.getElementById('drawer-close');
  if (!drawer || !openBtn || !closeBtn) return;

  const scroller = drawer.querySelector('.nav-drawer-scroller');
  const sheet = drawer.querySelector('.nav-drawer-sheet');
  if (!scroller || !sheet) return;

  let pendingAnchor = null;

  async function openDrawer() {
    if (drawer.open) return;
    drawer.showModal();

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: 0, behavior: 'instant' });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }

    const maxLeft = scroller.scrollWidth - scroller.clientWidth;
    scroller.scrollTo({
      left: maxLeft,
      behavior: prefersReducedMotion() ? 'instant' : 'auto'
    });
  }

  function closeDrawer(targetHash = null) {
    if (!drawer.open) return;
    pendingAnchor = targetHash;

    if (prefersReducedMotion()) {
      drawer.close();
      openBtn.setAttribute('aria-expanded', 'false');
      if (pendingAnchor) {
        const el = document.querySelector(pendingAnchor);
        if (el) el.scrollIntoView({ behavior: 'instant' });
        pendingAnchor = null;
      }
      return;
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }

  if (!CSS.supports('animation-timeline: scroll()')) {
    scroller.addEventListener(
      'scroll',
      () => {
        const maxLeft = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
        const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / maxLeft));
        drawer.style.setProperty('--drawer-backdrop', String(ratio));
      },
      { passive: true }
    );
  }

  const visibleThreshold = 2 / Math.max(320, window.innerWidth);
  let hasEntered = false;

  const sheetObserver = new IntersectionObserver(
    (entries) => {
      if (!drawer.open) return;
      const entry = entries.at(-1);
      if (!entry) return;

      if (entry.intersectionRatio > 0.6) {
        hasEntered = true;
        openBtn.setAttribute('aria-expanded', 'true');
      } else if (hasEntered && entry.intersectionRatio < visibleThreshold) {
        hasEntered = false;
        const anchorToScroll = pendingAnchor;
        pendingAnchor = null;
        drawer.close();
        openBtn.setAttribute('aria-expanded', 'false');
        if (anchorToScroll) {
          requestAnimationFrame(() => {
            const targetEl = document.querySelector(anchorToScroll);
            if (targetEl) {
              targetEl.scrollIntoView({
                behavior: prefersReducedMotion() ? 'instant' : 'smooth'
              });
            }
          });
        }
      }
    },
    { root: drawer, threshold: [0, visibleThreshold, 0.65, 0.98] }
  );

  sheetObserver.observe(sheet);

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', () => closeDrawer());

  drawer.addEventListener('click', (event) => {
    const navAnchor = event.target.closest('a[href^="#"]');
    if (navAnchor) {
      event.preventDefault();
      closeDrawer(navAnchor.getAttribute('href'));
      return;
    }
    if (!sheet.contains(event.target)) {
      closeDrawer();
    }
  });

  drawer.addEventListener('cancel', (event) => {
    if (event.cancelable && !prefersReducedMotion()) {
      event.preventDefault();
      closeDrawer();
    }
  });

  drawer.addEventListener('close', () => {
    hasEntered = false;
    openBtn.setAttribute('aria-expanded', 'false');
  });
}

/* ==========================================================================
   3. MINIMAL RESEARCH ARCHIVE + INTERACTIVE DOSSIER DIALOG
   ========================================================================== */
function renderResearchRow(entry) {
  return `
    <article class="research-row">
      <div>
        <div class="research-meta">
          <span class="research-primary-cat">${escapeHtml(entry.primaryCategory)}</span>
          <span aria-hidden="true">&middot;</span>
          <time>${escapeHtml(entry.date)}</time>
        </div>
        <h3>${escapeHtml(entry.project)}</h3>
        <p class="research-summary">${escapeHtml(entry.summary)}</p>
        <div class="research-distinction">
          <div class="distinction-line">
            <span class="badge-verified">Verified</span>
            <span>${escapeHtml(entry.verifiedBrief)}</span>
          </div>
          <div class="distinction-line">
            <span class="badge-analysis">Analysis</span>
            <span>${escapeHtml(entry.analysisBrief)}</span>
          </div>
        </div>
      </div>

      <div class="research-actions">
        <button
          type="button"
          class="btn-minimal"
          data-open-dossier="${escapeHtml(entry.id)}"
        >
          <span>Dossier</span>
          <span class="visually-hidden">: ${escapeHtml(entry.project)}</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </article>
  `;
}

function initResearchArchive() {
  const filterBar = document.getElementById('research-filter-bar');
  const listEl = document.getElementById('research-list');
  const dossierDialog = document.getElementById('research-dossier');
  if (!filterBar || !listEl) return;

  let activeCategory = 'All';

  filterBar.innerHTML = RESEARCH_CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="filter-chip"
        data-category="${escapeHtml(cat.value)}"
        aria-pressed="${cat.value === activeCategory ? 'true' : 'false'}"
      >
        ${escapeHtml(cat.label)}
      </button>
    `
  ).join('');

  function renderList() {
    const filtered = RESEARCH_ARCHIVE.filter(
      (entry) =>
        activeCategory === 'All' || entry.categories.includes(activeCategory)
    );
    listEl.innerHTML = filtered.map(renderResearchRow).join('');
  }

  filterBar.addEventListener('click', (event) => {
    const chip = event.target.closest('.filter-chip');
    if (!chip) return;
    activeCategory = chip.dataset.category || 'All';
    for (const btn of filterBar.querySelectorAll('.filter-chip')) {
      btn.setAttribute(
        'aria-pressed',
        btn.dataset.category === activeCategory ? 'true' : 'false'
      );
    }
    renderList();
  });

  if (dossierDialog) {
    const modalMeta = document.getElementById('dossier-meta');
    const modalTitle = document.getElementById('dossier-title');
    const modalThesis = document.getElementById('dossier-thesis');
    const modalVerified = document.getElementById('dossier-verified-list');
    const modalAnalysis = document.getElementById('dossier-analysis-list');
    const modalXLink = document.getElementById('dossier-x-link');

    listEl.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-open-dossier]');
      if (!btn) return;
      const entry = RESEARCH_ARCHIVE.find(
        (item) => item.id === btn.dataset.openDossier
      );
      if (!entry) return;

      if (modalMeta) {
        modalMeta.textContent = `${entry.primaryCategory} · ${entry.date}`;
      }
      if (modalTitle) {
        modalTitle.textContent = entry.project;
      }
      if (modalThesis) {
        modalThesis.textContent = entry.thesis;
      }
      if (modalVerified) {
        modalVerified.innerHTML = entry.verifiedFacts
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('');
      }
      if (modalAnalysis) {
        modalAnalysis.innerHTML = entry.keyObservations
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join('');
      }
      if (modalXLink) {
        modalXLink.href = entry.xLink;
      }

      dossierDialog.showModal();
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dossierDialog.addEventListener('click', (event) => {
        if (event.target !== dossierDialog) return;
        const rect = dossierDialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) {
          dossierDialog.close();
        }
      });
    }
  }

  renderList();
}

/* ==========================================================================
   4. SELECTED WRITING
   ========================================================================== */
function initSelectedWriting() {
  const listEl = document.getElementById('writing-list');
  if (!listEl || !SELECTED_WRITING.length) return;

  listEl.innerHTML = SELECTED_WRITING.map(
    (post) => `
      <article class="writing-item">
        <div>
          <div class="writing-meta">
            <span>${escapeHtml(post.category)}</span> &middot; <time>${escapeHtml(post.date)}</time>
          </div>
          <h3>${escapeHtml(post.title)}</h3>
          <p class="writing-desc">${escapeHtml(post.description)}</p>
        </div>
        <div>
          <a
            class="btn-minimal"
            href="${escapeHtml(post.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Read</span>
            <span class="visually-hidden">: ${escapeHtml(post.title)}</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </article>
    `
  ).join('');
}

/* ==========================================================================
   5. DISCORD HANDLE COPY
   ========================================================================== */
function initDiscordCopy() {
  const copyBtn = document.getElementById('copy-discord-btn');
  const liveStatus = document.getElementById('clipboard-live-status');
  if (!copyBtn) return;

  const actionEl = copyBtn.querySelector('.channel-action');
  let timer = null;

  copyBtn.addEventListener('click', async () => {
    const handle = copyBtn.dataset.copyHandle || 'urroki';
    let copied = false;

    try {
      await navigator.clipboard.writeText(handle);
      copied = true;
    } catch {
      const input = document.createElement('input');
      input.value = handle;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      copied = document.execCommand('copy');
      input.remove();
    }

    if (copied) {
      copyBtn.classList.add('is-copied');
      if (actionEl) actionEl.textContent = 'Copied';
      if (liveStatus) {
        liveStatus.textContent = 'Copied Discord username urroki to clipboard.';
      }
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        copyBtn.classList.remove('is-copied');
        if (actionEl) actionEl.textContent = 'Copy';
      }, 2200);
    }
  });
}

/* ==========================================================================
   6. SUBTLE SCROLL REVEAL (Deferred via rAF to avoid Forced Reflow)
   ========================================================================== */
function initScrollReveals() {
  if (prefersReducedMotion()) return;

  requestAnimationFrame(() => {
    const targets = document.querySelectorAll('.reveal-on-scroll');
    if (!targets.length) return;

    const viewportH = window.innerHeight || 900;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    for (const el of targets) {
      if (el.getBoundingClientRect().top > viewportH * 0.96) {
        el.classList.add('reveal-pending');
        observer.observe(el);
      } else {
        el.classList.add('is-visible');
      }
    }
  });
}

initHeaderAndScrollSpy();
initMobileDrawer();
initResearchArchive();
initSelectedWriting();
initDiscordCopy();
initScrollReveals();
