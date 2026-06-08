/* ============================================
   BUILDER PAGE — Multi-step form wizard
   ============================================ */

import store from './store.js';
import { enhanceText, renderEnhancerModal, injectEnhancerStyles } from './ai-enhancer.js';

const STEPS = [
  { id: 'personal', label: 'Personal', icon: '👤' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'skills', label: 'Skills', icon: '⚡' },
  { id: 'experience', label: 'Experience', icon: '💼' },
  { id: 'projects', label: 'Projects', icon: '🚀' },
  { id: 'certifications', label: 'Certs & Awards', icon: '🏆' }
];

let currentStep = 0;

export function renderBuilder() {
  injectEnhancerStyles();
  injectBuilderStyles();

  const html = `
    <div class="builder">
      <div class="builder__header">
        <h1 class="builder__title anim-fade-in-down">Resume Builder</h1>
        <p class="builder__subtitle anim-fade-in-down anim-delay-1">Fill in your details step by step — we'll handle the formatting.</p>
      </div>

      <!-- Step Indicator -->
      <div class="step-indicator anim-fade-in-up anim-delay-2" id="step-indicator">
        ${renderStepIndicator()}
      </div>

      <!-- Form Container -->
      <div class="builder__form-container anim-fade-in-up anim-delay-3">
        <div id="step-content" class="builder__step-content">
          ${renderStep(currentStep)}
        </div>

        <!-- Navigation -->
        <div class="builder__nav">
          <button class="btn btn-secondary" id="prev-btn" ${currentStep === 0 ? 'disabled' : ''}>
            ← Previous
          </button>
          <div class="builder__nav-center">
            <span class="builder__step-count">${currentStep + 1} / ${STEPS.length}</span>
          </div>
          ${currentStep < STEPS.length - 1 ? `
            <button class="btn btn-primary" id="next-btn">
              Next →
            </button>
          ` : `
            <button class="btn btn-primary" id="finish-btn">
              ✦ Preview Resume
            </button>
          `}
        </div>
      </div>

      <!-- Template Selector -->
      <div class="builder__template-section anim-fade-in-up anim-delay-4">
        <h3 class="builder__template-title">Choose Template</h3>
        <div class="template-grid" id="template-grid">
          ${renderTemplateSelector()}
        </div>
      </div>

      <!-- Actions -->
      <div class="builder__actions anim-fade-in-up anim-delay-5">
        <a href="#/preview" class="btn btn-primary btn-lg" id="preview-btn">
          <span>👁️</span> Preview Resume
        </a>
        <a href="#/portfolio" class="btn btn-secondary btn-lg" id="portfolio-btn">
          <span>🌐</span> Generate Portfolio
        </a>
        <button class="btn btn-danger btn-sm" id="reset-btn">
          Reset All Data
        </button>
      </div>
    </div>
  `;

  // Attach event listeners after render
  setTimeout(() => attachBuilderEvents(), 50);

  return html;
}

function renderStepIndicator() {
  return STEPS.map((step, i) => {
    const isActive = i === currentStep;
    const isCompleted = i < currentStep;
    const cls = isActive ? 'active' : isCompleted ? 'completed' : '';
    const lineCls = i < currentStep ? 'completed' : '';

    return `
      ${i > 0 ? `<div class="step-line ${lineCls}"></div>` : ''}
      <div class="step-dot ${cls}" data-step="${i}">
        <div class="step-dot__circle">${isCompleted ? '✓' : i + 1}</div>
        <div class="step-dot__label">${step.label}</div>
      </div>
    `;
  }).join('');
}

function renderStep(stepIndex) {
  switch (stepIndex) {
    case 0: return renderPersonalStep();
    case 1: return renderEducationStep();
    case 2: return renderSkillsStep();
    case 3: return renderExperienceStep();
    case 4: return renderProjectsStep();
    case 5: return renderCertificationsStep();
    default: return '';
  }
}

