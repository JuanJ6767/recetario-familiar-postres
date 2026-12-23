/**
 * Recetario de Mamá — Lógica principal de la PWA (Enfoque "Simple Primero")
 * Compatible con GitHub Pages, Google Apps Script y la hoja "Recetario de Mamá".
 */

(() => {
  'use strict';

  const CONFIG = window.APP_CONFIG || {
    API_URL: typeof API_URL !== 'undefined' ? API_URL : '',
    APP_TOKEN: typeof APP_TOKEN !== 'undefined' ? APP_TOKEN : '',
    STORAGE_KEYS: {
      RECIPES_CACHE: 'recetario_familiar_recetas_v1',
      CACHE_META: 'recetario_familiar_meta_v1',
      CHECKLIST_PREFIX: 'recetario_familiar_checks_v1_',
      DEMO_MODE: 'recetario_familiar_demo_mode_v1'
    }
  };

  /* ==================== RECETAS DE EJEMPLO LOCALES ==================== */
  const DEMO_RECIPES = [
    {
      id: 'pastel-tres-leches-abuela',
      nombre: 'Pastel de Tres Leches de la Abuela',
      categoria: 'Pasteles',
      tecnica: 'Horneado',
      rendimiento: '12 porciones',
      molde_utensilios: 'Molde rectangular de 22 × 32 cm',
      tiempo_prep: '25 min',
      tiempo_coccion: '30 min',
      temperatura: '180 °C',
      descripcion: 'Bizcocho esponjoso de vainilla sin mantequilla que absorbe las tres leches sin deshacerse.',
      ingredientes: [
        '6 huevos grandes a temperatura ambiente (claras y yemas separadas)',
        '1 taza (200 g) de azúcar refinada',
        '1 taza (130 g) de harina de trigo cernida',
        '1 cucharadita de polvo para hornear',
        '1 cucharada de extracto de vainilla natural',
        '1 lata (360 g) de leche evaporada',
        '1 lata (387 g) de leche condensada',
        '1 taza (240 ml) de media crema o crema para batir',
        'Canela molida al gusto para espolvorear'
      ],
      pasos: [
        'Precalienta el horno a 180 °C y engrasa solo el fondo del molde rectangular (sin enharinar las paredes para que suba parejo).',
        'Bate las claras a velocidad media-alta hasta formar picos suaves; añade la mitad del azúcar poco a poco hasta lograr un merengue brillante.',
        'En otro tazón, bate las yemas con el resto del azúcar y la vainilla durante 4 minutos hasta que espesen.',
        'Une las yemas con el merengue haciendo movimientos suaves y envolventes con espátula.',
        'Agrega la harina cernida con el polvo para hornear en tres partes, mezclando con suavidad.',
        'Hornea de 25 a 30 minutos hasta que al meter un palillo salga limpio. Deja entibiar 15 minutos.',
        'Licúa las tres leches, pica el pan tibio con un tenedor y báñalo poco a poco.',
        'Refrigera al menos 4 horas (mejor toda la noche) antes de decorar con crema y canela.'
      ],
      secretos_soco: 'Baña el pan cuando todavía esté tibio y las leches a temperatura ambiente; así absorbe parejo hasta las esquinas.',
      notas_clima: 'En días muy húmedos o de lluvia, agrega 1 cucharada extra de harina cernida y no abras el horno antes de tiempo.',
      foto_original_url: 'https://drive.google.com/',
      activo: true
    },
    {
      id: 'chocoflan-bano-maria',
      nombre: 'Chocoflan Imposible en Baño María',
      categoria: 'Flanes y Gelatinas',
      tecnica: 'Baño María',
      rendimiento: '10 porciones',
      molde_utensilios: 'Molde de rosca y charola honda',
      tiempo_prep: '25 min',
      tiempo_coccion: '60 min',
      temperatura: '180 °C',
      descripcion: 'Clásico pastel imposible con caramelo dorado, flan cremoso de queso y pan húmedo de cacao.',
      ingredientes: [
        '3/4 taza de azúcar para el caramelo',
        '1 lata de leche condensada',
        '1 lata de leche evaporada',
        '190 g de queso crema a temperatura ambiente',
        '5 huevos para el flan',
        '1 cucharada de vainilla',
        '1 taza de harina de trigo',
        '1/2 taza de cocoa natural sin azúcar',
        '3/4 taza de azúcar mascabado',
        '1/2 taza de aceite vegetal',
        '1/2 taza de leche tibia y 2 huevos para el pan de chocolate',
        '1 cucharadita de bicarbonato de sodio'
      ],
      pasos: [
        'Derrite el azúcar a fuego bajo hasta lograr un caramelo dorado claro y cubre el fondo del molde.',
        'Licúa la leche condensada, evaporada, queso crema, 5 huevos y vainilla durante 45 segundos.',
        'Mezcla aparte los secos del pan de chocolate y une con el aceite, los 2 huevos y la leche tibia.',
        'Vierte primero la mezcla de chocolate sobre el caramelo frío y encima el flan suavemente sobre una cuchara.',
        'Tapa bien con papel aluminio y hornea a baño María a 180 °C por 60 minutos.',
        'Deja enfriar por completo y refrigera mínimo 6 horas antes de desmoldar.'
      ],
      secretos_soco: 'Nunca desmoldes en caliente: pasa el fondo del molde 15 segundos sobre agua tibia justo antes de voltearlo.',
      notas_clima: 'En zonas altas, reduce el bicarbonato a 3/4 de cucharadita y hornea 5 minutos extra.',
      foto_original_url: '',
      activo: true
    },
    {
      id: 'pay-limon-clasico',
      nombre: 'Pay de Limón Clásico',
      categoria: 'Pays y Tartas',
      tecnica: 'Sin Horno',
      rendimiento: '8 porciones',
      molde_utensilios: 'Molde para pay de 23 cm y licuadora',
      tiempo_prep: '25 min',
      tiempo_coccion: '4 h refrigeración',
      temperatura: 'Refrigeración',
      descripcion: 'Cremoso, fresco y con el punto exacto de limón sobre base de galleta María.',
      ingredientes: [
        '2 paquetes (340 g) de galletas María molidas',
        '135 g de mantequilla sin sal derretida',
        '1 lata (387 g) de leche condensada',
        '1 lata (360 g) de leche evaporada bien fría',
        '1/2 taza (120 ml) de jugo de limón recién exprimido y colado',
        'Ralladura fina de 2 limones verdes'
      ],
      pasos: [
        'Mezcla la galleta molida con la mantequilla derretida y presiona en el molde; refrigera 15 minutos.',
        'Licúa la leche condensada con la leche evaporada fría durante 1 minuto.',
        'Con la licuadora en velocidad baja, vierte el jugo de limón en hilo fino hasta que espese.',
        'Vierte sobre la base de galleta, espolvorea la ralladura y refrigera al menos 4 horas.'
      ],
      secretos_soco: 'Usa limón recién exprimido y nunca licúes la ralladura porque amarga; ponla siempre al final encima.',
      notas_clima: 'En días calurosos, mete las latas de leche al congelador 20 minutos antes de licuar para que cuaje firme.',
      foto_original_url: '',
      activo: true
    }
  ];

  /* ==================== ESTADO GLOBAL ==================== */
  const state = {
    recipes: [],
    filteredRecipes: [],
    favorites: new Set(),
    selectedCategory: 'Todas',
    selectedTechnique: 'Todas',
    searchQuery: '',
    currentRecipeId: null,
    isLoading: true,
    isDemoMode: false,
    isOffline: !navigator.onLine,
    cacheUpdatedAt: null,
    isCookingMode: false,
    wakeLock: null,
    shoppingMode: 'missing',
    aiProposal: null,
    speechRecognition: null,
    isRecording: false,
    deferredInstallPrompt: null,
    waitingWorker: null
  };

  /* ==================== REFERENCIAS DOM ==================== */
  const el = {
    catalogView: document.getElementById('catalog-view'),
    recipeView: document.getElementById('recipe-view'),

    headerSubtitle: document.getElementById('header-subtitle'),
    installPwaBanner: document.getElementById('install-pwa-banner'),
    installPwaBtn: document.getElementById('install-pwa-btn'),
    openOptionsBtn: document.getElementById('open-options-btn'),

    optionsModal: document.getElementById('options-modal'),
    optionsSyncInfo: document.getElementById('options-sync-info'),
    techniqueFilters: document.getElementById('technique-filters'),
    importDrivePhotosBtn: document.getElementById('import-drive-photos-btn'),
    refreshBtn: document.getElementById('refresh-btn'),
    exportJsonBtn: document.getElementById('export-json-btn'),
    optionsDemoBtn: document.getElementById('options-demo-btn'),

    demoBanner: document.getElementById('demo-banner'),
    demoRetrySyncBtn: document.getElementById('demo-retry-sync-btn'),
    demoExitBtn: document.getElementById('demo-exit-btn'),

    swUpdateBanner: document.getElementById('sw-update-banner'),
    swReloadBtn: document.getElementById('sw-reload-btn'),

    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    categoryFilters: document.getElementById('category-filters'),
    resultsSummary: document.getElementById('results-summary'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),

    loadingState: document.getElementById('loading-state'),
    emptyState: document.getElementById('empty-state'),
    emptyStateTitle: document.getElementById('empty-state-title'),
    emptyStateMessage: document.getElementById('empty-state-message'),
    emptyStateActions: document.getElementById('empty-state-actions'),
    recipeGrid: document.getElementById('recipe-grid'),
    cacheTimestampText: document.getElementById('cache-timestamp-text'),

    backToCatalogBtn: document.getElementById('back-to-catalog-btn'),
    cookingModeBtn: document.getElementById('cooking-mode-btn'),
    cookingModeBtnLabel: document.getElementById('cooking-mode-btn-label'),
    cookingModeBanner: document.getElementById('cooking-mode-banner'),
    cookingModeStatusText: document.getElementById('cooking-mode-status-text'),
    exitCookingModeBtn: document.getElementById('exit-cooking-mode-btn'),

    recipeKicker: document.getElementById('recipe-kicker'),
    recipeTitle: document.getElementById('recipe-title'),
    recipeDescription: document.getElementById('recipe-description'),
    recipeMetaStrip: document.getElementById('recipe-meta-strip'),
    toggleFavoriteBtn: document.getElementById('toggle-favorite-btn'),
    toggleFavoriteLabel: document.getElementById('toggle-favorite-label'),
    recipePhotoLinks: document.getElementById('recipe-photo-links'),
    openShoppingBtn: document.getElementById('open-shopping-btn'),

    familyNotesSection: document.getElementById('family-notes-section'),
    secretosSocoCard: document.getElementById('secretos-soco-card'),
    secretosSocoContent: document.getElementById('secretos-soco-content'),
    notasClimaCard: document.getElementById('notas-clima-card'),
    notasClimaContent: document.getElementById('notas-clima-content'),

    ingredientsProgress: document.getElementById('ingredients-progress'),
    ingredientsList: document.getElementById('ingredients-list'),
    resetIngredientsBtn: document.getElementById('reset-ingredients-btn'),

    stepsProgress: document.getElementById('steps-progress'),
    stepsList: document.getElementById('steps-list'),
    resetStepsBtn: document.getElementById('reset-steps-btn'),

    openAiEditBtn: document.getElementById('open-ai-edit-btn'),
    printRecipeBtn: document.getElementById('print-recipe-btn'),
    printFooterMeta: document.getElementById('print-footer-meta'),

    shoppingModal: document.getElementById('shopping-modal'),
    shoppingModalSubtitle: document.getElementById('shopping-modal-subtitle'),
    shoppingModeMissing: document.getElementById('shopping-mode-missing'),
    shoppingModeAll: document.getElementById('shopping-mode-all'),
    shoppingHelperNote: document.getElementById('shopping-helper-note'),
    shoppingListText: document.getElementById('shopping-list-text'),
    copyShoppingBtn: document.getElementById('copy-shopping-btn'),
    shareShoppingBtn: document.getElementById('share-shopping-btn'),
    whatsappShoppingBtn: document.getElementById('whatsapp-shopping-btn'),

    aiEditModal: document.getElementById('ai-edit-modal'),
    aiModalSubtitle: document.getElementById('ai-modal-subtitle'),
    aiStepInput: document.getElementById('ai-step-input'),
    aiStepReview: document.getElementById('ai-step-review'),
    voiceDictateBtn: document.getElementById('voice-dictate-btn'),
    voiceDictateLabel: document.getElementById('voice-dictate-label'),
    voiceStatusText: document.getElementById('voice-status-text'),
    aiDictationInput: document.getElementById('ai-dictation-input'),
    aiInputError: document.getElementById('ai-input-error'),
    clearDictationBtn: document.getElementById('clear-dictation-btn'),
    proposeEditBtn: document.getElementById('propose-edit-btn'),

    aiSummaryText: document.getElementById('ai-summary-text'),
    aiChangesList: document.getElementById('ai-changes-list'),
    aiPreviewDetails: document.getElementById('ai-preview-details'),
    aiPreviewContent: document.getElementById('ai-preview-content'),
    aiReviewError: document.getElementById('ai-review-error'),
    discardProposalBtn: document.getElementById('discard-proposal-btn'),
    backToDictationBtn: document.getElementById('back-to-dictation-btn'),
    confirmSaveBtn: document.getElementById('confirm-save-btn'),

    toastContainer: document.getElementById('toast-container')
  };

  /* ==================== UTILIDADES ==================== */
  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function slugify(value) {
    return normalizeText(value)
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'receta';
  }

  function parseListField(raw) {
    if (!raw) return [];
    if (Array.isArray(raw)) {
      return raw
        .map((item) => {
          if (typeof item === 'string') return item.trim();
          if (item && typeof item === 'object') {
            if (item.texto) return String(item.texto).trim();
            if (item.descripcion) return String(item.descripcion).trim();
            const parts = [
              item.cantidad,
              item.unidad,
              item.ingrediente || item.nombre || item.paso
            ].filter(Boolean);
            const base = parts.join(' ').trim();
            const nota = item.nota_empaque ? String(item.nota_empaque).trim() : '';
            return nota ? `${base} (${nota})` : base;
          }
          return '';
        })
        .filter(Boolean);
    }

    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (!trimmed) return [];
      if ((trimmed.startsWith('[') && trimmed.endsWith(']')) || (trimmed.startsWith('{') && trimmed.endsWith('}'))) {
        try {
          const parsed = JSON.parse(trimmed);
          if (Array.isArray(parsed)) return parseListField(parsed);
        } catch (_) {
          // continuar como texto plano
        }
      }
      return trimmed
        .split(/\r?\n|\s*\|\s*/)
        .map((line) => line.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, '').trim())
        .filter(Boolean);
    }

    return [];
  }

  function isActiveRecipe(raw) {
    if (!raw || typeof raw !== 'object') return false;
    const statusFlag = raw.activa ?? raw.activo ?? raw.estado ?? raw.status;
    if (statusFlag === undefined || statusFlag === null || statusFlag === '') return true;
    if (typeof statusFlag === 'boolean') return statusFlag;
    if (typeof statusFlag === 'number') return statusFlag !== 0;
    const text = normalizeText(statusFlag);
    return !['false', '0', 'no', 'inactiva', 'inactivo', 'archivada', 'archivado', 'borrada', 'eliminada'].includes(text);
  }

  const EMPTY_META_VALUES = new Set([
    'no especificado',
    'no especificada',
    'sin especificar',
    'n/a',
    'na',
    'ninguno',
    'ninguna',
    '0 minutos',
    '0 min',
    '0',
    'sin coccion',
    'no aplica',
    '-',
    '--'
  ]);

  function cleanMetaValue(value) {
    const str = String(value || '').trim();
    if (!str) return '';
    if (EMPTY_META_VALUES.has(normalizeText(str))) return '';
    return str;
  }

  function normalizeRecipe(raw, index = 0) {
    const nombre = String(raw.nombre || raw.titulo || raw.title || `Receta ${index + 1}`).trim();
    const id = String(raw.id || raw.receta_id || raw.id_receta || raw.recipe_id || `${slugify(nombre)}-${index + 1}`).trim();
    const rendimiento = cleanMetaValue(raw.rendimiento || raw.porciones);
    const tiempoPrep = cleanMetaValue(raw.tiempo_prep || raw.tiempo_preparacion);
    const tiempoCoccion = cleanMetaValue(raw.tiempo_coccion);
    const tiempoResumen = cleanMetaValue(raw.tiempo) || tiempoCoccion || tiempoPrep;

    const ingredientes = parseListField(
      raw.ingredientes_json ?? raw.ingredientes ?? raw.ingredients
    );
    const pasos = parseListField(
      raw.pasos_json ?? raw.pasos ?? raw.procedimiento ?? raw.preparacion ?? raw.steps
    );

    return {
      ...raw,
      id,
      nombre,
      categoria: String(raw.categoria || raw.category || 'Postres').trim() || 'Postres',
      tecnica: String(raw.tecnica || raw.technique || 'Tradicional').trim() || 'Tradicional',
      descripcion: cleanMetaValue(raw.descripcion || raw.historia || raw.resumen),
      rendimiento,
      porciones: rendimiento,
      molde_utensilios: cleanMetaValue(raw.molde_utensilios),
      tiempo_prep: tiempoPrep,
      tiempo_coccion: tiempoCoccion,
      tiempo: tiempoResumen,
      temperatura: cleanMetaValue(raw.temperatura || raw.horno),
      dificultad: cleanMetaValue(raw.dificultad),
      autor: cleanMetaValue(raw.autor || raw.fuente),
      foto_original_url: String(raw.foto_original_url || raw.foto_url || '').trim(),
      fecha_actualizacion: String(raw.fecha_actualizacion || raw.updated_at || '').trim(),
      activo: raw.activo !== undefined ? raw.activo : (raw.activa !== undefined ? raw.activa : true),
      secretos_soco: raw.secretos_soco ?? raw.secretos ?? '',
      notas_clima: raw.notas_clima ?? raw.clima ?? '',
      ingredientes,
      pasos
    };
  }

  function extractRecipesArray(payload) {
    if (Array.isArray(payload)) return payload;
    if (!payload || typeof payload !== 'object') return [];
    const candidates = [
      payload.recetas,
      payload.data,
      payload.items,
      payload.recipes,
      payload.rows,
      payload.result
    ];
    for (const candidate of candidates) {
      if (Array.isArray(candidate)) return candidate;
    }
    return [];
  }

  function formatRelativeDate(isoString) {
    if (!isoString) return '';
    try {
      const date = new Date(isoString);
      return new Intl.DateTimeFormat('es-MX', {
        dateStyle: 'medium',
        timeStyle: 'short'
      }).format(date);
    } catch (_) {
      return '';
    }
  }

  function showToast(message, type = 'default', duration = 3200) {
    const toast = document.createElement('div');
    toast.className = `toast${type === 'ok' ? ' toast--ok' : type === 'error' ? ' toast--error' : ''}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 180ms ease';
      window.setTimeout(() => toast.remove(), 200);
    }, duration);
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ==================== PERSISTENCIA EN LOCALSTORAGE ==================== */
  function readCachedRecipes() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEYS.RECIPES_CACHE);
      const metaRaw = localStorage.getItem(CONFIG.STORAGE_KEYS.CACHE_META);
      const recipes = raw ? JSON.parse(raw) : [];
      const meta = metaRaw ? JSON.parse(metaRaw) : null;
      return {
        recipes: Array.isArray(recipes) ? recipes.map(normalizeRecipe) : [],
        updatedAt: meta?.updatedAt || null
      };
    } catch (_) {
      return { recipes: [], updatedAt: null };
    }
  }

  function saveCachedRecipes(recipes) {
    try {
      const updatedAt = new Date().toISOString();
      localStorage.setItem(CONFIG.STORAGE_KEYS.RECIPES_CACHE, JSON.stringify(recipes));
      localStorage.setItem(CONFIG.STORAGE_KEYS.CACHE_META, JSON.stringify({ updatedAt }));
      state.cacheUpdatedAt = updatedAt;
    } catch (_) {
      // Silencioso si no hay cuota
    }
  }

  function getChecklistState(recipeId) {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEYS.CHECKLIST_PREFIX + recipeId);
      if (!raw) return { ingredients: [], steps: [] };
      const parsed = JSON.parse(raw);
      return {
        ingredients: Array.isArray(parsed.ingredients) ? parsed.ingredients : [],
        steps: Array.isArray(parsed.steps) ? parsed.steps : []
      };
    } catch (_) {
      return { ingredients: [], steps: [] };
    }
  }

  function saveChecklistState(recipeId, checklistState) {
    try {
      localStorage.setItem(
        CONFIG.STORAGE_KEYS.CHECKLIST_PREFIX + recipeId,
        JSON.stringify(checklistState)
      );
    } catch (_) {
      // Silencioso
    }
  }

  function readFavorites() {
    try {
      const key = CONFIG.STORAGE_KEYS.FAVORITES || 'recetario_familiar_favoritas_v1';
      const raw = localStorage.getItem(key);
      const list = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(list) ? list.map(String) : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveFavorites() {
    try {
      const key = CONFIG.STORAGE_KEYS.FAVORITES || 'recetario_familiar_favoritas_v1';
      localStorage.setItem(key, JSON.stringify(Array.from(state.favorites)));
    } catch (_) {
      // Silencioso
    }
  }

  function isFavorite(recipeId) {
    return state.favorites.has(String(recipeId));
  }

  function toggleFavorite(recipeId) {
    const key = String(recipeId);
    if (state.favorites.has(key)) {
      state.favorites.delete(key);
      saveFavorites();
      showToast('Quitada de favoritas.');
      return false;
    }
    state.favorites.add(key);
    saveFavorites();
    showToast('Guardada en ★ Favoritas.', 'ok');
    return true;
  }

  /* ==================== COMUNICACIÓN CON APPS SCRIPT ==================== */
  function buildGetUrl() {
    const url = new URL(CONFIG.API_URL);
    if (CONFIG.APP_TOKEN) {
      url.searchParams.set('token', CONFIG.APP_TOKEN);
    }
    return url.toString();
  }

  async function parseJsonSafe(response) {
    const text = await response.text();
    if (!text) return {};
    try {
      return JSON.parse(text);
    } catch (_) {
      throw new Error('La respuesta del servidor no tiene formato válido.');
    }
  }

  async function fetchActiveRecipesFromApi() {
    const response = await fetch(buildGetUrl(), {
      method: 'GET',
      cache: 'no-store'
    });

    if (!response.ok) {
      throw new Error(`Error del servidor (${response.status})`);
    }

    const data = await parseJsonSafe(response);
    if (data && data.ok === false) {
      throw new Error(data.error || data.message || 'No se pudieron obtener las recetas.');
    }

    const rawList = extractRecipesArray(data);
    return rawList.filter(isActiveRecipe).map((item, idx) => normalizeRecipe(item, idx));
  }

  /**
   * POST usando text/plain;charset=utf-8 para evitar errores de CORS con Apps Script.
   */
  async function postToAppsScript(payload) {
    const body = { ...payload };
    if (CONFIG.APP_TOKEN) {
      body.token = CONFIG.APP_TOKEN;
    }

    const response = await fetch(CONFIG.API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      throw new Error(`El servidor respondió con estado ${response.status}.`);
    }

    const data = await parseJsonSafe(response);
    if (data && data.ok === false) {
      throw new Error(data.error || data.message || 'No se pudo completar la operación.');
    }

    return data;
  }

  /* ==================== SINCRONIZACIÓN Y ESTADO HUMANO ==================== */
  function updateFriendlyStatus(message) {
    if (message) {
      el.headerSubtitle.textContent = message;
    } else if (state.isDemoMode) {
      el.headerSubtitle.textContent = 'Recetas de ejemplo';
    } else if (!navigator.onLine) {
      el.headerSubtitle.textContent = 'Sin internet · Guardado en tu celular';
    } else {
      el.headerSubtitle.textContent = 'Recetas de casa';
    }

    if (state.isDemoMode) {
      el.optionsSyncInfo.textContent = 'Viendo recetas de ejemplo locales';
      el.optionsDemoBtn.querySelector('span').textContent = 'Volver a mis recetas';
      el.cacheTimestampText.textContent = 'Viendo recetas de ejemplo.';
      return;
    }

    el.optionsDemoBtn.querySelector('span').textContent = 'Ver recetas de ejemplo';

    if (state.cacheUpdatedAt) {
      const formatted = formatRelativeDate(state.cacheUpdatedAt);
      el.optionsSyncInfo.textContent = `Actualizado el ${formatted}`;
      el.cacheTimestampText.textContent = `Guardado en tu celular (${formatted}) · Funciona sin internet.`;
    } else {
      el.optionsSyncInfo.textContent = navigator.onLine ? 'Conectado al recetario' : 'Sin conexión a internet';
      el.cacheTimestampText.textContent = 'Tus recetas se guardan automáticamente para leerlas sin internet.';
    }
  }

  async function syncRecipes({ manual = false, exitDemo = false } = {}) {
    if (exitDemo) {
      state.isDemoMode = false;
      localStorage.removeItem(CONFIG.STORAGE_KEYS.DEMO_MODE);
      el.demoBanner.hidden = true;
    }

    if (!navigator.onLine) {
      state.isOffline = true;
      state.isLoading = false;
      updateFriendlyStatus();
      renderCatalog();
      if (manual) {
        showToast('Sin internet. Sigues viendo las recetas guardadas en tu celular.');
      }
      return;
    }

    el.refreshBtn.classList.add('is-spinning');
    el.refreshBtn.disabled = true;
    updateFriendlyStatus('Buscando recetas...');

    try {
      const remoteRecipes = await fetchActiveRecipesFromApi();
      state.isOffline = false;
      state.isLoading = false;

      if (remoteRecipes.length > 0) {
        state.isDemoMode = false;
        localStorage.removeItem(CONFIG.STORAGE_KEYS.DEMO_MODE);
        el.demoBanner.hidden = true;
        state.recipes = remoteRecipes;
        saveCachedRecipes(remoteRecipes);
        if (manual) {
          showToast(
            remoteRecipes.length === 1
              ? 'Recetario actualizado (1 receta).'
              : `Recetario actualizado (${remoteRecipes.length} recetas).`,
            'ok'
          );
        }
      } else {
        saveCachedRecipes([]);
        if (!state.isDemoMode) {
          state.recipes = [];
        }
        if (manual) {
          showToast('Todavía no hay recetas nuevas en la hoja.');
        }
      }
    } catch (error) {
      state.isLoading = false;
      if (manual) {
        showToast(
          state.recipes.length
            ? 'No se pudo actualizar ahora. Se mantienen las recetas guardadas.'
            : `No se pudo conectar: ${error.message}`,
          'error'
        );
      }
    } finally {
      el.refreshBtn.classList.remove('is-spinning');
      el.refreshBtn.disabled = false;
      updateFriendlyStatus();
      renderCatalog();
      if (state.currentRecipeId) {
        const stillExists = getRecipeById(state.currentRecipeId);
        if (stillExists) renderRecipeDetail(stillExists);
      }
    }
  }

  function enableDemoData() {
    state.isDemoMode = true;
    state.isLoading = false;
    state.recipes = DEMO_RECIPES.map((r, i) => normalizeRecipe(r, i));
    localStorage.setItem(CONFIG.STORAGE_KEYS.DEMO_MODE, '1');
    el.demoBanner.hidden = false;
    resetFilters();
    updateFriendlyStatus();
    renderCatalog();
    showToast('Se cargaron recetas de ejemplo.', 'ok');
  }

  function exitDemoData() {
    state.isDemoMode = false;
    localStorage.removeItem(CONFIG.STORAGE_KEYS.DEMO_MODE);
    el.demoBanner.hidden = true;
    const cached = readCachedRecipes();
    state.recipes = cached.recipes;
    state.cacheUpdatedAt = cached.updatedAt;
    resetFilters();
    updateFriendlyStatus();
    renderCatalog();
  }

  /* ==================== CATÁLOGO, BÚSQUEDA Y FILTROS ==================== */
  function getUniqueValues(field) {
    const set = new Set();
    state.recipes.forEach((recipe) => {
      const value = recipe[field];
      if (value) set.add(value);
    });
    return ['Todas', ...Array.from(set).sort((a, b) => a.localeCompare(b, 'es'))];
  }

  function renderFilterStrip(container, values, activeValue, onSelect) {
    container.innerHTML = '';
    values.forEach((entry) => {
      const value = typeof entry === 'object' ? entry.value : entry;
      const label = typeof entry === 'object' ? entry.label : entry;
      const extraClass = typeof entry === 'object' && entry.extraClass ? ` ${entry.extraClass}` : '';
      const isActive = value === activeValue;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-chip${extraClass}${isActive ? ' is-active' : ''}`;
      btn.textContent = label;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.addEventListener('click', () => onSelect(value));
      container.appendChild(btn);
    });
  }

  const FAVORITES_FILTER = '__FAVORITAS__';

  function computeFilteredRecipes() {
    const q = normalizeText(state.searchQuery);

    return state.recipes
      .filter((recipe) => {
        if (state.selectedCategory === FAVORITES_FILTER) {
          if (!isFavorite(recipe.id)) return false;
        } else if (state.selectedCategory !== 'Todas' && recipe.categoria !== state.selectedCategory) {
          return false;
        }
        if (state.selectedTechnique !== 'Todas' && recipe.tecnica !== state.selectedTechnique) {
          return false;
        }
        if (!q) return true;

        const searchable = [
          recipe.nombre,
          recipe.categoria,
          recipe.tecnica,
          recipe.descripcion,
          ...recipe.ingredientes,
          String(recipe.secretos_soco || ''),
          String(recipe.notas_clima || '')
        ]
          .map(normalizeText)
          .join(' ');

        return searchable.includes(q);
      })
      .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }));
  }

  function resetFilters() {
    state.selectedCategory = 'Todas';
    state.selectedTechnique = 'Todas';
    state.searchQuery = '';
    el.searchInput.value = '';
    el.clearSearchBtn.hidden = true;
  }

  function renderCatalog() {
    el.loadingState.hidden = !state.isLoading;
    el.demoBanner.hidden = !state.isDemoMode;
    updateFriendlyStatus();

    if (state.isLoading) {
      el.recipeGrid.hidden = true;
      el.emptyState.hidden = true;
      return;
    }

    const categories = getUniqueValues('categoria');
    const techniques = getUniqueValues('tecnica');

    if (state.selectedCategory !== FAVORITES_FILTER && !categories.includes(state.selectedCategory)) {
      state.selectedCategory = 'Todas';
    }
    if (!techniques.includes(state.selectedTechnique)) state.selectedTechnique = 'Todas';

    const activeFavCount = state.recipes.filter((r) => isFavorite(r.id)).length;
    const categoryEntries = [
      { value: 'Todas', label: 'Todas' },
      {
        value: FAVORITES_FILTER,
        label: activeFavCount > 0 ? `★ Favoritas (${activeFavCount})` : '★ Favoritas',
        extraClass: 'filter-chip--fav'
      },
      ...categories.filter((c) => c !== 'Todas').map((c) => ({ value: c, label: c }))
    ];

    el.categoryFilters.hidden = state.recipes.length === 0;
    if (!el.categoryFilters.hidden) {
      renderFilterStrip(el.categoryFilters, categoryEntries, state.selectedCategory, (val) => {
        state.selectedCategory = val;
        renderCatalog();
      });
    }

    renderFilterStrip(el.techniqueFilters, techniques, state.selectedTechnique, (val) => {
      state.selectedTechnique = val;
      renderCatalog();
      closeModal(el.optionsModal);
    });

    state.filteredRecipes = computeFilteredRecipes();

    const hasActiveFilters =
      state.selectedCategory !== 'Todas' ||
      state.selectedTechnique !== 'Todas' ||
      Boolean(state.searchQuery.trim());

    el.resetFiltersBtn.hidden = !hasActiveFilters;

    const total = state.recipes.length;
    const shown = state.filteredRecipes.length;

    if (total === 0) {
      el.resultsSummary.textContent = 'Sin recetas todavía';
    } else if (state.selectedCategory === FAVORITES_FILTER && !state.searchQuery.trim() && state.selectedTechnique === 'Todas') {
      el.resultsSummary.textContent = shown === 1 ? '1 receta favorita (A–Z)' : `${shown} recetas favoritas (A–Z)`;
    } else if (hasActiveFilters) {
      const extraTech = state.selectedTechnique !== 'Todas' ? ` · Técnica: ${state.selectedTechnique}` : '';
      el.resultsSummary.textContent = `Mostrando ${shown} de ${total}${extraTech}`;
    } else {
      el.resultsSummary.textContent = total === 1 ? '1 receta (A–Z)' : `${total} recetas (A–Z)`;
    }

    el.recipeGrid.innerHTML = '';

    if (total === 0) {
      el.recipeGrid.hidden = true;
      renderEmptyState('no-data');
      return;
    }

    if (shown === 0) {
      el.recipeGrid.hidden = true;
      renderEmptyState(state.selectedCategory === FAVORITES_FILTER && !state.searchQuery.trim() ? 'no-favorites' : 'no-matches');
      return;
    }

    el.emptyState.hidden = true;
    el.recipeGrid.hidden = false;

    const fragment = document.createDocumentFragment();

    state.filteredRecipes.forEach((recipe) => {
      const row = document.createElement('article');
      row.className = 'recipe-row';
      row.tabIndex = 0;
      row.setAttribute('role', 'button');
      row.setAttribute('aria-label', `Abrir receta ${recipe.nombre}`);

      const checks = getChecklistState(recipe.id);
      const checkedCount = checks.ingredients.length + checks.steps.length;
      const totalItems = recipe.ingredientes.length + recipe.pasos.length;

      const metaParts = [];
      if (recipe.categoria) metaParts.push(recipe.categoria);
      if (recipe.tiempo) metaParts.push(recipe.tiempo);
      if (recipe.rendimiento) metaParts.push(recipe.rendimiento);

      const progressBadge =
        checkedCount > 0 && totalItems > 0
          ? `<span class="recipe-row__progress">${checkedCount} de ${totalItems} listos</span>`
          : '';

      const favStar = isFavorite(recipe.id)
        ? '<span class="recipe-row__star" aria-label="Favorita">★</span>'
        : '';

      row.innerHTML = `
        <div class="recipe-row__body">
          <h2 class="recipe-row__title">${favStar}<span>${escapeHtml(recipe.nombre)}</span></h2>
          <div class="recipe-row__sub">
            ${metaParts.length ? `<p class="recipe-row__meta">${metaParts.map(escapeHtml).join(' · ')}</p>` : ''}
            ${progressBadge}
          </div>
        </div>
        <span class="recipe-row__chevron" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
            <path d="m9 18 6-6-6-6" />
          </svg>
        </span>
      `;

      const openHandler = () => openRecipe(recipe.id);
      row.addEventListener('click', openHandler);
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });

      fragment.appendChild(row);
    });

    el.recipeGrid.appendChild(fragment);
  }

  function renderEmptyState(reason) {
    el.emptyState.hidden = false;
    el.emptyStateActions.innerHTML = '';

    if (reason === 'no-favorites') {
      el.emptyStateTitle.textContent = 'Aún no tienes favoritas';
      el.emptyStateMessage.textContent = 'Abre cualquier receta que prepares seguido y toca "Guardar en favoritas" para tenerla siempre a la mano.';

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btn btn--primary btn--lg';
      clearBtn.textContent = 'Ver todas las recetas';
      clearBtn.addEventListener('click', () => {
        resetFilters();
        renderCatalog();
      });
      el.emptyStateActions.appendChild(clearBtn);
      return;
    }

    if (reason === 'no-matches') {
      el.emptyStateTitle.textContent = 'No encontramos esa receta';
      el.emptyStateMessage.textContent = 'Prueba con otra palabra o vuelve a ver todas las recetas.';

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btn btn--primary btn--lg';
      clearBtn.textContent = 'Ver todas las recetas';
      clearBtn.addEventListener('click', () => {
        resetFilters();
        renderCatalog();
      });
      el.emptyStateActions.appendChild(clearBtn);
      return;
    }

    el.emptyStateTitle.textContent = navigator.onLine
      ? 'Aún no hay recetas en el recetario'
      : 'Sin internet y sin recetas guardadas';
    el.emptyStateMessage.textContent = navigator.onLine
      ? 'Cuando agregues tus recetas aparecerán aquí. Si quieres ver cómo funciona, puedes abrir unas recetas de ejemplo.'
      : 'Conéctate una vez a internet para descargar tus recetas, o abre las recetas de ejemplo.';

    const demoBtn = document.createElement('button');
    demoBtn.id = 'load-demo-data-btn';
    demoBtn.type = 'button';
    demoBtn.className = 'btn btn--primary btn--lg';
    demoBtn.textContent = 'Ver recetas de ejemplo';
    demoBtn.addEventListener('click', enableDemoData);

    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'btn btn--soft btn--lg';
    retryBtn.textContent = 'Volver a intentar';
    retryBtn.addEventListener('click', () => syncRecipes({ manual: true }));

    el.emptyStateActions.append(demoBtn, retryBtn);
  }

  function getRecipeById(id) {
    return state.recipes.find((r) => r.id === id) || null;
  }

  /* ==================== VISTA DE RECETA ==================== */
  function openRecipe(recipeId, { updateHash = true } = {}) {
    const recipe = getRecipeById(recipeId);
    if (!recipe) return;

    state.currentRecipeId = recipe.id;
    renderRecipeDetail(recipe);

    el.catalogView.hidden = true;
    el.recipeView.hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (updateHash) {
      const targetHash = `#receta/${encodeURIComponent(recipe.id)}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState({ recipeId: recipe.id }, '', targetHash);
      }
    }
  }

  function closeRecipe({ updateHash = true } = {}) {
    if (state.isCookingMode) {
      setCookingMode(false, { silent: true });
    }
    state.currentRecipeId = null;
    el.recipeView.hidden = true;
    el.catalogView.hidden = false;
    renderCatalog();

    if (updateHash && window.location.hash.startsWith('#receta/')) {
      window.history.pushState({}, '', window.location.pathname + window.location.search);
    }
  }

  function renderRichNote(container, rawNote) {
    container.innerHTML = '';
    if (Array.isArray(rawNote)) {
      const items = rawNote.map((x) => String(x || '').trim()).filter(Boolean);
      if (items.length <= 1) {
        const p = document.createElement('p');
        p.textContent = items[0] || '';
        container.appendChild(p);
      } else {
        const ul = document.createElement('ul');
        items.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        });
        container.appendChild(ul);
      }
      return;
    }

    const lines = String(rawNote || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    if (lines.length > 1) {
      const ul = document.createElement('ul');
      lines.forEach((line) => {
        const li = document.createElement('li');
        li.textContent = line.replace(/^[-•*]\s*/, '');
        ul.appendChild(li);
      });
      container.appendChild(ul);
    } else if (lines.length === 1) {
      const p = document.createElement('p');
      p.textContent = lines[0];
      container.appendChild(p);
    }
  }

  function updateFavoriteButton(recipeId) {
    const fav = isFavorite(recipeId);
    el.toggleFavoriteBtn.classList.toggle('is-favorite', fav);
    el.toggleFavoriteBtn.setAttribute('aria-pressed', String(fav));
    el.toggleFavoriteLabel.textContent = fav ? 'En favoritas' : 'Guardar en favoritas';
  }

  function renderRecipeDetail(recipe) {
    el.recipeKicker.textContent = [recipe.categoria, recipe.tecnica].filter(Boolean).join(' · ');
    el.recipeTitle.textContent = recipe.nombre;
    updateFavoriteButton(recipe.id);

    if (recipe.descripcion) {
      el.recipeDescription.textContent = recipe.descripcion;
      el.recipeDescription.hidden = false;
    } else {
      el.recipeDescription.hidden = true;
    }

    const metaEntries = [
      ['Rendimiento', recipe.rendimiento || recipe.porciones],
      ['Preparación', recipe.tiempo_prep || (!recipe.tiempo_coccion ? recipe.tiempo : '')],
      ['Cocción / Horno', recipe.tiempo_coccion],
      ['Temperatura', recipe.temperatura],
      ['Molde y utensilios', recipe.molde_utensilios]
    ].filter(([, val]) => Boolean(val));

    if (metaEntries.length) {
      el.recipeMetaStrip.innerHTML = metaEntries
        .map(
          ([label, val]) => `
            <div class="meta-item">
              <dt>${escapeHtml(label)}</dt>
              <dd>${escapeHtml(val)}</dd>
            </div>
          `
        )
        .join('');
      el.recipeMetaStrip.hidden = false;
    } else {
      el.recipeMetaStrip.hidden = true;
    }

    // Botón(es) directo(s) para abrir la foto original (soporta 1 o varias hojas)
    const photoUrls = String(recipe.foto_original_url || '')
      .split(/[\r\n,]+/)
      .map((u) => u.trim())
      .filter((u) => /^https?:\/\//i.test(u));

    el.recipePhotoLinks.innerHTML = '';
    if (photoUrls.length > 0) {
      photoUrls.forEach((url, idx) => {
        const a = document.createElement('a');
        a.className = 'btn btn--soft btn--lg';
        a.href = url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        const label = photoUrls.length === 1
          ? 'Ver foto original'
          : `Ver foto original (hoja ${idx + 1})`;
        a.innerHTML = `
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
          <span>${escapeHtml(label)}</span>
        `;
        el.recipePhotoLinks.appendChild(a);
      });
      el.recipePhotoLinks.hidden = false;
    } else {
      el.recipePhotoLinks.hidden = true;
    }

    // Secretos de Soco y Notas de Clima
    const hasSoco = Array.isArray(recipe.secretos_soco)
      ? recipe.secretos_soco.length > 0
      : Boolean(String(recipe.secretos_soco || '').trim());
    const hasClima = Array.isArray(recipe.notas_clima)
      ? recipe.notas_clima.length > 0
      : Boolean(String(recipe.notas_clima || '').trim());

    el.secretosSocoCard.hidden = !hasSoco;
    el.notasClimaCard.hidden = !hasClima;
    el.familyNotesSection.hidden = !hasSoco && !hasClima;

    if (hasSoco) renderRichNote(el.secretosSocoContent, recipe.secretos_soco);
    if (hasClima) renderRichNote(el.notasClimaContent, recipe.notas_clima);

    renderChecklists(recipe);

    const today = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long' }).format(new Date());
    el.printFooterMeta.textContent = `Recetario de Mamá · Impreso el ${today}`;
  }

  function renderChecklists(recipe) {
    const saved = getChecklistState(recipe.id);
    const checkedIngredients = new Set(saved.ingredients);
    const checkedSteps = new Set(saved.steps);

    el.ingredientsList.innerHTML = '';
    if (recipe.ingredientes.length === 0) {
      el.ingredientsList.innerHTML = '<li class="check-item"><span class="check-item__text">Sin ingredientes registrados.</span></li>';
    } else {
      recipe.ingredientes.forEach((item, index) => {
        const isChecked = checkedIngredients.has(index);
        const li = document.createElement('li');
        li.className = `check-item${isChecked ? ' is-checked' : ''}`;

        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = isChecked;
        checkbox.addEventListener('change', () => {
          const current = getChecklistState(recipe.id);
          const set = new Set(current.ingredients);
          if (checkbox.checked) set.add(index);
          else set.delete(index);
          current.ingredients = Array.from(set).sort((a, b) => a - b);
          saveChecklistState(recipe.id, current);
          li.classList.toggle('is-checked', checkbox.checked);
          updateChecklistCounters(recipe);
        });

        const span = document.createElement('span');
        span.className = 'check-item__text';
        span.textContent = item;

        label.append(checkbox, span);
        li.appendChild(label);
        el.ingredientsList.appendChild(li);
      });
    }

    el.stepsList.innerHTML = '';
    if (recipe.pasos.length === 0) {
      el.stepsList.innerHTML = '<li class="step-item"><div style="padding:16px">Sin pasos registrados.</div></li>';
    } else {
      recipe.pasos.forEach((step, index) => {
        const isChecked = checkedSteps.has(index);
        const li = document.createElement('li');
        li.className = `step-item${isChecked ? ' is-checked' : ''}`;

        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = isChecked;
        checkbox.addEventListener('change', () => {
          const current = getChecklistState(recipe.id);
          const set = new Set(current.steps);
          if (checkbox.checked) set.add(index);
          else set.delete(index);
          current.steps = Array.from(set).sort((a, b) => a - b);
          saveChecklistState(recipe.id, current);
          li.classList.toggle('is-checked', checkbox.checked);
          updateChecklistCounters(recipe);
        });

        const body = document.createElement('div');
        body.className = 'step-item__body';

        const num = document.createElement('span');
        num.className = 'step-item__number';
        num.textContent = `Paso ${index + 1}`;

        const p = document.createElement('p');
        p.className = 'step-item__text';
        p.textContent = step;

        body.append(num, p);
        label.append(checkbox, body);
        li.appendChild(label);
        el.stepsList.appendChild(li);
      });
    }

    updateChecklistCounters(recipe);
  }

  function updateChecklistCounters(recipe) {
    const saved = getChecklistState(recipe.id);
    const validIng = saved.ingredients.filter((i) => i < recipe.ingredientes.length).length;
    const validSteps = saved.steps.filter((i) => i < recipe.pasos.length).length;

    el.ingredientsProgress.textContent =
      validIng > 0
        ? `${validIng} de ${recipe.ingredientes.length} listos`
        : 'Toca cada ingrediente para marcarlo';

    el.stepsProgress.textContent =
      validSteps > 0
        ? `${validSteps} de ${recipe.pasos.length} pasos listos`
        : 'Toca cada paso cuando lo termines';

    // Solo mostrar "Desmarcar" si ya marcó al menos uno (menos ruido visual)
    el.resetIngredientsBtn.hidden = validIng === 0;
    el.resetStepsBtn.hidden = validSteps === 0;
  }

  /* ==================== MODO COCINA & WAKE LOCK API ==================== */
  async function requestWakeLock() {
    if (!('wakeLock' in navigator)) {
      return { supported: false, acquired: false };
    }
    try {
      state.wakeLock = await navigator.wakeLock.request('screen');
      state.wakeLock.addEventListener('release', () => {
        state.wakeLock = null;
      });
      return { supported: true, acquired: true };
    } catch (_) {
      return { supported: true, acquired: false };
    }
  }

  async function releaseWakeLock() {
    if (state.wakeLock) {
      try {
        await state.wakeLock.release();
      } catch (_) {
        // ignorar
      }
      state.wakeLock = null;
    }
  }

  async function setCookingMode(active, { silent = false } = {}) {
    state.isCookingMode = active;
    document.body.classList.toggle('cooking-mode', active);
    el.cookingModeBtn.classList.toggle('is-active', active);
    el.cookingModeBtn.setAttribute('aria-pressed', String(active));
    el.cookingModeBtnLabel.textContent = active ? 'Pantalla activa' : 'Letra grande';
    el.cookingModeBanner.hidden = !active;

    if (active) {
      const result = await requestWakeLock();
      if (result.acquired) {
        el.cookingModeStatusText.textContent = 'Letra grande activada · La pantalla no se apagará';
        if (!silent) showToast('Letra grande activada y pantalla encendida.', 'ok');
      } else {
        el.cookingModeStatusText.textContent = 'Letra grande activada para cocinar';
        if (!silent) showToast('Letra grande activada.');
      }
    } else {
      await releaseWakeLock();
      if (!silent) showToast('Volviste al tamaño normal.');
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.isCookingMode && !state.wakeLock) {
      requestWakeLock();
    }
  });

  /* ==================== LISTA DE COMPRAS & WHATSAPP ==================== */
  function buildShoppingListText(recipe, mode) {
    const saved = getChecklistState(recipe.id);
    const checkedSet = new Set(saved.ingredients);

    const items =
      mode === 'missing'
        ? recipe.ingredientes.filter((_, idx) => !checkedSet.has(idx))
        : recipe.ingredientes;

    const header =
      mode === 'missing'
        ? `🛒 Ingredientes que faltan — ${recipe.nombre}`
        : `🛒 Ingredientes — ${recipe.nombre}`;

    if (items.length === 0) {
      return `${header}\n\n¡Ya tienes marcados todos los ingredientes!`;
    }

    const lines = items.map((item) => `• ${item}`).join('\n');
    return `${header}\n\n${lines}`;
  }

  function updateShoppingModalContent() {
    const recipe = getRecipeById(state.currentRecipeId);
    if (!recipe) return;

    const isMissing = state.shoppingMode === 'missing';
    el.shoppingModeMissing.classList.toggle('is-active', isMissing);
    el.shoppingModeMissing.setAttribute('aria-selected', String(isMissing));
    el.shoppingModeAll.classList.toggle('is-active', !isMissing);
    el.shoppingModeAll.setAttribute('aria-selected', String(!isMissing));

    const saved = getChecklistState(recipe.id);
    const checkedSet = new Set(saved.ingredients);
    const missingCount = recipe.ingredientes.filter((_, i) => !checkedSet.has(i)).length;

    if (isMissing && missingCount === 0 && recipe.ingredientes.length > 0) {
      el.shoppingHelperNote.textContent =
        'Ya marcaste todos los ingredientes. Toca "Todos" si quieres mandar la lista completa.';
      el.shoppingHelperNote.hidden = false;
    } else if (isMissing && checkedSet.size > 0) {
      el.shoppingHelperNote.textContent = `Incluye solo los ${missingCount} ingredientes sin marcar.`;
      el.shoppingHelperNote.hidden = false;
    } else {
      el.shoppingHelperNote.hidden = true;
    }

    el.shoppingListText.value = buildShoppingListText(recipe, state.shoppingMode);
  }

  function openShoppingModal() {
    const recipe = getRecipeById(state.currentRecipeId);
    if (!recipe) return;

    el.shoppingModalSubtitle.textContent = recipe.nombre;
    state.shoppingMode = 'missing';
    el.shareShoppingBtn.hidden = !navigator.share;
    updateShoppingModalContent();
    openModal(el.shoppingModal);
  }

  async function copyShoppingList() {
    const text = el.shoppingListText.value;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        el.shoppingListText.select();
        document.execCommand('copy');
      }
      showToast('Lista copiada.', 'ok');
    } catch (_) {
      showToast('No se pudo copiar automáticamente.', 'error');
    }
  }

  async function shareShoppingList() {
    const recipe = getRecipeById(state.currentRecipeId);
    const text = el.shoppingListText.value;
    if (navigator.share) {
      try {
        await navigator.share({
          title: recipe ? `Lista de compras: ${recipe.nombre}` : 'Lista de compras',
          text
        });
      } catch (err) {
        if (err && err.name !== 'AbortError') {
          showToast('No se pudo compartir.', 'error');
        }
      }
    } else {
      openWhatsAppWithText(text);
    }
  }

  function openWhatsAppWithText(text) {
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  /* ==================== RESPALDO JSON & IMPRESIÓN PDF ==================== */
  function exportRecipesAsJson() {
    if (!state.recipes.length) {
      showToast('No hay recetas cargadas para respaldar.');
      return;
    }

    const payload = {
      app: 'Recetario de Mamá',
      exportado_en: new Date().toISOString(),
      fuente: state.isDemoMode ? 'recetas_ejemplo' : 'google_sheets',
      total_recetas: state.recipes.length,
      recetas: state.recipes
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8'
    });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const link = document.createElement('a');
    link.href = url;
    link.download = `recetario-de-mama-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Copia de respaldo descargada.', 'ok');
  }

  function printCurrentRecipe() {
    const recipe = getRecipeById(state.currentRecipeId);
    if (!recipe) return;
    window.print();
  }

  /* ==================== ANOTAR CAMBIO POR VOZ O TEXTO (IA EN 2 PASOS) ==================== */
  const SpeechRecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;

  function stopVoiceDictation() {
    if (state.speechRecognition && state.isRecording) {
      try {
        state.speechRecognition.stop();
      } catch (_) {
        // ignorar
      }
    }
    state.isRecording = false;
    el.voiceDictateBtn.classList.remove('is-recording');
    el.voiceDictateBtn.setAttribute('aria-pressed', 'false');
    el.voiceDictateLabel.textContent = 'Tocar para hablar';
  }

  function toggleVoiceDictation() {
    if (!SpeechRecognitionCtor) {
      el.voiceStatusText.textContent =
        'Este navegador no tiene dictado por voz. Escribe tu cambio en el cuadro de abajo.';
      return;
    }

    if (state.isRecording) {
      stopVoiceDictation();
      el.voiceStatusText.textContent = 'Listo. Puedes revisar o corregir el texto antes de continuar.';
      return;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = 'es-MX';
    recognition.continuous = true;
    recognition.interimResults = true;

    let baseText = el.aiDictationInput.value.trim();

    recognition.onstart = () => {
      state.isRecording = true;
      el.voiceDictateBtn.classList.add('is-recording');
      el.voiceDictateBtn.setAttribute('aria-pressed', 'true');
      el.voiceDictateLabel.textContent = 'Terminar de hablar';
      el.voiceStatusText.textContent = 'Te estoy escuchando... habla con tranquilidad.';
    };

    recognition.onresult = (event) => {
      let finalChunk = '';
      let interimChunk = '';

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalChunk += `${transcript.trim()} `;
        } else {
          interimChunk += transcript;
        }
      }

      if (finalChunk.trim()) {
        baseText = baseText ? `${baseText} ${finalChunk.trim()}` : finalChunk.trim();
        el.aiDictationInput.value = baseText;
      }

      if (interimChunk.trim()) {
        el.voiceStatusText.textContent = `Escuchando: "${interimChunk.trim()}"`;
      } else if (state.isRecording) {
        el.voiceStatusText.textContent = 'Te estoy escuchando... toca el botón al terminar.';
      }
    };

    recognition.onerror = (event) => {
      stopVoiceDictation();
      const errorMap = {
        'not-allowed': 'No hay permiso para usar el micrófono. Puedes escribir tu nota abajo.',
        'no-speech': 'No se escuchó voz. Intenta hablar un poco más cerca del celular.',
        network: 'El dictado por voz necesita conexión a internet.'
      };
      el.voiceStatusText.textContent =
        errorMap[event.error] || 'No se pudo continuar escuchando. Puedes escribir abajo.';
    };

    recognition.onend = () => {
      stopVoiceDictation();
    };

    state.speechRecognition = recognition;
    try {
      recognition.start();
    } catch (_) {
      stopVoiceDictation();
      el.voiceStatusText.textContent = 'No se pudo activar el micrófono.';
    }
  }

  function openAiEditModal() {
    const recipe = getRecipeById(state.currentRecipeId);
    if (!recipe) return;

    stopVoiceDictation();
    state.aiProposal = null;
    el.aiModalSubtitle.textContent = recipe.nombre;
    el.aiDictationInput.value = '';
    el.aiInputError.hidden = true;
    el.aiReviewError.hidden = true;
    el.aiStepInput.hidden = false;
    el.aiStepReview.hidden = true;

    if (!SpeechRecognitionCtor) {
      el.voiceDictateBtn.disabled = true;
      el.voiceStatusText.textContent =
        'Este navegador no permite hablar. Puedes escribir tu cambio abajo.';
    } else {
      el.voiceDictateBtn.disabled = false;
      el.voiceStatusText.textContent =
        'Habla normal o escribe abajo lo que quieres ajustar.';
    }

    openModal(el.aiEditModal);
  }

  function renderDetectedChanges(cambios) {
    el.aiChangesList.innerHTML = '';

    let items = [];
    if (Array.isArray(cambios)) {
      items = cambios;
    } else if (cambios && typeof cambios === 'object') {
      items = Object.entries(cambios).map(([campo, detalle]) =>
        detalle && typeof detalle === 'object' ? { campo, ...detalle } : { campo, descripcion: String(detalle) }
      );
    } else if (typeof cambios === 'string' && cambios.trim()) {
      items = [cambios.trim()];
    }

    if (items.length === 0) {
      const li = document.createElement('li');
      li.className = 'change-item';
      li.textContent = 'Revisa el resumen de arriba para confirmar si estás de acuerdo.';
      el.aiChangesList.appendChild(li);
      return;
    }

    items.forEach((item) => {
      const li = document.createElement('li');
      li.className = 'change-item';

      if (typeof item === 'string') {
        li.textContent = item;
      } else if (item && typeof item === 'object') {
        const fieldName = item.campo || item.seccion || item.field || '';
        const desc = item.descripcion || item.detalle || item.cambio || item.texto || '';
        const before = item.antes ?? item.valor_anterior ?? item.before;
        const after = item.despues ?? item.valor_nuevo ?? item.after;

        let html = '';
        if (fieldName) {
          html += `<span class="change-item__field">${escapeHtml(fieldName)}</span>`;
        }
        if (desc) {
          html += `<div>${escapeHtml(desc)}</div>`;
        }
        if (before !== undefined || after !== undefined) {
          html += '<div class="change-item__diff">';
          if (before !== undefined && before !== '') {
            html += `<span class="change-item__before">Antes: ${escapeHtml(formatPreviewValue(before))}</span>`;
          }
          if (after !== undefined && after !== '') {
            html += `<span class="change-item__after">Ahora: ${escapeHtml(formatPreviewValue(after))}</span>`;
          }
          html += '</div>';
        }
        if (!html) {
          html = escapeHtml(JSON.stringify(item));
        }
        li.innerHTML = html;
      }

      el.aiChangesList.appendChild(li);
    });
  }

  function formatPreviewValue(val) {
    if (Array.isArray(val)) return val.join(' · ');
    if (val && typeof val === 'object') return JSON.stringify(val);
    return String(val ?? '');
  }

  async function handleProposeEdit() {
    const recipe = getRecipeById(state.currentRecipeId);
    if (!recipe) return;

    stopVoiceDictation();
    const textoDictado = el.aiDictationInput.value.trim();

    if (!textoDictado) {
      el.aiInputError.textContent = 'Primero dicta o escribe qué cambio quieres hacer.';
      el.aiInputError.hidden = false;
      return;
    }

    if (!navigator.onLine) {
      el.aiInputError.textContent = 'Necesitas internet para revisar y guardar este cambio.';
      el.aiInputError.hidden = false;
      return;
    }

    el.aiInputError.hidden = true;
    el.proposeEditBtn.disabled = true;
    const originalLabel = el.proposeEditBtn.textContent;
    el.proposeEditBtn.textContent = 'Revisando...';

    try {
      const response = await postToAppsScript({
        action: 'proponer_edicion',
        receta: recipe,
        texto_dictado: textoDictado
      });

      const payload = response.propuesta || response.data || response;
      const resumen =
        payload.resumen_cambio_ia ||
        response.resumen_cambio_ia ||
        payload.resumen ||
        'Aquí está la propuesta de cambio para esta receta.';
      const cambios =
        payload.cambios_detectados ??
        response.cambios_detectados ??
        payload.cambios ??
        [];
      const recetaPropuesta =
        payload.receta_propuesta ||
        payload.receta_actualizada ||
        payload.receta ||
        response.receta_propuesta ||
        response.receta_actualizada ||
        null;

      state.aiProposal = {
        recetaOriginal: recipe,
        recetaPropuesta: recetaPropuesta ? normalizeRecipe({ ...recipe, ...recetaPropuesta }) : recipe,
        textoDictado,
        resumen_cambio_ia: resumen,
        cambios_detectados: cambios,
        rawResponse: response
      };

      el.aiSummaryText.textContent = resumen;
      renderDetectedChanges(cambios);

      if (recetaPropuesta) {
        const previewLines = [];
        const propIng = recetaPropuesta.ingredientes_json ?? recetaPropuesta.ingredientes;
        const propPasos = recetaPropuesta.pasos_json ?? recetaPropuesta.pasos;
        if (recetaPropuesta.nombre) previewLines.push(`Nombre: ${recetaPropuesta.nombre}`);
        if (recetaPropuesta.rendimiento) previewLines.push(`Rendimiento: ${recetaPropuesta.rendimiento}`);
        if (recetaPropuesta.molde_utensilios) previewLines.push(`Molde y utensilios: ${recetaPropuesta.molde_utensilios}`);
        if (recetaPropuesta.temperatura) previewLines.push(`Temperatura: ${recetaPropuesta.temperatura}`);
        if (recetaPropuesta.secretos_soco) previewLines.push(`Secretos de Soco: ${formatPreviewValue(recetaPropuesta.secretos_soco)}`);
        if (recetaPropuesta.notas_clima) previewLines.push(`Notas de clima: ${formatPreviewValue(recetaPropuesta.notas_clima)}`);
        if (propIng) {
          previewLines.push(`Ingredientes:\n- ${parseListField(propIng).join('\n- ')}`);
        }
        if (propPasos) {
          previewLines.push(`Pasos:\n${parseListField(propPasos).map((p, i) => `${i + 1}. ${p}`).join('\n')}`);
        }
        el.aiPreviewContent.textContent = previewLines.join('\n\n') || JSON.stringify(recetaPropuesta, null, 2);
        el.aiPreviewDetails.hidden = false;
        el.aiPreviewDetails.open = false;
      } else {
        el.aiPreviewDetails.hidden = true;
      }

      el.aiReviewError.hidden = true;
      el.aiStepInput.hidden = true;
      el.aiStepReview.hidden = false;
    } catch (error) {
      el.aiInputError.textContent = `No se pudo preparar el cambio: ${error.message}`;
      el.aiInputError.hidden = false;
    } finally {
      el.proposeEditBtn.disabled = false;
      el.proposeEditBtn.textContent = originalLabel;
    }
  }

  async function handleConfirmSaveProposal() {
    if (!state.aiProposal) return;

    if (!navigator.onLine) {
      el.aiReviewError.textContent = 'Sin internet ahora. Intenta guardar cuando vuelva la conexión.';
      el.aiReviewError.hidden = false;
      return;
    }

    el.aiReviewError.hidden = true;
    el.confirmSaveBtn.disabled = true;
    el.discardProposalBtn.disabled = true;
    const originalLabel = el.confirmSaveBtn.textContent;
    el.confirmSaveBtn.textContent = 'Guardando...';

    try {
      const {
        recetaOriginal,
        recetaPropuesta,
        textoDictado,
        resumen_cambio_ia,
        cambios_detectados
      } = state.aiProposal;

      const recetaParaGuardar = {
        ...recetaPropuesta,
        ingredientes_json: JSON.stringify(recetaPropuesta.ingredientes || []),
        pasos_json: JSON.stringify(recetaPropuesta.pasos || []),
        activo: recetaPropuesta.activo !== undefined ? recetaPropuesta.activo : true
      };

      const saveResponse = await postToAppsScript({
        action: 'guardar_receta',
        id_receta: recetaOriginal.id,
        receta: recetaParaGuardar,
        receta_original: recetaOriginal,
        texto_dictado: textoDictado,
        texto_original_dictado: textoDictado,
        resumen_cambio_ia,
        cambios_detectados
      });

      const returnedRecipe =
        saveResponse.receta || saveResponse.data?.receta || recetaPropuesta;
      const updatedNormalized = normalizeRecipe({ ...recetaOriginal, ...returnedRecipe });

      const idx = state.recipes.findIndex((r) => r.id === recetaOriginal.id);
      if (idx !== -1) {
        state.recipes[idx] = updatedNormalized;
      } else {
        state.recipes.unshift(updatedNormalized);
      }

      if (!state.isDemoMode) {
        saveCachedRecipes(state.recipes);
      }

      state.currentRecipeId = updatedNormalized.id;
      renderRecipeDetail(updatedNormalized);
      closeModal(el.aiEditModal);
      state.aiProposal = null;
      showToast('¡Listo! Cambio guardado en tu recetario.', 'ok');
    } catch (error) {
      el.aiReviewError.textContent = `No se pudo guardar: ${error.message}`;
      el.aiReviewError.hidden = false;
    } finally {
      el.confirmSaveBtn.disabled = false;
      el.discardProposalBtn.disabled = false;
      el.confirmSaveBtn.textContent = originalLabel;
    }
  }

  async function handleDiscardProposal() {
    const proposal = state.aiProposal;
    if (!proposal) {
      closeModal(el.aiEditModal);
      return;
    }

    el.discardProposalBtn.disabled = true;
    el.confirmSaveBtn.disabled = true;
    const originalLabel = el.discardProposalBtn.textContent;
    el.discardProposalBtn.textContent = 'Descartando...';

    try {
      if (navigator.onLine) {
        await postToAppsScript({
          action: 'registrar_nota_descartada',
          id_receta: proposal.recetaOriginal.id,
          receta_id: proposal.recetaOriginal.id,
          receta_nombre: proposal.recetaOriginal.nombre,
          receta: proposal.recetaOriginal,
          texto_dictado: proposal.textoDictado,
          texto_original_dictado: proposal.textoDictado,
          resumen_cambio_ia: proposal.resumen_cambio_ia,
          cambios_detectados: proposal.cambios_detectados
        });
      }
      showToast('No se guardó ningún cambio en la receta.');
    } catch (_) {
      showToast('Cambio descartado.');
    } finally {
      el.discardProposalBtn.disabled = false;
      el.confirmSaveBtn.disabled = false;
      el.discardProposalBtn.textContent = originalLabel;
      state.aiProposal = null;
      closeModal(el.aiEditModal);
    }
  }

  /* ==================== MODALES ==================== */
  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (modalEl === el.aiEditModal) {
      stopVoiceDictation();
    }
    modalEl.hidden = true;
    const anyOpen =
      !el.optionsModal.hidden || !el.shoppingModal.hidden || !el.aiEditModal.hidden;
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  /* ==================== SERVICE WORKER & INSTALACIÓN PWA ==================== */
  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    window.addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });

        if (reg.waiting) {
          state.waitingWorker = reg.waiting;
          el.swUpdateBanner.hidden = false;
        }

        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              state.waitingWorker = newWorker;
              el.swUpdateBanner.hidden = false;
            }
          });
        });
      } catch (_) {
        // Silencioso en file://
      }
    });

    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
  }

  function setupInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      state.deferredInstallPrompt = event;
      el.installPwaBanner.hidden = false;
    });

    el.installPwaBtn.addEventListener('click', async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      const choice = await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      el.installPwaBanner.hidden = true;
      if (choice && choice.outcome === 'accepted') {
        showToast('¡Recetario instalado en tu celular!', 'ok');
      }
    });

    window.addEventListener('appinstalled', () => {
      el.installPwaBanner.hidden = true;
      state.deferredInstallPrompt = null;
    });
  }

  /* ==================== EVENTOS & ARRANQUE ==================== */
  function bindEvents() {
    // Búsqueda
    el.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      el.clearSearchBtn.hidden = !state.searchQuery;
      renderCatalog();
    });

    el.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      el.searchInput.value = '';
      el.clearSearchBtn.hidden = true;
      el.searchInput.focus();
      renderCatalog();
    });

    el.resetFiltersBtn.addEventListener('click', () => {
      resetFilters();
      renderCatalog();
    });

    // Menú discreto Opciones
    el.openOptionsBtn.addEventListener('click', () => {
      updateFriendlyStatus();
      openModal(el.optionsModal);
    });

    el.importDrivePhotosBtn.addEventListener('click', async () => {
      if (!navigator.onLine) {
        showToast('Necesitas internet para leer las fotos nuevas de Drive.', 'error');
        return;
      }

      const labelSpan = el.importDrivePhotosBtn.querySelector('span');
      const originalText = labelSpan.textContent;
      el.importDrivePhotosBtn.disabled = true;
      labelSpan.textContent = 'Leyendo fotos de Drive...';

      try {
        const result = await postToAppsScript({ action: 'procesar_fotos_drive' });
        const added = Array.isArray(result.procesadas) ? result.procesadas : [];
        const errs = Array.isArray(result.errores) ? result.errores : [];

        if (added.length > 0 && errs.length > 0) {
          showToast(
            `Se agregaron ${added.length}, pero ${errs.length} foto(s) fallaron (${errs[0].archivo || 'revisar'}). Toca el botón otra vez para reintentar.`,
            'error',
            6000
          );
          await syncRecipes({ exitDemo: true });
        } else if (added.length > 0) {
          showToast(
            added.length === 1
              ? `¡Se agregó "${added[0]}" al recetario!`
              : `¡Se agregaron ${added.length} recetas nuevas!`,
            'ok',
            4200
          );
          await syncRecipes({ exitDemo: true });
        } else if (errs.length > 0) {
          showToast(
            `No se pudo leer ${errs[0].archivo || 'una foto'}: ${errs[0].error || 'error'}`,
            'error',
            5500
          );
        } else if (typeof result.omitidas === 'number' && result.omitidas > 0) {
          showToast(`Todo al día: las ${result.omitidas} fotos de Drive ya están cargadas.`, 'ok', 4000);
        } else {
          showToast('No había fotos nuevas por agregar.');
        }
        closeModal(el.optionsModal);
      } catch (err) {
        showToast(`No se pudo procesar Drive: ${err.message}`, 'error', 4200);
      } finally {
        el.importDrivePhotosBtn.disabled = false;
        labelSpan.textContent = originalText;
      }
    });

    el.refreshBtn.addEventListener('click', async () => {
      await syncRecipes({ manual: true, exitDemo: state.isDemoMode });
      closeModal(el.optionsModal);
    });

    el.exportJsonBtn.addEventListener('click', () => {
      exportRecipesAsJson();
      closeModal(el.optionsModal);
    });

    el.optionsDemoBtn.addEventListener('click', () => {
      closeModal(el.optionsModal);
      if (state.isDemoMode) {
        syncRecipes({ manual: true, exitDemo: true });
      } else {
        enableDemoData();
      }
    });

    el.demoRetrySyncBtn.addEventListener('click', () => syncRecipes({ manual: true, exitDemo: true }));
    el.demoExitBtn.addEventListener('click', exitDemoData);

    el.swReloadBtn.addEventListener('click', () => {
      if (state.waitingWorker) {
        state.waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      } else {
        window.location.reload();
      }
    });

    // Navegación vista de receta
    el.backToCatalogBtn.addEventListener('click', () => closeRecipe());
    el.cookingModeBtn.addEventListener('click', () => setCookingMode(!state.isCookingMode));
    el.exitCookingModeBtn.addEventListener('click', () => setCookingMode(false));

    el.toggleFavoriteBtn.addEventListener('click', () => {
      if (!state.currentRecipeId) return;
      toggleFavorite(state.currentRecipeId);
      updateFavoriteButton(state.currentRecipeId);
    });

    el.openShoppingBtn.addEventListener('click', openShoppingModal);
    el.printRecipeBtn.addEventListener('click', printCurrentRecipe);
    el.openAiEditBtn.addEventListener('click', openAiEditModal);

    // Reinicio de checklists
    el.resetIngredientsBtn.addEventListener('click', () => {
      const recipe = getRecipeById(state.currentRecipeId);
      if (!recipe) return;
      const current = getChecklistState(recipe.id);
      current.ingredients = [];
      saveChecklistState(recipe.id, current);
      renderChecklists(recipe);
      showToast('Ingredientes desmarcados.');
    });

    el.resetStepsBtn.addEventListener('click', () => {
      const recipe = getRecipeById(state.currentRecipeId);
      if (!recipe) return;
      const current = getChecklistState(recipe.id);
      current.steps = [];
      saveChecklistState(recipe.id, current);
      renderChecklists(recipe);
      showToast('Pasos desmarcados.');
    });

    // Modal lista de compras
    el.shoppingModeMissing.addEventListener('click', () => {
      state.shoppingMode = 'missing';
      updateShoppingModalContent();
    });

    el.shoppingModeAll.addEventListener('click', () => {
      state.shoppingMode = 'all';
      updateShoppingModalContent();
    });

    el.copyShoppingBtn.addEventListener('click', copyShoppingList);
    el.shareShoppingBtn.addEventListener('click', shareShoppingList);
    el.whatsappShoppingBtn.addEventListener('click', () => {
      openWhatsAppWithText(el.shoppingListText.value);
    });

    // Modal anotar cambio
    el.voiceDictateBtn.addEventListener('click', toggleVoiceDictation);
    el.clearDictationBtn.addEventListener('click', () => {
      stopVoiceDictation();
      el.aiDictationInput.value = '';
      el.aiInputError.hidden = true;
      el.aiDictationInput.focus();
    });
    el.proposeEditBtn.addEventListener('click', handleProposeEdit);
    el.backToDictationBtn.addEventListener('click', () => {
      el.aiStepReview.hidden = true;
      el.aiStepInput.hidden = false;
      el.aiReviewError.hidden = true;
    });
    el.confirmSaveBtn.addEventListener('click', handleConfirmSaveProposal);
    el.discardProposalBtn.addEventListener('click', handleDiscardProposal);

    // Cierre de modales
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.closeModal);
        if (target) closeModal(target);
      });
    });

    [el.optionsModal, el.shoppingModal, el.aiEditModal].forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!el.aiEditModal.hidden) closeModal(el.aiEditModal);
        else if (!el.shoppingModal.hidden) closeModal(el.shoppingModal);
        else if (!el.optionsModal.hidden) closeModal(el.optionsModal);
      }
    });

    // Conectividad
    window.addEventListener('online', () => {
      state.isOffline = false;
      updateFriendlyStatus();
      syncRecipes();
    });

    window.addEventListener('offline', () => {
      state.isOffline = true;
      updateFriendlyStatus();
      showToast('Sin internet. Puedes seguir leyendo tus recetas guardadas.');
    });

    window.addEventListener('popstate', () => {
      syncRouteFromHash();
    });
  }

  function syncRouteFromHash() {
    const match = window.location.hash.match(/^#receta\/(.+)$/);
    if (match) {
      const id = decodeURIComponent(match[1]);
      if (getRecipeById(id)) {
        openRecipe(id, { updateHash: false });
        return;
      }
    }
    if (state.currentRecipeId) {
      closeRecipe({ updateHash: false });
    }
  }

  function init() {
    state.favorites = readFavorites();
    bindEvents();
    registerServiceWorker();
    setupInstallPrompt();

    const cached = readCachedRecipes();
    const demoFlag = localStorage.getItem(CONFIG.STORAGE_KEYS.DEMO_MODE) === '1';

    if (cached.recipes.length > 0) {
      state.recipes = cached.recipes;
      state.cacheUpdatedAt = cached.updatedAt;
      state.isLoading = false;
      updateFriendlyStatus();
      renderCatalog();
      syncRouteFromHash();
    } else if (demoFlag) {
      state.isDemoMode = true;
      state.recipes = DEMO_RECIPES.map((r, i) => normalizeRecipe(r, i));
      state.isLoading = false;
      updateFriendlyStatus();
      renderCatalog();
      syncRouteFromHash();
    } else {
      renderCatalog();
    }

    syncRecipes();
  }

  init();
})();
