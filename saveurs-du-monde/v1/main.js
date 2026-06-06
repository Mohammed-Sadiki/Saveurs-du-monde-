// =============================================
//  SAVEURS DU MONDE — V1 — Routeur & Point d'entrée
// =============================================

function navigate(hash) {
  const raw = (hash || '').replace(/^#/, '');        // retire le '#'
  const [route, queryString] = raw.split('?');
  const params = new URLSearchParams(queryString || '');

  switch (route) {
    case 'cuisines':
      renderCuisinesPage();
      break;
    case 'plats':
      renderPlatsPage(params.get('cuisine') || 'tous');
      break;
    case 'home':
    default:
      renderHomePage();
      break;
  }

  window.scrollTo(0, 0);
}

// Navigation via les liens #hash
window.addEventListener('hashchange', () => {
  navigate(window.location.hash);
});

// Chargement initial
document.addEventListener('DOMContentLoaded', () => {
  navigate(window.location.hash || '#home');
});
