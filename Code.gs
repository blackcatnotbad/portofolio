
const CONFIG = {
  SITE_NAME: 'rizqiramadhn',
  APP_SHEET: 'APPLICATIONS',
  CATEGORY_SHEET: 'CATEGORIES',
  SETTINGS_SHEET: 'SETTINGS',
  CACHE_DURATION: 300
};

/**
 * Entry point web application.
 */
function doGet(e) {
  const params = (e && e.parameter) || {};

  // Public JSONP endpoint for the static GitHub Pages frontend.
  // JSONP avoids browser CORS restrictions for this read-only data request.
  if (params.action === 'data') {
    const callback = String(params.callback || '');
    if (!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
      return ContentService.createTextOutput('Invalid callback')
        .setMimeType(ContentService.MimeType.TEXT);
    }

    try {
      const payload = JSON.stringify(getSiteData()).replace(/</g, '\\u003c');
      return ContentService.createTextOutput(callback + '(' + payload + ');')
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    } catch (error) {
      const payload = JSON.stringify({ error: String(error.message || error) });
      return ContentService.createTextOutput(callback + '(' + payload + ');')
        .setMimeType(ContentService.MimeType.JAVASCRIPT);
    }
  }

  const page = params.page || 'home';
  const slug = params.slug || '';

  const allowedPages = ['home', 'applications', 'app', 'about'];
  const template = HtmlService.createTemplateFromFile('Index');

  template.page = allowedPages.includes(page) ? page : 'home';
  template.slug = slug;
  template.siteName = CONFIG.SITE_NAME;
  template.appUrl = ScriptApp.getService().getUrl();

  return template.evaluate()
    .setTitle(CONFIG.SITE_NAME + ' | Digital Showcase')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

/**
 * Include HTML partials.
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Main data endpoint used by frontend.
 */
function getSiteData() {
  return {
    siteName: CONFIG.SITE_NAME,
    categories: getCategories(),
    applications: getApplications(),
    settings: getSettings()
  };
}

/**
 * Optional endpoint to retrieve one application.
 */
function getApplicationData(slug) {
  return getApplicationBySlug(slug);
}

/**
 * Run this function manually after editing spreadsheet data.
 */
function refreshSiteCache() {
  const cache = CacheService.getScriptCache();

  cache.removeAll([
    'published_apps',
    'site_categories',
    'site_settings'
  ]);

  return 'Cache berhasil dibersihkan.';
}

function testDatabaseConnection() {
  const data = getSiteData();

  console.log('SITE NAME:', data.siteName);
  console.log('JUMLAH KATEGORI:', data.categories.length);
  console.log('JUMLAH APLIKASI:', data.applications.length);
  console.log('SETTINGS:', JSON.stringify(data.settings));

  return data;
}