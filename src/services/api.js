// =============================================
// TheMealDB — https://www.themealdb.com/api.php
// =============================================

const BASE = 'https://www.themealdb.com/api/json/v1/1';

async function fetchJson(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`Erreur réseau (${res.status})`);
  return res.json();
}

/** Liste des zones (pays / régions culinaires) */
export async function listerZones() {
  const data = await fetchJson('/list.php?a=list');
  return data.meals || [];
}

/** Liste des catégories de plats */
export async function listerCategories() {
  const data = await fetchJson('/list.php?c=list');
  return data.meals || [];
}

const zoneCache = {};
const categoryCache = {};

/** Plats filtrés par zone (ex: "French", "Japanese") */
export async function listerPlatsParZone(zone) {
  if (zoneCache[zone]) {
    return zoneCache[zone];
  }
  let zoneRequete = zone;
  if (zone === 'French') zoneRequete = 'France';
  else if (zone === 'American') zoneRequete = 'United States';

  const enc = encodeURIComponent(zoneRequete);
  const data = await fetchJson(`/filter.php?a=${enc}`);
  const meals = data.meals || [];
  zoneCache[zone] = meals;
  return meals;
}

/** Plats filtrés par catégorie (ex: "Seafood") */
export async function listerPlatsParCategorie(categorie) {
  if (categoryCache[categorie]) {
    return categoryCache[categorie];
  }
  const enc = encodeURIComponent(categorie);
  const data = await fetchJson(`/filter.php?c=${enc}`);
  const meals = data.meals || [];
  categoryCache[categorie] = meals;
  return meals;
}

/** Détail complet d'un plat par id TheMealDB */
export async function obtenirPlatParId(idMeal) {
  const data = await fetchJson(`/lookup.php?i=${encodeURIComponent(idMeal)}`);
  if (!data.meals || !data.meals[0]) return null;
  return data.meals[0];
}

/** Recherche par nom (pour champ recherche) */
export async function rechercherPlats(terme) {
  const q = terme.trim();
  if (!q) return [];
  const data = await fetchJson(`/search.php?s=${encodeURIComponent(q)}`);
  return data.meals || [];
}

/** Extrait ingrédients + mesures depuis l'objet meal lookup */
export function extraireIngredients(meal) {
  const out = [];
  for (let i = 1; i <= 20; i += 1) {
    const ing = meal[`strIngredient${i}`];
    const mes = meal[`strMeasure${i}`];
    if (ing && String(ing).trim()) {
      out.push({
        ingredient: String(ing).trim(),
        mesure: mes ? String(mes).trim() : '',
      });
    }
  }
  return out;
}