// ===== STEP 1: Personal Info =====
function renderPersonalStep() {
  const p = store.get('personal');
  return `
    <div class="step-panel" id="step-personal">
      <h2 class="step-panel__title">👤 Personal Information</h2>
      <p class="step-panel__desc">Let's start with your basic details.</p>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label" for="field-fullName">Full Name *</label>
          <input class="form-input" id="field-fullName" data-field="personal.fullName" value="${escAttr(p.fullName)}" placeholder="John Doe" />
        </div>
        <div class="form-group">
          <label class="form-label" for="field-title">Professional Title</label>
          <input class="form-input" id="field-title" data-field="personal.title" value="${escAttr(p.title)}" placeholder="Software Engineer" />
        </div>
        <div class="form-group">
          <label class="form-label" for="field-email">Email *</label>
          <input class="form-input" id="field-email" type="email" data-field="personal.email" value="${escAttr(p.email)}" placeholder="john@example.com" />
        </div>
        <div class="form-group">
          <label class="form-label" for="field-phone">Phone</label>
          <input class="form-input" id="field-phone" data-field="personal.phone" value="${escAttr(p.phone)}" placeholder="+1 (555) 123-4567" />
        </div>
        <div class="form-group">
          <label class="form-label" for="field-location">Location</label>
          <input class="form-input" id="field-location" data-field="personal.location" value="${escAttr(p.location)}" placeholder="San Francisco, CA" />
        </div>
        <div class="form-group">
          <label class="form-label" for="field-linkedin">LinkedIn</label>
          <input class="form-input" id="field-linkedin" data-field="personal.linkedin" value="${escAttr(p.linkedin)}" placeholder="linkedin.com/in/johndoe" />
        </div>
        <div class="form-group" style="grid-column: 1 / -1;">
          <label class="form-label" for="field-website">Website / Portfolio</label>
          <input class="form-input" id="field-website" data-field="personal.website" value="${escAttr(p.website)}" placeholder="johndoe.com" />
        </div>
        <div class="form-group" style="grid-column: 1 / -1;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-sm);">
            <label class="form-label" for="field-summary" style="margin: 0;">Professional Summary</label>
            <button class="ai-enhance-btn" data-enhance="field-summary">✦ AI Enhance</button>
          </div>
          <textarea class="form-input" id="field-summary" data-field="personal.summary" rows="4" placeholder="A brief summary about yourself, your experience, and what you're looking for...">${escAttr(p.summary)}</textarea>
          <span class="form-hint">Write naturally — our AI can help polish it.</span>
        </div>
      </div>
    </div>
  `;
}

// ===== STEP 2: Education =====
function renderEducationStep() {
  const education = store.get('education');
  return `
    <div class="step-panel" id="step-education">
      <h2 class="step-panel__title">🎓 Education</h2>
      <p class="step-panel__desc">Add your educational background.</p>
      <div id="education-list" class="entry-list">
        ${education.map((edu, i) => renderEducationEntry(edu, i)).join('')}
      </div>
      <button class="btn btn-ghost" id="add-education-btn">
        + Add Education
      </button>
    </div>
  `;
}

