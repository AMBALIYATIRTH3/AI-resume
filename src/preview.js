/* ============================================
   PREVIEW PAGE — Resume preview & download
   ============================================ */

import store from './store.js';
import { renderResume } from './resume-renderer.js';
import { generatePDF } from './pdf-generator.js';

export function renderPreview() {
  injectPreviewStyles();

  const template = store.get('selectedTemplate');
  const personal = store.get('personal');
  const hasData = store.hasData();

  if (!hasData) {
    return `
      <div class="preview-empty section" style="text-align: center; min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <div style="font-size: 4rem; margin-bottom: var(--space-lg);">📄</div>
        <h2 style="font-size: var(--text-3xl); font-weight: 800; margin-bottom: var(--space-md);">No Resume Data Yet</h2>
        <p style="color: var(--text-secondary); font-size: var(--text-lg); margin-bottom: var(--space-xl); max-width: 400px;">
          Start building your resume by filling in your details in the builder.
        </p>
        <a href="#/builder" class="btn btn-primary btn-lg">🚀 Start Building</a>
      </div>
    `;
  }

  const html = `
    <div class="preview-page">
      <div class="preview-header section">
        <div class="preview-header__left">
          <h1 class="preview-header__title anim-fade-in-down">Resume Preview</h1>
          <p class="preview-header__name anim-fade-in-down anim-delay-1">${escHtml(personal.fullName || 'Your Name')}</p>
        </div>
        <div class="preview-header__actions anim-fade-in-down anim-delay-2">
          <a href="#/builder" class="btn btn-secondary" id="edit-btn">✏️ Edit</a>
          <button class="btn btn-primary" id="download-pdf-btn">📄 Download PDF</button>
          <a href="#/portfolio" class="btn btn-secondary" id="view-portfolio-btn">🌐 Portfolio</a>
        </div>
      </div>

      <!-- Template Switcher -->
      <div class="preview-template-bar anim-fade-in-up anim-delay-2">
        <span class="preview-template-bar__label">Template:</span>
        <div class="preview-template-btns">
          <button class="btn btn-sm ${template === 'modern' ? 'btn-primary' : 'btn-secondary'}" data-switch-template="modern">Modern</button>
          <button class="btn btn-sm ${template === 'classic' ? 'btn-primary' : 'btn-secondary'}" data-switch-template="classic">Classic</button>
          <button class="btn btn-sm ${template === 'creative' ? 'btn-primary' : 'btn-secondary'}" data-switch-template="creative">Creative</button>
        </div>
      </div>

      <!-- Resume Preview -->
      <div class="preview-container anim-fade-in-up anim-delay-3">
        <div class="preview-resume-wrapper" id="resume-preview-area">
          ${renderResume(template)}
        </div>
      </div>

      <!-- Bottom Actions -->
      <div class="preview-bottom-actions anim-fade-in-up anim-delay-4">
        <button class="btn btn-primary btn-lg" id="download-pdf-btn-bottom">
          <span>📄</span> Download Resume as PDF
        </button>
        <a href="#/portfolio" class="btn btn-secondary btn-lg">
          <span>🌐</span> View Portfolio
        </a>
      </div>
    </div>
  `;

  setTimeout(() => attachPreviewEvents(), 50);

  return html;
}

function attachPreviewEvents() {
  // PDF Download
  const downloadBtns = document.querySelectorAll('#download-pdf-btn, #download-pdf-btn-bottom');
  downloadBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
      const resumeArea = document.getElementById('resume-preview-area');
      const resumePage = resumeArea?.querySelector('.resume-page');
      if (resumePage) {
        const personal = store.get('personal');
        const filename = `${(personal.fullName || 'resume').replace(/\s+/g, '_')}_Resume.pdf`;
        await generatePDF(resumePage, filename);
      }
    });
  });

  // Template switcher
  document.querySelectorAll('[data-switch-template]').forEach(btn => {
    btn.addEventListener('click', () => {
      const template = btn.dataset.switchTemplate;
      store.set('selectedTemplate', template);

      // Update resume
      const area = document.getElementById('resume-preview-area');
      if (area) {
        area.innerHTML = renderResume(template);
      }

      // Update button states
      document.querySelectorAll('[data-switch-template]').forEach(b => {
        b.className = `btn btn-sm ${b.dataset.switchTemplate === template ? 'btn-primary' : 'btn-secondary'}`;
      });
    });
  });
}

function escHtml(val) {
  const div = document.createElement('div');
  div.textContent = val || '';
  return div.innerHTML;
}

export function injectPreviewStyles() {
  if (document.getElementById('preview-styles')) return;
  const style = document.createElement('style');
  style.id = 'preview-styles';
  style.textContent = `
    .preview-page {
      padding-bottom: var(--space-4xl);
    }

    .preview-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: var(--space-lg);
      padding-top: var(--space-2xl);
      padding-bottom: var(--space-xl);
    }

    .preview-header__title {
      font-size: var(--text-3xl);
      font-weight: 900;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .preview-header__name {
      font-size: var(--text-lg);
      color: var(--text-secondary);
    }

    .preview-header__actions {
      display: flex;
      gap: var(--space-sm);
      flex-wrap: wrap;
    }

    .preview-template-bar {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-md);
      padding: var(--space-lg);
      margin: 0 auto var(--space-xl);
      max-width: 1200px;
      background: var(--bg-card);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
    }

    .preview-template-bar__label {
      font-size: var(--text-sm);
      font-weight: 600;
      color: var(--text-secondary);
    }

    .preview-template-btns {
      display: flex;
      gap: var(--space-sm);
    }

    .preview-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 0 var(--space-xl);
    }

    .preview-resume-wrapper {
      box-shadow: var(--shadow-lg);
      border-radius: var(--radius-md);
      overflow: hidden;
      transition: all var(--transition-base);
    }

    .preview-resume-wrapper:hover {
      box-shadow: var(--shadow-glow-strong);
    }

    .preview-bottom-actions {
      display: flex;
      gap: var(--space-md);
      justify-content: center;
      margin-top: var(--space-2xl);
      flex-wrap: wrap;
    }

    @media (max-width: 768px) {
      .preview-header {
        flex-direction: column;
        align-items: flex-start;
      }

      .preview-header__actions {
        width: 100%;
      }

      .preview-template-bar {
        flex-direction: column;
      }

      .preview-resume-wrapper {
        transform: scale(0.5);
        transform-origin: top center;
        margin-bottom: -40vh;
      }
    }
  `;
  document.head.appendChild(style);
}
