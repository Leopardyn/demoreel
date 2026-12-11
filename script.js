// ==========================================================================
// LEO.LYRA | INTERACTIVE ENGINE
// In-Page 16:9 & 9:16 Cinema Player, Zero-Empty Smart Filters, MCP Comparator,
// Live NLE Scrubber, Contextual Cursor & International Timezone Telemetry.
// ==========================================================================

(function initPortfolio() {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // State
  let activeCategory = 'all';
  let activeAspect = 'all';
  let visibleProjects = [...data.projects];
  let currentModalIndex = 0;
  let lastFocusedEl = null;

  // Elements
  const siteHeader = document.getElementById('siteHeader');
  const filterBar = document.getElementById('filterBar');
  const filterPreview = document.getElementById('filterPreview');
  const filterPreviewImg = document.getElementById('filterPreviewImg');
  const aspectSwitch = document.getElementById('aspectSwitch');
  const bin = document.getElementById('bin');

  // Cinema Modal Elements
  const cinemaModal = document.getElementById('cinemaModal');
  const cinemaDialog = document.getElementById('cinemaDialog');
  const cinemaBackdrop = document.getElementById('cinemaBackdrop');
  const cinemaStage = document.getElementById('cinemaStage');
  const cinemaCounter = document.getElementById('cinemaCounter');
  const cinemaAspectBadge = document.getElementById('cinemaAspectBadge');
  const cinemaFrom = document.getElementById('cinemaFrom');
  const cinemaTo = document.getElementById('cinemaTo');
  const cinemaTitle = document.getElementById('cinemaTitle');
  const cinemaSubtitle = document.getElementById('cinemaSubtitle');
  const cinemaSummary = document.getElementById('cinemaSummary');
  const cinemaTools = document.getElementById('cinemaTools');
  const cinemaExtLink = document.getElementById('cinemaExtLink');
  const cinemaHireBtn = document.getElementById('cinemaHireBtn');
  const cinemaPrev = document.getElementById('cinemaPrev');
  const cinemaNext = document.getElementById('cinemaNext');
  const cinemaClose = document.getElementById('cinemaClose');

  function ytMaxThumb(ytId) {
    return `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`;
  }
  function ytHqThumb(ytId) {
    return `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
  }

  function wireSmartThumb(imgEl, ytId) {
    const hq = ytHqThumb(ytId);
    imgEl.addEventListener('error', () => {
      if (imgEl.src !== hq) imgEl.src = hq;
    }, { once: true });
    imgEl.addEventListener('load', () => {
      if (imgEl.naturalWidth > 0 && imgEl.naturalWidth <= 120 && imgEl.src !== hq) {
        imgEl.src = hq;
      }
    });
  }

  function runTransition(updateFn) {
    if (!prefersReducedMotion && typeof document.startViewTransition === 'function') {
      document.startViewTransition(updateFn);
    } else {
      updateFn();
    }
  }

  // ---------- 1. Zero-Empty Smart Filter Engine ----------
  function countMatching(catId, aspectId) {
    return data.projects.filter((p) => {
      const catMatch = catId === 'all' || p.categories.includes(catId);
      const aspMatch = aspectId === 'all' || p.aspect === aspectId;
      return catMatch && aspMatch;
    }).length;
  }

  // Ensures activeCategory + activeAspect ALWAYS yields >= 1 project
  function normalizeFilterState() {
    if (countMatching(activeCategory, activeAspect) === 0) {
      if (countMatching(activeCategory, 'all') > 0) {
        activeAspect = 'all';
      } else {
        activeCategory = 'all';
      }
    }
  }

  function renderAspectSwitch() {
    if (!aspectSwitch) return;
    aspectSwitch.innerHTML = '';

    const count16 = countMatching(activeCategory, '16:9');
    const count9 = countMatching(activeCategory, '9:16');
    const totalInCat = countMatching(activeCategory, 'all');

    // When both ratios exist in the active category, show interactive ratio tabs
    if (count16 > 0 && count9 > 0) {
      const options = [
        { id: 'all', label: `All Ratios (${totalInCat})` },
        { id: '16:9', label: `16:9 Cinema (${count16})` },
        { id: '9:16', label: `9:16 Vertical (${count9})` }
      ];

      options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `aspect-btn${activeAspect === opt.id ? ' is-active' : ''}`;
        btn.dataset.aspect = opt.id;
        btn.textContent = opt.label;
        btn.addEventListener('click', () => {
          if (activeAspect === opt.id) return;
          activeAspect = opt.id;
          hideFilterPreview();
          runTransition(syncAllFiltersAndGrid);
        });
        aspectSwitch.appendChild(btn);
      });
      return;
    }

    // When the selected category naturally contains only ONE ratio (e.g. Documentary = 16:9, AI = 9:16),
    // never show a dead 0-count ratio button; display the format badge + a 1-click "All Formats" reset!
    const nativeRatio = count9 > 0 ? '9:16 Vertical Track' : '16:9 Cinema Track';
    const badge = document.createElement('span');
    badge.className = 'aspect-locked-pill';
    badge.textContent = `${nativeRatio} (${totalInCat})`;
    aspectSwitch.appendChild(badge);

    if (activeCategory !== 'all' || activeAspect !== 'all') {
      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'aspect-btn';
      resetBtn.textContent = `All Cuts (${data.projects.length})`;
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        activeAspect = 'all';
        hideFilterPreview();
        runTransition(syncAllFiltersAndGrid);
      });
      aspectSwitch.appendChild(resetBtn);
    }
  }

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = '';

    data.categories.forEach((cat) => {
      const countInActiveAspect = countMatching(cat.id, activeAspect);

      // Never display a category pill with 0 results for the active ratio!
      if (countInActiveAspect === 0) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${cat.id === activeCategory ? ' is-active' : ''}`;
      btn.dataset.filter = cat.id;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.id === activeCategory));

      const previewSrc = cat.customPreview || (cat.previewId ? ytHqThumb(cat.previewId) : '');
      if (previewSrc) {
        btn.dataset.preview = previewSrc;
      }

      const labelText = cat.id === 'all' && activeAspect !== 'all'
        ? `All ${activeAspect}`
        : cat.label;

      btn.innerHTML = `
        <span>${labelText}</span>
        <span class="filter-count">${countInActiveAspect}</span>
      `;

      btn.addEventListener('click', () => {
        if (activeCategory === cat.id) return;
        activeCategory = cat.id;
        // If this specific category only has one aspect ratio anyway, release any manual aspect lock
        // so all sibling categories stay immediately accessible in the filter bar!
        const c16 = countMatching(cat.id, '16:9');
        const c9 = countMatching(cat.id, '9:16');
        if (cat.id !== 'all' && (c16 === 0 || c9 === 0)) {
          activeAspect = 'all';
        }
        hideFilterPreview();
        runTransition(syncAllFiltersAndGrid);
      });

      if (previewSrc) {
        btn.addEventListener('mouseenter', () => showFilterPreview(btn, cat.label));
        btn.addEventListener('mouseleave', hideFilterPreview);
      }

      filterBar.appendChild(btn);
    });

    // When browsing a specific ratio (e.g. 16:9 Cinema or 9:16 Vertical), offer a clear pill to view all formats again
    if (activeAspect !== 'all') {
      const showAllBtn = document.createElement('button');
      showAllBtn.type = 'button';
      showAllBtn.className = 'filter-btn filter-btn--reset';
      showAllBtn.innerHTML = `<span>↺ All Formats</span><span class="filter-count">${data.projects.length}</span>`;
      showAllBtn.addEventListener('click', () => {
        activeAspect = 'all';
        activeCategory = 'all';
        hideFilterPreview();
        runTransition(syncAllFiltersAndGrid);
      });
      filterBar.appendChild(showAllBtn);
    }
  }

  function showFilterPreview(btn, label) {
    if (!filterPreview || !filterPreviewImg) return;
    const rect = btn.getBoundingClientRect();
    const previewWidth = 184;
    const clampedLeft = Math.min(
      Math.max(16, rect.left + rect.width / 2 - previewWidth / 2),
      window.innerWidth - previewWidth - 16
    );
    filterPreviewImg.src = btn.dataset.preview;
    filterPreviewImg.alt = `${label} category preview`;
    filterPreview.style.left = `${clampedLeft}px`;
    filterPreview.style.top = `${rect.bottom + 10}px`;
    filterPreview.classList.add('is-visible');
  }

  function hideFilterPreview() {
    if (filterPreview) filterPreview.classList.remove('is-visible');
  }

  window.addEventListener('scroll', hideFilterPreview, { passive: true });

  // ---------- 2. Render Media Bin Cards ----------
  function renderProjects() {
    if (!bin) return;
    visibleProjects = data.projects.filter((p) => {
      const catMatch = activeCategory === 'all' || p.categories.includes(activeCategory);
      const aspMatch = activeAspect === 'all' || p.aspect === activeAspect;
      return catMatch && aspMatch;
    });

    const allVisibleAreVertical = visibleProjects.length > 0 && visibleProjects.every((p) => p.aspect === '9:16');
    const isVerticalOnly = activeAspect === '9:16' || (activeCategory !== 'all' && allVisibleAreVertical);
    bin.classList.toggle('is-vertical-mode', isVerticalOnly);
    bin.innerHTML = '';

    visibleProjects.forEach((project, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      const isFeatured = project.featured && activeCategory === 'all' && activeAspect === 'all';
      card.className = `clip-card${isFeatured ? ' clip-card--featured' : ''}${isVerticalOnly ? ' is-vertical-card' : ''}`;
      card.dataset.aspect = project.aspect;
      card.dataset.cursor = `▶ PLAY ${project.aspect}`;
      card.style.animationDelay = `${Math.min(idx * 35, 280)}ms`;
      card.setAttribute('aria-label', `Play ${project.title} (${project.aspect}) in cinema player`);

      const toolsMarkup = (project.tools || [])
        .slice(0, 2)
        .map((t) => `<span class="clip-tool-chip">${t}</span>`)
        .join('');

      const needsBlurBackdrop = project.aspect === '9:16' && !isVerticalOnly;
      const thumbSrc = project.customThumb || ytMaxThumb(project.ytId);
      const blurSrc = project.customThumb || ytHqThumb(project.ytId);

      card.innerHTML = `
        <div class="clip-media">
          ${needsBlurBackdrop ? `<img class="clip-img-bg" src="${blurSrc}" alt="" aria-hidden="true" loading="lazy">` : ''}
          <img class="clip-img-main" src="${thumbSrc}" alt="${project.alt}" loading="${idx < 4 ? 'eager' : 'lazy'}">
          <div class="clip-scrim"></div>
          <div class="clip-top-hud">
            <span class="card-lineage">
              <span>${project.lineageFrom}</span>
              <span class="card-lineage-arrow">→</span>
              <span>${project.lineageTo}</span>
            </span>
            <span class="card-aspect-badge">${project.aspect === '9:16' ? '9:16 SHORT' : '16:9 HD'}</span>
          </div>
          <span class="clip-play-trigger" aria-hidden="true">▶</span>
        </div>
        <div class="clip-body">
          <h3>${project.title}</h3>
          <p class="clip-sub">${project.subtitle}</p>
          <div class="clip-footer">
            <span class="clip-cat">${project.categoryLabel}</span>
            <div class="clip-tools-mini">${toolsMarkup}</div>
          </div>
        </div>
      `;

      if (!project.customThumb) {
        const mainImg = card.querySelector('.clip-img-main');
        wireSmartThumb(mainImg, project.ytId);
      }

      card.addEventListener('click', () => {
        openCinemaByIndex(idx, card);
      });

      bin.appendChild(card);
    });

    bindCursorTargets();
  }

  function syncAllFiltersAndGrid() {
    normalizeFilterState();
    renderAspectSwitch();
    renderFilters();
    renderProjects();
  }

  // ---------- 3. Render MCP Lab & Early Work Vault ----------
  function renderStaticSections() {
    const labGrid = document.getElementById('labGrid');
    if (labGrid && data.mcpLab) {
      labGrid.innerHTML = data.mcpLab.map((item) => `
        <article class="lab-card">
          <div class="lab-card-top">
            <span class="lab-step">${item.step}</span>
            <span class="lab-tag">${item.tag}</span>
          </div>
          <div class="lab-lineage">
            <span>${item.from}</span>
            <span class="lab-lineage-arrow">→</span>
            <span>${item.to}</span>
          </div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </article>
      `).join('');
    }

    const galleryGrid = document.getElementById('galleryGrid');
    if (galleryGrid && data.earlyWork) {
      galleryGrid.innerHTML = data.earlyWork.map((piece) => `
        <button
          type="button"
          class="gallery-item${piece.tall ? ' gallery-item--tall' : ''}"
          data-full="${piece.full}"
          data-caption="${piece.caption}"
          data-alt="${piece.alt}">
          <img src="${piece.thumb}" alt="${piece.alt}" loading="lazy">
        </button>
      `).join('');
    }
  }

  // ---------- 4. In-Page Cinema Modal (16:9 & 9:16 Adaptive) ----------
  function populateCinemaProject(project, index, total) {
    cinemaDialog.dataset.aspect = project.aspect;
    const pad = (n) => String(n).padStart(2, '0');
    cinemaCounter.textContent = `CUT ${pad(index + 1)} / ${pad(total)}`;
    cinemaAspectBadge.textContent = project.aspect === '9:16' ? '9:16 VERTICAL STUDIO' : '16:9 CINEMA MONITOR';

    cinemaFrom.textContent = project.lineageFrom;
    cinemaTo.textContent = project.lineageTo;
    cinemaTitle.textContent = project.title;
    cinemaSubtitle.textContent = project.subtitle;
    cinemaSummary.textContent = project.summary;
    cinemaExtLink.href = project.url;

    cinemaTools.innerHTML = (project.tools || [])
      .map((t) => `<span class="stack-pill">${t}</span>`)
      .join('');

    cinemaStage.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${project.ytId}?autoplay=1&rel=0&modestbranding=1&playsinline=1"
        title="${project.title} video player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen></iframe>
    `;
  }

  function openCinemaByIndex(index, triggerEl) {
    if (typeof setHeroSound === 'function' && isHeroUnmuted) {
      setHeroSound(false);
    }
    if (!visibleProjects.length) visibleProjects = [...data.projects];
    currentModalIndex = ((index % visibleProjects.length) + visibleProjects.length) % visibleProjects.length;
    lastFocusedEl = triggerEl || document.activeElement;

    populateCinemaProject(visibleProjects[currentModalIndex], currentModalIndex, visibleProjects.length);
    cinemaModal.classList.add('is-open');
    cinemaModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    cinemaClose.focus();
  }

  function openFlagshipReel(triggerEl) {
    const idxInVisible = visibleProjects.findIndex((p) => p.ytId === data.profile.showreelId);
    if (idxInVisible >= 0) {
      openCinemaByIndex(idxInVisible, triggerEl);
    } else {
      activeCategory = 'all';
      activeAspect = 'all';
      syncAllFiltersAndGrid();
      openCinemaByIndex(0, triggerEl);
    }
  }

  function closeCinema() {
    if (!cinemaModal.classList.contains('is-open')) return;
    cinemaModal.classList.remove('is-open');
    cinemaModal.setAttribute('aria-hidden', 'true');
    cinemaStage.innerHTML = '';
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (cinemaPrev) {
    cinemaPrev.addEventListener('click', () => {
      openCinemaByIndex(currentModalIndex - 1, lastFocusedEl);
    });
  }
  if (cinemaNext) {
    cinemaNext.addEventListener('click', () => {
      openCinemaByIndex(currentModalIndex + 1, lastFocusedEl);
    });
  }
  if (cinemaClose) cinemaClose.addEventListener('click', closeCinema);
  if (cinemaBackdrop) cinemaBackdrop.addEventListener('click', closeCinema);

  if (cinemaHireBtn) {
    cinemaHireBtn.addEventListener('click', () => {
      const current = visibleProjects[currentModalIndex];
      closeCinema();
      const contactMsg = document.getElementById('contactContextMsg');
      const directMailBtn = document.getElementById('directMailBtn');
      if (current && contactMsg && directMailBtn) {
        contactMsg.innerHTML = `Interested in a cut like <strong>${current.title} (${current.aspect})</strong>? Send your brief or raw footage link, and I will reply within 24 hours.`;
        const subject = encodeURIComponent(`Project Inquiry: Cut inspired by "${current.title}" (${current.aspect})`);
        directMailBtn.href = `mailto:${data.profile.email}?subject=${subject}`;
      }
      const contactSection = document.getElementById('contact');
      if (contactSection) contactSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  }

  ['heroPlayReel', 'headerReelBtn', 'mobileReelBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => openFlagshipReel(btn));
    }
  });

  // ---------- 5. Early Design Vault Modal & Lightbox ----------
  function initGalleryVault() {
    const openBtn = document.getElementById('openGallery');
    const modal = document.getElementById('galleryModal');
    const backdrop = document.getElementById('galleryBackdrop');
    const closeBtn = document.getElementById('galleryClose');
    const grid = document.getElementById('galleryGrid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxBack = document.getElementById('lightboxBack');

    if (!openBtn || !modal || !grid) return;
    let vaultTrigger = null;

    function openVault() {
      vaultTrigger = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function closeVault() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
      if (vaultTrigger && typeof vaultTrigger.focus === 'function') vaultTrigger.focus();
    }

    function openPiece(src, caption, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || caption;
      lightboxCaption.textContent = caption;
      lightbox.classList.add('is-open');
      lightboxBack.focus();
    }

    function closePiece() {
      lightbox.classList.remove('is-open');
    }

    openBtn.addEventListener('click', openVault);
    closeBtn.addEventListener('click', closeVault);
    backdrop.addEventListener('click', closeVault);
    lightboxBack.addEventListener('click', closePiece);

    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.gallery-item');
      if (!btn) return;
      openPiece(btn.dataset.full, btn.dataset.caption, btn.dataset.alt);
    });

    document.addEventListener('keydown', (e) => {
      if (cinemaModal.classList.contains('is-open')) {
        if (e.key === 'Escape') closeCinema();
        else if (e.key === 'ArrowRight') openCinemaByIndex(currentModalIndex + 1, lastFocusedEl);
        else if (e.key === 'ArrowLeft') openCinemaByIndex(currentModalIndex - 1, lastFocusedEl);
        return;
      }
      if (e.key === 'Escape') {
        if (lightbox.classList.contains('is-open')) closePiece();
        else if (modal.classList.contains('is-open')) closeVault();
      }
    });
  }

  // ---------- 6. Interactive MCP Workflow Comparator ----------
  function initMcpComparator() {
    const compBtns = document.querySelectorAll('.comp-btn');
    const fills = document.querySelectorAll('.comp-fill');
    const vals = document.querySelectorAll('.comp-val');
    if (!compBtns.length) return;

    compBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        compBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        fills.forEach((fill) => {
          const pct = mode === 'mcp' ? fill.dataset.mcp : fill.dataset.trad;
          fill.style.width = `${pct}%`;
        });

        vals.forEach((val) => {
          val.textContent = mode === 'mcp' ? val.dataset.mcpText : val.dataset.tradText;
        });
      });
    });
  }

  // ---------- 7. Live NLE Scrubber & Chapter Jumpers ----------
  function initHeroTimeline() {
    const track = document.getElementById('heroScrubTrack');
    const fill = document.getElementById('heroScrubFill');
    const head = document.getElementById('heroScrubHead');
    const markers = document.querySelectorAll('.tl-marker');
    if (!track || !fill || !head) return;

    let progress = 12;
    let isScrubbing = false;
    let lastTick = performance.now();

    function applyProgress(pct) {
      progress = Math.max(0, Math.min(100, pct));
      fill.style.width = `${progress}%`;
      head.style.left = `${progress}%`;
      track.setAttribute('aria-valuenow', String(Math.round(progress)));

      const activeIdx = Math.min(3, Math.floor(progress / 25));
      markers.forEach((m, i) => m.classList.toggle('is-active', i === activeIdx));
    }

    function tick(now) {
      const dt = (now - lastTick) / 1000;
      lastTick = now;
      if (!isScrubbing && !prefersReducedMotion) {
        applyProgress((progress + dt * 4.2) % 100);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    function scrubFromEvent(clientX) {
      const rect = track.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      applyProgress(pct);
    }

    track.addEventListener('pointerdown', (e) => {
      isScrubbing = true;
      track.setPointerCapture(e.pointerId);
      scrubFromEvent(e.clientX);
    });
    track.addEventListener('pointermove', (e) => {
      if (isScrubbing) scrubFromEvent(e.clientX);
    });
    track.addEventListener('pointerup', () => { isScrubbing = false; });
    track.addEventListener('pointercancel', () => { isScrubbing = false; });

    markers.forEach((marker, idx) => {
      marker.addEventListener('click', () => {
        applyProgress(idx * 25 + 5);
        const filterTarget = marker.dataset.jumpFilter;
        if (filterTarget === 'all') {
          openFlagshipReel(marker);
          return;
        }
        activeCategory = filterTarget;
        activeAspect = 'all';
        syncAllFiltersAndGrid();
        const workEl = document.getElementById('work');
        if (workEl) workEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    });
  }

  // ---------- 8. Header Scroll State, Active Nav Spy & 24fps Timecode ----------
  function initScrollAndTelemetry() {
    const tcEl = document.getElementById('tcReadout');
    const start = performance.now();
    const fps = 24;

    function updateHeader() {
      if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', window.scrollY > 36);
      }
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    const navLinks = document.querySelectorAll('[data-nav]');
    const sections = ['work', 'lab', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.nav === id);
          });
        });
      }, { rootMargin: '-35% 0px -50% 0px' });

      sections.forEach((sec) => observer.observe(sec));
    }

    if (tcEl) {
      function tickTc(now) {
        const sessionFrames = Math.floor(((now - start) / 1000) * fps);
        const scrollFrames = Math.floor(window.scrollY * 0.35);
        const total = sessionFrames + scrollFrames;
        const hh = Math.floor(total / (3600 * fps));
        const mm = Math.floor((total / (60 * fps)) % 60);
        const ss = Math.floor((total / fps) % 60);
        const ff = total % fps;
        const pad = (n) => String(n).padStart(2, '0');
        tcEl.textContent = `${pad(hh)}:${pad(mm)}:${pad(ss)}:${pad(ff)}`;
        requestAnimationFrame(tickTc);
      }
      requestAnimationFrame(tickTc);
    }

    const rioClock = document.getElementById('rioClock');
    if (rioClock) {
      function updateRioTime() {
        try {
          const timeStr = new Intl.DateTimeFormat('en-US', {
            timeZone: 'America/Sao_Paulo',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }).format(new Date());
          rioClock.textContent = `● Local time in Rio: ${timeStr} · Synced with US & EU`;
        } catch (_) {
          rioClock.textContent = '● Synced with US East & EU working hours';
        }
      }
      updateRioTime();
      setInterval(updateRioTime, 30000);
    }
  }

  // ---------- 9. 1-Click Copy Email ----------
  function initCopyEmail() {
    const copyBtn = document.getElementById('copyEmailBtn');
    const statusEl = document.getElementById('copyEmailStatus');
    if (!copyBtn || !statusEl) return;

    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.classList.add('is-copied');
        statusEl.textContent = 'Copied! ✓';
        setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          statusEl.textContent = 'Copy Email';
        }, 2400);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // ---------- 10. Custom Contextual Cursor ----------
  const cursorBadge = document.getElementById('cursorBadge');
  const cursorBadgeText = document.getElementById('cursorBadgeText');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (cursorBadge && hasFinePointer && !prefersReducedMotion) {
    window.addEventListener('pointermove', (e) => {
      cursorBadge.style.left = `${e.clientX}px`;
      cursorBadge.style.top = `${e.clientY}px`;
    }, { passive: true });
  }

  function bindCursorTargets() {
    if (!cursorBadge || !cursorBadgeText || !hasFinePointer || prefersReducedMotion) return;
    document.querySelectorAll('[data-cursor]').forEach((el) => {
      if (el.dataset.cursorBound) return;
      el.dataset.cursorBound = '1';
      el.addEventListener('pointerenter', () => {
        cursorBadgeText.textContent = el.dataset.cursor;
        cursorBadge.classList.add('is-visible');
      });
      el.addEventListener('pointerleave', () => {
        cursorBadge.classList.remove('is-visible');
      });
    });
  }

  // Hero background YouTube API controller (Unmute/Mute live reel + Clean View mode)
  const heroVideoFrame = document.getElementById('heroVideoFrame');
  const heroSoundBtn = document.getElementById('heroSoundBtn');
  const heroSoundLabel = document.getElementById('heroSoundLabel');
  const heroFocusBtn = document.getElementById('heroFocusBtn');
  const heroSection = document.getElementById('heroSection');
  let isHeroUnmuted = false;

  function sendHeroYtCommand(func, args = []) {
    if (!heroVideoFrame || !heroVideoFrame.contentWindow) return;
    heroVideoFrame.contentWindow.postMessage(
      JSON.stringify({ event: 'command', func, args }),
      '*'
    );
  }

  function setHeroSound(unmuted) {
    isHeroUnmuted = unmuted;
    if (heroSoundBtn) heroSoundBtn.setAttribute('aria-pressed', String(unmuted));
    if (heroSoundLabel) heroSoundLabel.textContent = unmuted ? 'Mute Reel' : 'Unmute Reel';
    if (unmuted) {
      sendHeroYtCommand('unMute');
      sendHeroYtCommand('setVolume', [100]);
      sendHeroYtCommand('playVideo');
    } else {
      sendHeroYtCommand('mute');
    }
  }

  if (heroSoundBtn) {
    heroSoundBtn.addEventListener('click', () => {
      if (window.location.protocol === 'file:') {
        // Local file:// protocol blocks YouTube iframe embeds; open modal fallback or prompt HTTP
        openFlagshipReel(heroSoundBtn);
        return;
      }
      setHeroSound(!isHeroUnmuted);
    });
  }

  if (heroFocusBtn && heroSection) {
    heroFocusBtn.addEventListener('click', () => {
      const next = !heroSection.classList.contains('is-clean-view');
      heroSection.classList.toggle('is-clean-view', next);
      heroFocusBtn.setAttribute('aria-pressed', String(next));
      heroFocusBtn.querySelector('span').textContent = next ? 'Show Info' : 'Clean View';
    });
  }
  renderStaticSections();
  syncAllFiltersAndGrid();
  initGalleryVault();
  initMcpComparator();
  initHeroTimeline();
  initScrollAndTelemetry();
  initCopyEmail();
  bindCursorTargets();
})();
