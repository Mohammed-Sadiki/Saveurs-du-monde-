// =============================================
//  SAVEURS DU MONDE — V2 — TheMealDB API (librairie commune)
//  https://www.themealdb.com/api.php
// =============================================

const API_BASE = "https://www.themealdb.com/api/json/v1/1";

// =============================================
//  UTILITAIRES API
// =============================================

async function apiFetch(endpoint) {
  try {
    const res = await fetch(`${API_BASE}${endpoint}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("Erreur API:", error);
    return null;
  }
}

// =============================================
//  RENDER PLATS
// =============================================

function renderPlatsGrid(meals, targetId) {
  const grid = document.getElementById(targetId);
  if (!grid) return;
  grid.innerHTML = meals.map((meal, i) => `
    <div class="plat-card" style="animation-delay:${i * 0.06}s"
         onclick="ouvrirModal('${meal.idMeal}')">
      <div class="plat-img-container">
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" loading="lazy" />
        <div class="plat-overlay"></div>
        <span class="plat-badge">API</span>
      </div>
      <div class="plat-info">
        <span class="plat-pays">🌍 TheMealDB</span>
        <h3>${meal.strMeal}</h3>
      </div>
      <div class="plat-footer">
        <div class="plat-tags">
          <span class="tag">ID: ${meal.idMeal}</span>
        </div>
        <div class="plat-arrow">→</div>
      </div>
    </div>
  `).join('');
}

// =============================================
//  PLAT ALÉATOIRE
// =============================================

async function chargerPlatAleatoire() {
  const data = await apiFetch("/random.php");
  if (!data || !data.meals) return;
  ouvrirModalDepuisData(data.meals[0]);
}

// =============================================
//  MODAL DÉTAIL
// =============================================

async function ouvrirModal(mealId) {
  const overlay = document.getElementById("modalOverlay");
  const content = document.getElementById("modalContent");
  if (!overlay || !content) return;

  content.innerHTML = `<div class="modal-loading"><div class="spinner"></div><p>Chargement des détails...</p></div>`;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";

  const data = await apiFetch(`/lookup.php?i=${mealId}`);

  if (!data || !data.meals) {
    content.innerHTML = `<div class="modal-loading"><p>Erreur de chargement.</p></div>`;
    return;
  }

  ouvrirModalDepuisData(data.meals[0]);
}

function ouvrirModalDepuisData(meal) {
  const overlay = document.getElementById("modalOverlay");
  const content = document.getElementById("modalContent");
  if (!overlay || !content) return;

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const mes = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push(`${mes ? mes.trim() + ' ' : ''}${ing.trim()}`);
    }
  }

  const desc = meal.strInstructions
    ? meal.strInstructions.substring(0, 600) + (meal.strInstructions.length > 600 ? "..." : "")
    : "Aucune description disponible.";

  content.innerHTML = `
    <div class="modal-hero">
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <div class="modal-hero-overlay"></div>
    </div>
    <div class="modal-body">
      <div class="modal-meta">
        ${meal.strArea ? `<span class="modal-pays">🌍 ${meal.strArea}</span>` : ""}
        ${meal.strCategory ? `<span class="modal-category">${meal.strCategory}</span>` : ""}
      </div>
      <h2>${meal.strMeal}</h2>
      <p class="modal-desc">${desc}</p>

      ${(meal.strYoutube || meal.strSource) ? `
        <div class="modal-external">
          ${meal.strYoutube ? `<a href="${meal.strYoutube}" target="_blank">▶ Voir la recette sur YouTube</a>` : ""}
          ${meal.strSource ? `<a href="${meal.strSource}" target="_blank">🔗 Source originale</a>` : ""}
        </div>
      ` : ""}

      <div class="modal-ingredients">
        <h4>🧂 Ingrédients (${ingredients.length})</h4>
        <div class="ingredients-list">
          ${ingredients.map(i => `<span class="ingredient-chip">${i}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

function fermerModal() {
  const overlay = document.getElementById("modalOverlay");
  if (overlay) overlay.classList.remove("open");
  document.body.style.overflow = "";
}

// =============================================
//  HELPERS
// =============================================

function renderError(msg) {
  return `
    <div class="error-state" style="grid-column:1/-1">
      <div class="error-icon">⚠️</div>
      <h3>Oups !</h3>
      <p>${msg}</p>
    </div>
  `;
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}
