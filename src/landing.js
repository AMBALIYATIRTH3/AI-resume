/* ============================================
   LANDING PAGE
   ============================================ */

import { initParticles } from './particles.js';
import store from './store.js';

export function renderLanding() {
  const hasData = store.hasData();

  const html = `
    <div class="landing">
      <!-- Hero Section -->
      <section class="hero" id="hero-section">
        <canvas id="particles-canvas" class="hero__particles"></canvas>
        <div class="hero__content">
          <div class="hero__badge anim-fade-in-down">
            <span class="hero__badge-icon">✦</span>
            AI-Powered Resume Builder
          </div>
          <h1 class="hero__title anim-fade-in-up anim-delay-1">
            Build Your Dream<br/>
            <span class="hero__title-gradient">Resume & Portfolio</span>
          </h1>
          <p class="hero__subtitle anim-fade-in-up anim-delay-2">
            Create stunning professional resumes and portfolio websites in minutes.
            Just fill in your details in plain English — we handle the rest.
          </p>
          <div class="hero__cta anim-fade-in-up anim-delay-3">
            <a href="#/builder" class="btn btn-primary btn-lg" id="start-building-btn">
              <span>🚀</span> ${hasData ? 'Continue Building' : 'Start Building'}
            </a>
            ${hasData ? `<a href="#/preview" class="btn btn-secondary btn-lg" id="view-resume-btn"><span>👁️</span> View Resume</a>` : ''}
          </div>
          <div class="hero__stats anim-fade-in-up anim-delay-4">
            <div class="hero__stat">
              <div class="hero__stat-number" data-count="3">3</div>
              <div class="hero__stat-label">Templates</div>
            </div>
            <div class="hero__stat-divider"></div>
            <div class="hero__stat">
              <div class="hero__stat-number">∞</div>
              <div class="hero__stat-label">Customization</div>
            </div>
            <div class="hero__stat-divider"></div>
            <div class="hero__stat">
              <div class="hero__stat-number">PDF</div>
              <div class="hero__stat-label">Download</div>
            </div>
          </div>
        </div>
        <div class="hero__scroll anim-float">↓</div>
      </section>

      <!-- Features Section -->
      <section class="features section" id="features-section">
        <div class="section-header">
          <h2 class="section-title">Everything You Need</h2>
          <p class="section-subtitle">From building your resume to generating a personal portfolio — all in one tool.</p>
        </div>
        <div class="features__grid">
          <div class="feature-card card anim-fade-in-up anim-delay-1" id="feature-form">
            <div class="feature-card__icon">📝</div>
            <h3 class="feature-card__title">Easy Form Builder</h3>
            <p class="feature-card__desc">Fill in your details step by step. No complicated formatting — just write in plain English.</p>
          </div>
          <div class="feature-card card anim-fade-in-up anim-delay-2" id="feature-templates">
            <div class="feature-card__icon">🎨</div>
            <h3 class="feature-card__title">Multiple Templates</h3>
            <p class="feature-card__desc">Choose from Modern Minimal, Executive Classic, or Creative Tech designs.</p>
          </div>
          <div class="feature-card card anim-fade-in-up anim-delay-3" id="feature-ai">
            <div class="feature-card__icon">✨</div>
            <h3 class="feature-card__title">AI Suggestions</h3>
            <p class="feature-card__desc">Get smart suggestions to strengthen your bullet points with power verbs and metrics.</p>
          </div>
          <div class="feature-card card anim-fade-in-up anim-delay-4" id="feature-pdf">
            <div class="feature-card__icon">📄</div>
            <h3 class="feature-card__title">PDF Download</h3>
            <p class="feature-card__desc">Export your resume as a professional PDF with one click. Ready to send.</p>
          </div>
          <div class="feature-card card anim-fade-in-up anim-delay-5" id="feature-portfolio">
            <div class="feature-card__icon">🌐</div>
            <h3 class="feature-card__title">Portfolio Generator</h3>
            <p class="feature-card__desc">Auto-generate a stunning portfolio webpage from your resume data. No coding needed.</p>
          </div>
          <div class="feature-card card anim-fade-in-up anim-delay-6" id="feature-mobile">
            <div class="feature-card__icon">📱</div>
            <h3 class="feature-card__title">Mobile Friendly</h3>
            <p class="feature-card__desc">Works beautifully on all devices. Build your resume anywhere, anytime.</p>
          </div>
        </div>
      </section>

      <!-- How It Works -->
      <section class="how-it-works section" id="how-section">
        <div class="section-header">
          <h2 class="section-title">How It Works</h2>
          <p class="section-subtitle">Three simple steps to your professional online presence.</p>
        </div>
        <div class="steps-showcase">
          <div class="step-showcase-item anim-fade-in-up anim-delay-1">
            <div class="step-showcase-num">01</div>
            <div class="step-showcase-content">
              <h3>Fill in Your Details</h3>
              <p>Enter your name, education, skills, experience, and projects using our guided step-by-step form.</p>
            </div>
          </div>
          <div class="step-showcase-item anim-fade-in-up anim-delay-2">
            <div class="step-showcase-num">02</div>
            <div class="step-showcase-content">
              <h3>Choose a Template</h3>
              <p>Select from three professionally designed resume templates that match your style.</p>
            </div>
          </div>
          <div class="step-showcase-item anim-fade-in-up anim-delay-3">
            <div class="step-showcase-num">03</div>
            <div class="step-showcase-content">
              <h3>Download & Share</h3>
              <p>Preview your resume, download as PDF, and auto-generate a personal portfolio page.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="cta-section" id="cta-section">
        <div class="cta-card card-glass">
          <h2 class="cta-title">Ready to Stand Out?</h2>
          <p class="cta-text">Join thousands of professionals who've built their resume with ResumeAI.</p>
          <a href="#/builder" class="btn btn-primary btn-lg" id="cta-build-btn">
            <span>✦</span> Build Your Resume Now
          </a>
        </div>
      </section>

      <!-- Footer -->
      <footer class="landing-footer">
        <p>Built with ❤️ by <span class="landing-footer__brand">ResumeAI</span> • Free & Open Source</p>
      </footer>
    </div>
  `;

  // Schedule particle init after DOM render
  setTimeout(() => {
    initParticles('particles-canvas');
  }, 100);

  return html;
}

