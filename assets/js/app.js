const USE_DEMO_FALLBACK = false;
const params = new URLSearchParams(window.location.search);
const CURRENT_PAGE = params.get('page') || 'home';
const CURRENT_SLUG = params.get('slug') || '';
const APP_URL = window.location.pathname;

const translations = {
  id: {
    heroEyebrow: 'PORTOFOLIO APLIKASI DIGITAL',
    heroTitle: 'Temukan solusi digital untuk <span class="highlight">ide yang lebih besar.</span>',
    heroDescription: 'Kumpulan aplikasi digital yang dirancang untuk membantu pekerjaan, mengelola informasi, dan menciptakan pengalaman yang lebih efektif.',
    explore: 'Jelajahi aplikasi',
    aboutMe: 'Kenali lebih lanjut',
    statApps: 'Aplikasi digital',
    statCategories: 'Kategori',
    statAccess: 'Satu ruang eksplorasi',
    featuredEyebrow: 'PILIHAN UNGGULAN',
    featuredTitle: 'Eksplorasi aplikasi',
    featuredDescription: 'Kenali beberapa aplikasi pilihan yang tersedia dalam digital showcase ini.',
    viewAll: 'Lihat semua aplikasi',
    ctaTitle: 'Punya kebutuhan digital yang ingin dijelajahi?',
    ctaDescription: 'Temukan aplikasi yang sesuai dengan kebutuhan dan tujuan Anda.',
    catalogEyebrow: 'APPLICATION DIRECTORY',
    catalogTitle: 'Semua aplikasi',
    catalogDescription: 'Jelajahi koleksi aplikasi digital berdasarkan kategori atau temukan aplikasi melalui pencarian.',
    search: 'Cari aplikasi...',
    all: 'Semua',
    results: 'aplikasi ditemukan',
    noResults: 'Tidak ada aplikasi ditemukan',
    noResultsDesc: 'Coba gunakan kata kunci atau kategori yang berbeda.',
    learnMore: 'Lihat detail',
    launch: 'Buka aplikasi',
    back: 'Kembali ke aplikasi',
    overview: 'Ringkasan aplikasi',
    features: 'Fitur utama',
    information: 'Informasi aplikasi',
    category: 'Kategori',
    status: 'Status',
    published: 'Dipublikasikan',
    aboutEyebrow: 'ABOUT THIS SHOWCASE',
    aboutTitle: 'Teknologi yang dibuat dengan tujuan.',
    aboutDescription: 'rizqiramadhn adalah ruang showcase untuk memperkenalkan berbagai aplikasi digital. Setiap aplikasi hadir dengan tujuan untuk mengeksplorasi ide, menyederhanakan proses, dan memberikan pengalaman digital yang bermanfaat.',
    value1: 'Discover',
    value1Desc: 'Temukan berbagai solusi dan kemungkinan digital.',
    value2: 'Explore',
    value2Desc: 'Jelajahi fungsi dan pengalaman setiap aplikasi.',
    value3: 'Experience',
    value3Desc: 'Rasakan bagaimana teknologi dapat membantu aktivitas.',
    notFound: 'Aplikasi tidak ditemukan',
    notFoundDesc: 'Aplikasi yang Anda cari mungkin belum tersedia atau sudah dipindahkan.'
  },
  en: {
    heroEyebrow: 'DIGITAL APPLICATION PORTFOLIO',
    heroTitle: 'Discover digital solutions for <span class="highlight">bigger ideas.</span>',
    heroDescription: 'A collection of digital applications designed to support workflows, organize information, and create more effective experiences.',
    explore: 'Explore applications',
    aboutMe: 'Learn more',
    statApps: 'Digital applications',
    statCategories: 'Categories',
    statAccess: 'One place to explore',
    featuredEyebrow: 'FEATURED COLLECTION',
    featuredTitle: 'Explore applications',
    featuredDescription: 'Discover selected applications available in this digital showcase.',
    viewAll: 'View all applications',
    ctaTitle: 'Have a digital need worth exploring?',
    ctaDescription: 'Find applications that match your needs and goals.',
    catalogEyebrow: 'APPLICATION DIRECTORY',
    catalogTitle: 'All applications',
    catalogDescription: 'Explore the collection by category or find an application using search.',
    search: 'Search applications...',
    all: 'All',
    results: 'applications found',
    noResults: 'No applications found',
    noResultsDesc: 'Try another keyword or category.',
    learnMore: 'View details',
    launch: 'Launch application',
    back: 'Back to applications',
    overview: 'Application overview',
    features: 'Key features',
    information: 'Application information',
    category: 'Category',
    status: 'Status',
    published: 'Published',
    aboutEyebrow: 'ABOUT THIS SHOWCASE',
    aboutTitle: 'Technology built with purpose.',
    aboutDescription: 'rizqiramadhn is a showcase space for introducing digital applications. Each application is designed to explore ideas, simplify processes, and provide useful digital experiences.',
    value1: 'Discover',
    value1Desc: 'Find digital solutions and possibilities.',
    value2: 'Explore',
    value2Desc: 'Explore the functions and experience of each application.',
    value3: 'Experience',
    value3Desc: 'See how technology can support everyday activities.',
    notFound: 'Application not found',
    notFoundDesc: 'The application may not be available or may have been moved.'
  }
};