function renderEducationEntry(edu, index) {
  return `
    <div class="entry-card card-flat" data-entry-index="${index}" data-entry-type="education">
      <div class="entry-card__header">
        <span class="entry-card__num">#${index + 1}</span>
        <button class="btn btn-icon btn-danger entry-remove-btn" data-remove-type="education" data-remove-index="${index}">✕</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Institution</label>
          <input class="form-input entry-field" data-entry-type="education" data-entry-index="${index}" data-entry-field="institution" value="${escAttr(edu.institution)}" placeholder="MIT" />
        </div>
        <div class="form-group">
          <label class="form-label">Degree</label>
          <input class="form-input entry-field" data-entry-type="education" data-entry-index="${index}" data-entry-field="degree" value="${escAttr(edu.degree)}" placeholder="B.S. Computer Science" />
        </div>
        <div class="form-group">
          <label class="form-label">Start Date</label>
          <input class="form-input entry-field" data-entry-type="education" data-entry-index="${index}" data-entry-field="startDate" value="${escAttr(edu.startDate)}" placeholder="2018" />
        </div>
        <div class="form-group">
          <label class="form-label">End Date</label>
          <input class="form-input entry-field" data-entry-type="education" data-entry-index="${index}" data-entry-field="endDate" value="${escAttr(edu.endDate)}" placeholder="2022" />
        </div>
        <div class="form-group">
          <label class="form-label">GPA (optional)</label>
          <input class="form-input entry-field" data-entry-type="education" data-entry-index="${index}" data-entry-field="gpa" value="${escAttr(edu.gpa || '')}" placeholder="3.8/4.0" />
        </div>
      </div>
    </div>
  `;
}

// ===== STEP 3: Skills =====
function renderSkillsStep() {
  const skills = store.get('skills');
  return `
    <div class="step-panel" id="step-skills">
      <h2 class="step-panel__title">⚡ Skills</h2>
      <p class="step-panel__desc">Add your technical and professional skills. Press Enter to add each skill.</p>
      <div class="tag-input-container" id="skills-tag-container">
        ${skills.map((s, i) => `<span class="tag">${escHtml(s)}<span class="tag-remove" data-skill-index="${i}">✕</span></span>`).join('')}
        <input type="text" id="skill-input" placeholder="Type a skill and press Enter..." />
      </div>
      <span class="form-hint">Examples: JavaScript, React, Project Management, Data Analysis</span>

      <div class="skill-suggestions" id="skill-suggestions" style="margin-top: var(--space-xl);">
        <h4 style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--space-md);">Quick Add:</h4>
        <div class="skill-quick-add">
          ${['JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'Git', 'Docker', 'AWS', 'TypeScript', 'HTML/CSS', 'Agile', 'Machine Learning', 'Data Analysis', 'Java', 'C++', 'Figma']
            .filter(s => !skills.includes(s))
            .map(s => `<button class="btn btn-sm btn-secondary quick-skill-btn" data-skill="${s}">${s}</button>`)
            .join('')}
        </div>
      </div>
    </div>
  `;
}

// ===== STEP 4: Experience =====
function renderExperienceStep() {
  const experience = store.get('experience');
  return `
    <div class="step-panel" id="step-experience">
      <h2 class="step-panel__title">💼 Experience</h2>
      <p class="step-panel__desc">Add your work experience, most recent first.</p>
      <div id="experience-list" class="entry-list">
        ${experience.map((exp, i) => renderExperienceEntry(exp, i)).join('')}
      </div>
      <button class="btn btn-ghost" id="add-experience-btn">
        + Add Experience
      </button>
    </div>
  `;
}

