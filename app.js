(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA || !Array.isArray(DATA.photos)) return;

  const PHOTOGRAPHER = DATA.photographer;
  const PHOTOS = DATA.photos; // Sorted chronologically: 2024 W01 -> 2026 W51
  const YEARS = [2024, 2025, 2026];

  const I18N = {
    en: {
      pageTitle: 'Shmulik Shnoll — 52Frames Photography Portfolio',
      skipToContent: 'Skip to content',
      brandName: 'Shmulik Shnoll',
      heroName: 'Shmulik Shnoll',
      heroSubtitle: '52Frames Weekly Photography Project · Three Unbroken Years',
      location: 'Ganey Tikva, Israel',
      memberSince: 'Framer since 2024',
      navChapters: 'Chapters',
      navStreak: 'Streak',
      navPodium: 'Podium',
      navJourney: 'The Journey',
      navArchive: 'Archive',
      shareLabel: 'Share',
      shareAria: 'Share portfolio link',
      themeAria: 'Toggle light and dark theme',
      langSwitchLabel: 'עברית',
      heroCounterUnit: 'published frames',
      unbrokenWeeks: 'unbroken weeks',
      pendingWeekNote: 'Week 52 of 2026 (“Combine 3 Challenges”) is submitted and awaiting album publication — completing 3 full years without missing a single week.',
      btn52Frames: '52Frames Profile',
      btnInstagram: 'Instagram',
      btnFacebook: 'Facebook',
      overviewHeading: 'Portfolio Overview',
      statPublished: 'Published Frames',
      statPublishedSub: '+ Week 52 submitted',
      statStreak: 'All-Time Streak',
      statStreakSub: '156 unbroken weeks',
      statLoves: 'Total Loves',
      statLovesSub: 'Across 3 years',
      statComments: 'Comments',
      statCommentsSub: 'Community critiques',
      statViews: 'Photo Views',
      statViewsSub: '52Frames gallery views',
      statCommunity: 'Community',
      statCommunitySub: '8 followers · 2 following',
      badgesLabel: '52Frames Badges',
      gearLabel: 'Cameras & Editing',
      badgeWW: 'Weekly Warrior ×3',
      badgeStreaker: 'Streaker · 52 Weeks',
      badgeAllTime: 'All-Time Streak · 156',
      badgeCommittee: 'Committee Picks ×2',
      badgePatron: 'Patron Member',
      gearCamera: 'Camera',
      gearEditor: 'Editing',
      chaptersKicker: '2024 – 2026',
      chaptersTitle: 'Year-by-Year Chapters',
      chaptersLead: 'Each year of the challenge in numbers, anchored by its standout frame.',
      standoutLabel: 'Standout Frame',
      chapterFrames: 'Frames',
      chapterLoves: 'Loves',
      chapterComments: 'Comments',
      chapterComplete: '52 / 52 complete',
      chapter2026Note: '51 published · W52 submitted',
      jumpToJourney: 'View in Journey',
      streakKicker: '156 Consecutive Weeks',
      streakTitle: 'Unbroken Streak Grid',
      streakLead: 'Every single week at a glance. Click any frame to jump directly to it in The Journey.',
      streakModeThumbs: 'Thumbnails',
      streakModeNumbers: 'Week numbers',
      streakYearSummary52: '52 of 52 weeks published',
      streakYearSummary2026: '51 published · Week 52 submitted & awaiting publication',
      pendingShort: 'Pending',
      pendingTitle: 'Week 52 · Combine 3 Challenges — Submitted & awaiting album publication',
      podiumKicker: 'Community Conversations',
      podiumTitle: 'Most Talked About',
      podiumLead: 'The three frames that sparked the most comments and discussion on 52Frames.',
      commentsWord: 'comments',
      commentSingular: 'comment',
      lovesWord: 'loves',
      loveSingular: 'love',
      viewsWord: 'views',
      viewSingular: 'view',
      journeyKicker: 'Frame by Frame',
      journeyTitle: 'The Journey',
      journeyLead: 'Step through the full chronological arc from Week 1 of 2024 to the latest frame.',
      zoomLabel: 'Zoom',
      committeePick: 'Committee Pick',
      latestFrame: 'Latest Frame',
      prevLabel: 'Prev',
      nextLabel: 'Next',
      playLabel: 'Play',
      pauseLabel: 'Pause',
      viewOn52F: 'View on 52Frames',
      sliderLabel: 'Scrub through chronological frames',
      archiveKicker: 'Complete Collection',
      archiveTitle: 'Full Archive Explorer',
      archiveLead: 'Search by photo title, weekly challenge, or year — or filter by community favorites.',
      searchPlaceholder: 'Search title, challenge, or year…',
      sortNewest: 'Newest first',
      sortOldest: 'Oldest first',
      filterAll: 'All',
      filterMostCommented: 'Most Commented',
      filterMostLoved: 'Most Loved',
      filterCommittee: 'Committee Picks',
      showingCount: (n, total) => `Showing ${n} of ${total} frames`,
      noResults: 'No frames match your current search or filter.',
      resetFilters: 'Reset filters',
      footerNote: '52Frames Personal Photography Portfolio · Ganey Tikva, Israel',
      linkCopied: 'Portfolio link copied to clipboard',
      copyFallback: 'Press Ctrl+C to copy link',
      updateAvailable: 'A new version of this page is available',
      refreshLabel: 'Refresh',
      weekShort: (w) => `W${String(w).padStart(2, '0')}`,
      weekFull: (y, w) => `${y} · Week ${String(w).padStart(2, '0')}`,
      challengePrefix: (c) => `Challenge: ${c}`,
    },
    he: {
      pageTitle: 'שמוליק שנול — תיק עבודות צילום 52Frames',
      skipToContent: 'דלג לתוכן הראשי',
      brandName: 'שמוליק שנול',
      heroName: 'שמוליק שנול',
      heroSubtitle: 'פרויקט הצילום השבועי 52Frames · שלוש שנים רצופות',
      location: 'גני תקווה, ישראל',
      memberSince: 'חבר מאז 2024',
      navChapters: 'פרקים',
      navStreak: 'הרצף',
      navPodium: 'הפודיום',
      navJourney: 'המסע',
      navArchive: 'הארכיון',
      shareLabel: 'שיתוף',
      shareAria: 'העתקת קישור לתיק העבודות',
      themeAria: 'החלפת מצב בהיר וכהה',
      langSwitchLabel: 'English',
      heroCounterUnit: 'צילומים שפורסמו',
      unbrokenWeeks: 'שבועות רצופים',
      pendingWeekNote: 'שבוע 52 של 2026 ("Combine 3 Challenges") כבר הוגש וממתין לפרסום האלבום — משלים 3 שנים מלאות ללא פספוס אף שבוע.',
      btn52Frames: 'פרופיל 52Frames',
      btnInstagram: 'אינסטגרם',
      btnFacebook: 'פייסבוק',
      overviewHeading: 'סקירה כללית',
      statPublished: 'צילומים שפורסמו',
      statPublishedSub: '+ שבוע 52 הוגש',
      statStreak: 'רצף שיא',
      statStreakSub: '156 שבועות ללא הפסקה',
      statLoves: 'אהבות',
      statLovesSub: 'לאורך 3 שנים',
      statComments: 'תגובות',
      statCommentsSub: 'משוב מהקהילה',
      statViews: 'צפיות',
      statViewsSub: 'בגלריית 52Frames',
      statCommunity: 'קהילה',
      statCommunitySub: '8 עוקבים · 2 נעקבים',
      badgesLabel: 'תגי 52Frames',
      gearLabel: 'מצלמות ועריכה',
      badgeWW: 'Weekly Warrior ×3',
      badgeStreaker: 'רצף שנתי · 52 שבועות',
      badgeAllTime: 'רצף כל הזמנים · 156',
      badgeCommittee: 'בחירות הוועדה ×2',
      badgePatron: 'חבר Patron',
      gearCamera: 'מצלמה',
      gearEditor: 'עריכה',
      chaptersKicker: '2024 – 2026',
      chaptersTitle: 'פרקים לפי שנים',
      chaptersLead: 'סיכום מספרי של כל שנה באתגר, לצד הצילום הבולט של אותה שנה.',
      standoutLabel: 'הצילום הבולט',
      chapterFrames: 'צילומים',
      chapterLoves: 'אהבות',
      chapterComments: 'תגובות',
      chapterComplete: '52 מתוך 52 הושלמו',
      chapter2026Note: '51 פורסמו · שבוע 52 הוגש',
      jumpToJourney: 'צפייה במסע',
      streakKicker: '156 שבועות רצופים',
      streakTitle: 'רשת הרצף המלאה',
      streakLead: 'כל שבוע במבט אחד. לחיצה על כל תמונה או מספר שבוע תקפיץ ישר אל הצילום ב״המסע״.',
      streakModeThumbs: 'תמונות ממוזערות',
      streakModeNumbers: 'מספרי שבועות',
      streakYearSummary52: '52 מתוך 52 שבועות פורסמו',
      streakYearSummary2026: '51 פורסמו · שבוע 52 הוגש וממתין לפרסום',
      pendingShort: 'בהמתנה',
      pendingTitle: 'שבוע 52 · Combine 3 Challenges — הוגש וממתין לפרסום האלבום',
      podiumKicker: 'שיח הקהילה',
      podiumTitle: 'המדוברים ביותר',
      podiumLead: 'שלושת הצילומים שצברו את מספר התגובות הגבוה ביותר ב-52Frames.',
      commentsWord: 'תגובות',
      commentSingular: 'תגובה',
      lovesWord: 'אהבות',
      loveSingular: 'אהבה',
      viewsWord: 'צפיות',
      viewSingular: 'צפייה',
      journeyKicker: 'פריים אחר פריים',
      journeyTitle: 'המסע',
      journeyLead: 'דפדוף כרונולוגי מלא משבוע 1 של 2024 ועד לצילום העדכני ביותר.',
      zoomLabel: 'הגדלה',
      committeePick: 'בחירת הוועדה',
      latestFrame: 'הצילום האחרון',
      prevLabel: 'הקודם',
      nextLabel: 'הבא',
      playLabel: 'נגן',
      pauseLabel: 'השהה',
      viewOn52F: 'צפייה ב-52Frames',
      sliderLabel: 'גלילה כרונולוגית בין הצילומים',
      archiveKicker: 'האוסף המלא',
      archiveTitle: 'חוקר הארכיון המלא',
      archiveLead: 'חיפוש חי לפי כותרת, אתגר שבועי או שנה — או סינון לפי מובחרי הקהילה.',
      searchPlaceholder: 'חיפוש לפי כותרת, אתגר או שנה…',
      sortNewest: 'מהחדש לישן',
      sortOldest: 'מהישן לחדש',
      filterAll: 'הכל',
      filterMostCommented: 'הכי מדוברים',
      filterMostLoved: 'הכי אהובים',
      filterCommittee: 'בחירות הוועדה',
      showingCount: (n, total) => `מציג ${n} מתוך ${total} צילומים`,
      noResults: 'לא נמצאו צילומים התואמים לחיפוש או לסינון הנוכחי.',
      resetFilters: 'איפוס סינון',
      footerNote: 'תיק עבודות צילום אישי ב-52Frames · גני תקווה, ישראל',
      linkCopied: 'הקישור לתיק העבודות הועתק',
      copyFallback: 'לחצו Ctrl+C להעתקת הקישור',
      updateAvailable: 'זמינה גרסה חדשה של העמוד',
      refreshLabel: 'רענון',
      weekShort: (w) => `W${String(w).padStart(2, '0')}`,
      weekFull: (y, w) => `${y} · שבוע ${String(w).padStart(2, '0')}`,
      challengePrefix: (c) => `אתגר: ${c}`,
    },
  };

  // Application State
  const state = {
    lang: document.documentElement.lang === 'he' ? 'he' : 'en',
    theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
    streakMode: 'thumbs', // 'thumbs' | 'numbers'
    journeyIndex: PHOTOS.length - 1, // start on newest published frame (or jump from streak)
    isPlaying: false,
    playTimer: null,
    archiveFilter: 'all', // 'all' | '2026' | '2025' | '2024' | 'commented' | 'loved' | 'committee'
    archiveSort: 'newest', // 'newest' | 'oldest'
    archiveQuery: '',
    filteredPhotos: [],
    lightboxOpen: false,
    lightboxList: PHOTOS,
    lightboxIndex: 0,
    lastFocusedEl: null,
    loadedVersion: DATA.version,
    latestDetectedVersion: null,
    toastTimer: null,
  };

  // Helper: escape HTML safely
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(key) {
    return I18N[state.lang][key];
  }

  function formatNumber(n) {
    return Number(n).toLocaleString(state.lang === 'he' ? 'he-IL' : 'en-US');
  }

  function countLabel(n, singularKey, pluralKey) {
    return `${formatNumber(n)} ${n === 1 ? t(singularKey) : t(pluralKey)}`;
  }

  function photoByYearWeek(year, week) {
    return PHOTOS.find((p) => p.year === year && p.week === week);
  }

  function chronologicalIndex(photo) {
    return PHOTOS.findIndex((p) => p.id === photo.id);
  }

  // ========================================================================
  // Language & Theme Management
  // ========================================================================

  function applyLanguage(lang, updateUrl) {
    state.lang = lang === 'he' ? 'he' : 'en';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'he' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');

    try {
      localStorage.setItem('shmulik52_lang', state.lang);
    } catch (e) {}

    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', url.toString());
      } catch (e) {}
    }

    // Static i18n nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = I18N[state.lang][key];
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = I18N[state.lang][key];
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = I18N[state.lang][key];
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    const langBtnLabel = document.getElementById('lang-toggle-label');
    if (langBtnLabel) langBtnLabel.textContent = t('langSwitchLabel');

    // Re-render dynamic sections
    renderHeroShowcase();
    renderStatsAndCredentials();
    renderChapters();
    renderStreakGrid();
    renderPodium();
    renderJourneyYearJumps();
    renderJourneyFrame();
    updatePlayButtonUI();
    renderArchiveFilters();
    renderArchiveGrid();
    if (state.lightboxOpen) renderLightboxFrame();
  }

  function applyTheme(theme, persist) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = state.theme;
    if (persist) {
      try {
        localStorage.setItem('shmulik52_theme', state.theme);
      } catch (e) {}
    }
  }

  // ========================================================================
  // Toast & Share
  // ========================================================================

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  async function handleShare() {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', state.lang);
    const shareUrl = url.toString();

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        showToast(t('linkCopied'));
        return;
      }
    } catch (e) {}

    // Fallback copy
    const tmp = document.createElement('textarea');
    tmp.value = shareUrl;
    tmp.setAttribute('readonly', '');
    tmp.style.position = 'fixed';
    tmp.style.opacity = '0';
    document.body.appendChild(tmp);
    tmp.select();
    try {
      document.execCommand('copy');
      showToast(t('linkCopied'));
    } catch (e) {
      showToast(t('copyFallback'));
    } finally {
      document.body.removeChild(tmp);
    }
  }

  // ========================================================================
  // Hero Animated Counter & Featured Showcase
  // ========================================================================

  function animateHeroCounter() {
    const counterEl = document.getElementById('hero-counter');
    const fillEl = document.getElementById('hero-progress-fill');
    const target = PHOTOGRAPHER.publishedCount;
    const totalStreak = PHOTOGRAPHER.allTimeStreak;
    const targetPct = ((target / totalStreak) * 100).toFixed(2);

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      if (counterEl) counterEl.textContent = formatNumber(target);
      if (fillEl) fillEl.style.width = `${targetPct}%`;
      return;
    }

    requestAnimationFrame(() => {
      if (fillEl) fillEl.style.width = `${targetPct}%`;
    });

    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      if (counterEl) counterEl.textContent = formatNumber(val);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  function renderHeroShowcase() {
    const container = document.getElementById('hero-showcase');
    if (!container) return;

    const pick1 = photoByYearWeek(2025, 36) || PHOTOS[PHOTOS.length - 1];
    const pick2 = photoByYearWeek(2026, 11) || PHOTOS[PHOTOS.length - 2];
    const latest = PHOTOS[PHOTOS.length - 1];

    const items = [
      { photo: pick1, cls: 'showcase-card--main', tag: t('committeePick') },
      { photo: pick2, cls: 'showcase-card--side', tag: t('committeePick') },
      { photo: latest, cls: 'showcase-card--side', tag: t('latestFrame') },
    ];

    container.innerHTML = items
      .map(
        (item, idx) => `
      <button type="button" class="showcase-card ${item.cls}" data-showcase-idx="${idx}" aria-label="${esc(item.photo.title)} — ${esc(item.photo.challenge)}">
        <div class="showcase-img-wrap">
          <img src="${esc(item.photo.file)}" alt="${esc(item.photo.title)} (${esc(item.photo.challenge)})" width="${item.photo.width}" height="${item.photo.height}" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async">
        </div>
        <div class="showcase-caption">
          <span class="showcase-title" dir="ltr">${esc(item.photo.title)}</span>
          <span class="showcase-tag">${esc(item.tag)}</span>
        </div>
      </button>`
      )
      .join('');

    container.querySelectorAll('.showcase-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-showcase-idx'));
        const chosen = items[idx].photo;
        openLightbox(PHOTOS, chronologicalIndex(chosen), btn);
      });
    });
  }

  // ========================================================================
  // Overview: Stat Cards, Badges & Gear
  // ========================================================================

  function renderStatsAndCredentials() {
    const totalLoves = PHOTOS.reduce((sum, p) => sum + p.loves, 0);
    const totalComments = PHOTOS.reduce((sum, p) => sum + p.comments, 0);
    const totalViews = PHOTOS.reduce((sum, p) => sum + p.views, 0);

    const statsGrid = document.getElementById('stats-grid');
    if (statsGrid) {
      const cards = [
        { val: formatNumber(PHOTOGRAPHER.publishedCount), label: t('statPublished'), sub: t('statPublishedSub') },
        { val: formatNumber(PHOTOGRAPHER.allTimeStreak), label: t('statStreak'), sub: t('statStreakSub') },
        { val: formatNumber(totalLoves), label: t('statLoves'), sub: t('statLovesSub') },
        { val: formatNumber(totalComments), label: t('statComments'), sub: t('statCommentsSub') },
        { val: formatNumber(totalViews), label: t('statViews'), sub: t('statViewsSub') },
        { val: `${PHOTOGRAPHER.followers} / ${PHOTOGRAPHER.following}`, label: t('statCommunity'), sub: t('statCommunitySub'), ltr: true },
      ];
      statsGrid.innerHTML = cards
        .map(
          (c) => `
        <div class="stat-card">
          <span class="stat-value"${c.ltr ? ' dir="ltr"' : ''}>${esc(c.val)}</span>
          <span class="stat-label">${esc(c.label)}</span>
          <span class="stat-sub">${esc(c.sub)}</span>
        </div>`
        )
        .join('');
    }

    const badgesRow = document.getElementById('badges-row');
    if (badgesRow) {
      const badges = [
        { text: t('badgeWW'), cls: 'badge-chip--accent' },
        { text: t('badgeAllTime'), cls: 'badge-chip--accent' },
        { text: t('badgeStreaker'), cls: '' },
        { text: t('badgeCommittee'), cls: 'badge-chip--gold' },
      ];
      if (PHOTOGRAPHER.patron) {
        badges.push({ text: t('badgePatron'), cls: '' });
      }
      badgesRow.innerHTML = badges
        .map((b) => `<span class="badge-chip ${b.cls}">${esc(b.text)}</span>`)
        .join('');
    }

    const gearRow = document.getElementById('gear-row');
    if (gearRow) {
      const cameras = PHOTOGRAPHER.gear.cameras.map(
        (cam) => `<span class="gear-chip"><span class="gear-chip-kind">${esc(t('gearCamera'))}</span> <span dir="ltr">${esc(cam)}</span></span>`
      );
      const software = PHOTOGRAPHER.gear.software.map(
        (sw) => `<span class="gear-chip"><span class="gear-chip-kind">${esc(t('gearEditor'))}</span> <span dir="ltr">${esc(sw)}</span></span>`
      );
      gearRow.innerHTML = cameras.concat(software).join('');
    }
  }

  // ========================================================================
  // Year-by-Year Chapters
  // ========================================================================

  function getStandoutForYear(year) {
    const list = PHOTOS.filter((p) => p.year === year);
    return list.slice().sort((a, b) => {
      if (a.staffPick !== b.staffPick) return a.staffPick ? -1 : 1;
      if (b.comments !== a.comments) return b.comments - a.comments;
      return b.loves - a.loves;
    })[0];
  }

  function renderChapters() {
    const grid = document.getElementById('chapters-grid');
    if (!grid) return;

    grid.innerHTML = YEARS.map((year) => {
      const yearPhotos = PHOTOS.filter((p) => p.year === year);
      const standout = getStandoutForYear(year);
      const loves = yearPhotos.reduce((s, p) => s + p.loves, 0);
      const comments = yearPhotos.reduce((s, p) => s + p.comments, 0);
      const note = year === 2026 ? t('chapter2026Note') : t('chapterComplete');

      return `
      <article class="chapter-card">
        <button type="button" class="chapter-photo-btn" data-chapter-photo="${standout.id}" aria-label="${esc(standout.title)} — ${year}">
          <img src="${esc(standout.file)}" alt="${esc(standout.title)} (${esc(standout.challenge)})" width="${standout.width}" height="${standout.height}" loading="lazy" decoding="async">
          <span class="chapter-year-pill">${year}</span>
          ${standout.staffPick ? `<span class="chapter-pick-pill">★ ${esc(t('committeePick'))}</span>` : ''}
        </button>
        <div class="chapter-body">
          <span class="chapter-standout-label">${esc(t('standoutLabel'))} · ${esc(t('weekShort')(standout.week))}</span>
          <h3 class="chapter-standout-title" dir="auto">${esc(standout.title)}</h3>
          <p class="chapter-standout-sub" dir="auto">${esc(standout.challenge)}</p>
          <div class="chapter-stats">
            <div class="chapter-stat">
              <span class="chapter-stat-val">${formatNumber(yearPhotos.length)}</span>
              <span class="chapter-stat-lbl">${esc(t('chapterFrames'))}</span>
            </div>
            <div class="chapter-stat">
              <span class="chapter-stat-val">${formatNumber(loves)}</span>
              <span class="chapter-stat-lbl">${esc(t('chapterLoves'))}</span>
            </div>
            <div class="chapter-stat">
              <span class="chapter-stat-val">${formatNumber(comments)}</span>
              <span class="chapter-stat-lbl">${esc(t('chapterComments'))}</span>
            </div>
          </div>
          <div class="chapter-footer">
            <span class="chapter-badge-note">${esc(note)}</span>
            <button type="button" class="text-link-btn" data-jump-photo="${standout.id}">
              <span>${esc(t('jumpToJourney'))}</span>
            </button>
          </div>
        </div>
      </article>`;
    }).join('');

    grid.querySelectorAll('[data-chapter-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-chapter-photo'));
        const idx = PHOTOS.findIndex((p) => p.id === id);
        if (idx >= 0) openLightbox(PHOTOS, idx, btn);
      });
    });

    grid.querySelectorAll('[data-jump-photo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-jump-photo'));
        const idx = PHOTOS.findIndex((p) => p.id === id);
        if (idx >= 0) jumpToJourney(idx);
      });
    });
  }

  // ========================================================================
  // Unbroken Streak Grid
  // ========================================================================

  function renderStreakGrid() {
    const container = document.getElementById('streak-grid');
    if (!container) return;

    const isNumbers = state.streakMode === 'numbers';

    container.innerHTML = YEARS.map((year) => {
      const yearPhotos = PHOTOS.filter((p) => p.year === year);
      const summary = year === 2026 ? t('streakYearSummary2026') : t('streakYearSummary52');

      const cellsHtml = yearPhotos
        .map((p) => {
          const wPad = String(p.week).padStart(2, '0');
          const tooltip = `${t('weekFull')(p.year, p.week)} — ${p.title} (${p.challenge})`;
          if (isNumbers) {
            return `
            <button type="button" class="streak-cell${p.staffPick ? ' is-pick' : ''}" data-streak-id="${p.id}" title="${esc(tooltip)}" aria-label="${esc(tooltip)}">
              ${wPad}${p.staffPick ? ' ★' : ''}
            </button>`;
          }
          return `
          <button type="button" class="streak-cell" data-streak-id="${p.id}" title="${esc(tooltip)}" aria-label="${esc(tooltip)}">
            <img src="${esc(p.file)}" alt="${esc(p.title)}" loading="lazy" decoding="async">
            <span class="streak-week-badge">${wPad}</span>
            ${p.staffPick ? `<span class="streak-pick-dot" aria-label="${esc(t('committeePick'))}">★</span>` : ''}
          </button>`;
        })
        .join('');

      let pendingHtml = '';
      if (year === 2026 && PHOTOGRAPHER.pendingWeek) {
        const pw = String(PHOTOGRAPHER.pendingWeek.week).padStart(2, '0');
        pendingHtml = `
        <div class="streak-cell streak-cell--pending" title="${esc(t('pendingTitle'))}" aria-label="${esc(t('pendingTitle'))}">
          <span class="pending-num">${pw}</span>
          <span class="pending-tag">${esc(t('pendingShort'))}</span>
        </div>`;
      }

      return `
      <div class="streak-year-group">
        <div class="streak-year-head">
          <h3 class="streak-year-title">${year}</h3>
          <span class="streak-year-meta">${esc(summary)}</span>
        </div>
        <div class="streak-cells${isNumbers ? ' is-numbers' : ''}">
          ${cellsHtml}${pendingHtml}
        </div>
      </div>`;
    }).join('');

    container.querySelectorAll('[data-streak-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-streak-id'));
        const idx = PHOTOS.findIndex((p) => p.id === id);
        if (idx >= 0) jumpToJourney(idx);
      });
    });
  }

  // ========================================================================
  // Most Talked About Podium
  // ========================================================================

  function renderPodium() {
    const stage = document.getElementById('podium-stage');
    if (!stage) return;

    const top3 = PHOTOS.slice()
      .sort((a, b) => b.comments - a.comments || b.loves - a.loves || b.views - a.views)
      .slice(0, 3);

    stage.innerHTML = top3
      .map((p, i) => {
        const rank = i + 1;
        return `
        <div class="podium-slot podium-slot--${rank}">
          <article class="podium-card">
            <button type="button" class="podium-photo-btn" data-podium-id="${p.id}" aria-label="#${rank}: ${esc(p.title)}">
              <img src="${esc(p.file)}" alt="${esc(p.title)} (${esc(p.challenge)})" width="${p.width}" height="${p.height}" loading="lazy" decoding="async">
              <span class="podium-rank-badge podium-rank-badge--${rank}" dir="ltr">#${rank}</span>
            </button>
            <div class="podium-info">
              <div class="podium-week">${esc(t('weekFull')(p.year, p.week))}</div>
              <h3 class="podium-title" dir="auto">${esc(p.title)}</h3>
              <p class="podium-challenge" dir="auto">${esc(p.challenge)}</p>
              <div class="podium-metrics">
                <span class="podium-metric-highlight">💬 ${esc(countLabel(p.comments, 'commentSingular', 'commentsWord'))}</span>
                <span>♥ ${esc(countLabel(p.loves, 'loveSingular', 'lovesWord'))}</span>
              </div>
            </div>
          </article>
          <div class="podium-plinth">
            <span class="plinth-rank" dir="ltr">#${rank}</span>
            <button type="button" class="text-link-btn" data-podium-jump="${p.id}">${esc(t('jumpToJourney'))}</button>
          </div>
        </div>`;
      })
      .join('');

    stage.querySelectorAll('[data-podium-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-podium-id'));
        const idx = top3.findIndex((p) => p.id === id);
        if (idx >= 0) openLightbox(top3, idx, btn);
      });
    });

    stage.querySelectorAll('[data-podium-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-podium-jump'));
        const idx = PHOTOS.findIndex((p) => p.id === id);
        if (idx >= 0) jumpToJourney(idx);
      });
    });
  }

  // ========================================================================
  // The Journey: Chronological Viewer
  // ========================================================================

  function renderJourneyYearJumps() {
    const container = document.getElementById('journey-year-jumps');
    if (!container) return;
    const currentYear = PHOTOS[state.journeyIndex].year;
    container.innerHTML = YEARS.map(
      (y) => `<button type="button" class="year-jump-btn${y === currentYear ? ' is-active' : ''}" data-year-jump="${y}">${y}</button>`
    ).join('');

    container.querySelectorAll('[data-year-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const y = Number(btn.getAttribute('data-year-jump'));
        const idx = PHOTOS.findIndex((p) => p.year === y);
        if (idx >= 0) {
          stopSlideshow();
          state.journeyIndex = idx;
          renderJourneyFrame();
        }
      });
    });
  }

  function renderJourneyFrame() {
    const p = PHOTOS[state.journeyIndex];
    if (!p) return;

    const img = document.getElementById('journey-img');
    const weekBadge = document.getElementById('journey-week-badge');
    const committeeBadge = document.getElementById('journey-committee-badge');
    const counter = document.getElementById('journey-counter');
    const title = document.getElementById('journey-title');
    const challenge = document.getElementById('journey-challenge');
    const stats = document.getElementById('journey-stats');
    const link = document.getElementById('journey-52f-link');
    const slider = document.getElementById('journey-slider');

    if (img) {
      img.src = p.file;
      img.alt = `${p.title} — ${p.challenge} (${t('weekFull')(p.year, p.week)})`;
    }
    if (weekBadge) weekBadge.textContent = t('weekFull')(p.year, p.week);
    if (committeeBadge) committeeBadge.hidden = !p.staffPick;
    if (counter) counter.textContent = `${state.journeyIndex + 1} / ${PHOTOS.length}`;
    if (title) title.textContent = p.title;
    if (challenge) challenge.textContent = t('challengePrefix')(p.challenge);
    if (link) link.href = p.link;
    if (slider) {
      slider.max = String(PHOTOS.length - 1);
      slider.value = String(state.journeyIndex);
    }

    if (stats) {
      stats.innerHTML = `
        <span class="metric-pill">♥ ${esc(countLabel(p.loves, 'loveSingular', 'lovesWord'))}</span>
        <span class="metric-pill">💬 ${esc(countLabel(p.comments, 'commentSingular', 'commentsWord'))}</span>
        <span class="metric-pill">👁 ${esc(countLabel(p.views, 'viewSingular', 'viewsWord'))}</span>`;
    }

    // Highlight active year button
    document.querySelectorAll('.year-jump-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-year-jump')) === p.year);
    });
  }

  function stepJourney(delta) {
    state.journeyIndex = (state.journeyIndex + delta + PHOTOS.length) % PHOTOS.length;
    renderJourneyFrame();
  }

  function updatePlayButtonUI() {
    const playBtn = document.getElementById('journey-play');
    const playLabel = document.getElementById('journey-play-label');
    const labelText = state.isPlaying ? t('pauseLabel') : t('playLabel');
    if (playBtn) {
      playBtn.classList.toggle('is-playing', state.isPlaying);
      playBtn.setAttribute('aria-pressed', String(state.isPlaying));
      playBtn.setAttribute('aria-label', labelText);
    }
    if (playLabel) {
      playLabel.textContent = labelText;
    }
  }

  function startSlideshow() {
    if (state.isPlaying) return;
    state.isPlaying = true;
    updatePlayButtonUI();
    state.playTimer = setInterval(() => {
      stepJourney(1);
    }, 3400);
  }

  function stopSlideshow() {
    if (!state.isPlaying) return;
    state.isPlaying = false;
    clearInterval(state.playTimer);
    state.playTimer = null;
    updatePlayButtonUI();
  }

  function jumpToJourney(index) {
    stopSlideshow();
    state.journeyIndex = index;
    renderJourneyFrame();
    const section = document.getElementById('journey');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // ========================================================================
  // Full Archive Explorer
  // ========================================================================

  function renderArchiveFilters() {
    const container = document.getElementById('archive-filters');
    if (!container) return;

    const counts = {
      all: PHOTOS.length,
      2026: PHOTOS.filter((p) => p.year === 2026).length,
      2025: PHOTOS.filter((p) => p.year === 2025).length,
      2024: PHOTOS.filter((p) => p.year === 2024).length,
      committee: PHOTOS.filter((p) => p.staffPick).length,
    };

    const chips = [
      { id: 'all', label: `${t('filterAll')} (${counts.all})` },
      { id: '2026', label: `2026 (${counts[2026]})` },
      { id: '2025', label: `2025 (${counts[2025]})` },
      { id: '2024', label: `2024 (${counts[2024]})` },
      { id: 'commented', label: t('filterMostCommented') },
      { id: 'loved', label: t('filterMostLoved') },
      { id: 'committee', label: `★ ${t('filterCommittee')} (${counts.committee})` },
    ];

    container.innerHTML = chips
      .map(
        (c) => `<button type="button" class="filter-chip${state.archiveFilter === c.id ? ' is-active' : ''}" data-filter="${c.id}" aria-pressed="${state.archiveFilter === c.id}">${esc(c.label)}</button>`
      )
      .join('');

    container.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.archiveFilter = btn.getAttribute('data-filter');
        renderArchiveFilters();
        renderArchiveGrid();
      });
    });

    const sortLabel = document.getElementById('archive-sort-label');
    if (sortLabel) {
      sortLabel.textContent = state.archiveSort === 'newest' ? t('sortNewest') : t('sortOldest');
    }
  }

  function computeFilteredArchive() {
    const q = state.archiveQuery.trim().toLowerCase();
    let list = PHOTOS.slice();

    if (state.archiveFilter === '2026' || state.archiveFilter === '2025' || state.archiveFilter === '2024') {
      const y = Number(state.archiveFilter);
      list = list.filter((p) => p.year === y);
    } else if (state.archiveFilter === 'committee') {
      list = list.filter((p) => p.staffPick);
    }

    if (q) {
      list = list.filter((p) => {
        const weekStr = `week ${p.week} w${String(p.week).padStart(2, '0')} ${p.year}`;
        return (
          p.title.toLowerCase().includes(q) ||
          p.challenge.toLowerCase().includes(q) ||
          String(p.year).includes(q) ||
          weekStr.includes(q)
        );
      });
    }

    if (state.archiveFilter === 'commented') {
      list.sort((a, b) => b.comments - a.comments || b.loves - a.loves || b.frameNumber - a.frameNumber);
    } else if (state.archiveFilter === 'loved') {
      list.sort((a, b) => b.loves - a.loves || b.comments - a.comments || b.frameNumber - a.frameNumber);
    } else if (state.archiveSort === 'newest') {
      list.sort((a, b) => b.frameNumber - a.frameNumber);
    } else {
      list.sort((a, b) => a.frameNumber - b.frameNumber);
    }

    return list;
  }

  function renderArchiveGrid() {
    const grid = document.getElementById('archive-grid');
    const empty = document.getElementById('archive-empty');
    const countEl = document.getElementById('archive-count');
    if (!grid) return;

    const list = computeFilteredArchive();
    state.filteredPhotos = list;

    if (countEl) {
      countEl.textContent = t('showingCount')(list.length, PHOTOS.length);
    }

    if (list.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;

    grid.innerHTML = list
      .map(
        (p, idx) => `
      <button type="button" class="archive-card" data-archive-idx="${idx}" aria-label="${esc(p.title)} — ${esc(t('weekFull')(p.year, p.week))}">
        <div class="archive-thumb">
          <img src="${esc(p.file)}" alt="${esc(p.title)} (${esc(p.challenge)})" width="${p.width}" height="${p.height}" loading="lazy" decoding="async">
          <span class="archive-week-tag" dir="ltr">${p.year} · ${esc(t('weekShort')(p.week))}</span>
          ${p.staffPick ? `<span class="archive-pick-tag">★</span>` : ''}
        </div>
        <div class="archive-card-body">
          <span class="archive-card-title" dir="ltr">${esc(p.title)}</span>
          <span class="archive-card-challenge" dir="ltr">${esc(p.challenge)}</span>
          <div class="archive-card-metrics">
            <span>♥ ${formatNumber(p.loves)}</span>
            <span>💬 ${formatNumber(p.comments)}</span>
            <span>👁 ${formatNumber(p.views)}</span>
          </div>
        </div>
      </button>`
      )
      .join('');

    grid.querySelectorAll('.archive-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-archive-idx'));
        openLightbox(state.filteredPhotos, idx, card);
      });
    });
  }

  // ========================================================================
  // Full-Screen Lightbox (Keyboard + Touch Swipe)
  // ========================================================================

  function openLightbox(list, index, triggerEl) {
    if (!list || !list.length) return;
    stopSlideshow();
    state.lightboxList = list;
    state.lightboxIndex = Math.max(0, Math.min(index, list.length - 1));
    state.lightboxOpen = true;
    state.lastFocusedEl = triggerEl || document.activeElement;

    const lb = document.getElementById('lightbox');
    if (lb) lb.hidden = false;
    document.body.classList.add('no-scroll');

    renderLightboxFrame();

    const closeBtn = document.getElementById('lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!state.lightboxOpen) return;
    state.lightboxOpen = false;
    const lb = document.getElementById('lightbox');
    if (lb) lb.hidden = true;
    document.body.classList.remove('no-scroll');

    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  function stepLightbox(delta) {
    if (!state.lightboxOpen || state.lightboxList.length <= 1) return;
    state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxList.length) % state.lightboxList.length;
    renderLightboxFrame();
  }

  function renderLightboxFrame() {
    const p = state.lightboxList[state.lightboxIndex];
    if (!p) return;

    const img = document.getElementById('lightbox-img');
    const pos = document.getElementById('lightbox-position');
    const week = document.getElementById('lightbox-week');
    const pick = document.getElementById('lightbox-committee');
    const title = document.getElementById('lightbox-title');
    const challenge = document.getElementById('lightbox-challenge');
    const stats = document.getElementById('lightbox-stats');
    const link = document.getElementById('lightbox-52f-link');

    if (img) {
      img.src = p.file;
      img.alt = `${p.title} — ${p.challenge}`;
    }
    if (pos) pos.textContent = `${state.lightboxIndex + 1} / ${state.lightboxList.length}`;
    if (week) week.textContent = t('weekFull')(p.year, p.week);
    if (pick) pick.hidden = !p.staffPick;
    if (title) title.textContent = p.title;
    if (challenge) challenge.textContent = t('challengePrefix')(p.challenge);
    if (link) link.href = p.link;
    if (stats) {
      stats.innerHTML = `
        <span>♥ ${formatNumber(p.loves)}</span>
        <span>💬 ${formatNumber(p.comments)}</span>
        <span>👁 ${formatNumber(p.views)}</span>`;
    }
  }

  // ========================================================================
  // Automatic New-Version Notification
  // ========================================================================

  async function checkForNewVersion() {
    try {
      const res = await fetch(`./version.json?ts=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const remote = await res.json();
      if (remote && remote.version && remote.version !== state.loadedVersion) {
        state.latestDetectedVersion = remote.version;
        const banner = document.getElementById('update-banner');
        if (banner) banner.hidden = false;
      }
    } catch (e) {
      // Offline or local file:// — silently ignore
    }
  }

  function setupVersionWatcher() {
    checkForNewVersion();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        checkForNewVersion();
      }
    });
    setInterval(checkForNewVersion, 3 * 60 * 1000);

    const refreshBtn = document.getElementById('update-refresh-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        const url = new URL(window.location.href);
        url.searchParams.set('v', state.latestDetectedVersion || String(Date.now()));
        url.searchParams.set('lang', state.lang);
        window.location.replace(url.toString());
      });
    }

    const dismissBtn = document.getElementById('update-dismiss-btn');
    if (dismissBtn) {
      dismissBtn.addEventListener('click', () => {
        const banner = document.getElementById('update-banner');
        if (banner) banner.hidden = true;
      });
    }
  }

  // ========================================================================
  // Active Nav Section Highlighting
  // ========================================================================

  function setupScrollSpy() {
    if (!('IntersectionObserver' in window)) return;
    const sectionIds = ['chapters', 'streak', 'podium', 'journey', 'archive'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0.01 }
    );

    sections.forEach((s) => observer.observe(s));
  }

  // ========================================================================
  // Event Wiring & Init
  // ========================================================================

  function bindEvents() {
    // Language toggle
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.addEventListener('click', () => {
        applyLanguage(state.lang === 'en' ? 'he' : 'en', true);
      });
    }

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
      });
    }

    // Respect OS theme change only if user hasn't manually overridden
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) {
        mq.addEventListener('change', (e) => {
          let saved = null;
          try { saved = localStorage.getItem('shmulik52_theme'); } catch (err) {}
          if (!saved) applyTheme(e.matches ? 'dark' : 'light', false);
        });
      }
    }

    // Share button
    const shareBtn = document.getElementById('share-btn');
    if (shareBtn) shareBtn.addEventListener('click', handleShare);

    // Streak grid view mode toggle
    const btnThumbs = document.getElementById('streak-mode-thumbs');
    const btnNumbers = document.getElementById('streak-mode-numbers');
    function setStreakMode(mode) {
      state.streakMode = mode;
      if (btnThumbs) {
        btnThumbs.classList.toggle('is-active', mode === 'thumbs');
        btnThumbs.setAttribute('aria-pressed', String(mode === 'thumbs'));
      }
      if (btnNumbers) {
        btnNumbers.classList.toggle('is-active', mode === 'numbers');
        btnNumbers.setAttribute('aria-pressed', String(mode === 'numbers'));
      }
      renderStreakGrid();
    }
    if (btnThumbs) btnThumbs.addEventListener('click', () => setStreakMode('thumbs'));
    if (btnNumbers) btnNumbers.addEventListener('click', () => setStreakMode('numbers'));

    // Journey controls
    const prevBtn = document.getElementById('journey-prev');
    const nextBtn = document.getElementById('journey-next');
    const playBtn = document.getElementById('journey-play');
    const slider = document.getElementById('journey-slider');
    const journeyPhotoBtn = document.getElementById('journey-photo-btn');

    if (prevBtn) prevBtn.addEventListener('click', () => { stopSlideshow(); stepJourney(-1); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopSlideshow(); stepJourney(1); });
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        if (state.isPlaying) stopSlideshow();
        else startSlideshow();
      });
    }
    if (slider) {
      slider.addEventListener('input', (e) => {
        stopSlideshow();
        state.journeyIndex = Number(e.target.value);
        renderJourneyFrame();
      });
    }
    if (journeyPhotoBtn) {
      journeyPhotoBtn.addEventListener('click', () => {
        openLightbox(PHOTOS, state.journeyIndex, journeyPhotoBtn);
      });
    }

    // Archive search & sort
    const searchInput = document.getElementById('archive-search');
    const clearBtn = document.getElementById('archive-search-clear');
    const sortBtn = document.getElementById('archive-sort-toggle');
    const resetBtn = document.getElementById('archive-reset');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.archiveQuery = e.target.value;
        if (clearBtn) clearBtn.hidden = !state.archiveQuery;
        renderArchiveGrid();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.archiveQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        clearBtn.hidden = true;
        renderArchiveGrid();
      });
    }
    if (sortBtn) {
      sortBtn.addEventListener('click', () => {
        state.archiveSort = state.archiveSort === 'newest' ? 'oldest' : 'newest';
        // If user is on a metric sort filter, switch to 'all' so chronological sort is immediately clear
        if (state.archiveFilter === 'commented' || state.archiveFilter === 'loved') {
          state.archiveFilter = 'all';
        }
        renderArchiveFilters();
        renderArchiveGrid();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.archiveFilter = 'all';
        state.archiveSort = 'newest';
        state.archiveQuery = '';
        if (searchInput) searchInput.value = '';
        if (clearBtn) clearBtn.hidden = true;
        renderArchiveFilters();
        renderArchiveGrid();
      });
    }

    // Lightbox events
    const lbClose = document.getElementById('lightbox-close');
    const lbBackdrop = document.getElementById('lightbox-backdrop');
    const lbPrev = document.getElementById('lightbox-prev');
    const lbNext = document.getElementById('lightbox-next');
    const lbStage = document.getElementById('lightbox-stage');

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

    // Keyboard navigation for Lightbox
    document.addEventListener('keydown', (e) => {
      if (!state.lightboxOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      }
    });

    // Mobile swipe navigation for Lightbox
    if (lbStage) {
      let touchStartX = 0;
      let touchStartY = 0;
      lbStage.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches.length !== 1) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
        },
        { passive: true }
      );
      lbStage.addEventListener(
        'touchend',
        (e) => {
          if (!state.lightboxOpen || e.changedTouches.length !== 1) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          const dy = e.changedTouches[0].clientY - touchStartY;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            stepLightbox(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }
  }

  function init() {
    applyTheme(state.theme, false);
    bindEvents();
    applyLanguage(state.lang, false);
    animateHeroCounter();
    setupScrollSpy();
    setupVersionWatcher();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