let currentLanguage = localStorage.getItem('rizqiramadhn_language') || 'en';
let siteData = { applications: [], categories: [], settings: {} };
let siteSettings = {};
let selectedCategory = 'all';
let searchQuery = '';
let isDemoMode = false;

const demoData = {
  categories: [
    { category_id: 'dashboard', name_id: 'Dashboard', name_en: 'Dashboard', icon: '▦', sort_order: 1 },
    { category_id: 'productivity', name_id: 'Produktivitas', name_en: 'Productivity', icon: '✦', sort_order: 2 },
    { category_id: 'data', name_id: 'Data & Analitik', name_en: 'Data & Analytics', icon: '◫', sort_order: 3 }
  ],
  applications: [
    {
      app_id: 'APP001',
      slug: 'business-dashboard',
      name_id: 'Business Dashboard',
      name_en: 'Business Dashboard',
      category_id: 'dashboard',
      tagline_id: 'Pantau performa bisnis dalam satu tampilan.',
      tagline_en: 'Monitor business performance in one place.',
      description_id: 'Dashboard terintegrasi untuk membantu melihat ringkasan performa, memantau indikator penting, dan memahami perkembangan bisnis secara lebih terstruktur.',
      description_en: 'An integrated dashboard to review performance summaries, monitor key indicators, and understand business progress in a structured way.',
      features_id: ['Ringkasan indikator utama', 'Visualisasi data interaktif', 'Monitoring performa'],
      features_en: ['Key performance overview', 'Interactive data visualization', 'Performance monitoring'],
      status: 'PUBLISHED',
      featured: true,
      sort_order: 1
    },
    {
      app_id: 'APP002',
      slug: 'task-management',
      name_id: 'Task Management',
      name_en: 'Task Management',
      category_id: 'productivity',
      tagline_id: 'Kelola aktivitas dan pekerjaan lebih terarah.',
      tagline_en: 'Organize tasks and workflows with clarity.',
      description_id: 'Aplikasi pengelolaan tugas untuk membantu mengatur aktivitas, memantau progres pekerjaan, dan menjaga koordinasi tetap terstruktur.',
      description_en: 'A task management application to organize activities, track work progress, and keep coordination structured.',
      features_id: ['Pengelolaan daftar tugas', 'Pemantauan progres', 'Pengelompokan aktivitas'],
      features_en: ['Task list management', 'Progress tracking', 'Activity grouping'],
      status: 'PUBLISHED',
      featured: true,
      sort_order: 2
    },
    {
      app_id: 'APP003',
      slug: 'data-insight',
      name_id: 'Data Insight',
      name_en: 'Data Insight',
      category_id: 'data',
      tagline_id: 'Ubah data menjadi informasi yang bermakna.',
      tagline_en: 'Turn data into meaningful insights.',
      description_id: 'Ruang analisis data untuk menyajikan informasi secara visual sehingga pola, tren, dan temuan dapat dipahami dengan lebih mudah.',
      description_en: 'A data analysis workspace that presents information visually, making patterns, trends, and findings easier to understand.',
      features_id: ['Visualisasi tren', 'Ringkasan data', 'Eksplorasi informasi'],
      features_en: ['Trend visualization', 'Data summaries', 'Information exploration'],
      status: 'PUBLISHED',
      featured: true,
      sort_order: 3
    }
  ]
};