function renderExperienceEntry(exp, index) {
  return `
    <div class="entry-card card-flat" data-entry-index="${index}" data-entry-type="experience">
      <div class="entry-card__header">
        <span class="entry-card__num">#${index + 1}</span>
        <button class="btn btn-icon btn-danger entry-remove-btn" data-remove-type="experience" data-remove-index="${index}">✕</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Job Title / Role</label>
          <input class="form-input entry-field" data-entry-type="experience" data-entry-index="${index}" data-entry-field="role" value="${escAttr(exp.role)}" placeholder="Senior Software Engineer" />
        </div>
        <div class="form-group">
          <label class="form-label">Company</label>
          <input class="form-input entry-field" data-entry-type="experience" data-entry-index="${index}" data-entry-field="company" value="${escAttr(exp.company)}" placeholder="Google" />
        </div>
        <div class="form-group">
          <label class="form-label">Start Date</label>
          <input class="form-input entry-field" data-entry-type="experience" data-entry-index="${index}" data-entry-field="startDate" value="${escAttr(exp.startDate)}" placeholder="Jan 2022" />
        </div>
        <div class="form-group">
          <label class="form-label">End Date</label>
          <input class="form-input entry-field" data-entry-type="experience" data-entry-index="${index}" data-entry-field="endDate" value="${escAttr(exp.endDate)}" placeholder="Present" />
        </div>
        <div class="form-group" style="grid-column: 1 / -1;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-sm);">
            <label class="form-label" style="margin: 0;">Description</label>
            <button class="ai-enhance-btn" data-enhance="exp-desc-${index}">✦ AI Enhance</button>
          </div>
          <textarea class="form-input entry-field" id="exp-desc-${index}" data-entry-type="experience" data-entry-index="${index}" data-entry-field="description" rows="4" placeholder="• Led a team of 5 engineers to build a new payment system\n• Improved API performance by 40%\n• Mentored junior developers">${escAttr(exp.description)}</textarea>
          <span class="form-hint">Use bullet points for each responsibility or achievement.</span>
        </div>
      </div>
    </div>
  `;
}

// ===== STEP 5: Projects =====
function renderProjectsStep() {
  const projects = store.get('projects');
  return `
    <div class="step-panel" id="step-projects">
      <h2 class="step-panel__title">🚀 Projects</h2>
      <p class="step-panel__desc">Showcase your best projects.</p>
      <div id="projects-list" class="entry-list">
        ${projects.map((proj, i) => renderProjectEntry(proj, i)).join('')}
      </div>
      <button class="btn btn-ghost" id="add-project-btn">
        + Add Project
      </button>
    </div>
  `;
}

function renderProjectEntry(proj, index) {
  return `
    <div class="entry-card card-flat" data-entry-index="${index}" data-entry-type="projects">
      <div class="entry-card__header">
        <span class="entry-card__num">#${index + 1}</span>
        <button class="btn btn-icon btn-danger entry-remove-btn" data-remove-type="projects" data-remove-index="${index}">✕</button>
      </div>
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Project Title</label>
          <input class="form-input entry-field" data-entry-type="projects" data-entry-index="${index}" data-entry-field="title" value="${escAttr(proj.title)}" placeholder="E-commerce Platform" />
        </div>
        <div class="form-group">
          <label class="form-label">Tech Stack</label>
          <input class="form-input entry-field" data-entry-type="projects" data-entry-index="${index}" data-entry-field="techStack" value="${escAttr(proj.techStack || '')}" placeholder="React, Node.js, MongoDB" />
        </div>
        <div class="form-group" style="grid-column: 1 / -1;">
          <label class="form-label">Project Link (optional)</label>
          <input class="form-input entry-field" data-entry-type="projects" data-entry-index="${index}" data-entry-field="link" value="${escAttr(proj.link || '')}" placeholder="https://github.com/..." />
        </div>
        <div class="form-group" style="grid-column: 1 / -1;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-sm);">
            <label class="form-label" style="margin: 0;">Description</label>
            <button class="ai-enhance-btn" data-enhance="proj-desc-${index}">✦ AI Enhance</button>
          </div>
          <textarea class="form-input entry-field" id="proj-desc-${index}" data-entry-type="projects" data-entry-index="${index}" data-entry-field="description" rows="3" placeholder="A full-stack e-commerce platform with payment integration...">${escAttr(proj.description)}</textarea>
        </div>
      </div>
    </div>
  `;
}

