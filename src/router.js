/* ============================================
   ROUTER — Hash-based SPA Router
   ============================================ */

class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.container = null;
  }

  init(containerId) {
    this.container = document.getElementById(containerId);
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
  }

  register(path, handler) {
    this.routes[path] = handler;
  }

  navigate(path) {
    window.location.hash = path;
  }

  getCurrentPath() {
    return window.location.hash.replace('#', '') || '/';
  }

  async handleRoute() {
    const path = this.getCurrentPath();

    if (path === this.currentRoute) return;

    const handler = this.routes[path] || this.routes['/'];
    if (!handler) return;

    // Animate page exit
    if (this.container.children.length > 0) {
      this.container.classList.add('page-exit');
      await new Promise(r => setTimeout(r, 200));
      this.container.classList.remove('page-exit');
    }

    // Clear and render new page
    this.container.innerHTML = '';
    const content = await handler();
    if (typeof content === 'string') {
      this.container.innerHTML = content;
    } else if (content instanceof HTMLElement) {
      this.container.appendChild(content);
    }

    // Animate page enter
    this.container.classList.add('page-enter');
    setTimeout(() => this.container.classList.remove('page-enter'), 400);

    this.currentRoute = path;

    // Update nav active states
    this.updateNav(path);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateNav(path) {
    document.querySelectorAll('.nav-link, .mobile-menu__link').forEach(link => {
      const route = link.dataset.route;
      if (route === path) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
}

export const router = new Router();
export default router;