function getSetting(key, fallback = '') {
  const value = siteSettings[key];
  if (value === null || value === undefined || String(value).trim() === '') {
    return fallback;
  }
  return String(value).trim();
}

function applyDefaultLanguage() {
  const savedLanguage = localStorage.getItem('rizqiramadhn_language');
  const configuredLanguage = getSetting('default_language', 'en').toLowerCase();
  currentLanguage = savedLanguage === 'id' || savedLanguage === 'en'
    ? savedLanguage
    : (configuredLanguage === 'id' ? 'id' : 'en');
}

function applySiteSettings() {
  const siteName = getSetting('site_name', 'rizqiramadhn');
  const owner = getSetting('owner', 'Rizqi Ramadhan');
  const email = getSetting('contact_email', '');
  const footerText = getSetting('footer_text', 'Digital Solutions Portfolio');
  const description = getSetting(
    'site_description',
    'Personal Digital Application Showcase'
  );

  document.querySelectorAll('[data-site-name]').forEach(element => {
    element.textContent = siteName;
  });

  const brand = document.getElementById('brandName');
  if (brand) brand.textContent = siteName;

  const footerBrand = document.getElementById('footerBrandName');
  if (footerBrand) footerBrand.textContent = siteName;

  const footerOwner = document.getElementById('footerOwner');
  if (footerOwner) footerOwner.textContent = owner;

  const footerTextElement = document.getElementById('footerText');
  if (footerTextElement) footerTextElement.textContent = footerText;

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const emailElement = document.getElementById('footerEmail');
  if (emailElement) {
    if (email && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      emailElement.href = 'mailto:' + email;
      emailElement.textContent = email;
      emailElement.hidden = false;
    } else {
      emailElement.hidden = true;
    }
  }

  applySocialLink('linkedinLink', 'linkedin_url');
  applySocialLink('githubLink', 'github_url');

  document.title = siteName + ' | Digital Showcase';

  const footerTagline = document.getElementById('footerTagline');
  if (footerTagline) footerTagline.textContent = getSiteTagline();

  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) descriptionMeta.setAttribute('content', description);

  return description;
}

function applySocialLink(elementId, settingKey) {
  const element = document.getElementById(elementId);
  if (!element) return;

  const url = safeUrl(getSetting(settingKey, ''));
  if (!url) {
    element.hidden = true;
    element.removeAttribute('href');
    return;
  }

  element.href = url;
  element.hidden = false;
}

function getSiteTagline() {
  return currentLanguage === 'id'
    ? getSetting('tagline_id', 'Temukan. Jelajahi. Rasakan.')
    : getSetting('tagline_en', 'Discover. Explore. Experience.');
}

function t(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function localized(idValue, enValue) {
  const id = idValue == null ? '' : String(idValue);
  const en = enValue == null ? '' : String(enValue);
  return currentLanguage === 'id' ? (id || en) : (en || id);
}

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;',
    '"': '&quot;', "'": '&#39;'
  })[char]);
}

function safeUrl(value) {
  const url = String(value || '').trim();
  if (!url) return '';
  try {
    const parsed = new URL(url);
    return ['https:', 'http:'].includes(parsed.protocol) ? url : '';
  } catch (e) {
    return '';
  }
}

function getAppName(app) {
  return localized(app.name_id, app.name_en);
}

function getAppTagline(app) {
  return localized(app.tagline_id, app.tagline_en);
}

function getAppDescription(app) {
  return localized(app.description_id, app.description_en);
}

function getAppFeatures(app) {
  const value = currentLanguage === 'id'
    ? (app.features_id || app.features_en)
    : (app.features_en || app.features_id);

  if (Array.isArray(value)) return value;
  if (!value) return [];

  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return String(value).split('|').map(x => x.trim()).filter(Boolean);
  }
}

function getCategoryName(categoryId) {
  const category = siteData.categories.find(c =>
    String(c.category_id) === String(categoryId)
  );
  if (!category) return currentLanguage === 'id' ? 'Lainnya' : 'Other';
  return localized(category.name_id, category.name_en);
}

function getCategoryCount() {
  const ids = new Set(siteData.applications.map(a => a.category_id).filter(Boolean));
  return ids.size;
}

function getPublishedApps() {
  return (siteData.applications || []).filter(app =>
    String(app.status || '').toUpperCase() === 'PUBLISHED'
  );
}