// ===== STEP 6: Certifications & Achievements =====
function renderCertificationsStep() {
  const certifications = store.get('certifications');
  const achievements = store.get('achievements');
  return `
    <div class="step-panel" id="step-certifications">
      <h2 class="step-panel__title">🏆 Certifications & Achievements</h2>
      <p class="step-panel__desc">Add certifications, awards, and notable achievements.</p>

      <h3 style="font-size: var(--text-lg); font-weight: 600; margin-bottom: var(--space-md);">Certifications</h3>
      <div id="cert-list" class="simple-list">
        ${certifications.map((c, i) => `
          <div class="simple-list-item">
            <input class="form-input simple-list-input" data-list-type="certifications" data-list-index="${i}" value="${escAttr(c)}" placeholder="e.g., AWS Solutions Architect" />
            <button class="btn btn-icon btn-danger simple-list-remove" data-list-remove-type="certifications" data-list-remove-index="${i}">✕</button>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-ghost btn-sm" id="add-cert-btn">+ Add Certification</button>

      <h3 style="font-size: var(--text-lg); font-weight: 600; margin: var(--space-2xl) 0 var(--space-md);">Achievements</h3>
      <div id="achievement-list" class="simple-list">
        ${achievements.map((a, i) => `
          <div class="simple-list-item">
            <input class="form-input simple-list-input" data-list-type="achievements" data-list-index="${i}" value="${escAttr(a)}" placeholder="e.g., Published research paper on ML" />
            <button class="btn btn-icon btn-danger simple-list-remove" data-list-remove-type="achievements" data-list-remove-index="${i}">✕</button>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-ghost btn-sm" id="add-achievement-btn">+ Add Achievement</button>
    </div>
  `;
}

// ===== Template Selector =====
function renderTemplateSelector() {
  const selected = store.get('selectedTemplate');
  const templates = [
    { id: 'modern', name: 'Modern Minimal', desc: 'Two-column with accent sidebar', icon: '◧' },
    { id: 'classic', name: 'Executive Classic', desc: 'Traditional centered layout', icon: '☰' },
    { id: 'creative', name: 'Creative Tech', desc: 'Bold gradient header with timeline', icon: '◆' }
  ];

  return templates.map(t => `
    <div class="template-card ${t.id === selected ? 'template-card--selected' : ''}" data-template="${t.id}" id="template-${t.id}">
      <div class="template-card__preview">${t.icon}</div>
      <div class="template-card__name">${t.name}</div>
      <div class="template-card__desc">${t.desc}</div>
      ${t.id === selected ? '<span class="badge badge-success">Selected</span>' : ''}
    </div>
  `).join('');
}

// ===== Event Handlers =====
function attachBuilderEvents() {
  const container = document.querySelector('.builder');
  if (!container) return;

  // Step navigation
  document.getElementById('prev-btn')?.addEventListener('click', () => {
    if (currentStep > 0) {
      saveCurrentStep();
      currentStep--;
      refreshBuilder();
    }
  });

  document.getElementById('next-btn')?.addEventListener('click', () => {
    if (currentStep < STEPS.length - 1) {
      saveCurrentStep();
      currentStep++;
      refreshBuilder();
    }
  });

  document.getElementById('finish-btn')?.addEventListener('click', () => {
    saveCurrentStep();
    window.location.hash = '#/preview';
  });

  // Step dots - click to navigate
  document.querySelectorAll('.step-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      saveCurrentStep();
      currentStep = parseInt(dot.dataset.step);
      refreshBuilder();
    });
    dot.style.cursor = 'pointer';
  });

  // Auto-save on input
  container.addEventListener('input', (e) => {
    const field = e.target.dataset.field;
    if (field) {
      const [section, key] = field.split('.');
      const data = store.get(section);
      data[key] = e.target.value;
      store.set(section, data);
    }

    // Entry fields
    if (e.target.classList.contains('entry-field')) {
      saveEntryField(e.target);
    }

    // Simple list fields
    if (e.target.classList.contains('simple-list-input')) {
      saveSimpleListField(e.target);
    }
  });

  // Skills input
  const skillInput = document.getElementById('skill-input');
  if (skillInput) {
    skillInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.value.trim()) {
        e.preventDefault();
        const skills = store.get('skills');
        skills.push(e.target.value.trim());
        store.set('skills', skills);
        refreshStep();
      }
    });
  }

  // Skill remove
  container.addEventListener('click', (e) => {
    if (e.target.classList.contains('tag-remove')) {
      const idx = parseInt(e.target.dataset.skillIndex);
      const skills = store.get('skills');
      skills.splice(idx, 1);
      store.set('skills', skills);
      refreshStep();
    }
  });

  // Quick add skills
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.quick-skill-btn');
    if (btn) {
      const skill = btn.dataset.skill;
      const skills = store.get('skills');
      if (!skills.includes(skill)) {
        skills.push(skill);
        store.set('skills', skills);
        refreshStep();
      }
    }
  });

  // Add entry buttons — using event delegation so they work across step changes
  container.addEventListener('click', (e) => {
    const target = e.target.closest('#add-education-btn');
    if (target) {
      store.update('education', edu => [...edu, { institution: '', degree: '', startDate: '', endDate: '', gpa: '' }]);
      refreshStep();
    }
  });

  container.addEventListener('click', (e) => {
    const target = e.target.closest('#add-experience-btn');
    if (target) {
      store.update('experience', exp => [...exp, { role: '', company: '', startDate: '', endDate: '', description: '' }]);
      refreshStep();
    }
  });

  container.addEventListener('click', (e) => {
    const target = e.target.closest('#add-project-btn');
    if (target) {
      store.update('projects', proj => [...proj, { title: '', description: '', techStack: '', link: '' }]);
      refreshStep();
    }
  });

  container.addEventListener('click', (e) => {
    const target = e.target.closest('#add-cert-btn');
    if (target) {
      store.update('certifications', c => [...c, '']);
      refreshStep();
    }
  });

  container.addEventListener('click', (e) => {
    const target = e.target.closest('#add-achievement-btn');
    if (target) {
      store.update('achievements', a => [...a, '']);
      refreshStep();
    }
  });

  // Remove entry buttons
  container.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.entry-remove-btn');
    if (removeBtn) {
      const type = removeBtn.dataset.removeType;
      const idx = parseInt(removeBtn.dataset.removeIndex);
      store.update(type, arr => arr.filter((_, i) => i !== idx));
      refreshStep();
    }

    const simpleRemove = e.target.closest('.simple-list-remove');
    if (simpleRemove) {
      const type = simpleRemove.dataset.listRemoveType;
      const idx = parseInt(simpleRemove.dataset.listRemoveIndex);
      store.update(type, arr => arr.filter((_, i) => i !== idx));
      refreshStep();
    }
  });

  // Template selector
  container.addEventListener('click', (e) => {
    const tmpl = e.target.closest('.template-card');
    if (tmpl) {
      store.set('selectedTemplate', tmpl.dataset.template);
      document.getElementById('template-grid').innerHTML = renderTemplateSelector();
    }
  });

  // AI Enhance buttons
  container.addEventListener('click', (e) => {
    const enhanceBtn = e.target.closest('.ai-enhance-btn');
    if (enhanceBtn) {
      const targetId = enhanceBtn.dataset.enhance;
      const textarea = document.getElementById(targetId);
      if (textarea && textarea.value.trim()) {
        showEnhancerModal(textarea);
      } else {
        showToast('Please write some text first before enhancing.', 'info');
      }
    }
  });

  // Reset button
  document.getElementById('reset-btn')?.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      store.reset();
      currentStep = 0;
      refreshBuilder();
      showToast('All data has been reset.', 'info');
    }
  });
}

