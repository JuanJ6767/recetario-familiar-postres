/**
 * Recetario Familiar de Postres — Lógica principal de la PWA
 * Sin dependencias externas, 100% compatible con GitHub Pages y Google Apps Script.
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

  /* ==================== DATOS DE PRUEBA LOCALES ==================== */
  const DEMO_RECIPES = [
    {
      id: 'pastel-tres-leches-abuela',
      nombre: 'Pastel de Tres Leches de la Abuela',
      categoria: 'Pasteles',
      tecnica: 'Horneado',
      porciones: '12 porciones',
      tiempo: '1 h 15 min',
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
        'Precalienta el horno a 180 °C y engrasa ligeramente solo el fondo de un molde rectangular de 22 × 32 cm (sin enharinar las paredes para que la esponja suba pareja).',
        'Bate las claras a velocidad media-alta hasta formar picos suaves; añade la mitad del azúcar en forma de lluvia y sigue batiendo hasta lograr un merengue brillante.',
        'En otro tazón, bate las yemas con el azúcar restante y la vainilla durante 4 minutos hasta que espesen y aclaren.',
        'Incorpora las yemas al merengue con movimientos envolventes suaves usando espátula de silicón.',
        'Agrega la harina cernida con el polvo para hornear en tres tandas, doblando suavemente para no bajar el aire.',
        'Vierte en el molde y hornea de 25 a 30 minutos hasta que al insertar un palillo salga limpio. Deja entibiar 15 minutos.',
        'Licúa la leche evaporada, la leche condensada y la media crema. Pica el bizcocho tibio con un tenedor y baña poco a poco en dos rondas.',
        'Refrigera al menos 4 horas (mejor toda la noche) antes de decorar con crema batida y canela.'
      ],
      secretos_soco: 'Baña el pan cuando todavía esté tibio y la mezcla de leches a temperatura ambiente; así la miga absorbe parejo hasta las esquinas sin escurrir.',
      notas_clima: 'En días muy húmedos o de lluvia, agrega 1 cucharada extra de harina cernida y verifica 3 minutos antes de abrir el horno para evitar que se hunda del centro.',
      foto_original_url: 'https://drive.google.com/',
      activa: true
    },
    {
      id: 'chocoflan-bano-maria',
      nombre: 'Chocoflan Imposible en Baño María',
      categoria: 'Flanes y Gelatinas',
      tecnica: 'Baño María',
      porciones: '10 porciones',
      tiempo: '1 h 30 min',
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
        'Derrite los 3/4 de taza de azúcar a fuego bajo en una sartén hasta obtener un caramelo ámbar claro y cubre el fondo de una rosca o molde hondo.',
        'Licúa la leche condensada, leche evaporada, queso crema, 5 huevos y vainilla durante 45 segundos sin generar demasiada espuma.',
        'Mezcla aparte los ingredientes secos del pastel de chocolate y une con el aceite, los 2 huevos y la leche tibia hasta integrar sin grumos.',
        'Vierte primero la mezcla de chocolate sobre el caramelo frío y después vierte el flan suavemente sobre el dorso de una cuchara para no mezclar capas.',
        'Cubre bien con papel aluminio, coloca dentro de una charola con agua caliente hasta la mitad del molde y hornea a 180 °C por 60 minutos.',
        'Deja enfriar por completo a temperatura ambiente y refrigera mínimo 6 horas antes de desmoldar.'
      ],
      secretos_soco: 'Nunca desmoldes en caliente: pasa la base del molde 15 segundos sobre agua tibia justo antes de voltearlo para que el caramelo caiga brillante.',
      notas_clima: 'En ciudades con altura superior a 2,000 m s. n. m., reduce el bicarbonato a 3/4 de cucharadita y hornea 5 minutos adicionales.',
      foto_original_url: '',
      activa: true
    },
    {
      id: 'pay-limon-clasico',
      nombre: 'Pay de Limón Clásico',
      categoria: 'Pays y Tartas',
      tecnica: 'Sin Horno',
      porciones: '8 porciones',
      tiempo: '25 min + refrigeración',
      temperatura: 'Refrigeración',
      descripcion: 'Cremoso, fresco y con el equilibrio exacto de acidez sobre costra crujiente de galleta María.',
      ingredientes: [
        '2 paquetes (340 g) de galletas María molidas finamente',
        '135 g de mantequilla sin sal derretida',
        '1 lata (387 g) de leche condensada',
        '1 lata (360 g) de leche evaporada bien fría',
        '1/2 taza (120 ml) de jugo de limón verde recién exprimido y colado',
        'Ralladura fina de 2 limones verdes'
      ],
      pasos: [
        'Mezcla la galleta molida con la mantequilla derretida hasta lograr textura de arena húmeda.',
        'Presiona firmemente sobre el fondo y paredes de un molde para pay de 23 cm; refrigera 15 minutos.',
        'Licúa la leche condensada con la leche evaporada fría durante 1 minuto.',
        'Con la licuadora en velocidad baja, vierte el jugo de limón en hilo fino hasta que la mezcla espese de inmediato.',
        'Vierte sobre la base de galleta, alisa la superficie y espolvorea la ralladura de limón.',
        'Refrigera al menos 4 horas hasta que corte firme y limpio.'
      ],
      secretos_soco: 'Usa limón recién exprimido y nunca licúes la ralladura porque puede amargar; colócala siempre al final por encima.',
      notas_clima: 'En época de calor intenso, mete las latas de leche al congelador 20 minutos antes de licuar para que cuaje más firme.',
      foto_original_url: '',
      activa: true
    },
    {
      id: 'galletas-mantequilla-nuez',
      nombre: 'Galletas de Mantequilla y Nuez',
      categoria: 'Galletas',
      tecnica: 'Horneado',
      porciones: '28 galletas',
      tiempo: '45 min',
      temperatura: '175 °C',
      descripcion: 'Polvorosas, suaves al morder y cubiertas con un toque ligero de azúcar glass.',
      ingredientes: [
        '225 g de mantequilla sin sal suavizada',
        '1/2 taza de azúcar glass (+ extra para revolcar)',
        '1 cucharadita de extracto de vainilla',
        '2 tazas (260 g) de harina de trigo',
        '1 taza (110 g) de nuez pecana picada finamente',
        '1 pizca de sal fina'
      ],
      pasos: [
        'Acrema la mantequilla con el azúcar glass y la vainilla hasta que quede pálida y cremosa.',
        'Agrega la harina cernida con la sal y mezcla solo hasta unir sin trabajar de más la masa.',
        'Incorpora la nuez picada y refrigera la masa 20 minutos para formar bolitas con facilidad.',
        'Forma bolitas de unos 20 g y acomódalas en una charola con papel encerado dejando 3 cm entre cada una.',
        'Hornea a 175 °C durante 14 a 16 minutos: deben verse mate por arriba y apenas doradas en la base.',
        'Espera 5 minutos a que entibien y pásalas por azúcar glass; repite una segunda capa ya frías.'
      ],
      secretos_soco: 'Tuesta ligeramente la nuez 5 minutos en sartén seca y déjala enfriar antes de picarla: el aroma se multiplica.',
      notas_clima: 'Si la cocina está calurosa y la mantequilla se ablanda de más, refrigera las charolas ya formadas 10 minutos antes de meterlas al horno para que no se extiendan.',
      foto_original_url: '',
      activa: true
    },
    {
      id: 'arroz-con-leche-canela',
      nombre: 'Arroz con Leche Cremoso de Canela',
      categoria: 'Postres de Estufa',
      tecnica: 'Estufa',
      porciones: '8 porciones',
      tiempo: '50 min',
      temperatura: 'Fuego bajo',
      descripcion: 'Postre reconfortante de cocción lenta con raja de canela, cáscara de naranja y textura aterciopelada.',
      ingredientes: [
        '1 taza de arroz grano largo o Morelos remojado 20 minutos y escurrido',
        '3 tazas de agua',
        '2 rajas de canela mexicana',
        '1 tira de cáscara de naranja (sin la parte blanca)',
        '3 tazas de leche entera',
        '1 lata de leche evaporada',
        '1/2 a 3/4 lata de leche condensada (al gusto)',
        '1/3 taza de pasitas (opcional)'
      ],
      pasos: [
        'Hierve el agua con las rajas de canela y la cáscara de naranja por 5 minutos para infusionar.',
        'Añade el arroz escurrido y cocina tapado a fuego medio-bajo unos 15 minutos hasta que casi se consuma el agua y el grano esté tierno.',
        'Retira la cáscara de naranja, vierte la leche entera y la leche evaporada, y cocina destapado a fuego bajo moviendo cada 3 minutos.',
        'Cuando comience a espesar (unos 20 minutos), agrega la leche condensada y las pasitas.',
        'Apaga el fuego cuando todavía se vea ligeramente caldoso, ya que espesa bastante al enfriar.'
      ],
      secretos_soco: 'Mueve siempre con cuchara de madera raspando suavemente el fondo en forma de ocho para que el almidón suelte cremosidad sin pegarse.',
      notas_clima: 'En invierno se disfruta tibio con canela recién molida; en verano sirve bien frío con un chorrito extra de leche evaporada al momento de servir.',
      foto_original_url: '',
      activa: true
    }
  ];

  /* ==================== ESTADO GLOBAL ==================== */
  const state = {
    recipes: [],
    filteredRecipes: [],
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

    syncStatusPill: document.getElementById('sync-status-pill'),
    syncStatusText: document.getElementById('sync-status-text'),
    installPwaBtn: document.getElementById('install-pwa-btn'),
    refreshBtn: document.getElementById('refresh-btn'),
    exportJsonBtn: document.getElementById('export-json-btn'),

    demoBanner: document.getElementById('demo-banner'),
    demoRetrySyncBtn: document.getElementById('demo-retry-sync-btn'),
    demoExitBtn: document.getElementById('demo-exit-btn'),

    swUpdateBanner: document.getElementById('sw-update-banner'),
    swReloadBtn: document.getElementById('sw-reload-btn'),

    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    categoryFilters: document.getElementById('category-filters'),
    techniqueFilters: document.getElementById('technique-filters'),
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
    cookingModeBanner: document.getElementById('cooking-mode-banner'),
    cookingModeStatusText: document.getElementById('cooking-mode-status-text'),
    exitCookingModeBtn: document.getElementById('exit-cooking-mode-btn'),
    openShoppingBtn: document.getElementById('open-shopping-btn'),
    printRecipeBtn: document.getElementById('print-recipe-btn'),
    openAiEditBtn: document.getElementById('open-ai-edit-btn'),

    recipeTags: document.getElementById('recipe-tags'),
    recipeTitle: document.getElementById('recipe-title'),
    recipeDescription: document.getElementById('recipe-description'),
    recipeMetaStrip: document.getElementById('recipe-meta-strip'),
    recipePhotoSection: document.getElementById('recipe-photo-section'),
    recipePhotoLink: document.getElementById('recipe-photo-link'),

    familyNotesSection: document.getElementById('family-notes-section'),
    secretosSocoCard: document.getElementById('secretos-soco-card'),
    secretosSocoContent: document.getElementById('secretos-soco-content'),
    notasClimaCard: document.getElementById('notas-clima-card'),
    notasClimaContent: document.getElementById('notas-clima-content'),

    ingredientsProgress: document.getElementById('ingredients-progress'),
    ingredientsList: document.getElementById('ingredients-list'),
    inlineShoppingBtn: document.getElementById('inline-shopping-btn'),
    resetIngredientsBtn: document.getElementById('reset-ingredients-btn'),

    stepsProgress: document.getElementById('steps-progress'),
    stepsList: document.getElementById('steps-list'),
    resetStepsBtn: document.getElementById('reset-steps-btn'),

    bottomAiEditBtn: document.getElementById('bottom-ai-edit-btn'),
    bottomPrintBtn: document.getElementById('bottom-print-btn'),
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

  /* ==================== UTILIDADES GENERALES ==================== */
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
            return parts.join(' ').trim();
          }
          return '';
        })
        .filter(Boolean);
    }

    if (typeof raw === 'string') {
      const trimmed = raw.trim();
      if (!trimmed) return [];
      // Soporta JSON serializado dentro de una celda de Google Sheets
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

  function normalizeRecipe(raw, index = 0) {
    const nombre = String(raw.nombre || raw.titulo || raw.title || `Receta ${index + 1}`).trim();
    const id = String(raw.id || raw.receta_id || raw.id_receta || raw.recipe_id || `${slugify(nombre)}-${index + 1}`).trim();
    const rendimiento = String(raw.rendimiento || raw.porciones || '').trim();
    const tiempoPrep = String(raw.tiempo_prep || raw.tiempo_preparacion || '').trim();
    const tiempoCoccion = String(raw.tiempo_coccion || '').trim();
    const tiempoResumen = String(
      raw.tiempo ||
      [tiempoPrep && `Prep: ${tiempoPrep}`, tiempoCoccion && `Cocción: ${tiempoCoccion}`]
        .filter(Boolean)
        .join(' · ')
    ).trim();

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
      descripcion: String(raw.descripcion || raw.historia || raw.resumen || '').trim(),
      rendimiento,
      porciones: rendimiento,
      molde_utensilios: String(raw.molde_utensilios || '').trim(),
      tiempo_prep: tiempoPrep,
      tiempo_coccion: tiempoCoccion,
      tiempo: tiempoResumen,
      temperatura: String(raw.temperatura || raw.horno || '').trim(),
      dificultad: String(raw.dificultad || '').trim(),
      autor: String(raw.autor || raw.fuente || '').trim(),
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
      // Silencioso si el almacenamiento está lleno o restringido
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
      // Silencioso si no hay cuota
    }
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
      throw new Error('La respuesta del servidor no tiene formato JSON válido.');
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
   * Envío POST usando text/plain;charset=utf-8 para evitar preflight CORS con Apps Script.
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

  /* ==================== SINCRONIZACIÓN Y ESTADO DE RED ==================== */
  function updateSyncPill(mode, label) {
    el.syncStatusPill.classList.remove(
      'status-pill--online',
      'status-pill--offline',
      'status-pill--syncing'
    );
    el.syncStatusPill.classList.add(`status-pill--${mode}`);
    el.syncStatusText.textContent = label;
  }

  function updateCacheFooter() {
    if (state.isDemoMode) {
      el.cacheTimestampText.textContent = 'Mostrando recetas de prueba locales en tu dispositivo.';
      return;
    }
    if (state.cacheUpdatedAt) {
      el.cacheTimestampText.textContent = `Última sincronización: ${formatRelativeDate(state.cacheUpdatedAt)} · Disponible sin conexión.`;
    } else {
      el.cacheTimestampText.textContent = 'Lectura sin conexión lista en cuanto se carguen tus recetas.';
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
      updateSyncPill('offline', state.recipes.length ? 'Sin conexión · Caché' : 'Sin conexión');
      renderCatalog();
      if (manual) {
        showToast('Sin conexión. Mostrando recetas guardadas localmente.');
      }
      return;
    }

    el.refreshBtn.classList.add('is-spinning');
    el.refreshBtn.disabled = true;
    updateSyncPill('syncing', 'Sincronizando...');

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
        updateSyncPill('online', 'Sincronizado');
        if (manual) {
          showToast(`Se actualizaron ${remoteRecipes.length} recetas.`, 'ok');
        }
      } else {
        // Hoja vacía en Google Sheets
        saveCachedRecipes([]);
        if (!state.isDemoMode) {
          state.recipes = [];
          updateSyncPill('online', 'Hoja vacía');
        } else {
          updateSyncPill('syncing', 'Datos de prueba');
        }
        if (manual) {
          showToast('Conectado al Sheet, pero aún no hay recetas activas.');
        }
      }
    } catch (error) {
      state.isLoading = false;
      const hasLocalData = state.recipes.length > 0;
      updateSyncPill('offline', hasLocalData ? 'Caché local' : 'Sin conexión');
      if (manual) {
        showToast(
          hasLocalData
            ? 'No se pudo contactar al servidor. Se conserva la copia local.'
            : `No se pudo cargar el recetario: ${error.message}`,
          'error'
        );
      }
    } finally {
      el.refreshBtn.classList.remove('is-spinning');
      el.refreshBtn.disabled = false;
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
    updateSyncPill('syncing', 'Datos de prueba');
    resetFilters();
    renderCatalog();
    showToast('Recetas de prueba cargadas para previsualizar el diseño.', 'ok');
  }

  function exitDemoData() {
    state.isDemoMode = false;
    localStorage.removeItem(CONFIG.STORAGE_KEYS.DEMO_MODE);
    el.demoBanner.hidden = true;
    const cached = readCachedRecipes();
    state.recipes = cached.recipes;
    state.cacheUpdatedAt = cached.updatedAt;
    updateSyncPill(navigator.onLine ? 'online' : 'offline', navigator.onLine ? 'En línea' : 'Sin conexión');
    resetFilters();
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
    values.forEach((value) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-chip${value === activeValue ? ' is-active' : ''}`;
      btn.textContent = value;
      btn.setAttribute('aria-pressed', String(value === activeValue));
      btn.addEventListener('click', () => onSelect(value));
      container.appendChild(btn);
    });
  }

  function computeFilteredRecipes() {
    const q = normalizeText(state.searchQuery);

    return state.recipes.filter((recipe) => {
      if (state.selectedCategory !== 'Todas' && recipe.categoria !== state.selectedCategory) {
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
    });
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
    updateCacheFooter();

    if (state.isLoading) {
      el.recipeGrid.hidden = true;
      el.emptyState.hidden = true;
      return;
    }

    const categories = getUniqueValues('categoria');
    const techniques = getUniqueValues('tecnica');

    if (!categories.includes(state.selectedCategory)) state.selectedCategory = 'Todas';
    if (!techniques.includes(state.selectedTechnique)) state.selectedTechnique = 'Todas';

    renderFilterStrip(el.categoryFilters, categories, state.selectedCategory, (val) => {
      state.selectedCategory = val;
      renderCatalog();
    });

    renderFilterStrip(el.techniqueFilters, techniques, state.selectedTechnique, (val) => {
      state.selectedTechnique = val;
      renderCatalog();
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
      el.resultsSummary.textContent = '0 recetas disponibles';
    } else if (hasActiveFilters) {
      el.resultsSummary.textContent = `Mostrando ${shown} de ${total} ${total === 1 ? 'receta' : 'recetas'}`;
    } else {
      el.resultsSummary.textContent = `${total} ${total === 1 ? 'receta familiar' : 'recetas familiares'}`;
    }

    el.recipeGrid.innerHTML = '';

    if (total === 0) {
      el.recipeGrid.hidden = true;
      renderEmptyState('no-data');
      return;
    }

    if (shown === 0) {
      el.recipeGrid.hidden = true;
      renderEmptyState('no-matches');
      return;
    }

    el.emptyState.hidden = true;
    el.recipeGrid.hidden = false;

    const fragment = document.createDocumentFragment();

    state.filteredRecipes.forEach((recipe) => {
      const card = document.createElement('article');
      card.className = 'recipe-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Abrir receta ${recipe.nombre}`);

      const checks = getChecklistState(recipe.id);
      const checkedCount = checks.ingredients.length + checks.steps.length;
      const totalItems = recipe.ingredientes.length + recipe.pasos.length;

      const excerptText =
        recipe.descripcion ||
        (recipe.ingredientes.length
          ? `Con ${recipe.ingredientes.slice(0, 3).join(', ')}.`
          : 'Abre para ver ingredientes y preparación.');

      const metaParts = [];
      if (recipe.tiempo) metaParts.push(recipe.tiempo);
      if (recipe.porciones) metaParts.push(recipe.porciones);
      if (recipe.ingredientes.length) metaParts.push(`${recipe.ingredientes.length} ingredientes`);

      const badges = [];
      if (String(recipe.secretos_soco || '').trim()) {
        badges.push('<span class="mini-badge mini-badge--soco">Secretos de Soco</span>');
      }
      if (String(recipe.notas_clima || '').trim()) {
        badges.push('<span class="mini-badge mini-badge--clima">Clima</span>');
      }
      if (checkedCount > 0 && totalItems > 0) {
        badges.push(`<span class="mini-badge mini-badge--progress">${checkedCount}/${totalItems} en curso</span>`);
      }

      card.innerHTML = `
        <div class="recipe-card__top">
          <div class="tag-row">
            <span class="tag tag--category">${escapeHtml(recipe.categoria)}</span>
            <span class="tag tag--technique">${escapeHtml(recipe.tecnica)}</span>
          </div>
          <h2 class="recipe-card__title">${escapeHtml(recipe.nombre)}</h2>
          <p class="recipe-card__excerpt">${escapeHtml(excerptText)}</p>
          ${metaParts.length ? `<div class="recipe-card__meta">${metaParts.map(escapeHtml).join(' · ')}</div>` : ''}
        </div>
        <div class="recipe-card__footer">
          <div class="card-badges">${badges.join('')}</div>
          <span class="card-arrow">Abrir →</span>
        </div>
      `;

      const openHandler = () => openRecipe(recipe.id);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });

      fragment.appendChild(card);
    });

    el.recipeGrid.appendChild(fragment);
  }

  function renderEmptyState(reason) {
    el.emptyState.hidden = false;
    el.emptyStateActions.innerHTML = '';

    if (reason === 'no-matches') {
      el.emptyStateTitle.textContent = 'No encontramos recetas con ese filtro';
      el.emptyStateMessage.textContent = 'Prueba buscando otro ingrediente o limpia los filtros activos.';

      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'btn btn--primary';
      clearBtn.textContent = 'Limpiar filtros';
      clearBtn.addEventListener('click', () => {
        resetFilters();
        renderCatalog();
      });
      el.emptyStateActions.appendChild(clearBtn);
      return;
    }

    el.emptyStateTitle.textContent = navigator.onLine
      ? 'Tu Google Sheet aún no tiene recetas activas'
      : 'Sin conexión y sin recetas en caché';
    el.emptyStateMessage.textContent = navigator.onLine
      ? 'Cuando agregues recetas en tu hoja aparecerán aquí automáticamente. Mientras tanto, puedes cargar datos de prueba locales para previsualizar toda la app.'
      : 'Conéctate una vez para sincronizar tu recetario o carga recetas de prueba locales para explorar el diseño.';

    const demoBtn = document.createElement('button');
    demoBtn.id = 'load-demo-data-btn';
    demoBtn.type = 'button';
    demoBtn.className = 'btn btn--primary';
    demoBtn.textContent = 'Cargar datos de prueba locales';
    demoBtn.addEventListener('click', enableDemoData);

    const retryBtn = document.createElement('button');
    retryBtn.type = 'button';
    retryBtn.className = 'btn btn--soft';
    retryBtn.textContent = 'Reintentar conexión';
    retryBtn.addEventListener('click', () => syncRecipes({ manual: true }));

    el.emptyStateActions.append(demoBtn, retryBtn);
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

  function renderRecipeDetail(recipe) {
    el.recipeTitle.textContent = recipe.nombre;
    el.recipeTags.innerHTML = `
      <span class="tag tag--category">${escapeHtml(recipe.categoria)}</span>
      <span class="tag tag--technique">${escapeHtml(recipe.tecnica)}</span>
    `;

    if (recipe.descripcion) {
      el.recipeDescription.textContent = recipe.descripcion;
      el.recipeDescription.hidden = false;
    } else {
      el.recipeDescription.hidden = true;
    }

    // Metadatos
    const metaEntries = [
      ['Rendimiento', recipe.rendimiento || recipe.porciones],
      ['Preparación', recipe.tiempo_prep || (!recipe.tiempo_coccion ? recipe.tiempo : '')],
      ['Cocción', recipe.tiempo_coccion],
      ['Temperatura / Horno', recipe.temperatura],
      ['Molde y utensilios', recipe.molde_utensilios],
      ['Dificultad', recipe.dificultad],
      ['Autor / Fuente', recipe.autor]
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

    // Foto original
    if (recipe.foto_original_url && /^https?:\/\//i.test(recipe.foto_original_url)) {
      el.recipePhotoLink.href = recipe.foto_original_url;
      el.recipePhotoSection.hidden = false;
    } else {
      el.recipePhotoSection.hidden = true;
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

    // Checklists persistentes
    renderChecklists(recipe);

    // Pie de impresión
    const today = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long' }).format(new Date());
    el.printFooterMeta.textContent = `Recetario Familiar de Postres · Impreso el ${today}`;
  }

  function renderChecklists(recipe) {
    const saved = getChecklistState(recipe.id);
    const checkedIngredients = new Set(saved.ingredients);
    const checkedSteps = new Set(saved.steps);

    // Ingredientes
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

    // Pasos
    el.stepsList.innerHTML = '';
    if (recipe.pasos.length === 0) {
      el.stepsList.innerHTML = '<li class="step-item"><div style="padding:14px">Sin pasos registrados.</div></li>';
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

    el.ingredientsProgress.textContent = `${validIng} / ${recipe.ingredientes.length} marcados`;
    el.stepsProgress.textContent = `${validSteps} / ${recipe.pasos.length} completados`;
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
        // ignorar si ya fue liberado
      }
      state.wakeLock = null;
    }
  }

  async function setCookingMode(active, { silent = false } = {}) {
    state.isCookingMode = active;
    document.body.classList.toggle('cooking-mode', active);
    el.cookingModeBtn.classList.toggle('is-active', active);
    el.cookingModeBtn.setAttribute('aria-pressed', String(active));
    el.cookingModeBanner.hidden = !active;

    if (active) {
      const result = await requestWakeLock();
      if (result.acquired) {
        el.cookingModeStatusText.textContent = 'Modo Cocina activo · Pantalla encendida y tipografía ampliada';
        if (!silent) showToast('Modo Cocina activado: pantalla encendida.', 'ok');
      } else if (!result.supported) {
        el.cookingModeStatusText.textContent = 'Modo Cocina activo · Tipografía ampliada (este navegador no soporta Wake Lock)';
        if (!silent) showToast('Modo Cocina activado con tipografía grande.');
      } else {
        el.cookingModeStatusText.textContent = 'Modo Cocina activo · Tipografía ampliada (bloqueo de pantalla no disponible)';
      }
    } else {
      await releaseWakeLock();
      if (!silent) showToast('Modo Cocina desactivado.');
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && state.isCookingMode && !state.wakeLock) {
      requestWakeLock();
    }
  });

  /* ==================== LISTA DE COMPRAS & COMPARTIR ==================== */
  function buildShoppingListText(recipe, mode) {
    const saved = getChecklistState(recipe.id);
    const checkedSet = new Set(saved.ingredients);

    const items =
      mode === 'missing'
        ? recipe.ingredientes.filter((_, idx) => !checkedSet.has(idx))
        : recipe.ingredientes;

    const header =
      mode === 'missing'
        ? `🛒 Lista de compras (faltantes) — ${recipe.nombre}`
        : `🛒 Lista de ingredientes — ${recipe.nombre}`;

    if (items.length === 0) {
      return `${header}\n\n¡Ya tienes marcados todos los ingredientes de esta receta!`;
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
        'Todos los ingredientes están marcados. Cambia a "Todos los ingredientes" si deseas compartir la lista completa.';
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
      showToast('Lista de compras copiada.', 'ok');
    } catch (_) {
      showToast('No se pudo copiar automáticamente. Selecciona el texto manualmente.', 'error');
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
          showToast('No se pudo abrir el menú de compartir.', 'error');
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
      showToast('No hay recetas cargadas para exportar.');
      return;
    }

    const payload = {
      app: 'Recetario Familiar de Postres',
      exportado_en: new Date().toISOString(),
      fuente: state.isDemoMode ? 'datos_prueba_locales' : 'google_sheets',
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
    link.download = `recetario-familiar-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Respaldo JSON descargado.', 'ok');
  }

  function printCurrentRecipe() {
    const recipe = getRecipeById(state.currentRecipeId);
    if (!recipe) return;
    window.print();
  }

  /* ==================== EDICIÓN POR VOZ / TEXTO CON IA ==================== */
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
    el.voiceDictateLabel.textContent = 'Dictar por voz';
  }

  function toggleVoiceDictation() {
    if (!SpeechRecognitionCtor) {
      el.voiceStatusText.textContent =
        'Tu navegador no soporta dictado por voz (Web Speech API). Puedes escribir el cambio directamente abajo.';
      return;
    }

    if (state.isRecording) {
      stopVoiceDictation();
      el.voiceStatusText.textContent = 'Dictado detenido. Puedes editar el texto antes de analizar.';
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
      el.voiceDictateLabel.textContent = 'Detener dictado';
      el.voiceStatusText.textContent = 'Escuchando en español... habla con naturalidad.';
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
        el.voiceStatusText.textContent = 'Escuchando en español... toca para detener.';
      }
    };

    recognition.onerror = (event) => {
      stopVoiceDictation();
      const errorMap = {
        'not-allowed': 'Permiso de micrófono denegado. Revisa los permisos del navegador o escribe tu cambio.',
        'no-speech': 'No se detectó voz. Intenta acercarte un poco al micrófono.',
        network: 'El dictado requiere conexión a internet en este navegador.'
      };
      el.voiceStatusText.textContent =
        errorMap[event.error] || 'No se pudo continuar con el dictado. Puedes escribir tu nota abajo.';
    };

    recognition.onend = () => {
      stopVoiceDictation();
    };

    state.speechRecognition = recognition;
    try {
      recognition.start();
    } catch (_) {
      stopVoiceDictation();
      el.voiceStatusText.textContent = 'No se pudo iniciar el micrófono.';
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
        'Dictado por voz no disponible en este navegador. Escribe tu instrucción en el cuadro de texto.';
    } else {
      el.voiceDictateBtn.disabled = false;
      el.voiceStatusText.textContent =
        'Presiona el micrófono para dictar en español o escribe abajo tus cambios.';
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
      li.textContent = 'No se listaron cambios individuales, revisa el resumen superior.';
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
      el.aiInputError.textContent = 'Dicta o escribe primero qué cambio quieres proponer.';
      el.aiInputError.hidden = false;
      return;
    }

    if (!navigator.onLine) {
      el.aiInputError.textContent = 'Necesitas conexión a internet para consultar la propuesta con IA.';
      el.aiInputError.hidden = false;
      return;
    }

    el.aiInputError.hidden = true;
    el.proposeEditBtn.disabled = true;
    const originalLabel = el.proposeEditBtn.textContent;
    el.proposeEditBtn.textContent = 'Analizando...';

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
        'La IA generó una propuesta de actualización para esta receta.';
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
      el.aiInputError.textContent = `No se pudo obtener la propuesta: ${error.message}`;
      el.aiInputError.hidden = false;
    } finally {
      el.proposeEditBtn.disabled = false;
      el.proposeEditBtn.textContent = originalLabel;
    }
  }

  async function handleConfirmSaveProposal() {
    if (!state.aiProposal) return;

    if (!navigator.onLine) {
      el.aiReviewError.textContent = 'Sin conexión a internet. No se puede guardar en el Sheet ahora.';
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

      // Actualizar receta en memoria y caché local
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
      showToast('Cambios confirmados y guardados en Google Sheets.', 'ok');
    } catch (error) {
      el.aiReviewError.textContent = `No se pudo guardar en el Sheet: ${error.message}`;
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
      showToast('Propuesta descartada y nota registrada.');
    } catch (_) {
      showToast('Propuesta descartada localmente.');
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
    const anyOpen = !el.shoppingModal.hidden || !el.aiEditModal.hidden;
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
        // Silencioso si se abre desde file:// en lugar de HTTP/HTTPS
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
      el.installPwaBtn.hidden = false;
    });

    el.installPwaBtn.addEventListener('click', async () => {
      if (!state.deferredInstallPrompt) return;
      state.deferredInstallPrompt.prompt();
      const choice = await state.deferredInstallPrompt.userChoice;
      state.deferredInstallPrompt = null;
      el.installPwaBtn.hidden = true;
      if (choice && choice.outcome === 'accepted') {
        showToast('¡Recetario instalado en tu dispositivo!', 'ok');
      }
    });

    window.addEventListener('appinstalled', () => {
      el.installPwaBtn.hidden = true;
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

    // Acciones cabecera catálogo
    el.refreshBtn.addEventListener('click', () => syncRecipes({ manual: true, exitDemo: state.isDemoMode }));
    el.exportJsonBtn.addEventListener('click', exportRecipesAsJson);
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

    el.openShoppingBtn.addEventListener('click', openShoppingModal);
    el.inlineShoppingBtn.addEventListener('click', openShoppingModal);
    el.printRecipeBtn.addEventListener('click', printCurrentRecipe);
    el.bottomPrintBtn.addEventListener('click', printCurrentRecipe);
    el.openAiEditBtn.addEventListener('click', openAiEditModal);
    el.bottomAiEditBtn.addEventListener('click', openAiEditModal);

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
      showToast('Pasos reiniciados.');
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

    // Modal edición con IA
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

    // Cierre de modales (botón, fondo, tecla Escape)
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.closeModal);
        if (target) closeModal(target);
      });
    });

    [el.shoppingModal, el.aiEditModal].forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!el.aiEditModal.hidden) closeModal(el.aiEditModal);
        else if (!el.shoppingModal.hidden) closeModal(el.shoppingModal);
      }
    });

    // Conectividad
    window.addEventListener('online', () => {
      state.isOffline = false;
      showToast('Conexión restablecida. Actualizando recetario...');
      syncRecipes();
    });

    window.addEventListener('offline', () => {
      state.isOffline = true;
      updateSyncPill('offline', state.recipes.length ? 'Sin conexión · Caché' : 'Sin conexión');
      showToast('Sin conexión. Puedes seguir leyendo las recetas guardadas.');
    });

    // Historial / botón Atrás del celular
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
    bindEvents();
    registerServiceWorker();
    setupInstallPrompt();

    // 1. Carga inmediata desde caché local para experiencia instantánea y offline real
    const cached = readCachedRecipes();
    const demoFlag = localStorage.getItem(CONFIG.STORAGE_KEYS.DEMO_MODE) === '1';

    if (cached.recipes.length > 0) {
      state.recipes = cached.recipes;
      state.cacheUpdatedAt = cached.updatedAt;
      state.isLoading = false;
      updateSyncPill(navigator.onLine ? 'syncing' : 'offline', navigator.onLine ? 'Actualizando...' : 'Sin conexión · Caché');
      renderCatalog();
      syncRouteFromHash();
    } else if (demoFlag) {
      state.isDemoMode = true;
      state.recipes = DEMO_RECIPES.map((r, i) => normalizeRecipe(r, i));
      state.isLoading = false;
      updateSyncPill('syncing', 'Datos de prueba');
      renderCatalog();
      syncRouteFromHash();
    } else {
      renderCatalog();
    }

    // 2. Sincronización en segundo plano con Apps Script
    syncRecipes();
  }

  init();
})();