function appImageMarkup(app, large = false) {
  const imageUrl = safeUrl(app.thumbnail);
  const category = getCategoryName(app.category_id);

  const visual = imageUrl
    ? `<img src="${esc(imageUrl)}" alt="${esc(getAppName(app))}"
         loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid';">
       <div class="image-placeholder" style="display:none">
         <div class="placeholder-window">
           <div class="placeholder-line"></div>
           <div class="placeholder-blocks"><span></span><span></span><span></span></div>
         </div>
       </div>`
    : `<div class="image-placeholder">
         <div class="placeholder-window">
           <div class="placeholder-line"></div>
           <div class="placeholder-blocks"><span></span><span></span><span></span></div>
         </div>
       </div>`;

  return `<div class="${large ? 'detail-main-image' : 'app-card-image'}">
    ${visual}
    ${large ? '' : `<span class="app-category">${esc(category)}</span>`}
  </div>`;
}

function pageUrl(page, params = {}) {
  const query = new URLSearchParams({ page, ...params });
  return `${String(APP_URL || '').replace(/\/$/, '')}?${query.toString()}`;
}

function appCard(app) {
  const name = getAppName(app);
  const tagline = getAppTagline(app);
  return `<a class="app-card" href="${pageUrl('app', { slug: app.slug || '' })}">
    ${appImageMarkup(app)}
    <div class="app-card-body">
      <h3>${esc(name)}</h3>
      <p>${esc(tagline || getAppDescription(app))}</p>
      <div class="card-bottom">
        <span>${esc(t('learnMore'))}</span>
        <span class="card-arrow">↗</span>
      </div>
    </div>
  </a>`;
}