function saveCurrentStep() {
  // All auto-saved via input events
}

function saveEntryField(input) {
  const type = input.dataset.entryType;
  const index = parseInt(input.dataset.entryIndex);
  const field = input.dataset.entryField;
  const arr = store.get(type);
  if (arr[index]) {
    arr[index][field] = input.value;
    store.set(type, arr);
  }
}

function saveSimpleListField(input) {
  const type = input.dataset.listType;
  const index = parseInt(input.dataset.listIndex);
  const arr = store.get(type);
  arr[index] = input.value;
  store.set(type, arr);
}

function refreshStep() {
  const stepContent = document.getElementById('step-content');
  if (stepContent) {
    stepContent.innerHTML = renderStep(currentStep);
    // Re-attach skill input listeners
    const skillInput = document.getElementById('skill-input');
    if (skillInput) {
      skillInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.value.trim()) {
          e.preventDefault();
          const skills = store.get('skills');
          skills.push(e.target.value.trim());
          store.set('skills', skills);
          refreshStep();
        }
      });
      skillInput.focus();
    }
  }
}

function refreshBuilder() {
  const stepContent = document.getElementById('step-content');
  const indicator = document.getElementById('step-indicator');

  if (stepContent) {
    stepContent.innerHTML = renderStep(currentStep);
  }
  if (indicator) {
    indicator.innerHTML = renderStepIndicator();
    // Re-attach step dot click handlers
    document.querySelectorAll('.step-dot').forEach(dot => {
      dot.addEventListener('click', () => {
        saveCurrentStep();
        currentStep = parseInt(dot.dataset.step);
        refreshBuilder();
      });
      dot.style.cursor = 'pointer';
    });
  }

  // Update nav buttons
  const prevBtn = document.getElementById('prev-btn');
  if (prevBtn) prevBtn.disabled = currentStep === 0;

  const nav = document.querySelector('.builder__nav');
  if (nav) {
    const nextArea = nav.querySelector('#next-btn, #finish-btn');
    if (nextArea) {
      if (currentStep < STEPS.length - 1) {
        nextArea.outerHTML = `<button class="btn btn-primary" id="next-btn">Next →</button>`;
        document.getElementById('next-btn')?.addEventListener('click', () => {
          saveCurrentStep();
          currentStep++;
          refreshBuilder();
        });
      } else {
        nextArea.outerHTML = `<button class="btn btn-primary" id="finish-btn">✦ Preview Resume</button>`;
        document.getElementById('finish-btn')?.addEventListener('click', () => {
          saveCurrentStep();
          window.location.hash = '#/preview';
        });
      }
    }

    const count = nav.querySelector('.builder__step-count');
    if (count) count.textContent = `${currentStep + 1} / ${STEPS.length}`;
  }

  // Re-attach skill input if on skills step
  const skillInput = document.getElementById('skill-input');
  if (skillInput) {
    skillInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.value.trim()) {
        e.preventDefault();
        const skills = store.get('skills');
        skills.push(e.target.value.trim());
        store.set('skills', skills);
        refreshStep();
      }
    });
  }
}

