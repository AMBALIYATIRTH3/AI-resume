/* ============================================
   RESUME RENDERER — Template rendering engine
   ============================================ */

import store from './store.js';

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatDescription(text) {
  if (!text) return '';
  const lines = text.split('\n').filter(l => l.trim());
  if (lines.length > 1) {
    return '<ul>' + lines.map(l => `<li>${escapeHtml(l.replace(/^[•\-*]\s*/, ''))}</li>`).join('') + '</ul>';
  }
  return `<p>${escapeHtml(text)}</p>`;
}

// ===== TEMPLATE 1: Modern Minimal =====
function renderModern(data) {
  const { personal, education, skills, experience, projects, certifications, achievements } = data;

  return `
    <div class="resume-page resume-modern">
      <div class="resume-sidebar">
        <div class="resume-name">${escapeHtml(personal.fullName || 'Your Name')}</div>
        <div class="resume-title">${escapeHtml(personal.title || 'Professional Title')}</div>

        <div class="sidebar-section">
          <h2>Contact</h2>
          ${personal.email ? `<div class="resume-contact-item"><span class="contact-icon">✉</span> ${escapeHtml(personal.email)}</div>` : ''}
          ${personal.phone ? `<div class="resume-contact-item"><span class="contact-icon">☎</span> ${escapeHtml(personal.phone)}</div>` : ''}
          ${personal.location ? `<div class="resume-contact-item"><span class="contact-icon">📍</span> ${escapeHtml(personal.location)}</div>` : ''}
          ${personal.linkedin ? `<div class="resume-contact-item"><span class="contact-icon">🔗</span> ${escapeHtml(personal.linkedin)}</div>` : ''}
          ${personal.website ? `<div class="resume-contact-item"><span class="contact-icon">🌐</span> ${escapeHtml(personal.website)}</div>` : ''}
        </div>

        ${skills.length > 0 ? `
          <div class="sidebar-section">
            <h2>Skills</h2>
            <div>${skills.map(s => `<span class="skill-tag">${escapeHtml(s)}</span>`).join('')}</div>
          </div>
        ` : ''}

        ${certifications.length > 0 ? `
          <div class="sidebar-section">
            <h2>Certifications</h2>
            ${certifications.map(c => `<div class="cert-item">${escapeHtml(c)}</div>`).join('')}
          </div>
        ` : ''}
      </div>

      <div class="resume-main">
        ${personal.summary ? `
          <div class="main-section">
            <h2>Summary</h2>
            <div class="resume-summary">${escapeHtml(personal.summary)}</div>
          </div>
        ` : ''}

        ${experience.length > 0 ? `
          <div class="main-section">
            <h2>Experience</h2>
            ${experience.map(exp => `
              <div class="experience-item">
                <div class="item-header">
                  <div>
                    <div class="item-title">${escapeHtml(exp.role || '')}</div>
                    <div class="item-subtitle">${escapeHtml(exp.company || '')}</div>
                  </div>
                  <div class="item-date">${escapeHtml(exp.startDate || '')} — ${escapeHtml(exp.endDate || 'Present')}</div>
                </div>
                <div class="item-description">${formatDescription(exp.description)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${education.length > 0 ? `
          <div class="main-section">
            <h2>Education</h2>
            ${education.map(edu => `
              <div class="education-item">
                <div class="item-header">
                  <div>
                    <div class="item-title">${escapeHtml(edu.degree || '')}</div>
                    <div class="item-subtitle">${escapeHtml(edu.institution || '')}</div>
                  </div>
                  <div class="item-date">${escapeHtml(edu.startDate || '')} — ${escapeHtml(edu.endDate || '')}</div>
                </div>
                ${edu.gpa ? `<div class="item-description"><p>GPA: ${escapeHtml(edu.gpa)}</p></div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${projects.length > 0 ? `
          <div class="main-section">
            <h2>Projects</h2>
            ${projects.map(proj => `
              <div class="project-item">
                <div class="item-header">
                  <div class="item-title">${escapeHtml(proj.title || '')}</div>
                </div>
                <div class="item-description">${formatDescription(proj.description)}</div>
                ${proj.techStack ? `<div class="item-description"><p><em>Tech: ${escapeHtml(proj.techStack)}</em></p></div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${achievements.length > 0 ? `
          <div class="main-section">
            <h2>Achievements</h2>
            ${achievements.map(a => `<div class="achievement-item">${escapeHtml(a)}</div>`).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// ===== TEMPLATE 2: Executive Classic =====
function renderClassic(data) {
  const { personal, education, skills, experience, projects, certifications, achievements } = data;

  return `
    <div class="resume-page resume-classic">
      <div class="resume-header-classic">
        <div class="resume-name">${escapeHtml(personal.fullName || 'Your Name')}</div>
        <div class="resume-title">${escapeHtml(personal.title || 'Professional Title')}</div>
        <div class="resume-contact-row">
          ${personal.email ? `<span>✉ ${escapeHtml(personal.email)}</span>` : ''}
          ${personal.phone ? `<span>☎ ${escapeHtml(personal.phone)}</span>` : ''}
          ${personal.location ? `<span>📍 ${escapeHtml(personal.location)}</span>` : ''}
          ${personal.linkedin ? `<span>🔗 ${escapeHtml(personal.linkedin)}</span>` : ''}
          ${personal.website ? `<span>🌐 ${escapeHtml(personal.website)}</span>` : ''}
        </div>
      </div>

      ${personal.summary ? `
        <div class="classic-section">
          <h2>Professional Summary</h2>
          <div class="resume-summary">${escapeHtml(personal.summary)}</div>
        </div>
      ` : ''}

      ${experience.length > 0 ? `
        <div class="classic-section">
          <h2>Professional Experience</h2>
          ${experience.map(exp => `
            <div class="experience-item">
              <div class="item-header">
                <div>
                  <div class="item-title">${escapeHtml(exp.role || '')}</div>
                  <div class="item-subtitle">${escapeHtml(exp.company || '')}</div>
                </div>
                <div class="item-date">${escapeHtml(exp.startDate || '')} — ${escapeHtml(exp.endDate || 'Present')}</div>
              </div>
              <div class="item-description">${formatDescription(exp.description)}</div>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${education.length > 0 ? `
        <div class="classic-section">
          <h2>Education</h2>
          ${education.map(edu => `
            <div class="education-item">
              <div class="item-header">
                <div>
                  <div class="item-title">${escapeHtml(edu.degree || '')}</div>
                  <div class="item-subtitle">${escapeHtml(edu.institution || '')}</div>
                </div>
                <div class="item-date">${escapeHtml(edu.startDate || '')} — ${escapeHtml(edu.endDate || '')}</div>
              </div>
              ${edu.gpa ? `<div class="item-description"><p>GPA: ${escapeHtml(edu.gpa)}</p></div>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${skills.length > 0 ? `
        <div class="classic-section">
          <h2>Skills</h2>
          <div class="skills-grid">${skills.map(s => `<span class="skill-tag">${escapeHtml(s)}</span>`).join('')}</div>
        </div>
      ` : ''}

      ${projects.length > 0 ? `
        <div class="classic-section">
          <h2>Projects</h2>
          ${projects.map(proj => `
            <div class="project-item">
              <div class="item-title">${escapeHtml(proj.title || '')}</div>
              <div class="item-description">${formatDescription(proj.description)}</div>
              ${proj.techStack ? `<div class="item-description"><p><em>Technologies: ${escapeHtml(proj.techStack)}</em></p></div>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${certifications.length > 0 ? `
        <div class="classic-section">
          <h2>Certifications</h2>
          ${certifications.map(c => `<div class="cert-item">${escapeHtml(c)}</div>`).join('')}
        </div>
      ` : ''}

      ${achievements.length > 0 ? `
        <div class="classic-section">
          <h2>Achievements</h2>
          ${achievements.map(a => `<div class="achievement-item">${escapeHtml(a)}</div>`).join('')}
        </div>
      ` : ''}
    </div>
  `;
}

// ===== TEMPLATE 3: Creative Tech =====
function renderCreative(data) {
  const { personal, education, skills, experience, projects, certifications, achievements } = data;

  return `
    <div class="resume-page resume-creative">
      <div class="creative-header">
        <div class="resume-name">${escapeHtml(personal.fullName || 'Your Name')}</div>
        <div class="resume-title">${escapeHtml(personal.title || 'Professional Title')}</div>
        <div class="resume-contact-row">
          ${personal.email ? `<span>✉ ${escapeHtml(personal.email)}</span>` : ''}
          ${personal.phone ? `<span>☎ ${escapeHtml(personal.phone)}</span>` : ''}
          ${personal.location ? `<span>📍 ${escapeHtml(personal.location)}</span>` : ''}
          ${personal.linkedin ? `<span>🔗 ${escapeHtml(personal.linkedin)}</span>` : ''}
          ${personal.website ? `<span>🌐 ${escapeHtml(personal.website)}</span>` : ''}
        </div>
      </div>

      <div class="creative-body">
        ${personal.summary ? `
          <div class="creative-section">
            <h2>About</h2>
            <div class="resume-summary">${escapeHtml(personal.summary)}</div>
          </div>
        ` : ''}

        ${skills.length > 0 ? `
          <div class="creative-section">
            <h2>Tech Stack</h2>
            <div class="skills-grid">${skills.map(s => `<span class="skill-tag">⚡ ${escapeHtml(s)}</span>`).join('')}</div>
          </div>
        ` : ''}

        ${experience.length > 0 ? `
          <div class="creative-section">
            <h2>Experience</h2>
            ${experience.map(exp => `
              <div class="experience-item">
                <div class="item-header">
                  <div>
                    <div class="item-title">${escapeHtml(exp.role || '')}</div>
                    <div class="item-subtitle">${escapeHtml(exp.company || '')}</div>
                  </div>
                  <div class="item-date">${escapeHtml(exp.startDate || '')} — ${escapeHtml(exp.endDate || 'Present')}</div>
                </div>
                <div class="item-description">${formatDescription(exp.description)}</div>
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${education.length > 0 ? `
          <div class="creative-section">
            <h2>Education</h2>
            ${education.map(edu => `
              <div class="education-item">
                <div class="item-header">
                  <div>
                    <div class="item-title">${escapeHtml(edu.degree || '')}</div>
                    <div class="item-subtitle">${escapeHtml(edu.institution || '')}</div>
                  </div>
                  <div class="item-date">${escapeHtml(edu.startDate || '')} — ${escapeHtml(edu.endDate || '')}</div>
                </div>
                ${edu.gpa ? `<div class="item-description"><p>GPA: ${escapeHtml(edu.gpa)}</p></div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${projects.length > 0 ? `
          <div class="creative-section">
            <h2>Projects</h2>
            ${projects.map(proj => `
              <div class="project-item">
                <div class="item-title">${escapeHtml(proj.title || '')}</div>
                <div class="item-description">${formatDescription(proj.description)}</div>
                ${proj.techStack ? `
                  <div class="project-tech">
                    ${proj.techStack.split(',').map(t => `<span>${escapeHtml(t.trim())}</span>`).join('')}
                  </div>
                ` : ''}
                ${proj.link ? `<div class="item-description" style="margin-top:4px"><a href="${escapeHtml(proj.link)}" style="color:#667eea">${escapeHtml(proj.link)}</a></div>` : ''}
              </div>
            `).join('')}
          </div>
        ` : ''}

        ${certifications.length > 0 ? `
          <div class="creative-section">
            <h2>Certifications</h2>
            ${certifications.map(c => `<div class="cert-item">${escapeHtml(c)}</div>`).join('')}
          </div>
        ` : ''}

        ${achievements.length > 0 ? `
          <div class="creative-section">
            <h2>Achievements</h2>
            ${achievements.map(a => `<div class="achievement-item">${escapeHtml(a)}</div>`).join('')}
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// ===== Main renderer =====
export function renderResume(template) {
  const data = store.getAll();
  switch (template || data.selectedTemplate) {
    case 'classic': return renderClassic(data);
    case 'creative': return renderCreative(data);
    case 'modern':
    default: return renderModern(data);
  }
}

export default renderResume;
