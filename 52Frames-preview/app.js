(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  const META = window.PORTFOLIO_META;
  const APP_VERSION = window.APP_VERSION || (DATA && DATA.version) || '2026.12.29.2';
  if (!DATA || !Array.isArray(DATA.photos)) return;

  const PHOTOGRAPHER = DATA.photographer;
  const PHOTOS = DATA.photos; // Chronological: 2024 W01 -> 2026 W52 (156 frames)
  const YEARS = [2024, 2025, 2026];
  const OFFICIAL_URL = PHOTOGRAPHER.officialUrl || 'https://shmulik.github.io/52Frames/';

  const I18N = {
    en: {
      pageTitle: 'Shmulik Shnoll — 52Frames Photography Portfolio (Preview)',
      skipToContent: 'Skip to content',
      previewBannerText: `Preview build (v${APP_VERSION}) — official live site is untouched until you approve.`,
      previewLiveLink: 'Open official site ↗',
      brandName: 'Shmulik Shnoll',
      heroName: 'Shmulik Shnoll',
      heroSubtitle: '52Frames Weekly Photography Project · Three Unbroken Years',
      location: 'Ganey Tikva, Israel',
      memberSince: 'Framer since 2024',
      navChapters: 'Chapters',
      navLens: 'Behind the Lens',
      navLensShort: 'Lens',
      navStreak: 'Streak',
      navPodium: 'Podium',
      navJourney: 'The Journey',
      navJourneyShort: 'Journey',
      navArchive: 'Archive',
      navShareCard: 'Share Card',
      shareLabel: 'Share',
      shareAria: 'Share portfolio link',
      themeAria: 'Toggle light and dark theme',
      openLightboxAria: 'Open photograph in fullscreen lightbox',
      langSwitchLabel: 'עברית',
      heroCounterUnit: 'published frames',
      unbrokenWeeks: 'unbroken weeks',
      completeStreakNote: 'Three complete years — 156 consecutive weekly challenges from Week 1 of 2024 through Week 52 of 2026, without missing a single week.',
      heroExplainer: 'Click the photograph to cycle through highlights, or choose a frame below.',
      btn52Frames: '52Frames Profile',
      btnInstagram: 'Instagram',
      btnFacebook: 'Facebook',
      overviewHeading: 'Portfolio Overview',
      statPublished: 'Published Frames',
      statPublishedSub: '3 complete years',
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
      polaroidKicker: 'Signature Prints',
      polaroidTitle: 'Three Years, Three Frames',
      polaroidLead: 'A tactile trio of defining frames from 2024, 2025, and 2026 — click any print to inspect it up close.',
      chaptersKicker: '2024 – 2026',
      chaptersTitle: 'Year-by-Year Chapters',
      chaptersLead: 'Each year of the challenge in numbers, anchored by its standout frame.',
      standoutLabel: 'Standout Frame',
      chapterFrames: 'Frames',
      chapterLoves: 'Loves',
      chapterComments: 'Comments',
      chapterComplete: '52 / 52 complete',
      jumpToJourney: 'View in Journey',
      lensKicker: 'EXIF & Craft',
      lensTitle: 'Behind the Lens',
      lensLead: 'How 156 weekly frames were captured — focal lengths, the balance between phone and camera, and technical extremes.',
      focalRingTitle: 'Focal Length Distribution',
      focalRingSub: 'Across 148 frames with recorded focal length EXIF',
      focalCenterCaption: 'tagged frames',
      camVsPhoneTitle: 'Camera vs. Phone',
      camVsPhoneSub: 'Year-by-year shift between mobile and dedicated camera gear',
      phoneWord: 'Phone',
      cameraWord: 'Camera',
      recordLongest: 'Longest Exposure',
      recordFastest: 'Fastest Shutter',
      recordIso: 'Highest ISO',
      streakKicker: '156 Consecutive Weeks',
      streakTitle: 'Unbroken Streak Grid',
      streakLead: 'Every single week at a glance. Click any square to open that photograph directly in the Lightbox.',
      streakModeThumbs: 'Thumbnails',
      streakModeNumbers: 'Week numbers',
      streakYearSummary52: '52 of 52 weeks published',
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
      journeyLead: 'Step through the full chronological arc from Week 1 of 2024 to Week 52 of 2026.',
      zoomLabel: 'Zoom',
      committeePick: 'Committee Pick',
      extraCreditLabel: 'Extra Credit',
      prevLabel: 'Prev',
      nextLabel: 'Next',
      playLabel: 'Play',
      pauseLabel: 'Pause',
      viewOn52F: 'View on 52Frames',
      sliderLabel: 'Scrub through chronological frames',
      archiveKicker: 'Complete Collection',
      archiveTitle: 'Full Archive Explorer',
      archiveLead: 'Search by title, caption, challenge, camera, or year — or filter by Extra Credit and community favorites.',
      searchPlaceholder: 'Search title, caption, challenge, camera, or year…',
      sortNewest: 'Newest first',
      sortOldest: 'Oldest first',
      filterAll: 'All',
      filterMostCommented: 'Most Commented',
      filterMostLoved: 'Most Loved',
      filterCommittee: 'Committee Picks',
      filterExtraCredit: 'Extra Credit',
      showingCount: (n, total) => `Showing ${n} of ${total} frames`,
      noResults: 'No frames match your current search or filter.',
      resetFilters: 'Reset filters',
      shareCardKicker: 'Ready to Post & Print',
      shareCardTitle: 'Share Card & QR Code',
      shareCardLead: 'Choose a signature photograph to generate a crisp 1080×1350 portrait card with embedded QR code, or download a print-ready QR code for the portfolio.',
      cardStudioTitle: 'Portrait Share Card',
      downloadCardBtn: 'Download Card PNG',
      qrPanelTitle: 'Portfolio QR Code',
      qrPanelSub: 'Scan to open the official live portfolio directly on any phone.',
      downloadQrBtn: 'Download QR PNG (1024px)',
      cardDownloaded: 'Share card PNG downloaded',
      qrDownloaded: '1024px QR PNG downloaded',
      cardSubtitle: '52Frames Photography Portfolio · 2024–2026',
      cardStatsLine: '156 Consecutive Weeks · 2 Committee Picks · Ganey Tikva, Israel',
      cardScanHint: 'Scan to explore',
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
      pageTitle: 'שמוליק שנול — תיק עבודות צילום 52Frames (תצוגה מקדימה)',
      skipToContent: 'דלג לתוכן הראשי',
      previewBannerText: `גרסת תצוגה מקדימה (v${APP_VERSION}) — האתר הרשמי לא שונה עד לאישורך.`,
      previewLiveLink: 'לאתר הרשמי ↗',
      brandName: 'שמוליק שנול',
      heroName: 'שמוליק שנול',
      heroSubtitle: 'פרויקט הצילום השבועי 52Frames · שלוש שנים רצופות',
      location: 'גני תקווה, ישראל',
      memberSince: 'חבר מאז 2024',
      navChapters: 'פרקים',
      navLens: 'מאחורי העדשה',
      navLensShort: 'עדשה',
      navStreak: 'הרצף',
      navPodium: 'הפודיום',
      navJourney: 'המסע',
      navJourneyShort: 'המסע',
      navArchive: 'ארכיון',
      navShareCard: 'כרטיס שיתוף',
      shareLabel: 'שיתוף',
      shareAria: 'העתקת קישור לתיק העבודות',
      themeAria: 'החלפת מצב בהיר וכהה',
      openLightboxAria: 'פתיחת הצילום במסך מלא',
      langSwitchLabel: 'English',
      heroCounterUnit: 'צילומים שפורסמו',
      unbrokenWeeks: 'שבועות רצופים',
      completeStreakNote: 'שלוש שנים מלאות — 156 אתגרים שבועיים רצופים משבוע 1 של 2024 ועד שבוע 52 של 2026, ללא פספוס אף שבוע.',
      heroExplainer: 'לחצו על הצילום למעבר לתמונה הבאה, או בחרו ריבוע מהרצף למטה.',
      btn52Frames: 'פרופיל 52Frames',
      btnInstagram: 'אינסטגרם',
      btnFacebook: 'פייסבוק',
      overviewHeading: 'סקירה כללית',
      statPublished: 'צילומים שפורסמו',
      statPublishedSub: '3 שנים מלאות',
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
      polaroidKicker: 'הדפסים נבחרים',
      polaroidTitle: 'שלוש שנים, שלוש מסגרות',
      polaroidLead: 'שלישיית רגעים מכוננים מ-2024, 2025 ו-2026 — לחצו על כל פולרואיד לצפייה מקרוב.',
      chaptersKicker: '2024 – 2026',
      chaptersTitle: 'פרקים לפי שנים',
      chaptersLead: 'סיכום מספרי של כל שנה באתגר, לצד הצילום הבולט של אותה שנה.',
      standoutLabel: 'הצילום הבולט',
      chapterFrames: 'צילומים',
      chapterLoves: 'אהבות',
      chapterComments: 'תגובות',
      chapterComplete: '52 מתוך 52 הושלמו',
      jumpToJourney: 'צפייה במסע',
      lensKicker: 'נתוני EXIF וטכניקה',
      lensTitle: 'מאחורי העדשה',
      lensLead: 'איך צולמו 156 השבועות — התפלגות אורכי המוקד, השוואת מצלמה מול טלפון ושלושת השיאים הטכניים.',
      focalRingTitle: 'טבעת אורכי מוקד',
      focalRingSub: 'מתוך 148 צילומים עם נתון אורך מוקד מתועד',
      focalCenterCaption: 'צילומים מתועדים',
      camVsPhoneTitle: 'מצלמה מול טלפון',
      camVsPhoneSub: 'השינוי לאורך השנים בין צילום בסמארטפון למצלמה ייעודית',
      phoneWord: 'טלפון',
      cameraWord: 'מצלמה',
      recordLongest: 'החשיפה הארוכה ביותר',
      recordFastest: 'התריס המהיר ביותר',
      recordIso: 'ה-ISO הגבוה ביותר',
      streakKicker: '156 שבועות רצופים',
      streakTitle: 'רשת הרצף המלאה',
      streakLead: 'כל שבוע במבט אחד. לחיצה על כל ריבוע פותחת את הצילום ישירות בלייטבוקס.',
      streakModeThumbs: 'תמונות ממוזערות',
      streakModeNumbers: 'מספרי שבועות',
      streakYearSummary52: '52 מתוך 52 שבועות פורסמו',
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
      journeyLead: 'דפדוף כרונולוגי מלא משבוע 1 של 2024 ועד שבוע 52 של 2026.',
      zoomLabel: 'הגדלה',
      committeePick: 'בחירת הוועדה',
      extraCreditLabel: 'Extra Credit',
      prevLabel: 'הקודם',
      nextLabel: 'הבא',
      playLabel: 'נגן',
      pauseLabel: 'השהה',
      viewOn52F: 'צפייה ב-52Frames',
      sliderLabel: 'גלילה כרונולוגית בין הצילומים',
      archiveKicker: 'האוסף המלא',
      archiveTitle: 'חוקר הארכיון המלא',
      archiveLead: 'חיפוש חי לפי כותרת, כיתוב, אתגר, מצלמה או שנה — וסינון לפי Extra Credit ומובחרי הקהילה.',
      searchPlaceholder: 'חיפוש לפי כותרת, כיתוב, אתגר, מצלמה או שנה…',
      sortNewest: 'מהחדש לישן',
      sortOldest: 'מהישן לחדש',
      filterAll: 'הכל',
      filterMostCommented: 'הכי מדוברים',
      filterMostLoved: 'הכי אהובים',
      filterCommittee: 'בחירות הוועדה',
      filterExtraCredit: 'Extra Credit',
      showingCount: (n, total) => `מציג ${n} מתוך ${total} צילומים`,
      noResults: 'לא נמצאו צילומים התואמים לחיפוש או לסינון הנוכחי.',
      resetFilters: 'איפוס סינון',
      shareCardKicker: 'מוכן לשיתוף ולהדפסה',
      shareCardTitle: 'כרטיס שיתוף וקוד QR',
      shareCardLead: 'בחרו תמונה אחת מבין 3 להפקת כרטיס PNG בגודל 1080×1350 עם קוד QR מוטמע, או הורידו קוד QR איכותי להדפסה.',
      cardStudioTitle: 'כרטיס שיתוף לפוסט',
      downloadCardBtn: 'הורדת כרטיס PNG',
      qrPanelTitle: 'קוד QR לאתר הרשמי',
      qrPanelSub: 'סרקו לפתיחה ישירה של הפורטפוליו הרשמי מכל טלפון.',
      downloadQrBtn: 'הורדת QR להדפסה (1024px)',
      cardDownloaded: 'כרטיס השיתוף הורד כ-PNG',
      qrDownloaded: 'קוד ה-QR (1024px) הורד בהצלחה',
      cardSubtitle: 'פורטפוליו צילום 52Frames · 2024–2026',
      cardStatsLine: '156 שבועות רצופים · 2 בחירות ועדה · גני תקווה, ישראל',
      cardScanHint: 'סרקו לצפייה',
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

  function photoById(id) {
    return PHOTOS.find((p) => p.id === id);
  }

  const HERO_PHOTOS = ((META && META.heroShowcase) || []).map(photoById).filter(Boolean);
  const POLAROID_PHOTOS = ((META && META.polaroidPicks) || []).map(photoById).filter(Boolean);
  const CARD_CHOICES = ((META && META.cardChoices) || []).map(photoById).filter(Boolean);

  const state = {
    lang: document.documentElement.lang === 'he' ? 'he' : 'en',
    theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
    heroIndex: 0,
    streakMode: 'thumbs',
    journeyIndex: PHOTOS.length - 1,
    isPlaying: false,
    playTimer: null,
    archiveFilter: 'all',
    archiveSort: 'newest',
    archiveQuery: '',
    filteredPhotos: [],
    cardChoiceIndex: 0,
    lightboxOpen: false,
    lightboxList: PHOTOS,
    lightboxIndex: 0,
    lastFocusedEl: null,
    loadedVersion: APP_VERSION,
    latestDetectedVersion: null,
    toastTimer: null,
  };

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

  function chronologicalIndex(photo) {
    return PHOTOS.findIndex((p) => p.id === photo.id);
  }

  // ========================================================================
  // Smooth Dual-Layer Blurred Mist Controller (Upgrades 1 & 4)
  // ========================================================================

  function createMistController(layerAId, layerBId) {
    const a = document.getElementById(layerAId);
    const b = document.getElementById(layerBId);
    let activeSlot = 'a';
    let lastPhotoId = null;

    return function updateMist(photo) {
      if (!a || !b || !photo || photo.id === lastPhotoId) return;
      lastPhotoId = photo.id;
      const incoming = activeSlot === 'a' ? b : a;
      const outgoing = activeSlot === 'a' ? a : b;
      const c1 = (photo.mist && photo.mist[0]) || '#B4651D';
      const c2 = (photo.mist && photo.mist[1]) || '#3B6E5C';

      incoming.style.backgroundImage = `radial-gradient(circle at 24% 32%, ${c1}cc 0%, transparent 58%), radial-gradient(circle at 78% 68%, ${c2}bb 0%, transparent 62%), url("${photo.file}")`;
      incoming.classList.add('is-active');
      outgoing.classList.remove('is-active');
      activeSlot = activeSlot === 'a' ? 'b' : 'a';
    };
  }

  const updateHeroMist = createMistController('hero-mist-a', 'hero-mist-b');
  const updateJourneyMist = createMistController('journey-mist-a', 'journey-mist-b');

  // ========================================================================
  // Shared EXIF Tags Builder (Upgrade 5)
  // ========================================================================

  function formatShutter(s) {
    if (!s) return '';
    return /["s]$/i.test(s) ? s : `${s}s`;
  }

  function buildExifTagsHtml(p) {
    const tags = [];
    if (p.camera) {
      tags.push(`<span class="exif-tag exif-tag--camera" dir="ltr">📷 ${esc(p.camera)}</span>`);
    }
    if (p.focalLength) {
      tags.push(`<span class="exif-tag" dir="ltr">${esc(p.focalLength)}</span>`);
    }
    if (p.aperture) {
      tags.push(`<span class="exif-tag" dir="ltr">${esc(p.aperture)}</span>`);
    }
    if (p.shutterSpeed) {
      tags.push(`<span class="exif-tag" dir="ltr">${esc(formatShutter(p.shutterSpeed))}</span>`);
    }
    if (p.iso) {
      tags.push(`<span class="exif-tag" dir="ltr">ISO ${esc(p.iso)}</span>`);
    }
    if (p.extraCredit) {
      const ecText = p.extraChallenge
        ? `${t('extraCreditLabel')}: ${p.extraChallenge}`
        : t('extraCreditLabel');
      tags.push(`<span class="exif-tag exif-tag--extra" dir="auto">✦ ${esc(ecText)}</span>`);
    }
    return tags.join('');
  }

  // ========================================================================
  // Language & Theme Management
  // ========================================================================

  function applyLanguage(lang, updateUrl) {
    state.lang = lang === 'he' ? 'he' : 'en';
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'he' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');

    try { localStorage.setItem('shmulik52_lang', state.lang); } catch (e) {}

    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', state.lang);
        window.history.replaceState({}, '', url.toString());
      } catch (e) {}
    }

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

    renderHeroInteractive();
    renderStatsAndCredentials();
    renderPolaroidFan();
    renderChapters();
    renderBehindTheLens();
    renderStreakGrid();
    renderPodium();
    renderJourneyYearJumps();
    renderJourneyFrame();
    updatePlayButtonUI();
    renderArchiveFilters();
    renderArchiveGrid();
    renderCardPicker();
    renderShareCardCanvas();
    if (state.lightboxOpen) renderLightboxFrame();
  }

  function applyTheme(theme, persist) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = state.theme;
    if (persist) {
      try { localStorage.setItem('shmulik52_theme', state.theme); } catch (e) {}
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
    state.toastTimer = setTimeout(() => { toast.hidden = true; }, 2600);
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
  // Upgrade 1: Interactive Hero Showcase + Animated Counter
  // ========================================================================

  function animateHeroCounter() {
    const counterEl = document.getElementById('hero-counter');
    const fillEl = document.getElementById('hero-progress-fill');
    const target = PHOTOGRAPHER.publishedCount;
    const totalStreak = PHOTOGRAPHER.allTimeStreak;
    const targetPct = Math.min(100, (target / totalStreak) * 100).toFixed(2);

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
      if (counterEl) counterEl.textContent = formatNumber(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderHeroInteractive() {
    if (!HERO_PHOTOS.length) return;
    const p = HERO_PHOTOS[state.heroIndex];
    const mainImg = document.getElementById('hero-main-img');
    const mainWeek = document.getElementById('hero-main-week');
    const mainPick = document.getElementById('hero-main-pick');
    const mainTitle = document.getElementById('hero-main-title');
    const mainChallenge = document.getElementById('hero-main-challenge');
    const thumbsRow = document.getElementById('hero-thumbs');

    if (mainImg) {
      mainImg.src = p.file;
      mainImg.alt = `${p.title} (${p.challenge})`;
    }
    if (mainWeek) mainWeek.textContent = `${p.year} · ${t('weekShort')(p.week)}`;
    if (mainPick) mainPick.hidden = !p.staffPick;
    if (mainTitle) mainTitle.textContent = p.title;
    if (mainChallenge) mainChallenge.textContent = p.challenge;

    updateHeroMist(p);

    if (thumbsRow) {
      thumbsRow.innerHTML = HERO_PHOTOS.map(
        (item, idx) => `
        <button type="button" class="hero-thumb-btn${idx === state.heroIndex ? ' is-active' : ''}" data-hero-idx="${idx}" aria-pressed="${idx === state.heroIndex}" aria-label="${esc(item.title)} (${item.year} ${t('weekShort')(item.week)})">
          <img src="${esc(item.file)}" alt="${esc(item.title)}" loading="lazy" decoding="async">
        </button>`
      ).join('');

      thumbsRow.querySelectorAll('[data-hero-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.heroIndex = Number(btn.getAttribute('data-hero-idx'));
          renderHeroInteractive();
        });
      });
    }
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
      if (PHOTOGRAPHER.patron) badges.push({ text: t('badgePatron'), cls: '' });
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
  // Upgrade 2: Tilted Polaroid Fan
  // ========================================================================

  function renderPolaroidFan() {
    const fan = document.getElementById('polaroid-fan');
    if (!fan || !POLAROID_PHOTOS.length) return;

    fan.innerHTML = POLAROID_PHOTOS.map(
      (p, i) => `
      <button type="button" class="polaroid-card polaroid-card--${i}" data-polaroid-id="${p.id}" aria-label="${esc(p.title)} — ${p.year} ${t('weekShort')(p.week)}">
        <div class="polaroid-img-wrap">
          <img src="${esc(p.file)}" alt="${esc(p.title)} (${esc(p.challenge)})" loading="lazy" decoding="async">
        </div>
        <div class="polaroid-foot">
          <span class="polaroid-title" dir="ltr">${esc(p.title)}</span>
          <span class="polaroid-stamp" dir="ltr">${p.year} · ${esc(t('weekShort')(p.week))}</span>
        </div>
      </button>`
    ).join('');

    fan.querySelectorAll('[data-polaroid-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-polaroid-id'));
        const idx = PHOTOS.findIndex((p) => p.id === id);
        if (idx >= 0) openLightbox(PHOTOS, idx, btn);
      });
    });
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
            <span class="chapter-badge-note">${esc(t('chapterComplete'))}</span>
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
  // Upgrade 3: Behind the Lens (Focal Ring, Camera vs Phone, 3 Records)
  // ========================================================================

  function renderBehindTheLens() {
    if (!META || !META.gearStats) return;
    const gs = META.gearStats;

    // 1. Focal Length Ring SVG
    const ringEl = document.getElementById('focal-ring-layout');
    if (ringEl && gs.focalBuckets) {
      const palette = ['#B4651D', '#3B6E5C', '#C78E2E', '#4A6B82', '#9C4B3B'];
      const r = 70;
      const circ = 2 * Math.PI * r;
      let offset = 0;

      const segmentsSvg = gs.focalBuckets
        .map((b, i) => {
          const frac = b.count / gs.focalTotal;
          const dash = Math.max(2, frac * circ - 2.5);
          const seg = `<circle cx="92" cy="92" r="${r}" fill="none" stroke="${palette[i % palette.length]}" stroke-width="22" stroke-dasharray="${dash.toFixed(2)} ${(circ - dash).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" stroke-linecap="butt"></circle>`;
          offset += frac * circ;
          return seg;
        })
        .join('');

      const legendHtml = gs.focalBuckets
        .map((b, i) => {
          const pct = Math.round((b.count / gs.focalTotal) * 100);
          const label = state.lang === 'he' ? b.labelHe : b.labelEn;
          return `
          <div class="focal-legend-row">
            <span class="focal-legend-left">
              <span class="focal-swatch" style="background:${palette[i % palette.length]}"></span>
              <span class="focal-legend-name">${esc(label)}</span>
            </span>
            <span class="focal-legend-val mono" dir="ltr">${b.count} (${pct}%)</span>
          </div>`;
        })
        .join('');

      ringEl.innerHTML = `
        <div class="focal-ring-wrap">
          <svg class="focal-ring-svg" viewBox="0 0 184 184" role="img" aria-label="${esc(t('focalRingTitle'))}">
            <circle cx="92" cy="92" r="${r}" fill="none" stroke="var(--bg-mat)" stroke-width="22"></circle>
            ${segmentsSvg}
          </svg>
          <div class="focal-ring-center">
            <span class="focal-ring-total mono">${formatNumber(gs.focalTotal)}</span>
            <span class="focal-ring-caption">${esc(t('focalCenterCaption'))}</span>
          </div>
        </div>
        <div class="focal-legend">${legendHtml}</div>`;
    }

    // 2. Camera vs Phone Comparison
    const cpEl = document.getElementById('cam-phone-layout');
    if (cpEl) {
      const known = gs.phoneTotal + gs.cameraTotal;
      const phonePct = Math.round((gs.phoneTotal / known) * 100);
      const camPct = 100 - phonePct;

      const yearRows = YEARS.map((y) => {
        const yd = gs.byYear[String(y)] || { phone: 0, camera: 0 };
        const yt = yd.phone + yd.camera || 1;
        const yp = ((yd.phone / yt) * 100).toFixed(1);
        const yc = ((yd.camera / yt) * 100).toFixed(1);
        return `
        <div class="year-split-row">
          <span class="mono" style="font-weight:600">${y}</span>
          <div class="year-split-bar">
            <div class="split-seg-phone" style="width:${yp}%"></div>
            <div class="split-seg-camera" style="width:${yc}%"></div>
          </div>
          <span class="year-split-nums mono" dir="ltr">${yd.phone} / ${yd.camera}</span>
        </div>`;
      }).join('');

      const topCamsHtml = (gs.cameras || [])
        .slice(0, 6)
        .map(
          (c) => `<span class="cam-count-pill"><span dir="ltr">${esc(c.name)}</span> <strong class="mono">${c.total}</strong></span>`
        )
        .join('');

      cpEl.innerHTML = `
        <div>
          <div class="split-summary-head">
            <span class="split-phone-label">${esc(t('phoneWord'))} · ${gs.phoneTotal} (${phonePct}%)</span>
            <span class="split-camera-label">${esc(t('cameraWord'))} · ${gs.cameraTotal} (${camPct}%)</span>
          </div>
          <div class="split-bar" role="img" aria-label="${esc(t('phoneWord'))} ${phonePct}%, ${esc(t('cameraWord'))} ${camPct}%">
            <div class="split-seg-phone" style="width:${phonePct}%"></div>
            <div class="split-seg-camera" style="width:${camPct}%"></div>
          </div>
        </div>
        <div class="year-split-rows">${yearRows}</div>
        <div class="top-cameras-pills">${topCamsHtml}</div>`;
    }

    // 3. Three Technical Record Cards
    const recEl = document.getElementById('records-grid');
    if (recEl && gs.records) {
      const recItems = [
        { key: 'recordLongest', rec: gs.records.longestExposure },
        { key: 'recordFastest', rec: gs.records.fastestShutter },
        { key: 'recordIso', rec: gs.records.highestIso },
      ].filter((x) => x.rec && photoById(x.rec.photoId));

      recEl.innerHTML = recItems
        .map(({ key, rec }) => {
          const p = photoById(rec.photoId);
          return `
          <button type="button" class="record-card" data-record-photo="${p.id}" aria-label="${esc(t(key))}: ${esc(rec.value)} — ${esc(p.title)}">
            <div class="record-thumb">
              <img src="${esc(p.file)}" alt="${esc(p.title)}" loading="lazy" decoding="async">
            </div>
            <div class="record-body">
              <span class="record-kicker">${esc(t(key))}</span>
              <span class="record-value mono" dir="ltr">${esc(rec.value)}</span>
              <span class="record-title" dir="ltr">${esc(p.title)}</span>
              <span class="record-meta" dir="ltr">${p.year} · ${esc(t('weekShort')(p.week))}${p.camera ? ` · ${esc(p.camera)}` : ''}</span>
            </div>
          </button>`;
        })
        .join('');

      recEl.querySelectorAll('[data-record-photo]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = Number(btn.getAttribute('data-record-photo'));
          const idx = PHOTOS.findIndex((p) => p.id === id);
          if (idx >= 0) openLightbox(PHOTOS, idx, btn);
        });
      });
    }
  }

  // ========================================================================
  // Unbroken Streak Grid (Phase C: Clicking opens Lightbox directly!)
  // ========================================================================

  function renderStreakGrid() {
    const container = document.getElementById('streak-grid');
    if (!container) return;

    const isNumbers = state.streakMode === 'numbers';

    container.innerHTML = YEARS.map((year) => {
      const yearPhotos = PHOTOS.filter((p) => p.year === year);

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

      return `
      <div class="streak-year-group">
        <div class="streak-year-head">
          <h3 class="streak-year-title">${year}</h3>
          <span class="streak-year-meta">${esc(t('streakYearSummary52'))}</span>
        </div>
        <div class="streak-cells${isNumbers ? ' is-numbers' : ''}">
          ${cellsHtml}
        </div>
      </div>`;
    }).join('');

    // Phase C fix: Open Lightbox directly (do NOT scroll to The Journey)
    container.querySelectorAll('[data-streak-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-streak-id'));
        const idx = PHOTOS.findIndex((p) => p.id === id);
        if (idx >= 0) openLightbox(PHOTOS, idx, btn);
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
  // The Journey (Upgrades 4 & 5 + Phase C Play scroll)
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
    const captionEl = document.getElementById('journey-caption');
    const exifEl = document.getElementById('journey-exif');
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
    if (captionEl) {
      if (p.caption) {
        captionEl.textContent = p.caption;
        captionEl.hidden = false;
        captionEl.scrollTop = 0;
      } else {
        captionEl.textContent = '';
        captionEl.hidden = true;
      }
    }
    if (exifEl) exifEl.innerHTML = buildExifTagsHtml(p);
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

    document.querySelectorAll('.year-jump-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.getAttribute('data-year-jump')) === p.year);
    });

    updateJourneyMist(p);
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
    if (playLabel) playLabel.textContent = labelText;
  }

  function startSlideshow() {
    if (state.isPlaying) return;
    state.isPlaying = true;
    updatePlayButtonUI();
    // Phase C fix: Ensure the Journey photograph is clearly visible when Play is pressed
    const viewer = document.getElementById('journey-viewer');
    if (viewer) {
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      viewer.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    }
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
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ========================================================================
  // Full Archive Explorer (Upgrade 5: Caption/Camera Search + Extra Credit)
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
      extra: PHOTOS.filter((p) => p.extraCredit).length,
    };

    const chips = [
      { id: 'all', label: `${t('filterAll')} (${counts.all})` },
      { id: '2026', label: `2026 (${counts[2026]})` },
      { id: '2025', label: `2025 (${counts[2025]})` },
      { id: '2024', label: `2024 (${counts[2024]})` },
      { id: 'extra', label: `✦ ${t('filterExtraCredit')} (${counts.extra})` },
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
    } else if (state.archiveFilter === 'extra') {
      list = list.filter((p) => p.extraCredit);
    }

    if (q) {
      list = list.filter((p) => {
        const weekStr = `week ${p.week} w${String(p.week).padStart(2, '0')} ${p.year}`;
        return (
          p.title.toLowerCase().includes(q) ||
          p.challenge.toLowerCase().includes(q) ||
          (p.caption && p.caption.toLowerCase().includes(q)) ||
          (p.camera && p.camera.toLowerCase().includes(q)) ||
          (p.extraChallenge && p.extraChallenge.toLowerCase().includes(q)) ||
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

    if (countEl) countEl.textContent = t('showingCount')(list.length, PHOTOS.length);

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
          <span class="archive-badges-corner">
            ${p.extraCredit ? `<span class="archive-ec-tag" title="Extra Credit">EC</span>` : ''}
            ${p.staffPick ? `<span class="archive-pick-tag">★</span>` : ''}
          </span>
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
  // Upgrade 6 & Phase D: Local QR Code + 1080x1350 Share Card Canvas
  // ========================================================================

  function drawQrMatrix(ctx, text, x, y, size, darkColor, lightColor, quietModules) {
    if (typeof window.qrcode !== 'function') return false;
    const qr = window.qrcode(0, 'M');
    qr.addData(text);
    qr.make();
    const count = qr.getModuleCount();
    const qm = typeof quietModules === 'number' ? quietModules : 2;
    const total = count + qm * 2;
    const cell = size / total;

    ctx.fillStyle = lightColor || '#FFFFFF';
    ctx.fillRect(x, y, size, size);

    ctx.fillStyle = darkColor || '#171614';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          const rx = x + (c + qm) * cell;
          const ry = y + (r + qm) * cell;
          ctx.fillRect(Math.floor(rx), Math.floor(ry), Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
    return true;
  }

  function renderQrPreview() {
    const canvas = document.getElementById('qr-preview-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    drawQrMatrix(ctx, OFFICIAL_URL, 0, 0, canvas.width, '#171614', '#FFFFFF', 2);
  }

  function downloadCanvasPng(canvas, filename, toastMsg) {
    function trigger(href, isBlob) {
      const a = document.createElement('a');
      a.download = filename;
      a.href = href;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      if (isBlob) {
        setTimeout(() => URL.revokeObjectURL(href), 15000);
      }
      showToast(toastMsg);
    }

    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) {
          trigger(canvas.toDataURL('image/png'), false);
          return;
        }
        trigger(URL.createObjectURL(blob), true);
      }, 'image/png');
    } else {
      trigger(canvas.toDataURL('image/png'), false);
    }
  }

  function downloadPrintQr1024() {
    const off = document.createElement('canvas');
    off.width = 1024;
    off.height = 1024;
    const ctx = off.getContext('2d');
    drawQrMatrix(ctx, OFFICIAL_URL, 0, 0, 1024, '#111110', '#FFFFFF', 4);
    downloadCanvasPng(off, 'shmulik-shnoll-52frames-qr-1024.png', t('qrDownloaded'));
  }

  function renderCardPicker() {
    const row = document.getElementById('card-picker-row');
    if (!row || !CARD_CHOICES.length) return;

    row.innerHTML = CARD_CHOICES.map(
      (p, idx) => `
      <button type="button" class="card-choice-btn${idx === state.cardChoiceIndex ? ' is-active' : ''}" data-card-choice="${idx}" aria-pressed="${idx === state.cardChoiceIndex}">
        <img class="card-choice-thumb" src="${esc(p.file)}" alt="${esc(p.title)}" loading="lazy">
        <span class="card-choice-text">
          <span class="card-choice-title" dir="ltr">${esc(p.title)}</span>
          <span class="card-choice-week" dir="ltr">${p.year} · ${esc(t('weekShort')(p.week))}</span>
        </span>
      </button>`
    ).join('');

    row.querySelectorAll('[data-card-choice]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cardChoiceIndex = Number(btn.getAttribute('data-card-choice'));
        renderCardPicker();
        renderShareCardCanvas();
      });
    });
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawCoverImage(ctx, img, x, y, w, h) {
    const ir = img.naturalWidth / img.naturalHeight;
    const tr = w / h;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;
    if (ir > tr) {
      sw = img.naturalHeight * tr;
      sx = (img.naturalWidth - sw) / 2;
    } else {
      sh = img.naturalWidth / tr;
      sy = (img.naturalHeight - sh) / 2;
    }
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  function renderShareCardCanvas() {
    const canvas = document.getElementById('share-card-canvas');
    const p = CARD_CHOICES[state.cardChoiceIndex];
    if (!canvas || !p) return;
    const ctx = canvas.getContext('2d');
    const W = 1080;
    const H = 1350;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c1 = (p.mist && p.mist[0]) || '#B4651D';
      const c2 = (p.mist && p.mist[1]) || '#3B6E5C';

      // Deep darkroom background + atmospheric mist
      ctx.fillStyle = '#131210';
      ctx.fillRect(0, 0, W, H);

      const g1 = ctx.createRadialGradient(220, 260, 40, 220, 260, 740);
      g1.addColorStop(0, `${c1}66`);
      g1.addColorStop(1, 'rgba(19, 18, 16, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, W, H);

      const g2 = ctx.createRadialGradient(860, 1020, 40, 860, 1020, 680);
      g2.addColorStop(0, `${c2}55`);
      g2.addColorStop(1, 'rgba(19, 18, 16, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, W, H);

      // Subtle outer editorial frame
      ctx.strokeStyle = 'rgba(244, 241, 234, 0.14)';
      ctx.lineWidth = 2;
      drawRoundedRectPath(ctx, 36, 36, W - 72, H - 72, 26);
      ctx.stroke();

      // Header branding
      const isHe = state.lang === 'he';
      ctx.direction = isHe ? 'rtl' : 'ltr';
      ctx.textAlign = isHe ? 'right' : 'left';
      const textX = isHe ? W - 82 : 82;

      ctx.fillStyle = '#E29B4B';
      ctx.font = '600 26px "JetBrains Mono", monospace';
      ctx.fillText('52FRAMES · 2024–2026', textX, 104);

      ctx.fillStyle = '#F4F1EA';
      ctx.font = isHe
        ? '700 66px "Frank Ruhl Libre", Georgia, serif'
        : '600 66px "Fraunces", Georgia, serif';
      ctx.fillText(isHe ? PHOTOGRAPHER.nameHe : PHOTOGRAPHER.nameEn, textX, 178);

      ctx.fillStyle = 'rgba(244, 241, 234, 0.72)';
      ctx.font = isHe ? '400 26px "Heebo", sans-serif' : '500 25px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(t('cardStatsLine'), textX, 222);

      // Main framed photograph
      const fx = 76;
      const fy = 266;
      const fw = W - 152;
      const fh = 760;

      ctx.save();
      drawRoundedRectPath(ctx, fx, fy, fw, fh, 18);
      ctx.clip();
      drawCoverImage(ctx, img, fx, fy, fw, fh);
      ctx.restore();

      ctx.strokeStyle = 'rgba(244, 241, 234, 0.24)';
      ctx.lineWidth = 2;
      drawRoundedRectPath(ctx, fx, fy, fw, fh, 18);
      ctx.stroke();

      // Subtle bottom gradient inside photo for week pill legibility
      const badgeX = fx + 24;
      const badgeY = fy + 24;
      ctx.fillStyle = 'rgba(17, 17, 16, 0.78)';
      drawRoundedRectPath(ctx, badgeX, badgeY, 210, 44, 22);
      ctx.fill();
      ctx.direction = 'ltr';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#F4F1EA';
      ctx.font = '600 22px "JetBrains Mono", monospace';
      ctx.fillText(`${p.year} · W${String(p.week).padStart(2, '0')}`, badgeX + 105, badgeY + 30);

      // Footer info + small QR code in bottom corner
      const qrSize = 164;
      const qrPad = 14;
      const qrBox = qrSize + qrPad * 2;
      const qrX = isHe ? 76 : W - 76 - qrBox;
      const qrY = H - 76 - qrBox;

      ctx.fillStyle = '#FFFFFF';
      drawRoundedRectPath(ctx, qrX, qrY, qrBox, qrBox, 14);
      ctx.fill();
      drawQrMatrix(ctx, OFFICIAL_URL, qrX + qrPad, qrY + qrPad, qrSize, '#131210', '#FFFFFF', 1);

      // Photo Title, Challenge & URL next to QR
      const infoX = isHe ? W - 82 : 82;
      const maxTextW = W - 164 - qrBox - 36;

      ctx.direction = 'ltr';
      ctx.textAlign = isHe ? 'right' : 'left';
      ctx.fillStyle = '#F4F1EA';
      ctx.font = '600 44px "Fraunces", Georgia, serif';
      ctx.fillText(p.title, infoX, 1112, maxTextW);

      ctx.fillStyle = '#E29B4B';
      ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(p.challenge, infoX, 1158, maxTextW);

      // EXIF summary line if available
      const exifParts = [p.camera, p.focalLength, p.aperture, formatShutter(p.shutterSpeed), p.iso ? `ISO ${p.iso}` : ''].filter(Boolean);
      if (exifParts.length) {
        ctx.fillStyle = 'rgba(244, 241, 234, 0.62)';
        ctx.font = '500 21px "JetBrains Mono", monospace';
        ctx.fillText(exifParts.join(' · '), infoX, 1204, maxTextW);
      }

      ctx.fillStyle = 'rgba(244, 241, 234, 0.85)';
      ctx.font = '600 23px "JetBrains Mono", monospace';
      ctx.fillText('shmulik.github.io/52Frames', infoX, 1258, maxTextW);
    };
    img.src = p.file;
  }

  function downloadShareCardPng() {
    const canvas = document.getElementById('share-card-canvas');
    const p = CARD_CHOICES[state.cardChoiceIndex];
    if (!canvas || !p) return;
    downloadCanvasPng(
      canvas,
      `shmulik-shnoll-52frames-${p.year}-w${String(p.week).padStart(2, '0')}.png`,
      t('cardDownloaded')
    );
  }

  // ========================================================================
  // Phase C: Fixed-Geometry Full-Screen Lightbox (with Caption & EXIF)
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
    const story = document.getElementById('lightbox-story');
    const exif = document.getElementById('lightbox-exif');
    const scrollBox = document.getElementById('lightbox-meta-scroll');

    if (img) {
      img.src = p.file;
      img.alt = `${p.title} — ${p.challenge}`;
    }
    if (pos) pos.textContent = `${state.lightboxIndex + 1} / ${state.lightboxList.length}`;
    if (week) week.textContent = t('weekFull')(p.year, p.week);
    if (pick) pick.hidden = !p.staffPick;
    if (title) {
      title.textContent = p.title;
      title.title = p.title;
    }
    if (challenge) challenge.textContent = p.challenge;
    if (link) link.href = p.link;
    if (stats) {
      stats.innerHTML = `
        <span>♥ ${formatNumber(p.loves)}</span>
        <span>💬 ${formatNumber(p.comments)}</span>
        <span>👁 ${formatNumber(p.views)}</span>`;
    }
    if (story) {
      story.textContent = p.caption || '';
      story.hidden = !p.caption;
    }
    if (exif) exif.innerHTML = buildExifTagsHtml(p);
    if (scrollBox) scrollBox.scrollTop = 0;
  }

  // ========================================================================
  // Scroll Reveal (Upgrade 2 — respects prefers-reduced-motion; NEVER on #archive)
  // ========================================================================

  function setupScrollReveal() {
    const nodes = document.querySelectorAll('[data-reveal]');
    if (!nodes.length) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-revealed'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -24px 0px' }
    );

    nodes.forEach((n) => {
      const rect = n.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98) {
        n.classList.add('is-revealed');
      } else {
        io.observe(n);
      }
    });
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
    } catch (e) {}
  }

  function setupVersionWatcher() {
    checkForNewVersion();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') checkForNewVersion();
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
    const sectionIds = ['chapters', 'behind-the-lens', 'streak', 'podium', 'journey', 'archive', 'share-card'];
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

    // Upgrade 1: Interactive Hero click advances to next highlight; zoom opens Lightbox
    const heroMainBtn = document.getElementById('hero-main-btn');
    const heroZoomBtn = document.getElementById('hero-zoom-btn');
    if (heroMainBtn) {
      heroMainBtn.addEventListener('click', () => {
        if (!HERO_PHOTOS.length) return;
        state.heroIndex = (state.heroIndex + 1) % HERO_PHOTOS.length;
        renderHeroInteractive();
      });
    }
    if (heroZoomBtn) {
      heroZoomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const p = HERO_PHOTOS[state.heroIndex];
        if (p) openLightbox(PHOTOS, chronologicalIndex(p), heroZoomBtn);
      });
    }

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

    // Share Card & QR download buttons
    const dlCardBtn = document.getElementById('download-card-btn');
    const dlQrBtn = document.getElementById('download-qr-btn');
    if (dlCardBtn) dlCardBtn.addEventListener('click', downloadShareCardPng);
    if (dlQrBtn) dlQrBtn.addEventListener('click', downloadPrintQr1024);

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

    if (lbStage) {
      let touchStartX = 0;
      let touchStartY = 0;
      lbStage.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      lbStage.addEventListener('touchend', (e) => {
        if (!state.lightboxOpen || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepLightbox(dx < 0 ? 1 : -1);
        }
      }, { passive: true });
    }
  }

  function init() {
    applyTheme(state.theme, false);
    bindEvents();
    applyLanguage(state.lang, false);
    renderQrPreview();
    animateHeroCounter();
    setupScrollReveal();
    setupScrollSpy();
    setupVersionWatcher();

    // Redraw share card once web fonts finish loading for crisp typography
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        renderShareCardCanvas();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
