/**
 * Configuración del Recetario Digital Familiar de Postres
 * Proyecto independiente alojado en GitHub Pages.
 */

const API_URL = 'https://script.google.com/macros/s/AKfycbxlZBn_YQL9d5jOm_Bl6fThtsGBttKKJAr6JryIKiu5_i9WB1oHaf6InQpqlknV-ek/exec';

// Opcional: agrega aquí un token compartido si decides activar validación en Apps Script.
const APP_TOKEN = '';

window.APP_CONFIG = Object.freeze({
  API_URL,
  APP_TOKEN,
  APP_NAME: 'Recetario de Mamá',
  APP_SUBTITLE: 'Recetas de casa',
  STORAGE_KEYS: {
    RECIPES_CACHE: 'recetario_familiar_recetas_v1',
    CACHE_META: 'recetario_familiar_meta_v1',
    CHECKLIST_PREFIX: 'recetario_familiar_checks_v1_',
    FAVORITES: 'recetario_familiar_favoritas_v1',
    DEMO_MODE: 'recetario_familiar_demo_mode_v1'
  }
});
