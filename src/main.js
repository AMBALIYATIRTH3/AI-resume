/* ============================================
   MAIN.JS — App entry point
   ============================================ */

// Import styles
import './index.css';
import './components.css';
import './resume-templates.css';
import './portfolio.css';

// Import modules
import { router } from './router.js';
import store from './store.js';

// Import pages
import { renderLanding, injectLandingStyles } from './landing.js';
import { renderBuilder, injectBuilderStyles } from './builder.js';
import { renderPreview, injectPreviewStyles } from './preview.js';
import { renderPortfolio } from './portfolio.js';

// ===== Initialize App =====
function initApp() {
  // Inject all page styles
  injectLandingStyles();
  injectBuilderStyles();
  injectPreviewStyles();

  // Setup theme
  initTheme();

  // Setup mobile menu
  initMobileMenu();

  // Register routes
  router.register('/', () => renderLanding());
  router.register('/builder', () => renderBuilder());
  router.register('/preview', () => renderPreview());
  router.register('/portfolio', () => renderPortfolio());

  // Initialize router
  router.init('app');

  // Handle initial route
  router.handleRoute();

  console.log('🚀 ResumeAI initialized');
}

// ===== Theme Toggle =====
function initTheme() {
  const savedTheme = store.get('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const newTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      store.set('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('.theme-toggle__icon');
  if (icon) {
    icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// ===== Mobile Menu =====
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');

  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('active');
      menu.classList.toggle('open');
    });

    // Close menu on link click
    menu.querySelectorAll('.mobile-menu__link').forEach(link => {
      link.addEventListener('click', () => {
        menuBtn.classList.remove('active');
        menu.classList.remove('open');
      });
    });
  }
}

// ===== Start =====
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
