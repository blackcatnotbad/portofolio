
/**
 * Open the connected spreadsheet.
 */
function getDatabase() {
  const databaseId = PropertiesService
    .getScriptProperties()
    .getProperty('DATABASE_ID');

  if (!databaseId) {
    throw new Error(
      'DATABASE_ID belum diatur. Silakan isi melalui Project Settings > Script Properties.'
    );
  }

  return SpreadsheetApp.openById(databaseId);
}

/**
 * Read a sheet and convert rows into objects.
 */
function readSheet(sheetName) {
  const spreadsheet = getDatabase();
  const sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    throw new Error('Sheet tidak ditemukan: ' + sheetName);
  }

  const values = sheet.getDataRange().getValues();

  if (values.length < 2) {
    return [];
  }

  const headers = values[0].map(header =>
    String(header).trim()
  );

  if (headers.some(header => !header)) {
    throw new Error(
      'Terdapat nama kolom kosong pada sheet ' + sheetName
    );
  }

  return values.slice(1)
    .filter(row => row.some(cell => cell !== '' && cell !== null))
    .map(row => {
      const record = {};

      headers.forEach((header, index) => {
        record[header] = normalizeCell(row[index]);
      });

      return record;
    });
}

/**
 * Convert spreadsheet values into frontend-safe values.
 */
function normalizeCell(value) {
  if (value instanceof Date) {
    return Utilities.formatDate(
      value,
      Session.getScriptTimeZone(),
      'yyyy-MM-dd'
    );
  }

  return value;
}

/**
 * Retrieve and cache categories.
 */
function getCategories() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('site_categories');

  if (cached) {
    return JSON.parse(cached);
  }

  const categories = readSheet(CONFIG.CATEGORY_SHEET)
    .filter(category => category.category_id)
    .sort((a, b) =>
      Number(a.sort_order || 999) -
      Number(b.sort_order || 999)
    );

  cache.put(
    'site_categories',
    JSON.stringify(categories),
    CONFIG.CACHE_DURATION
  );

  return categories;
}

/**
 * Retrieve published applications only.
 */
function getApplications() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('published_apps');

  if (cached) {
    return JSON.parse(cached);
  }

  const applications = readSheet(CONFIG.APP_SHEET)
    .filter(app =>
      String(app.status || '').trim().toUpperCase() === 'PUBLISHED'
    )
    .map(app => ({
      ...app,
      app_id: String(app.app_id || ''),
      slug: String(app.slug || '').trim(),
      featured: parseBoolean(app.featured),
      features_id: parseFeatures(app.features_id),
      features_en: parseFeatures(app.features_en)
    }))
    .filter(app => app.slug)
    .sort((a, b) =>
      Number(a.sort_order || 999) -
      Number(b.sort_order || 999)
    );

  cache.put(
    'published_apps',
    JSON.stringify(applications),
    CONFIG.CACHE_DURATION
  );

  return applications;
}

/**
 * Find an application by its URL slug.
 */
function getApplicationBySlug(slug) {
  if (!slug) return null;

  const application = getApplications().find(app =>
    String(app.slug).trim() === String(slug).trim()
  );

  return application || null;
}

/**
 * Read website settings as key-value pairs.
 */
function getSettings() {
  const cache = CacheService.getScriptCache();
  const cached = cache.get('site_settings');

  if (cached) {
    return JSON.parse(cached);
  }

  const rows = readSheet(CONFIG.SETTINGS_SHEET);
  const settings = {};

  rows.forEach(row => {
    const key = String(row.key || '').trim();

    if (key) {
      settings[key] = row.value;
    }
  });

  cache.put(
    'site_settings',
    JSON.stringify(settings),
    CONFIG.CACHE_DURATION
  );

  return settings;
}

/**
 * Convert features into arrays.
 * Supports JSON arrays or pipe-separated text.
 */
function parseFeatures(value) {
  if (Array.isArray(value)) {
    return value;
  }

  if (value === null || value === undefined || value === '') {
    return [];
  }

  try {
    const parsed = JSON.parse(String(value));

    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (error) {
    // Use pipe-separated fallback below.
  }

  return String(value)
    .split('|')
    .map(item => item.trim())
    .filter(Boolean);
}

/**
 * Normalize TRUE/FALSE values.
 */
function parseBoolean(value) {
  if (value === true || value === 1) {
    return true;
  }

  const normalized = String(value || '')
    .trim()
    .toUpperCase();

  return ['TRUE', 'YES', '1', 'YA'].includes(normalized);
}
