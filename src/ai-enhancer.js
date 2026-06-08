/* ============================================
   AI ENHANCER — Rule-based text enhancement
   ============================================ */

const POWER_VERBS = {
  'helped': ['facilitated', 'enabled', 'empowered', 'supported'],
  'managed': ['orchestrated', 'spearheaded', 'directed', 'oversaw'],
  'worked on': ['developed', 'engineered', 'crafted', 'implemented'],
  'made': ['produced', 'constructed', 'designed', 'created'],
  'did': ['executed', 'accomplished', 'delivered', 'achieved'],
  'used': ['leveraged', 'utilized', 'employed', 'harnessed'],
  'improved': ['enhanced', 'optimized', 'streamlined', 'elevated'],
  'led': ['spearheaded', 'championed', 'pioneered', 'directed'],
  'started': ['initiated', 'launched', 'established', 'founded'],
  'got': ['acquired', 'secured', 'obtained', 'earned'],
  'changed': ['transformed', 'revamped', 'redesigned', 'overhauled'],
  'built': ['architected', 'engineered', 'constructed', 'developed'],
  'fixed': ['resolved', 'remedied', 'rectified', 'debugged'],
  'wrote': ['authored', 'composed', 'crafted', 'documented'],
  'ran': ['executed', 'administered', 'operated', 'facilitated'],
  'talked': ['communicated', 'presented', 'collaborated', 'liaised'],
  'taught': ['mentored', 'instructed', 'guided', 'coached'],
  'created': ['designed', 'developed', 'established', 'formulated'],
  'responsible for': ['accountable for', 'drove', 'led', 'owned'],
  'was in charge of': ['oversaw', 'directed', 'managed', 'supervised'],
  'worked with': ['collaborated with', 'partnered with', 'coordinated with'],
  'came up with': ['conceptualized', 'devised', 'formulated', 'ideated'],
  'put together': ['assembled', 'compiled', 'organized', 'curated'],
  'looked at': ['analyzed', 'assessed', 'evaluated', 'reviewed'],
  'handled': ['administered', 'coordinated', 'managed', 'processed'],
  'increased': ['amplified', 'boosted', 'accelerated', 'maximized'],
  'decreased': ['minimized', 'reduced', 'streamlined', 'optimized'],
  'set up': ['established', 'configured', 'implemented', 'deployed']
};

const QUANTIFY_PATTERNS = [
  { pattern: /increased|improved|boosted|grew|enhanced/i, suggestion: 'Add a percentage or number (e.g., "by 25%")' },
  { pattern: /reduced|decreased|minimized|cut|lowered/i, suggestion: 'Add a metric (e.g., "by 30%" or "saving $10K annually")' },
  { pattern: /managed|led|supervised|oversaw/i, suggestion: 'Add team size (e.g., "a team of 8 engineers")' },
  { pattern: /developed|built|created|designed/i, suggestion: 'Add impact (e.g., "serving 10K+ users")' },
  { pattern: /saved|generated|revenue/i, suggestion: 'Add dollar amount (e.g., "$50K in revenue")' }
];

const SKILL_KEYWORDS = {
  'javascript': 'JavaScript', 'python': 'Python', 'react': 'React',
  'node': 'Node.js', 'html': 'HTML', 'css': 'CSS',
  'typescript': 'TypeScript', 'sql': 'SQL', 'git': 'Git',
  'docker': 'Docker', 'aws': 'AWS', 'api': 'REST APIs',
  'agile': 'Agile', 'scrum': 'Scrum', 'machine learning': 'Machine Learning',
  'data analysis': 'Data Analysis', 'java': 'Java', 'c++': 'C++',
  'mongodb': 'MongoDB', 'postgresql': 'PostgreSQL', 'redis': 'Redis',
  'kubernetes': 'Kubernetes', 'ci/cd': 'CI/CD', 'figma': 'Figma',
  'photoshop': 'Photoshop', 'excel': 'Excel', 'tableau': 'Tableau',
  'tensorflow': 'TensorFlow', 'pytorch': 'PyTorch', 'angular': 'Angular',
  'vue': 'Vue.js', 'next.js': 'Next.js', 'flutter': 'Flutter',
  'swift': 'Swift', 'kotlin': 'Kotlin', 'rust': 'Rust', 'go': 'Go'
};