function heroVisual() {
  return `<div class="hero-visual">
    <div class="visual-glow"></div>
    <div class="floating-chip chip-one"><span>●</span> Digital workspace</div>
    <div class="floating-chip chip-two">✦ Smart solutions</div>
    <div class="dashboard-preview">
      <div class="preview-top">
        <span class="preview-brand">OVERVIEW / 2026</span>
        <span class="preview-dots"><span></span><span></span><span></span></span>
      </div>
      <div class="preview-content">
        <div class="preview-stat"><small>Total applications</small><strong>08</strong><em>↗ Growing collection</em></div>
        <div class="preview-stat"><small>Digital categories</small><strong>04</strong><em>● Organized</em></div>
        <div class="preview-chart">
          <div class="preview-chart-title">Digital experience overview</div>
          <div class="chart-bars">
            <span style="height:35%"></span><span style="height:58%"></span>
            <span style="height:45%"></span><span style="height:75%"></span>
            <span style="height:62%"></span><span style="height:90%"></span>
            <span style="height:78%"></span>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function homeCatalogSection() {
  const categories = siteData.categories || [];
  return `<section class="section home-catalog" id="applications">
    <div class="container">
      <div class="section-heading">
        <div>
          <span class="eyebrow">${t('catalogEyebrow')}</span>
          <h2>${t('catalogTitle')}</h2>
          <p>${t('catalogDescription')}</p>
        </div>
        <a class="text-link" href="${pageUrl('applications')}">${t('viewAll')} ↗</a>
      </div>
      <div class="catalog-toolbar">
        <label class="search-box">
          <span>⌕</span>
          <input id="appSearch" type="search" placeholder="${esc(t('search'))}"
            value="${esc(searchQuery)}" oninput="handleSearch(this.value)">
        </label>
        <div class="filter-list">
          <button class="filter-btn ${selectedCategory === 'all' ? 'active' : ''}"
            onclick="selectCategory('all')">${t('all')}</button>
          ${categories.map(c => `<button
            class="filter-btn ${selectedCategory === String(c.category_id) ? 'active' : ''}"
            onclick="selectCategory('${esc(c.category_id)}')">
            ${esc(localized(c.name_id, c.name_en))}
          </button>`).join('')}
        </div>
      </div>
      <div id="catalogResults"></div>
    </div>
  </section>`;
}

function homePage() {
  const apps = getPublishedApps();

  return `<section class="hero">
    <div class="container hero-grid">
      <div class="hero-copy">
        <span class="eyebrow"><span class="eyebrow-dot"></span>${t('heroEyebrow')}</span>
        <h1>${t('heroTitle')}</h1>
        <p class="hero-tagline" id="heroTagline">${esc(getSiteTagline())}</p>
        <p>${esc(getSetting('site_description', t('heroDescription')))}</p>
        <div class="hero-actions">
          <a class="btn-primary" href="${pageUrl('applications')}">${t('explore')} <span>↗</span></a>
          <a class="btn-secondary" href="${pageUrl('about')}">${t('aboutMe')}</a>
        </div>
      </div>
      ${heroVisual()}
    </div>
  </section>

  <section class="stats-strip">
    <div class="container stats-grid">
      <div class="stat-item"><strong>${apps.length}+</strong><span>${t('statApps')}</span></div>
      <div class="stat-item"><strong>${getCategoryCount()}</strong><span>${t('statCategories')}</span></div>
      <div class="stat-item"><strong>01</strong><span>${t('statAccess')}</span></div>
    </div>
  </section>

  ${homeCatalogSection()}

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="cta-panel">
        <div><h2>${t('ctaTitle')}</h2><p>${t('ctaDescription')}</p></div>
        <a href="${pageUrl('applications')}" class="btn-primary">${t('explore')} ↗</a>
      </div>
    </div>
  </section>`;
}

function emptyState() {
  return `<div class="empty-state" style="grid-column:1/-1">
    <strong>${t('noResults')}</strong>${t('noResultsDesc')}
  </div>`;
}

function applicationsPage() {
  const categories = siteData.categories || [];
  return `<section class="container">
    <div class="page-header">
      <span class="eyebrow">${t('catalogEyebrow')}</span>
      <h1>${t('catalogTitle')}</h1>
      <p>${t('catalogDescription')}</p>
    </div>
    <div class="catalog-toolbar">
      <label class="search-box">
        <span>⌕</span>
        <input id="appSearch" type="search" placeholder="${esc(t('search'))}"
          value="${esc(searchQuery)}" oninput="handleSearch(this.value)">
      </label>
      <div class="filter-list">
        <button class="filter-btn ${selectedCategory === 'all' ? 'active' : ''}"
          onclick="selectCategory('all')">${t('all')}</button>
        ${categories.map(c => `<button
          class="filter-btn ${selectedCategory === String(c.category_id) ? 'active' : ''}"
          onclick="selectCategory('${esc(c.category_id)}')">
          ${esc(localized(c.name_id, c.name_en))}
        </button>`).join('')}
      </div>
    </div>
    <div id="catalogResults"></div>
  </section>`;
}

function renderCatalogResults() {
  const target = document.getElementById('catalogResults');
  if (!target) return;

  const apps = getPublishedApps().filter(app => {
    const matchesCategory = selectedCategory === 'all' ||
      String(app.category_id) === String(selectedCategory);

    const query = searchQuery.toLowerCase().trim();
    const searchable = [
      getAppName(app), getAppTagline(app), getAppDescription(app),
      getCategoryName(app.category_id)
    ].join(' ').toLowerCase();

    return matchesCategory && (!query || searchable.includes(query));
  });

  target.innerHTML = `<p class="result-count">${apps.length} ${t('results')}</p>
    <div class="app-grid">
      ${apps.length ? apps.map(appCard).join('') : emptyState()}
    </div>`;
}

function handleSearch(value) {
  searchQuery = value;
  renderCatalogResults();
}

function selectCategory(categoryId) {
  selectedCategory = categoryId;
  document.querySelectorAll('.filter-btn').forEach(button => {
    button.classList.remove('active');
  });
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(button => {
    if ((categoryId === 'all' && button.textContent.trim() === t('all')) ||
        button.getAttribute('onclick') === `selectCategory('${categoryId}')`) {
      button.classList.add('active');
    }
  });
  renderCatalogResults();
}

function detailPage() {
  const app = getPublishedApps().find(item =>
    String(item.slug) === String(CURRENT_SLUG)
  );

  if (!app) {
    return `<section class="container page-header">
      <span class="eyebrow">404 / NOT FOUND</span>
      <h1>${t('notFound')}</h1>
      <p>${t('notFoundDesc')}</p>
      <br><a class="btn-primary" href="${pageUrl('applications')}">${t('back')}</a>
    </section>`;
  }

  const features = getAppFeatures(app);
  const launchUrl = safeUrl(app.app_url);
  const documentationUrl = safeUrl(app.documentation_url);

  return `<section class="container" style="padding-top:42px">
    <div class="breadcrumb"><a href="${pageUrl('applications')}">${t('back')}</a> / ${esc(getAppName(app))}</div>
    <div class="detail-layout">
      <div>
        ${appImageMarkup(app, true)}
        <div class="detail-copy">
          <span class="eyebrow">${esc(getCategoryName(app.category_id))}</span>
          <h1>${esc(getAppName(app))}</h1>
          <div class="detail-tagline">${esc(getAppTagline(app))}</div>
          <h3>${t('overview')}</h3>
          <p class="detail-description">${esc(getAppDescription(app))}</p>
          ${features.length ? `<h3>${t('features')}</h3>
            <ul class="feature-list">
              ${features.map(feature => `<li><span class="feature-check">✓</span><span>${esc(feature)}</span></li>`).join('')}
            </ul>` : ''}
        </div>
      </div>
      <aside class="detail-sidebar">
        <h3>${t('information')}</h3>
        <div class="detail-meta"><span>${t('category')}</span><strong>${esc(getCategoryName(app.category_id))}</strong></div>
        <div class="detail-meta"><span>${t('status')}</span><strong>${t('published')}</strong></div>
        ${documentationUrl ? `<div class="detail-meta"><span>Documentation</span><strong><a class="text-link" href="${esc(documentationUrl)}" target="_blank" rel="noopener">View documentation ↗</a></strong></div>` : ''}
        ${launchUrl
          ? `<a class="btn-primary" href="${esc(launchUrl)}" target="_blank" rel="noopener">${t('launch')} ↗</a>`
          : `<p style="font-size:11px;color:var(--muted)">Application link is not available yet.</p>`}
      </aside>
    </div>
  </section>`;
}

function aboutPage() {
  const siteName = getSetting('site_name', 'rizqiramadhn');
  const aboutDescription = currentLanguage === 'id'
    ? `${siteName} adalah ruang showcase untuk memperkenalkan berbagai aplikasi digital. Setiap aplikasi hadir dengan tujuan untuk mengeksplorasi ide, menyederhanakan proses, dan memberikan pengalaman digital yang bermanfaat.`
    : `${siteName} is a showcase space for introducing digital applications. Each application is designed to explore ideas, simplify processes, and provide useful digital experiences.`;

  return `<section class="container">
    <div class="page-header">
      <span class="eyebrow">${t('aboutEyebrow')}</span>
    </div>
    <div class="about-grid">
      <div class="about-visual"><div class="about-monogram">r.</div></div>
      <div class="about-copy">
        <h2>${t('aboutTitle')}</h2>
        <p>${esc(getSetting('site_description', t('aboutDescription')))}</p>
        <a class="btn-primary" href="${pageUrl('applications')}">${t('explore')} ↗</a>
      </div>
    </div>
    <div class="value-grid">
      <div class="value-card"><strong>${t('value1')}</strong><p>${t('value1Desc')}</p></div>
      <div class="value-card"><strong>${t('value2')}</strong><p>${t('value2Desc')}</p></div>
      <div class="value-card"><strong>${t('value3')}</strong><p>${t('value3Desc')}</p></div>
    </div>
  </section>`;
}

function renderPage() {
  const app = document.getElementById('app');
  const page = ['home', 'applications', 'app', 'about'].includes(CURRENT_PAGE)
    ? CURRENT_PAGE : 'home';

  if (page === 'home') {
    app.innerHTML = homePage();
    renderCatalogResults();
  }
  if (page === 'applications') {
    app.innerHTML = applicationsPage();
    renderCatalogResults();
  }
  if (page === 'app') app.innerHTML = detailPage();
  if (page === 'about') app.innerHTML = aboutPage();

  document.querySelectorAll('[data-nav]').forEach(link => {
    link.classList.toggle('active', link.dataset.nav === page ||
      (page === 'app' && link.dataset.nav === 'applications'));
  });

  updateLanguageButton();
  applyStaticTranslations();

  const footerTagline = document.getElementById('footerTagline');
  if (footerTagline) footerTagline.textContent = getSiteTagline();
}

function applyStaticTranslations() {
  document.querySelectorAll('[data-id][data-en]').forEach(element => {
    element.textContent = currentLanguage === 'id'
      ? element.dataset.id : element.dataset.en;
  });
}

function updateLanguageButton() {
  const button = document.getElementById('languageToggle');
  if (!button) return;
  button.innerHTML = currentLanguage === 'id'
    ? '<span class="current-lang">ID</span> <span class="lang-divider">/</span> EN'
    : 'ID <span class="lang-divider">/</span> <span class="current-lang">EN</span>';
}

function toggleLanguage() {
  currentLanguage = currentLanguage === 'id' ? 'en' : 'id';
  localStorage.setItem('rizqiramadhn_language', currentLanguage);
  renderPage();
}

function toggleMobileMenu() {
  document.getElementById('navLinks')?.classList.toggle('open');
}

function loadDemoData() {
  isDemoMode = true;
  siteData = JSON.parse(JSON.stringify(demoData));
  siteSettings = {};
  applyDefaultLanguage();
  applySiteSettings();
  renderPage();
  showDemoNotice();
}

function showDemoNotice() {
  if (document.querySelector('.demo-notice')) return;
  const notice = document.createElement('div');
  notice.className = 'demo-notice';
  notice.textContent = 'Preview mode · Sample data';
  document.body.appendChild(notice);
}




function init() {
  const app = document.getElementById('app');

  // Pastikan elemen utama tersedia
  if (!app) {
    console.error('Elemen #app tidak ditemukan.');
    return;
  }

  // Pastikan URL backend sudah dikonfigurasi
  if (
    typeof BACKEND_URL === 'undefined' ||
    !BACKEND_URL ||
    BACKEND_URL.includes('GANTI_DENGAN')
  ) {
    app.innerHTML = `
      <div class="container empty-state">
        <strong>Backend belum dikonfigurasi</strong>
        <p>Periksa URL Google Apps Script pada assets/js/config.js.</p>
      </div>
    `;
    return;
  }

  // Tampilkan status koneksi
  app.innerHTML = `
    <div class="container empty-state">
      Menghubungkan ke backend...
    </div>
  `;

  // Nama callback JSONP
  const callbackName = 'portfolioDataCallback';

  // Bersihkan callback lama jika masih tersedia
  if (window[callbackName]) {
    delete window[callbackName];
  }

  // Callback ketika data berhasil diterima
  window[callbackName] = function(data) {
    console.log('DATA DARI BACKEND:', data);
    console.log('JUMLAH APLIKASI:', data?.applications?.length);
    delete window[callbackName];

    // Periksa apakah backend mengembalikan error
    if (data && data.error) {
      console.error('Backend error:', data.error);

      app.innerHTML = `
        <div class="container empty-state">
          <strong>Terjadi kesalahan pada backend</strong>
          <p>${esc(data.error)}</p>
        </div>
      `;
      return;
    }

    // Validasi struktur data
    if (!data || !Array.isArray(data.applications)) {
      console.error('Data backend tidak valid:', data);

      app.innerHTML = `
        <div class="container empty-state">
          <strong>Data tidak valid</strong>
          <p>Periksa struktur data dari Google Apps Script.</p>
        </div>
      `;
      return;
    }

    try {
      // Simpan data backend
      siteData = data;
      siteSettings = data.settings || {};

      // Terapkan bahasa default
      applyDefaultLanguage();

      // Terapkan pengaturan website
      applySiteSettings();

      // Tampilkan halaman portofolio
      renderPage();

    } catch (error) {
      console.error('Portfolio rendering error:', error);

      app.innerHTML = `
        <div class="container empty-state">
          <strong>Gagal menampilkan halaman</strong>
          <p>${esc(error.message || error)}</p>
        </div>
      `;
    }
  };

  // Buat script untuk mengambil data JSONP
  const script = document.createElement('script');

  script.src =
    BACKEND_URL +
    '?action=data&callback=' +
    encodeURIComponent(callbackName) +
    '&_=' +
    Date.now();

  // Jika script gagal dimuat
  script.onerror = function() {
    delete window[callbackName];

    app.innerHTML = `
      <div class="container empty-state">
        <strong>Gagal memuat aplikasi</strong>
        <p>
          Periksa URL deployment Google Apps Script,
          izin akses, dan koneksi internet.
        </p>
      </div>
    `;
  };

  // Masukkan script ke halaman
  document.head.appendChild(script);
}

// Jalankan init setelah halaman selesai dimuat
document.addEventListener('DOMContentLoaded', init);