// Inject landing page styles
export function injectLandingStyles() {
  if (document.getElementById('landing-styles')) return;
  const style = document.createElement('style');
  style.id = 'landing-styles';
  style.textContent = `
    .landing { overflow-x: hidden; }

    /* Hero */
    .hero {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: var(--space-4xl) var(--space-xl);
      position: relative;
      overflow: hidden;
    }

    .hero__particles {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
    }

    .hero__content {
      position: relative;
      z-index: 1;
      max-width: 800px;
    }

    .hero__badge {
      display: inline-flex;
      align-items: center;
      gap: var(--space-sm);
      padding: 8px 20px;
      background: rgba(102, 126, 234, 0.1);
      border: 1px solid rgba(102, 126, 234, 0.3);
      border-radius: var(--radius-full);
      font-size: var(--text-sm);
      font-weight: 600;
      color: var(--accent-primary);
      margin-bottom: var(--space-xl);
    }

    .hero__badge-icon {
      animation: spinIn 0.6s ease both 0.5s;
    }

    .hero__title {
      font-size: var(--text-6xl);
      font-weight: 900;
      line-height: 1.1;
      margin-bottom: var(--space-xl);
      letter-spacing: -0.02em;
    }

    .hero__title-gradient {
      background: var(--gradient-accent);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      background-size: 200% 200%;
      animation: gradientMove 4s ease infinite;
    }

    .hero__subtitle {
      font-size: var(--text-xl);
      color: var(--text-secondary);
      max-width: 600px;
      margin: 0 auto var(--space-2xl);
      line-height: 1.7;
    }

    .hero__cta {
      display: flex;
      gap: var(--space-md);
      justify-content: center;
      flex-wrap: wrap;
    }

    .hero__stats {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xl);
      margin-top: var(--space-3xl);
    }

    .hero__stat {
      text-align: center;
    }

    .hero__stat-number {
      font-size: var(--text-3xl);
      font-weight: 800;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero__stat-label {
      font-size: var(--text-sm);
      color: var(--text-muted);
      margin-top: 2px;
    }

    .hero__stat-divider {
      width: 1px;
      height: 40px;
      background: var(--border-color);
    }

    .hero__scroll {
      position: absolute;
      bottom: var(--space-2xl);
      font-size: var(--text-2xl);
      color: var(--text-muted);
    }

    /* Features */
    .features__grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-xl);
    }

    .feature-card {
      text-align: center;
      padding: var(--space-2xl);
    }

    .feature-card__icon {
      font-size: 2.5rem;
      margin-bottom: var(--space-lg);
    }

    .feature-card__title {
      font-size: var(--text-lg);
      font-weight: 700;
      margin-bottom: var(--space-sm);
    }

    .feature-card__desc {
      font-size: var(--text-sm);
      color: var(--text-secondary);
      line-height: 1.6;
    }

    /* Steps */
    .steps-showcase {
      max-width: 700px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: var(--space-xl);
    }

    .step-showcase-item {
      display: flex;
      align-items: flex-start;
      gap: var(--space-xl);
      padding: var(--space-xl);
      background: var(--bg-card);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      transition: all var(--transition-base);
    }

    .step-showcase-item:hover {
      border-color: var(--border-hover);
      transform: translateX(8px);
      box-shadow: var(--shadow-md);
    }

    .step-showcase-num {
      font-size: var(--text-4xl);
      font-weight: 900;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
      flex-shrink: 0;
    }

    .step-showcase-content h3 {
      font-size: var(--text-xl);
      font-weight: 700;
      margin-bottom: var(--space-sm);
    }

    .step-showcase-content p {
      font-size: var(--text-sm);
      color: var(--text-secondary);
      line-height: 1.6;
    }

    /* CTA */
    .cta-section {
      padding: var(--space-4xl) var(--space-xl);
      display: flex;
      justify-content: center;
    }

    .cta-card {
      text-align: center;
      max-width: 600px;
      padding: var(--space-3xl) var(--space-2xl);
    }

    .cta-title {
      font-size: var(--text-3xl);
      font-weight: 800;
      margin-bottom: var(--space-md);
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .cta-text {
      font-size: var(--text-lg);
      color: var(--text-secondary);
      margin-bottom: var(--space-xl);
    }

    /* Footer */
    .landing-footer {
      padding: var(--space-2xl) var(--space-xl);
      text-align: center;
      border-top: 1px solid var(--border-color);
    }

    .landing-footer p {
      font-size: var(--text-sm);
      color: var(--text-muted);
    }

    .landing-footer__brand {
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-weight: 700;
    }

    @media (max-width: 768px) {
      .features__grid {
        grid-template-columns: 1fr;
      }

      .step-showcase-item {
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .hero__stats {
        flex-direction: column;
        gap: var(--space-md);
      }

      .hero__stat-divider {
        width: 40px;
        height: 1px;
      }
    }
  `;
  document.head.appendChild(style);
}