export function enhanceText(text) {
  const suggestions = [];
  const lowerText = text.toLowerCase();

  // 1. Power verb replacements
  for (const [weak, strong] of Object.entries(POWER_VERBS)) {
    const regex = new RegExp(`\\b${weak}\\b`, 'gi');
    if (regex.test(text)) {
      const replacement = strong[Math.floor(Math.random() * strong.length)];
      suggestions.push({
        type: 'power_verb',
        icon: '💪',
        label: 'Stronger verb',
        original: weak,
        suggestion: replacement,
        description: `Replace "${weak}" with "${replacement}" for more impact`,
        apply: (t) => t.replace(regex, replacement)
      });
    }
  }

  // 2. Quantification suggestions
  for (const { pattern, suggestion } of QUANTIFY_PATTERNS) {
    if (pattern.test(text)) {
      const hasNumbers = /\d+/.test(text);
      if (!hasNumbers) {
        suggestions.push({
          type: 'quantify',
          icon: '📊',
          label: 'Add metrics',
          description: suggestion,
          apply: null // Manual edit needed
        });
      }
    }
  }

  // 3. Bullet point formatting
  if (text.length > 80 && !text.includes('\n') && !text.startsWith('•')) {
    const sentences = text.split(/\.\s+/).filter(s => s.trim().length > 0);
    if (sentences.length >= 2) {
      suggestions.push({
        type: 'format',
        icon: '📝',
        label: 'Format as bullets',
        description: 'Break into bullet points for better readability',
        apply: (t) => sentences.map(s => `• ${s.trim().replace(/\.$/, '')}`).join('\n')
      });
    }
  }

  // 4. Professional tone
  const casualPhrases = [
    { find: /\bi think\b/gi, replace: 'I believe', desc: '"I believe" sounds more confident' },
    { find: /\ba lot of\b/gi, replace: 'numerous', desc: '"numerous" is more professional' },
    { find: /\bgot\b/gi, replace: 'received', desc: '"received" is more formal' },
    { find: /\bpretty good\b/gi, replace: 'proficient', desc: '"proficient" is more professional' },
    { find: /\breally good\b/gi, replace: 'highly skilled', desc: '"highly skilled" sounds stronger' },
    { find: /\betc\b\.?/gi, replace: 'among others', desc: 'Avoid "etc." in professional writing' }
  ];

  for (const phrase of casualPhrases) {
    if (phrase.find.test(text)) {
      suggestions.push({
        type: 'tone',
        icon: '✨',
        label: 'Professional tone',
        description: phrase.desc,
        apply: (t) => t.replace(phrase.find, phrase.replace)
      });
    }
  }

  // 5. Skill extraction
  const extractedSkills = [];
  for (const [keyword, name] of Object.entries(SKILL_KEYWORDS)) {
    if (lowerText.includes(keyword)) {
      extractedSkills.push(name);
    }
  }
  if (extractedSkills.length > 0) {
    suggestions.push({
      type: 'skills',
      icon: '🏷️',
      label: 'Skills detected',
      description: `Consider adding these skills: ${extractedSkills.join(', ')}`,
      skills: extractedSkills,
      apply: null
    });
  }

  return suggestions;
}

export function renderEnhancerModal(textareaId, currentText, onApply) {
  const suggestions = enhanceText(currentText);

  if (suggestions.length === 0) {
    return `
      <div class="ai-enhancer-empty">
        <div style="font-size: 2.5rem; margin-bottom: var(--space-md);">✅</div>
        <h3 style="margin-bottom: var(--space-sm);">Looking Great!</h3>
        <p style="color: var(--text-secondary); font-size: var(--text-sm);">
          Your text is already well-written. No suggestions at this time.
        </p>
      </div>
    `;
  }

  return `
    <div class="ai-enhancer-results">
      <div class="ai-enhancer-header">
        <span class="badge badge-primary">✦ ${suggestions.length} suggestion${suggestions.length > 1 ? 's' : ''}</span>
      </div>
      <div class="ai-enhancer-list">
        ${suggestions.map((s, i) => `
          <div class="ai-suggestion-item" data-index="${i}">
            <div class="ai-suggestion-icon">${s.icon}</div>
            <div class="ai-suggestion-content">
              <div class="ai-suggestion-label">${s.label}</div>
              <div class="ai-suggestion-desc">${s.description}</div>
            </div>
            ${s.apply ? `<button class="btn btn-sm btn-success ai-apply-btn" data-index="${i}">Apply</button>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// CSS for enhancer (injected once)
export function injectEnhancerStyles() {
  if (document.getElementById('ai-enhancer-styles')) return;
  const style = document.createElement('style');
  style.id = 'ai-enhancer-styles';
  style.textContent = `
    .ai-enhance-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.15), rgba(118, 75, 162, 0.15));
      border: 1px solid rgba(102, 126, 234, 0.3);
      border-radius: var(--radius-full);
      font-size: var(--text-xs);
      font-weight: 600;
      color: var(--accent-primary);
      cursor: pointer;
      transition: all var(--transition-base);
    }
    .ai-enhance-btn:hover {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.25), rgba(118, 75, 162, 0.25));
      transform: translateY(-1px);
      box-shadow: 0 0 12px rgba(102, 126, 234, 0.2);
    }
    .ai-enhancer-results { padding: var(--space-md) 0; }
    .ai-enhancer-header { margin-bottom: var(--space-md); }
    .ai-enhancer-list { display: flex; flex-direction: column; gap: var(--space-sm); }
    .ai-suggestion-item {
      display: flex;
      align-items: center;
      gap: var(--space-md);
      padding: var(--space-md);
      background: var(--bg-tertiary);
      border-radius: var(--radius-md);
      border: 1px solid var(--border-color);
      transition: border-color var(--transition-fast);
    }
    .ai-suggestion-item:hover { border-color: var(--border-hover); }
    .ai-suggestion-icon { font-size: 1.5rem; flex-shrink: 0; }
    .ai-suggestion-content { flex: 1; }
    .ai-suggestion-label { font-size: var(--text-sm); font-weight: 600; margin-bottom: 2px; }
    .ai-suggestion-desc { font-size: var(--text-xs); color: var(--text-secondary); }
    .ai-enhancer-empty { text-align: center; padding: var(--space-2xl); }
  `;
  document.head.appendChild(style);
}
