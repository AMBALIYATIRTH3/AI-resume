/* ============================================
   STORE — Central State Manager
   ============================================ */

const STORAGE_KEY = 'resumeai_data';

const defaultData = {
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    linkedin: '',
    website: ''
  },
  education: [],
  skills: [],
  experience: [],
  projects: [],
  certifications: [],
  achievements: [],
  selectedTemplate: 'modern',
  theme: 'dark'
};

class Store {
  constructor() {
    this.listeners = [];
    this.data = this.load();
  }

  load() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...defaultData, ...parsed };
      }
    } catch (e) {
      console.warn('Failed to load saved data:', e);
    }
    return { ...defaultData };
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn('Failed to save data:', e);
    }
  }

  get(key) {
    return this.data[key];
  }

  set(key, value) {
    this.data[key] = value;
    this.save();
    this.notify(key);
  }

  update(key, updater) {
    this.data[key] = updater(this.data[key]);
    this.save();
    this.notify(key);
  }

  getAll() {
    return { ...this.data };
  }

  reset() {
    this.data = { ...defaultData };
    this.save();
    this.notify('*');
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify(key) {
    this.listeners.forEach(listener => listener(key, this.data));
  }

  // Check if user has any data filled
  hasData() {
    const p = this.data.personal;
    return !!(p.fullName || p.email || this.data.education.length ||
      this.data.experience.length || this.data.skills.length);
  }
}

export const store = new Store();
export default store;
