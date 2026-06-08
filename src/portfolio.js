/* ============================================
   PORTFOLIO PAGE — Auto-generated portfolio
   ============================================ */

import store from './store.js';

export function renderPortfolio() {
  const data = store.getAll();
  const { personal, skills, experience, projects, education, certifications, achievements } = data;
  const hasData = store.hasData();

  if (!hasData) {
    return `
      <div class="section" style="text-align: center; min-height: 60vh; display: flex; flex-direction: column; align-items: center; justify-content: center;">
        <div style="font-size: 4rem; margin-bottom: var(--space-lg);">🌐</div>
        <h2 style="font-size: var(--text-3xl); font-weight: 800; margin-bottom: var(--space-md);">No Portfolio Data Yet</h2>
        <p style="color: var(--text-secondary); font-size: var(--text-lg); margin-bottom: var(--space-xl); max-width: 400px;">
          Fill in your resume details first, and your portfolio will be auto-generated.
        </p>
        <a href="#/builder" class="btn btn-primary btn-lg">🚀 Start Building</a>
      </div>
    `;
  }

  const firstName = personal.fullName ? personal.fullName.split(' ')[0] : 'there';
  const initials = personal.fullName
    ? personal.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const html = `
    <div class="portfolio" id="portfolio-content">
      <!-- Hero -->
      <section class="portfolio-hero">
        <div class="portfolio-hero__greeting anim-fade-in-down">Hello, I'm</div>
        <h1 class="portfolio-hero__name" id="portfolio-name">${escHtml(personal.fullName || 'Your Name')}</h1>
        <div class="portfolio-hero__title-wrapper">
          <div class="portfolio-hero__title">
            <span class="portfolio-hero__typed" id="typed-title">${escHtml(personal.title || 'Professional')}</span>
          </div>
        </div>
        <div class="portfolio-hero__cta">
          <a href="mailto:${escAttr(personal.email)}" class="btn btn-primary btn-lg">💬 Get In Touch</a>
          <a href="#/preview" class="btn btn-secondary btn-lg">📄 View Resume</a>
        </div>
        <div class="portfolio-hero__scroll">↓</div>
      </section>

      <!-- About Me -->
      <section class="portfolio-about" id="portfolio-about">
        <div class="section-header">
          <h2 class="section-title">About Me</h2>
        </div>
        <div class="portfolio-about__content">
          <div class="portfolio-about__avatar anim-scale-in">${initials}</div>
          <div>
            <div class="portfolio-about__text anim-fade-in-up">
              ${personal.summary
                ? escHtml(personal.summary)
                : `Hi, I'm ${escHtml(personal.fullName || 'a professional')}. Welcome to my portfolio!`}
            </div>
            <div class="portfolio-about__details anim-fade-in-up anim-delay-2">
              ${personal.location ? `
                <div class="portfolio-about__detail">
                  <span class="portfolio-about__detail-label">📍 Location</span>
                  <span class="portfolio-about__detail-value">${escHtml(personal.location)}</span>
                </div>
              ` : ''}
              ${personal.email ? `
                <div class="portfolio-about__detail">
                  <span class="portfolio-about__detail-label">✉ Email</span>
                  <span class="portfolio-about__detail-value">${escHtml(personal.email)}</span>
                </div>
              ` : ''}
              ${personal.website ? `
                <div class="portfolio-about__detail">
                  <span class="portfolio-about__detail-label">🌐 Website</span>
                  <span class="portfolio-about__detail-value">${escHtml(personal.website)}</span>
                </div>
              ` : ''}
              ${personal.linkedin ? `
                <div class="portfolio-about__detail">
                  <span class="portfolio-about__detail-label">🔗 LinkedIn</span>
                  <span class="portfolio-about__detail-value">${escHtml(personal.linkedin)}</span>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </section>

      <!-- Skills -->
      ${skills.length > 0 ? `
        <section class="portfolio-skills" id="portfolio-skills">
          <div class="section-header">
            <h2 class="section-title">Skills & Expertise</h2>
            <p class="section-subtitle">Technologies and tools I work with.</p>
          </div>
          <div class="portfolio-skills__tags">
            ${skills.map((skill, i) => `
              <span class="portfolio-skill-tag anim-fade-in-up" style="animation-delay: ${i * 0.05}s">${escHtml(skill)}</span>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <!-- Experience -->
      ${experience.length > 0 ? `
        <section class="portfolio-timeline" id="portfolio-experience">
          <div class="section-header">
            <h2 class="section-title">Experience</h2>
            <p class="section-subtitle">My professional journey.</p>
          </div>
          <div class="timeline">
            ${experience.map((exp, i) => `
              <div class="timeline-item anim-fade-in-up" style="animation-delay: ${i * 0.15}s">
                <div class="timeline-item__date">${escHtml(exp.startDate || '')} — ${escHtml(exp.endDate || 'Present')}</div>
                <div class="timeline-item__title">${escHtml(exp.role || 'Role')}</div>
                <div class="timeline-item__company">${escHtml(exp.company || 'Company')}</div>
                ${exp.description ? `
                  <div class="timeline-item__description">${formatPortfolioDescription(exp.description)}</div>
                ` : ''}
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <!-- Projects -->
      ${projects.length > 0 ? `
        <section class="portfolio-projects" id="portfolio-projects">
          <div class="section-header">
            <h2 class="section-title">Projects</h2>
            <p class="section-subtitle">Things I've built and contributed to.</p>
          </div>
          <div class="portfolio-projects__grid">
            ${projects.map((proj, i) => {
              const icons = ['🚀', '⚡', '🔥', '💡', '🎯', '🌟', '🔧', '📱'];
              const icon = icons[i % icons.length];
              return `
                <div class="project-card anim-fade-in-up" style="animation-delay: ${i * 0.1}s">
                  <div class="project-card__header">${icon}</div>
                  <div class="project-card__body">
                    <div class="project-card__title">${escHtml(proj.title || 'Project')}</div>
                    <div class="project-card__description">${escHtml(proj.description || '')}</div>
                    ${proj.techStack ? `
                      <div class="project-card__tech">
                        ${proj.techStack.split(',').map(t => `<span class="project-card__tech-tag">${escHtml(t.trim())}</span>`).join('')}
                      </div>
                    ` : ''}
                    ${proj.link ? `
                      <a href="${escAttr(proj.link)}" target="_blank" class="project-card__link">View Project →</a>
                    ` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      ` : ''}

      <!-- Education -->
      ${education.length > 0 ? `
        <section class="portfolio-timeline" id="portfolio-education">
          <div class="section-header">
            <h2 class="section-title">Education</h2>
          </div>
          <div class="timeline">
            ${education.map((edu, i) => `
              <div class="timeline-item anim-fade-in-up" style="animation-delay: ${i * 0.15}s">
                <div class="timeline-item__date">${escHtml(edu.startDate || '')} — ${escHtml(edu.endDate || '')}</div>
                <div class="timeline-item__title">${escHtml(edu.degree || 'Degree')}</div>
                <div class="timeline-item__company">${escHtml(edu.institution || 'Institution')}</div>
                ${edu.gpa ? `<div class="timeline-item__description">GPA: ${escHtml(edu.gpa)}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}

      <!-- Certifications & Achievements -->
      ${certifications.length > 0 || achievements.length > 0 ? `
        <section class="section" id="portfolio-certs" style="max-width: 800px; margin: 0 auto;">
          <div class="section-header">
            <h2 class="section-title">Certifications & Awards</h2>
          </div>
          <div class="grid-2" style="gap: var(--space-lg);">
            ${certifications.length > 0 ? `
              <div>
                <h3 style="font-size: var(--text-lg); font-weight: 700; margin-bottom: var(--space-md);">🏅 Certifications</h3>
                ${certifications.map(c => `
                  <div style="padding: var(--space-md); background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); margin-bottom: var(--space-sm); backdrop-filter: blur(12px);">
                    ${escHtml(c)}
                  </div>
                `).join('')}
              </div>
            ` : ''}
            ${achievements.length > 0 ? `
              <div>
                <h3 style="font-size: var(--text-lg); font-weight: 700; margin-bottom: var(--space-md);">🏆 Achievements</h3>
                ${achievements.map(a => `
                  <div style="padding: var(--space-md); background: var(--bg-card); border: 1px solid var(--border-color); border-radius: var(--radius-md); margin-bottom: var(--space-sm); backdrop-filter: blur(12px);">
                    ${escHtml(a)}
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </section>
      ` : ''}

      <!-- Contact -->
      <section class="portfolio-contact" id="portfolio-contact">
        <div class="portfolio-contact__card">
          <div class="portfolio-contact__icon">💬</div>
          <h2 class="portfolio-contact__title">Let's Connect</h2>
          <p class="portfolio-contact__text">
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology.
          </p>
          <div class="portfolio-contact__info">
            ${personal.email ? `
              <div class="portfolio-contact__item">
                <div class="portfolio-contact__item-icon">✉</div>
                <a href="mailto:${escAttr(personal.email)}">${escHtml(personal.email)}</a>
              </div>
            ` : ''}
            ${personal.phone ? `
              <div class="portfolio-contact__item">
                <div class="portfolio-contact__item-icon">☎</div>
                <span>${escHtml(personal.phone)}</span>
              </div>
            ` : ''}
            ${personal.location ? `
              <div class="portfolio-contact__item">
                <div class="portfolio-contact__item-icon">📍</div>
                <span>${escHtml(personal.location)}</span>
              </div>
            ` : ''}
            ${personal.linkedin ? `
              <div class="portfolio-contact__item">
                <div class="portfolio-contact__item-icon">🔗</div>
                <a href="https://${escAttr(personal.linkedin)}" target="_blank">${escHtml(personal.linkedin)}</a>
              </div>
            ` : ''}
          </div>
          ${personal.email ? `
            <a href="mailto:${escAttr(personal.email)}" class="btn btn-primary btn-lg" style="margin-top: var(--space-xl);">
              ✉ Send Email
            </a>
          ` : ''}
        </div>
      </section>

      <!-- Footer -->
      <footer class="portfolio-footer">
        <p class="portfolio-footer__text">
          Built with <span class="portfolio-footer__brand">ResumeAI</span> • ${new Date().getFullYear()}
        </p>
      </footer>
    </div>
  `;

  // Start typing animation
  setTimeout(() => {
    startTypingAnimation();
  }, 500);

  return html;
}

function startTypingAnimation() {
  const el = document.getElementById('typed-title');
  if (!el) return;

  const personal = store.get('personal');
  const titles = [
    personal.title || 'Professional',
    'Problem Solver',
    'Creative Thinker',
    'Team Player'
  ].filter(Boolean);

  let titleIndex = 0;
  let charIndex = titles[0].length;
  let deleting = true;

  function tick() {
    const current = titles[titleIndex];

    if (deleting) {
      charIndex--;
      el.textContent = current.substring(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 50);
    } else {
      charIndex++;
      el.textContent = titles[titleIndex].substring(0, charIndex);
      if (charIndex === titles[titleIndex].length) {
        deleting = true;
        setTimeout(tick, 2000);
        return;
      }
      setTimeout(tick, 80);
    }
  }

  setTimeout(tick, 2000);
}

function formatPortfolioDescription(text) {
  if (!text) return '';
  const lines = text.split('\n').filter(l => l.trim());
  if (lines.length > 1) {
    return '<ul>' + lines.map(l => `<li>${escHtml(l.replace(/^[•\-*]\s*/, ''))}</li>`).join('') + '</ul>';
  }
  return escHtml(text);
}

function escHtml(val) {
  const div = document.createElement('div');
  div.textContent = val || '';
  return div.innerHTML;
}

function escAttr(val) {
  return (val || '').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
