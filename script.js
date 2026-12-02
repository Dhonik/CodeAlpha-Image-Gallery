'use strict';

(() => {
  /* ------------------------------------------------------------------------
   * Constants & Configuration
   * ---------------------------------------------------------------------- */
  const CATEGORY_ALL = 'All';
  const CATEGORIES = ['All', 'Nature', 'Architecture', 'Technology', 'People'];
  const FILTER_TRANSITION_MS = 180;
  const LIGHTBOX_CLOSE_MS = 320;
  const REVEAL_STAGGER_MS = 45;
  const REVEAL_MAX_STAGGER = 6;
  const REVEAL_CLEANUP_MS = 420;
  const SWIPE_THRESHOLD_PX = 48;
  const SWIPE_AXIS_RATIO = 1.2;
  const SCROLL_RESIZE_DEBOUNCE_MS = 120;

  const ASPECT_DIMS = {
    landscape: { w: 800, h: 600, fullW: 1600, fullH: 1200, cls: '' },
    portrait: { w: 800, h: 1000, fullW: 1600, fullH: 2000, cls: 'card--portrait' },
    tall: { w: 800, h: 1067, fullW: 1600, fullH: 2134, cls: 'card--tall' },
  };

  /**
   * Builds a deterministic Picsum URL for seeded entries and error fallbacks.
   * @param {string} slug - Unique deterministic seed string.
   * @param {number} width - Requested pixel width.
   * @param {number} height - Requested pixel height.
   * @returns {string} Picsum photo URL.
   */
  const buildPicsumUrl = (slug, width, height) =>
    `https://picsum.photos/seed/${encodeURIComponent(slug)}/${width}/${height}`;

  /**
   * Creates an image entry with responsive grid and lightbox sources.
   * @param {object} config - Item metadata configuration.
   * @returns {object} Normalized gallery item object.
   */
  const createPhotoItem = ({ id, unsplashId, slug, title, category, alt, aspect }) => {
    const dims = ASPECT_DIMS[aspect] || ASPECT_DIMS.landscape;
    const src = unsplashId
      ? `https://images.unsplash.com/photo-${unsplashId}?w=${dims.w}&q=80&auto=format&fit=crop`
      : buildPicsumUrl(slug, dims.w, dims.h);
    const srcFull = unsplashId
      ? `https://images.unsplash.com/photo-${unsplashId}?w=${dims.fullW}&q=85&auto=format&fit=crop`
      : buildPicsumUrl(slug, dims.fullW, dims.fullH);

    return {
      id,
      src,
      srcFull,
      fallback: buildPicsumUrl(`${id}-fallback`, dims.w, dims.h),
      fallbackFull: buildPicsumUrl(`${id}-fallback`, dims.fullW, dims.fullH),
      title,
      category,
      alt,
      aspect,
    };
  };

  /* ------------------------------------------------------------------------
   * Curated Collection Data (20 Works across 4 Disciplines)
   * ---------------------------------------------------------------------- */
  const DATA = [
    createPhotoItem({
      id: 'nat-01',
      unsplashId: '1501854140801-50d01698950b',
      title: 'Emerald Valley Mist',
      category: 'Nature',
      alt: 'Aerial view over a deep green mountain valley shrouded in low morning mist',
      aspect: 'landscape',
    }),
    createPhotoItem({
      id: 'arc-01',
      unsplashId: '1486406146926-c627a92ad1ab',
      title: 'Glass Monolith',
      category: 'Architecture',
      alt: 'Upward perspective of a steel and glass skyscraper facade reflecting overcast skies',
      aspect: 'tall',
    }),
    createPhotoItem({
      id: 'tec-01',
      unsplashId: '1518770660439-4636190af475',
      title: 'Silicon Traces',
      category: 'Technology',
      alt: 'Macro close-up of a dark printed circuit board illuminated with subtle cool blue light',
      aspect: 'landscape',
    }),
    createPhotoItem({
      id: 'ppl-01',
      unsplashId: '1534528741775-53994a69daeb',
      title: 'Quiet Studio Light',
      category: 'People',
      alt: 'Editorial studio portrait of a young woman lit by soft directional key light',
      aspect: 'portrait',
    }),
    createPhotoItem({
      id: 'nat-02',
      unsplashId: '1487740274884-da5689ed791b',
      title: 'Timberline Fog',
      category: 'Nature',
      alt: 'Evergreen pine ridge fading into dense slate-grey mountain fog at dusk',
      aspect: 'tall',
    }),
    createPhotoItem({
      id: 'arc-02',
      slug: 'lumen-concrete-atrium',
      title: 'Concrete Atrium',
      category: 'Architecture',
      alt: 'Minimalist brutalist concrete interior hall shaped by crisp geometric daylight',
      aspect: 'portrait',
    }),
    createPhotoItem({
      id: 'tec-02',
      unsplashId: '1516724562728-afc824a36e84',
      title: 'Optical Precision',
      category: 'Technology',
      alt: 'Matte black prime camera lens resting on a dark studio surface',
      aspect: 'landscape',
    }),
    createPhotoItem({
      id: 'ppl-02',
      slug: 'lumen-studio-profile',
      title: 'Profile in Shadow',
      category: 'People',
      alt: 'Low-key profile portrait framed against a deep charcoal studio backdrop',
      aspect: 'tall',
    }),
    createPhotoItem({
      id: 'nat-03',
      unsplashId: '1446031951969-354c9c482c64',
      title: 'Canopy Silence',
      category: 'Nature',
      alt: 'Tall woodland trunks filtering soft diffused sunlight onto forest moss',
      aspect: 'portrait',
    }),
    createPhotoItem({
      id: 'arc-03',
      unsplashId: '1616606484004-5ef3cc46e39d',
      title: 'Carved Stone Pavilion',
      category: 'Architecture',
      alt: 'Weathered carved stone colonnade casting rhythmic afternoon shadows',
      aspect: 'landscape',
    }),
    createPhotoItem({
      id: 'tec-03',
      unsplashId: '1555066931-4365d14bab8c',
      title: 'Midnight Syntax',
      category: 'Technology',
      alt: 'Open laptop screen displaying structured source code in a dimly lit workspace',
      aspect: 'landscape',
    }),
    createPhotoItem({
      id: 'ppl-03',
      slug: 'lumen-street-walk',
      title: 'Evening Crosswalk',
      category: 'People',
      alt: 'Pedestrian silhouette crossing a wet city street illuminated by warm storefront glow',
      aspect: 'landscape',
    }),
    createPhotoItem({
      id: 'nat-04',
      unsplashId: '1440635592348-167b1b30296f',
      title: 'Highland Horizon',
      category: 'Nature',
      alt: 'Expansive mountain ridge line beneath atmospheric twilight clouds',
      aspect: 'landscape',
    }),
    createPhotoItem({
      id: 'arc-04',
      slug: 'lumen-spiral-stair',
      title: 'Helical Stairwell',
      category: 'Architecture',
      alt: 'Top-down architectural view of a sweeping minimalist spiral staircase',
      aspect: 'tall',
    }),
    createPhotoItem({
      id: 'tec-04',
      unsplashId: '1498050108023-c5249f4df085',
      title: 'Desk Architecture',
      category: 'Technology',
      alt: 'Minimal engineering desk setup with laptop and clean ambient workspace lighting',
      aspect: 'portrait',
    }),
    createPhotoItem({
      id: 'ppl-04',
      slug: 'lumen-monochrome-gaze',
      title: 'Monochrome Study',
      category: 'People',
      alt: 'High-contrast black and white portrait capturing calm natural expression',
      aspect: 'portrait',
    }),
    createPhotoItem({
      id: 'nat-05',
      slug: 'lumen-fjord-mist',
      title: 'Nordic Fjord Stillness',
      category: 'Nature',
      alt: 'Glacial fjord waters reflecting steep dark cliffs under soft northern mist',
      aspect: 'tall',
    }),
    createPhotoItem({
      id: 'arc-05',
      slug: 'lumen-glass-pavilion',
      title: 'Cantilevered Dusk',
      category: 'Architecture',
      alt: 'Contemporary architectural pavilion glowing warmly against a twilight skyline',
      aspect: 'landscape',
    }),
    createPhotoItem({
      id: 'tec-05',
      unsplashId: '1461749280684-dccba630e2f6',
      title: 'Terminal Glow',
      category: 'Technology',
      alt: 'Angled close-up of dark-mode software code rendered on a crisp monitor',
      aspect: 'landscape',
    }),
    createPhotoItem({
      id: 'ppl-05',
      slug: 'lumen-window-light',
      title: 'Window Light',
      category: 'People',
      alt: 'Candid portrait beside a tall studio window with soft natural falloff',
      aspect: 'tall',
    }),
  ];

  /* ------------------------------------------------------------------------
   * Application State & Cached DOM References
   * ---------------------------------------------------------------------- */
  const state = {
    currentFilter: CATEGORY_ALL,
    currentIndex: 0,
    isOpen: false,
  };

  let refs = null;
  let revealObserver = null;
  let filterTimer = null;
  let closeTimer = null;
  let lastTriggerEl = null;
  let swipeStart = null;

  /**
   * Queries and validates all required DOM references once at startup.
   * @returns {object|null} Cached refs object or null if required nodes are missing.
   */
  const cacheDomRefs = () => {
    const query = (selector) => document.querySelector(selector);
    const cached = {
      filterList: query('#filter-list'),
      filterButtons: Array.from(document.querySelectorAll('.filter-chip')),
      grid: query('#gallery-grid'),
      emptyState: query('#empty-state'),
      resetFilterBtn: query('#reset-filter-btn'),
      heroCount: query('#hero-count'),
      liveStatus: query('#live-status'),
      lightbox: query('#lightbox'),
      lightboxStage: query('#lightbox-stage'),
      lightboxFigure: query('#lightbox-figure'),
      lightboxImg: query('#lightbox-img'),
      lightboxCategory: query('#lightbox-category'),
      lightboxTitle: query('#lightbox-title'),
      lightboxCounter: query('#lightbox-counter'),
      lightboxClose: query('#lightbox-close'),
      lightboxPrev: query('#lightbox-prev'),
      lightboxNext: query('#lightbox-next'),
    };

    const hasAll = Object.values(cached).every((val) =>
      Array.isArray(val) ? val.length > 0 : Boolean(val)
    );
    return hasAll ? cached : null;
  };

  /* ------------------------------------------------------------------------
   * Utilities & State Selectors
   * ---------------------------------------------------------------------- */
  /**
   * Checks whether the user prefers reduced motion.
   * @returns {boolean} True when reduced motion is requested.
   */
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Escapes special HTML characters in dynamic strings.
   * @param {string} value - Untrusted or dynamic string.
   * @returns {string} Escaped safe HTML string.
   */
  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  /**
   * Returns items matching the active category filter.
   * @returns {Array<object>} Filtered gallery items.
   */
  const getFilteredItems = () =>
    state.currentFilter === CATEGORY_ALL
      ? DATA
      : DATA.filter((item) => item.category === state.currentFilter);

  /**
   * Computes item counts for each supported category.
   * @returns {Record<string, number>} Map of category name to item count.
   */
  const getCategoryCounts = () => {
    const counts = { [CATEGORY_ALL]: DATA.length };
    CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = DATA.filter((item) => item.category === cat).length;
    });
    return counts;
  };

  /**
   * Creates a throttled wrapper using requestAnimationFrame.
   * @param {Function} fn - Callback to throttle.
   * @returns {Function} Throttled event handler.
   */
  const rafThrottle = (fn) => {
    let ticking = false;
    return (...args) => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        fn(...args);
      });
    };
  };

  /* ------------------------------------------------------------------------
   * Rendering: Filter Chips, Hero Metadata & Gallery Grid
   * ---------------------------------------------------------------------- */
  /**
   * Updates filter chip counts, active classes, ARIA attributes, and live region.
   * @param {number} visibleCount - Number of photos in active filter.
   */
  const syncFilterChrome = (visibleCount) => {
    const counts = getCategoryCounts();
    refs.filterButtons.forEach((btn) => {
      const cat = btn.dataset.category;
      const isActive = cat === state.currentFilter;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
      const badge = btn.querySelector('.filter-chip__count');
      if (badge && cat in counts) badge.textContent = String(counts[cat]);
    });

    const noun = visibleCount === 1 ? 'Photograph' : 'Photographs';
    const scope = state.currentFilter === CATEGORY_ALL ? '' : ` in ${state.currentFilter}`;
    refs.heroCount.textContent = `${visibleCount} ${noun}${scope}`;
    refs.liveStatus.textContent = `Showing ${visibleCount} ${noun.toLowerCase()}${scope}`;
  };

  /**
   * Builds the HTML markup for a single gallery card.
   * @param {object} item - Gallery photo item.
   * @returns {string} HTML string for one card figure.
   */
  const buildCardMarkup = (item) => {
    const dims = ASPECT_DIMS[item.aspect] || ASPECT_DIMS.landscape;
    const cls = dims.cls ? `card ${dims.cls}` : 'card';
    return `
      <figure class="${cls}" data-id="${escapeHtml(item.id)}">
        <button
          type="button"
          class="card__trigger"
          data-id="${escapeHtml(item.id)}"
          aria-label="Open ${escapeHtml(item.title)} (${escapeHtml(item.category)}) in lightbox"
        >
          <span class="card__skeleton" aria-hidden="true"></span>
          <img
            class="card__img"
            src="${escapeHtml(item.src)}"
            data-fallback="${escapeHtml(item.fallback)}"
            alt="${escapeHtml(item.alt)}"
            width="${dims.w}"
            height="${dims.h}"
            loading="lazy"
            decoding="async"
          />
          <span class="card__scrim" aria-hidden="true"></span>
          <span class="card__overlay">
            <span class="card__category">${escapeHtml(item.category)}</span>
            <span class="card__title">${escapeHtml(item.title)}</span>
          </span>
        </button>
      </figure>`;
  };

  /**
   * Renders the filtered gallery items in a single DOM write and initializes reveal.
   */
  const renderGrid = () => {
    const items = getFilteredItems();
    syncFilterChrome(items.length);

    if (items.length === 0) {
      refs.grid.innerHTML = '';
      refs.emptyState.hidden = false;
      return;
    }

    refs.emptyState.hidden = true;
    refs.grid.innerHTML = items.map(buildCardMarkup).join('');
    markCachedImagesLoaded();
    observeGridCards();
  };

  /**
   * Marks any already-cached grid images as loaded immediately.
   */
  const markCachedImagesLoaded = () => {
    const imgs = refs.grid.querySelectorAll('.card__img');
    imgs.forEach((img) => {
      if (img.complete && img.naturalWidth > 0) {
        const card = img.closest('.card');
        if (card) card.classList.add('is-loaded');
      }
    });
  };

  /**
   * Reveals a card with bounded stagger and clears transient will-change afterward.
   * @param {Element} card - Card element to reveal.
   * @param {number} idx - Order index for stagger calculation.
   */
  const revealCard = (card, idx) => {
    if (prefersReducedMotion()) {
      card.classList.add('is-visible');
      return;
    }

    const delay = (idx % REVEAL_MAX_STAGGER) * REVEAL_STAGGER_MS;
    card.classList.add('is-will-animating');
    card.style.transitionDelay = `${delay}ms`;
    card.classList.add('is-visible');

    window.setTimeout(() => {
      card.style.transitionDelay = '';
      card.classList.remove('is-will-animating');
    }, delay + REVEAL_CLEANUP_MS);
  };

  /**
   * Creates an IntersectionObserver that reveals cards as they enter the viewport.
   * @param {Function} onReveal - Callback invoked with (element, index).
   * @returns {IntersectionObserver} Configured observer instance.
   */
  const createRevealObserver = (onReveal) => {
    let idx = 0;
    return new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          onReveal(entry.target, idx++);
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '120px 0px 120px 0px', threshold: 0.01 }
    );
  };

  /**
   * Observes gallery cards for staggered scroll reveal, showing visible ones immediately.
   */
  const observeGridCards = () => {
    if (revealObserver) revealObserver.disconnect();
    const cards = Array.from(refs.grid.querySelectorAll('.card:not(.is-visible)'));
    if (!cards.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }

    let immediateIdx = 0;
    const viewportLimit = window.innerHeight + 120;
    revealObserver = createRevealObserver(revealCard);

    cards.forEach((card) => {
      if (card.getBoundingClientRect().top <= viewportLimit) {
        const order = immediateIdx++;
        window.requestAnimationFrame(() => revealCard(card, order));
      } else {
        revealObserver.observe(card);
      }
    });
  };

  /* ------------------------------------------------------------------------
   * Filter Transitions (Jump-Free & Rapid-Click Safe)
   * ---------------------------------------------------------------------- */
  /**
   * Switches the active category filter without layout jump or stuck states.
   * @param {string} category - Target category name.
   */
  const applyFilter = (category) => {
    if (!CATEGORIES.includes(category) || category === state.currentFilter) return;

    state.currentFilter = category;
    window.clearTimeout(filterTimer);

    if (prefersReducedMotion()) {
      refs.grid.classList.remove('is-transitioning');
      refs.grid.style.minHeight = '';
      renderGrid();
      return;
    }

    const currentHeight = refs.grid.offsetHeight;
    if (currentHeight > 0) refs.grid.style.minHeight = `${currentHeight}px`;
    refs.grid.classList.add('is-will-animating', 'is-transitioning');

    filterTimer = window.setTimeout(() => {
      renderGrid();
      window.requestAnimationFrame(() => {
        refs.grid.classList.remove('is-transitioning', 'is-will-animating');
        refs.grid.style.minHeight = '';
      });
    }, FILTER_TRANSITION_MS);
  };

  /* ------------------------------------------------------------------------
   * Lightbox Viewer (Scroll Lock, Preload, Focus Trap & Swipe)
   * ---------------------------------------------------------------------- */
  /**
   * Locks body scroll while compensating for scrollbar width to prevent CLS.
   */
  const lockBodyScroll = () => {
    const gap = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    document.documentElement.style.setProperty('--scrollbar-gap', `${gap}px`);
    document.body.classList.add('is-scroll-locked');
  };

  /**
   * Restores body scroll and removes scrollbar compensation.
   */
  const unlockBodyScroll = () => {
    document.body.classList.remove('is-scroll-locked');
    document.documentElement.style.removeProperty('--scrollbar-gap');
  };

  /**
   * Preloads adjacent full-resolution images for instant next/prev transitions.
   * @param {Array<object>} items - Current filtered items array.
   * @param {number} index - Active slide index.
   */
  const preloadAdjacent = (items, index) => {
    if (items.length <= 1) return;
    const prevIdx = (index - 1 + items.length) % items.length;
    const nextIdx = (index + 1) % items.length;
    [prevIdx, nextIdx].forEach((idx) => {
      const preload = new Image();
      preload.src = items[idx].srcFull;
    });
  };

  /**
   * Updates the lightbox image, caption, and counter for the active index.
   */
  const renderLightboxSlide = () => {
    const items = getFilteredItems();
    const item = items[state.currentIndex];
    if (!item) return;

    const img = refs.lightboxImg;
    img.classList.remove('is-loaded');
    delete img.dataset.fallbackApplied;
    img.dataset.fallback = item.fallbackFull;
    img.src = item.srcFull;
    img.alt = item.alt;

    if (img.complete && img.naturalWidth > 0) img.classList.add('is-loaded');

    refs.lightboxCategory.textContent = item.category;
    refs.lightboxTitle.textContent = item.title;
    refs.lightboxCounter.textContent = `${state.currentIndex + 1} / ${items.length}`;
    preloadAdjacent(items, state.currentIndex);
  };

  /**
   * Opens the fullscreen lightbox for the clicked item ID.
   * @param {string} itemId - ID of the selected photo.
   * @param {HTMLElement} triggerEl - Trigger element to restore focus on close.
   */
  const openLightbox = (itemId, triggerEl) => {
    if (state.isOpen) return;
    const items = getFilteredItems();
    const targetIndex = items.findIndex((item) => item.id === itemId);
    if (targetIndex === -1) return;

    window.clearTimeout(closeTimer);
    lastTriggerEl = triggerEl || document.activeElement;
    state.currentIndex = targetIndex;
    state.isOpen = true;

    lockBodyScroll();
    renderLightboxSlide();
    refs.lightbox.hidden = false;
    refs.lightboxFigure.classList.add('is-will-animating');

    window.requestAnimationFrame(() => {
      refs.lightbox.classList.add('is-open');
      refs.lightboxClose.focus({ preventScroll: true });
      window.setTimeout(() => {
        refs.lightboxFigure.classList.remove('is-will-animating');
      }, LIGHTBOX_CLOSE_MS);
    });
  };

  /**
   * Closes the lightbox, unlocks scroll, and returns focus to the triggering card.
   */
  const closeLightbox = () => {
    if (!state.isOpen) return;
    state.isOpen = false;
    refs.lightbox.classList.remove('is-open');

    const delay = prefersReducedMotion() ? 0 : LIGHTBOX_CLOSE_MS;
    closeTimer = window.setTimeout(() => {
      refs.lightbox.hidden = true;
      unlockBodyScroll();
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus({ preventScroll: true });
      }
      lastTriggerEl = null;
    }, delay);
  };

  /**
   * Navigates the lightbox by a relative offset, wrapping at both ends.
   * @param {number} delta - Step offset (-1 for previous, +1 for next).
   */
  const navigateLightbox = (delta) => {
    if (!state.isOpen) return;
    const items = getFilteredItems();
    if (!items.length) return;

    state.currentIndex = (state.currentIndex + delta + items.length) % items.length;
    renderLightboxSlide();
  };

  /**
   * Traps Tab focus inside the open lightbox dialog.
   * @param {KeyboardEvent} event - Keydown event for Tab key.
   */
  const trapLightboxFocus = (event) => {
    const focusables = [refs.lightboxClose, refs.lightboxPrev, refs.lightboxNext];
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (!focusables.includes(active)) {
      event.preventDefault();
      first.focus();
      return;
    }
    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  /* ------------------------------------------------------------------------
   * Event Handlers & Delegation
   * ---------------------------------------------------------------------- */
  /**
   * Handles delegated clicks inside the category filter bar.
   * @param {MouseEvent} event - Click event on filter list.
   */
  const handleFilterClick = (event) => {
    const chip = event.target.closest('.filter-chip');
    if (!chip || !refs.filterList.contains(chip)) return;
    applyFilter(chip.dataset.category);
  };

  /**
   * Handles delegated card clicks on the gallery grid.
   * @param {MouseEvent} event - Click event on gallery grid.
   */
  const handleGridClick = (event) => {
    const trigger = event.target.closest('.card__trigger');
    if (!trigger || !refs.grid.contains(trigger)) return;
    openLightbox(trigger.dataset.id, trigger);
  };

  /**
   * Marks grid cards loaded once their image finishes decoding.
   * @param {Event} event - Capture-phase image load event.
   */
  const handleGridImageLoad = (event) => {
    const img = event.target;
    if (!img.classList || !img.classList.contains('card__img')) return;
    const card = img.closest('.card');
    if (card) card.classList.add('is-loaded');
  };

  /**
   * Swaps broken image URLs to deterministic fallbacks without infinite loops.
   * @param {Event} event - Capture-phase or direct image error event.
   */
  const handleImageError = (event) => {
    const img = event.target;
    if (!img || img.tagName !== 'IMG') return;
    if (img.dataset.fallbackApplied === 'true' || !img.dataset.fallback) {
      const card = img.closest('.card');
      if (card) card.classList.add('is-loaded');
      return;
    }
    img.dataset.fallbackApplied = 'true';
    img.src = img.dataset.fallback;
  };

  /**
   * Routes keyboard commands while the lightbox is active.
   * @param {KeyboardEvent} event - Document keydown event.
   */
  const handleKeydown = (event) => {
    if (!state.isOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      navigateLightbox(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      navigateLightbox(1);
    } else if (event.key === 'Tab') {
      trapLightboxFocus(event);
    }
  };

  /**
   * Closes the lightbox only when clicking outside the image, caption, and buttons.
   * @param {MouseEvent} event - Click event on lightbox overlay.
   */
  const handleLightboxBackdropClick = (event) => {
    const clickedInteractive = event.target.closest(
      '.lightbox__media, .lightbox__caption, .lightbox__btn'
    );
    if (!clickedInteractive) closeLightbox();
  };

  /**
   * Records initial pointer coordinates for touch/pen swipe navigation.
   * @param {PointerEvent} event - Pointer down event on lightbox stage.
   */
  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse') return;
    swipeStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
  };

  /**
   * Navigates lightbox when a horizontal touch/pen swipe exceeds threshold.
   * @param {PointerEvent} event - Pointer up event on lightbox stage.
   */
  const handlePointerUp = (event) => {
    if (!swipeStart || event.pointerId !== swipeStart.id) return;
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = null;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * SWIPE_AXIS_RATIO) {
      navigateLightbox(dx < 0 ? 1 : -1);
    }
  };

  /**
   * Refreshes reveal observer safely on throttled viewport resizes.
   */
  const handleResize = rafThrottle(() => {
    window.clearTimeout(handleResize.timer);
    handleResize.timer = window.setTimeout(() => {
      observeGridCards();
    }, SCROLL_RESIZE_DEBOUNCE_MS);
  });

  /**
   * Binds all application event listeners cleanly.
   */
  const bindEvents = () => {
    refs.filterList.addEventListener('click', handleFilterClick);
    refs.resetFilterBtn.addEventListener('click', () => applyFilter(CATEGORY_ALL));
    refs.grid.addEventListener('click', handleGridClick);
    refs.grid.addEventListener('load', handleGridImageLoad, true);
    refs.grid.addEventListener('error', handleImageError, true);

    refs.lightboxImg.addEventListener('load', () => refs.lightboxImg.classList.add('is-loaded'));
    refs.lightboxImg.addEventListener('error', handleImageError);
    refs.lightboxClose.addEventListener('click', closeLightbox);
    refs.lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    refs.lightboxNext.addEventListener('click', () => navigateLightbox(1));
    refs.lightbox.addEventListener('click', handleLightboxBackdropClick);
    refs.lightboxStage.addEventListener('pointerdown', handlePointerDown);
    refs.lightboxStage.addEventListener('pointerup', handlePointerUp);
    refs.lightboxStage.addEventListener('pointercancel', () => {
      swipeStart = null;
    });

    document.addEventListener('keydown', handleKeydown);
    window.addEventListener('resize', handleResize, { passive: true });
  };

  /**
   * Initializes the LUMEN gallery application on DOM readiness.
   */
  const init = () => {
    refs = cacheDomRefs();
    if (!refs) return;
    renderGrid();
    bindEvents();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