function showEnhancerModal(textarea) {
  const text = textarea.value;
  const suggestions = enhanceText(text);
  const modal = document.createElement('div');
  modal.className = 'modal-overlay';
  modal.id = 'enhancer-modal';
  modal.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3 class="modal-title">✦ AI Enhancement</h3>
        <button class="modal-close" id="close-enhancer">✕</button>
      </div>
      ${renderEnhancerModal(textarea.id, text)}
    </div>
  `;
  document.body.appendChild(modal);

  // Close
  document.getElementById('close-enhancer')?.addEventListener('click', () => modal.remove());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });

  // Apply buttons
  modal.querySelectorAll('.ai-apply-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.index);
      const suggestion = suggestions[idx];
      if (suggestion && suggestion.apply) {
        textarea.value = suggestion.apply(textarea.value);
        textarea.dispatchEvent(new Event('input', { bubbles: true }));
        showToast('Enhancement applied!', 'success');
        modal.remove();
      }
    });
  });
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function escAttr(val) {
  return (val || '').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escHtml(val) {
  const div = document.createElement('div');
  div.textContent = val;
  return div.innerHTML;
}

// ===== Builder Styles =====
export function injectBuilderStyles() {
  if (document.getElementById('builder-styles')) return;
  const style = document.createElement('style');
  style.id = 'builder-styles';
  style.textContent = `
    .builder {
      max-width: 800px;
      margin: 0 auto;
      padding: var(--space-2xl) var(--space-xl) var(--space-4xl);
    }

    .builder__header {
      text-align: center;
      margin-bottom: var(--space-lg);
    }

    .builder__title {
      font-size: var(--text-4xl);
      font-weight: 900;
      background: var(--gradient-primary);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: var(--space-sm);
    }

    .builder__subtitle {
      font-size: var(--text-lg);
      color: var(--text-secondary);
    }

    .builder__form-container {
      background: var(--bg-card);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-xl);
      padding: var(--space-2xl);
      margin-bottom: var(--space-2xl);
    }

    .builder__step-content {
      min-height: 300px;
    }

    .step-panel__title {
      font-size: var(--text-2xl);
      font-weight: 700;
      margin-bottom: var(--space-sm);
    }

    .step-panel__desc {
      font-size: var(--text-sm);
      color: var(--text-secondary);
      margin-bottom: var(--space-xl);
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: var(--space-lg);
    }

    .builder__nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: var(--space-xl);
      padding-top: var(--space-xl);
      border-top: 1px solid var(--border-color);
    }

    .builder__step-count {
      font-size: var(--text-sm);
      color: var(--text-muted);
      font-weight: 600;
      font-family: var(--font-mono);
    }

    /* Entry cards */
    .entry-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-lg);
      margin-bottom: var(--space-lg);
    }

    .entry-card {
      padding: var(--space-xl);
      animation: scaleIn 0.3s ease;
    }

    .entry-card__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--space-lg);
    }

    .entry-card__num {
      font-size: var(--text-sm);
      font-weight: 700;
      color: var(--accent-primary);
      font-family: var(--font-mono);
    }

    /* Simple lists */
    .simple-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      margin-bottom: var(--space-md);
    }

    .simple-list-item {
      display: flex;
      gap: var(--space-sm);
      align-items: center;
      animation: scaleIn 0.2s ease;
    }

    .simple-list-input {
      flex: 1;
    }

    /* Template cards */
    .builder__template-section {
      margin-bottom: var(--space-2xl);
    }

    .builder__template-title {
      font-size: var(--text-xl);
      font-weight: 700;
      margin-bottom: var(--space-lg);
      text-align: center;
    }

    .template-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-lg);
    }

    .template-card {
      text-align: center;
      padding: var(--space-xl);
      background: var(--bg-card);
      border: 2px solid var(--border-color);
      border-radius: var(--radius-lg);
      cursor: pointer;
      transition: all var(--transition-base);
    }

    .template-card:hover {
      border-color: var(--border-hover);
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
    }

    .template-card--selected {
      border-color: var(--accent-primary);
      box-shadow: var(--shadow-glow);
      background: rgba(102, 126, 234, 0.08);
    }

    .template-card__preview {
      font-size: 3rem;
      margin-bottom: var(--space-md);
      opacity: 0.7;
    }

    .template-card--selected .template-card__preview {
      opacity: 1;
    }

    .template-card__name {
      font-size: var(--text-base);
      font-weight: 700;
      margin-bottom: var(--space-xs);
    }

    .template-card__desc {
      font-size: var(--text-xs);
      color: var(--text-muted);
      margin-bottom: var(--space-sm);
    }

    /* Actions */
    .builder__actions {
      display: flex;
      gap: var(--space-md);
      justify-content: center;
      flex-wrap: wrap;
    }

    /* Skill quick add */
    .skill-quick-add {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-sm);
    }

    @media (max-width: 768px) {
      .form-grid {
        grid-template-columns: 1fr;
      }

      .template-grid {
        grid-template-columns: 1fr;
      }

      .builder__actions {
        flex-direction: column;
        align-items: center;
      }
    }
  `;
  document.head.appendChild(style);
}
