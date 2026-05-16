const FEATURES = {
  japaneseModule: false,
  voiceNotes: true,
  analytics: true,
  gamification: true,
  focusMode: true,
  healthTracking: true,
  calendar: true,
  goals: true
};

const APP_NAME = 'ZENITH OS';
const DB_NAME = 'ZenithDB';
const DB_STORES = [
  'settings', 'tasks', 'calendarEntries', 'subjects', 'journal', 'goals', 'health', 'gamification', 'analytics', 'habits', 'moods', 'focusSessions', 'notifications', 'achievements', 'backups'
];

const DEFAULT_STATE = {
  settings: {
    theme: 'Ocean',
    primaryColor: '#52c7ff',
    fontScale: 1,
    radiusScale: 1,
    reduceMotion: false,
    compactMode: false,
    pinLock: null
  },
  tasks: [],
  calendarEntries: [],
  subjects: [],
  journal: [],
  goals: [],
  health: { energy: 82, sleep: 79, wellness: 88, mood: 7.8 },
  gamification: { xp: 4820, level: 12, streak: 14, unlocked: [] },
  analytics: { productivity: [], focus: [], mood: [] },
  habits: [],
  moods: [],
  focusSessions: [],
  notifications: [],
  achievements: [],
  backups: []
};

const DEMO_DATA = {
  tasks: [
    { id: 't1', title: 'Finalize quarterly strategy brief', description: 'Prepare the premium plan and runway narrative for Monday.', priority: 'High', due: 'today', tags: ['Strategy', 'Urgent'], completed: false, recurring: 'Weekly', subtasks: ['Outline objective', 'Gather metrics', 'Finalize deck'], createdAt: Date.now() - 86400000 },
    { id: 't2', title: 'Design momentum dashboard', description: 'Wireframe the overview with streaks, badges and focus progress.', priority: 'Medium', due: 'tomorrow', tags: ['Design', 'Product'], completed: false, recurring: null, subtasks: ['Create grid', 'Add progress rings'], createdAt: Date.now() - 172800000 },
    { id: 't3', title: 'Review team reflections', description: 'Capture insights from the weekly retrospective and set next actions.', priority: 'High', due: 'today', tags: ['Team'], completed: false, recurring: 'Weekly', subtasks: ['Summarize notes', 'Share summary'], createdAt: Date.now() - 43200000 },
    { id: 't4', title: 'Habits audit', description: 'Inspect streaks and update the habit plan for focus and sleep.', priority: 'Low', due: 'next', tags: ['Habits', 'Wellness'], completed: true, recurring: 'Daily', subtasks: ['Track completion', 'Adjust targets'], createdAt: Date.now() - 259200000 }
  ],
  calendarEntries: [
    { id: 'e1', date: '2026-05-18', title: 'Productivity sync', level: 3 },
    { id: 'e2', date: '2026-05-19', title: 'Focus sprint', level: 4 },
    { id: 'e3', date: '2026-05-21', title: 'Creative review', level: 2 },
    { id: 'e4', date: '2026-05-23', title: 'Health-check ritual', level: 1 }
  ],
  subjects: [
    { id: 's1', name: 'Product Strategy', mastery: 84, exams: ['Launch review'], countdown: 8, weakness: 'Roadmap', trend: [62, 68, 74, 80, 84] },
    { id: 's2', name: 'Focus Systems', mastery: 77, exams: ['Sprint audit'], countdown: 12, weakness: 'Deep work', trend: [55, 60, 70, 73, 77] },
    { id: 's3', name: 'Wellness Design', mastery: 91, exams: ['Week review'], countdown: 5, weakness: 'Morning ritual', trend: [72, 78, 84, 89, 91] }
  ],
  journal: [
    { id: 'j1', date: '2026-05-15', mood: 'Calm', content: 'Built a more elegant habit rhythm today. The system feels grounded and sustainable.' },
    { id: 'j2', date: '2026-05-14', mood: 'Inspired', content: 'Created premium visuals for the dashboard and polished the onboarding flow.' }
  ],
  goals: [
    { id: 'g1', title: 'Launch Zenith pilot', progress: 92, targetDate: '2026-05-26', category: 'Launch' },
    { id: 'g2', title: 'Complete focus mastery', progress: 68, targetDate: '2026-06-03', category: 'Personal' },
    { id: 'g3', title: 'Build analytics suite', progress: 81, targetDate: '2026-05-30', category: 'Product' }
  ],
  gamification: { xp: 4820, level: 12, streak: 14, unlocked: ['First Sprint', 'Daily Streak', 'Elite Mindset'] },
  analytics: {
    productivity: [72, 76, 81, 85, 88, 90, 86],
    focus: [2, 2.8, 3.1, 3.6, 4.2, 4.5, 4.8],
    mood: [7.2, 7.6, 7.9, 8.1, 8.4, 8.5, 8.7]
  },
  habits: [
    { id: 'h1', title: 'Morning review', streak: 13, consistency: 92 },
    { id: 'h2', title: 'Evening reset', streak: 6, consistency: 78 },
    { id: 'h3', title: 'Priority planning', streak: 11, consistency: 89 }
  ],
  focusSessions: [
    { id: 'f1', date: '2026-05-15', duration: 45, type: 'Pomodoro' },
    { id: 'f2', date: '2026-05-14', duration: 30, type: 'Ambient' }
  ],
  achievements: [
    { id: 'a1', title: 'Launchpad', description: 'Complete your first major plan.', tier: 'Rare' },
    { id: 'a2', title: 'Streak Guardian', description: 'Keep a 7-day habit streak.', tier: 'Epic' },
    { id: 'a3', title: 'Focus Flame', description: 'Finish 5 focus sessions.', tier: 'Rare' },
    { id: 'a4', title: 'Zenith Explorer', description: 'Visit every module once.', tier: 'Legendary' },
    { id: 'a5', title: 'Analytics Ace', description: 'Review your productivity report.', tier: 'Uncommon' },
    { id: 'a6', title: 'Reflective Mind', description: 'Write 3 journal entries.', tier: 'Uncommon' },
    { id: 'a7', title: 'Health Steward', description: 'Log mood 5 times.', tier: 'Rare' },
    { id: 'a8', title: 'Goal Crusher', description: 'Complete a major milestone.', tier: 'Epic' },
    { id: 'a9', title: 'Daily Pulse', description: 'Open Zen mode daily.', tier: 'Rare' },
    { id: 'a10', title: 'Sync Master', description: 'Use offline and online sync seamlessly.', tier: 'Uncommon' },
    { id: 'a11', title: 'Cohesive Flow', description: 'Finish 10 tasks in a week.', tier: 'Epic' },
    { id: 'a12', title: 'Clear Vision', description: 'Set a new priority goal.', tier: 'Uncommon' },
    { id: 'a13', title: 'Focus Sage', description: 'Maintain a 4-hour focus week.', tier: 'Rare' },
    { id: 'a14', title: 'Prime Strategist', description: 'Complete a planning sprint.', tier: 'Rare' },
    { id: 'a15', title: 'Balanced Life', description: 'Update health and habits together.', tier: 'Epic' },
    { id: 'a16', title: 'Wave Rider', description: 'Navigate the command palette with speed.', tier: 'Rare' },
    { id: 'a17', title: 'Crystal Clear', description: 'Export your journal successfully.', tier: 'Rare' },
    { id: 'a18', title: 'Surveyor', description: 'Inspect analytics charts twice.', tier: 'Uncommon' },
    { id: 'a19', title: 'Mindful Architect', description: 'Create a weekly mission plan.', tier: 'Rare' },
    { id: 'a20', title: 'Zenith Legend', description: 'Earn your first elite badge.', tier: 'Legendary' }
  ],
  moods: [
    { date: '2026-05-12', score: 7.2 },
    { date: '2026-05-13', score: 7.6 },
    { date: '2026-05-14', score: 7.9 },
    { date: '2026-05-15', score: 8.1 },
    { date: '2026-05-16', score: 8.4 }
  ]
};

const THEMES = {
  Light: {
    '--bg': 'rgba(248, 250, 253, 0.96)',
    '--panel': 'rgba(255,255,255,0.92)',
    '--panel-strong': 'rgba(255,255,255,0.98)',
    '--border': 'rgba(15, 23, 42, 0.08)',
    '--card': 'rgba(255,255,255,0.96)',
    '--text': '#09131f',
    '--muted': '#5c6d7a',
    '--accent': '#3e8cff',
    '--accent-strong': '#0f6cd2',
    '--shadow': '0 24px 80px rgba(20, 45, 75, 0.12)',
    '--glow': '0 0 32px rgba(62, 142, 255, 0.12)'
  },
  Dark: {
    '--bg': 'rgba(8, 14, 26, 0.98)',
    '--panel': 'rgba(12, 20, 36, 0.94)',
    '--panel-strong': 'rgba(10, 16, 28, 0.96)',
    '--border': 'rgba(255, 255, 255, 0.08)',
    '--card': 'rgba(12, 20, 36, 0.92)',
    '--text': '#e9f4ff',
    '--muted': '#9bb7d6',
    '--accent': '#52c7ff',
    '--accent-strong': '#81ddff',
    '--shadow': '0 32px 120px rgba(0, 25, 68, 0.22)',
    '--glow': '0 0 36px rgba(82, 199, 255, 0.12)'
  },
  AMOLED: {
    '--bg': '#040608',
    '--panel': 'rgba(8, 11, 19, 0.96)',
    '--panel-strong': 'rgba(5, 7, 12, 0.98)',
    '--border': 'rgba(82, 199, 255, 0.18)',
    '--card': 'rgba(12, 16, 28, 0.96)',
    '--text': '#f3f9ff',
    '--muted': '#8cb7d7',
    '--accent': '#4bb9ff',
    '--accent-strong': '#7fd8ff',
    '--shadow': '0 28px 100px rgba(0, 0, 0, 0.28)',
    '--glow': '0 0 42px rgba(67, 184, 255, 0.18)'
  },
  Ocean: {
    '--bg': 'rgba(5, 11, 24, 0.96)',
    '--panel': 'rgba(11, 18, 34, 0.92)',
    '--panel-strong': 'rgba(9, 14, 26, 0.96)',
    '--border': 'rgba(82, 199, 255, 0.12)',
    '--card': 'rgba(11, 18, 34, 0.95)',
    '--text': '#e9f4ff',
    '--muted': '#99bbd5',
    '--accent': '#58c3ff',
    '--accent-strong': '#8ce6ff',
    '--shadow': '0 30px 96px rgba(2, 18, 40, 0.3)',
    '--glow': '0 0 42px rgba(82, 199, 255, 0.14)'
  },
  Nature: {
    '--bg': 'rgba(8, 20, 12, 0.96)',
    '--panel': 'rgba(12, 30, 18, 0.94)',
    '--panel-strong': 'rgba(9, 22, 14, 0.98)',
    '--border': 'rgba(110, 205, 145, 0.16)',
    '--card': 'rgba(14, 32, 20, 0.96)',
    '--text': '#ecf6ea',
    '--muted': '#9ac7af',
    '--accent': '#79d88b',
    '--accent-strong': '#b1ebbd',
    '--shadow': '0 30px 96px rgba(0, 18, 24, 0.26)',
    '--glow': '0 0 40px rgba(125, 211, 133, 0.14)'
  },
  Cyberpunk: {
    '--bg': 'rgba(11, 7, 18, 0.96)',
    '--panel': 'rgba(20, 10, 28, 0.94)',
    '--panel-strong': 'rgba(14, 6, 22, 0.98)',
    '--border': 'rgba(255, 71, 255, 0.14)',
    '--card': 'rgba(18, 12, 34, 0.96)',
    '--text': '#fdf6ff',
    '--muted': '#b094c2',
    '--accent': '#dd5bff',
    '--accent-strong': '#ff8bff',
    '--shadow': '0 32px 110px rgba(102, 12, 153, 0.28)',
    '--glow': '0 0 48px rgba(221, 91, 255, 0.16)'
  }
};

const ELEMENTS = {
  appShell: document.getElementById('appShell'),
  offlineBadge: document.getElementById('offlineBadge'),
  syncBadge: document.getElementById('syncBadge'),
  navItems: Array.from(document.querySelectorAll('.nav-item')),
  panels: Array.from(document.querySelectorAll('.content-panel')),
  quickActions: Array.from(document.querySelectorAll('[data-action]')),
  taskSearch: document.getElementById('taskSearch'),
  taskList: document.getElementById('taskList'),
  achievementGrid: document.getElementById('achievementGrid'),
  missionList: document.getElementById('missionList'),
  subjectGrid: document.getElementById('subjectGrid'),
  goalGrid: document.getElementById('goalGrid'),
  journalList: document.getElementById('journalList'),
  calendarGrid: document.getElementById('calendarGrid'),
  eventTimeline: document.getElementById('eventTimeline'),
  productivityChart: document.getElementById('productivityChart'),
  focusChart: document.getElementById('focusChart'),
  moodChart: document.getElementById('moodChart'),
  commandPalette: document.getElementById('commandPalette'),
  paletteSearch: document.getElementById('paletteSearch'),
  commandList: document.getElementById('commandList'),
  settingsModal: document.getElementById('settingsModal'),
  themeSelect: document.getElementById('themeSelect'),
  primaryColor: document.getElementById('primaryColor'),
  fontScale: document.getElementById('fontScale'),
  radiusScale: document.getElementById('radiusScale'),
  motionToggle: document.getElementById('motionToggle'),
  compactToggle: document.getElementById('compactToggle'),
  exportData: document.getElementById('exportData'),
  resetData: document.getElementById('resetData'),
  settingsButton: document.getElementById('settingsButton'),
  closeSettings: document.getElementById('closeSettings'),
  commandPaletteButton: document.getElementById('commandPaletteButton'),
  closePalette: document.getElementById('closePalette'),
  newTaskButton: document.getElementById('newTaskButton'),
  newJournalEntry: document.getElementById('newJournalEntry'),
  exportJournal: document.getElementById('exportJournal'),
  journalEditor: document.getElementById('journalEditor'),
  closeJournalEditor: document.getElementById('closeJournalEditor'),
  saveJournal: document.getElementById('saveJournal'),
  discardJournal: document.getElementById('discardJournal'),
  journalText: document.getElementById('journalText'),
  journalMoodSelect: document.getElementById('journalMoodSelect'),
  voiceNotesControls: document.getElementById('voiceNotesControls'),
  fabAction: document.getElementById('fabAction'),
  fabMenu: document.getElementById('fabMenu'),
  startFocusButton: document.getElementById('startFocusButton'),
  prevMonth: document.getElementById('prevMonth'),
  nextMonth: document.getElementById('nextMonth'),
  focusTimer: document.getElementById('focusTimer'),
  focusPhase: document.getElementById('focusPhase'),
  sessionCount: document.getElementById('sessionCount'),
  sessionTotal: document.getElementById('sessionTotal'),
  xpCount: document.getElementById('xpCount'),
  streakCount: document.getElementById('streakCount'),
  focusHours: document.getElementById('focusHours'),
  progressPercent: document.getElementById('progressPercent'),
  deadlineCount: document.getElementById('deadlineCount'),
  habitScore: document.getElementById('habitScore'),
  moodScore: document.getElementById('moodScore'),
  taskFocusScore: document.getElementById('taskFocusScore'),
  journalMood: document.getElementById('journalMood'),
  energyScore: document.getElementById('energyScore'),
  sleepScore: document.getElementById('sleepScore'),
  wellnessScore: document.getElementById('wellnessScore'),
  toastContainer: document.getElementById('toastContainer')
};

const UTILS = {
  clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  },
  safeParse(value, fallback) {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  },
  clone(value) {
    try {
      return structuredClone(value);
    } catch {
      return JSON.parse(JSON.stringify(value));
    }
  },
  formatDate(dateString) {
    const date = new Date(dateString);
    if (Number.isNaN(date.valueOf())) return dateString;
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  },
  createElement(tag, options = {}) {
    const el = document.createElement(tag);
    Object.entries(options).forEach(([key, value]) => {
      if (key === 'className') el.className = value;
      else if (key === 'text') el.textContent = value;
      else if (key === 'html') el.innerHTML = value;
      else if (key === 'attrs') Object.entries(value).forEach(([name, attr]) => el.setAttribute(name, attr));
    });
    return el;
  },
  debounce(fn, wait) {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => fn(...args), wait);
    };
  },
  throttle(fn, limit) {
    let waiting = false;
    return (...args) => {
      if (!waiting) {
        fn(...args);
        waiting = true;
        setTimeout(() => (waiting = false), limit);
      }
    };
  },
  isTouch() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }
};

class EventBus {
  constructor() {
    this.events = new Map();
  }
  on(event, listener) {
    if (!this.events.has(event)) this.events.set(event, []);
    this.events.get(event).push(listener);
  }
  off(event, listener) {
    const list = this.events.get(event);
    if (!list) return;
    this.events.set(event, list.filter((item) => item !== listener));
  }
  emit(event, payload) {
    (this.events.get(event) || []).forEach((listener) => listener(payload));
  }
}

class StorageManager {
  constructor(eventBus) {
    this.eventBus = eventBus;
    this.db = null;
    this.online = navigator.onLine;
    this.offlineQueue = UTILS.safeParse(localStorage.getItem('ZenithOfflineQueue'), []) || [];
    this.isIndexed = false;
    this.init();
  }
  async init() {
    window.addEventListener('online', () => {
      this.online = true;
      this.eventBus.emit('network:online');
      this.syncQueue();
    }, { passive: true });
    window.addEventListener('offline', () => {
      this.online = false;
      this.eventBus.emit('network:offline');
    }, { passive: true });
    try {
      await this.open();
      this.isIndexed = true;
      this.eventBus.emit('storage:ready');
    } catch (error) {
      console.warn('IndexedDB unavailable, falling back to localStorage.', error);
      this.isIndexed = false;
    }
  }
  open() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('IndexedDB unsupported'));
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        DB_STORES.forEach((store) => {
          if (!db.objectStoreNames.contains(store)) {
            db.createObjectStore(store, { keyPath: 'id' });
          }
        });
      };
      request.onsuccess = (event) => {
        this.db = event.target.result;
        resolve();
      };
      request.onerror = () => reject(request.error);
    });
  }
  async get(store, id) {
    if (this.isIndexed) {
      return new Promise((resolve) => {
        const tx = this.db.transaction(store, 'readonly');
        const req = tx.objectStore(store).get(id);
        req.onsuccess = () => resolve(req.result ? req.result.data : null);
        req.onerror = () => resolve(null);
      });
    }
    return UTILS.safeParse(localStorage.getItem(`${DB_NAME}:${store}:${id}`), null);
  }
  async getAll(store) {
    if (this.isIndexed) {
      return new Promise((resolve) => {
        const tx = this.db.transaction(store, 'readonly');
        const req = tx.objectStore(store).getAll();
        req.onsuccess = () => resolve(req.result.map((item) => item.data));
        req.onerror = () => resolve([]);
      });
    }
    return Object.keys(localStorage)
      .filter((key) => key.startsWith(`${DB_NAME}:${store}:`))
      .map((key) => UTILS.safeParse(localStorage.getItem(key), null))
      .filter(Boolean);
  }
  async set(store, id, data) {
    const payload = { id, data };
    if (this.online) {
      if (this.isIndexed) {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(store, 'readwrite');
          tx.objectStore(store).put(payload);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      }
      localStorage.setItem(`${DB_NAME}:${store}:${id}`, JSON.stringify(data));
    } else {
      this.offlineQueue.push({ store, id, data });
      localStorage.setItem('ZenithOfflineQueue', JSON.stringify(this.offlineQueue));
    }
  }
  async delete(store, id) {
    if (this.online) {
      if (this.isIndexed) {
        return new Promise((resolve, reject) => {
          const tx = this.db.transaction(store, 'readwrite');
          tx.objectStore(store).delete(id);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
        });
      }
      localStorage.removeItem(`${DB_NAME}:${store}:${id}`);
    } else {
      this.offlineQueue.push({ store, id, data: null, delete: true });
      localStorage.setItem('ZenithOfflineQueue', JSON.stringify(this.offlineQueue));
    }
  }
  async syncQueue() {
    if (!this.online || !this.offlineQueue.length) return;
    const queue = UTILS.clone(this.offlineQueue);
    this.offlineQueue = [];
    localStorage.removeItem('ZenithOfflineQueue');
    for (const item of queue) {
      if (item.delete) await this.delete(item.store, item.id);
      else await this.set(item.store, item.id, item.data);
    }
    this.eventBus.emit('storage:synced');
  }
  async loadInitial() {
    const promises = DB_STORES.map(async (store) => {
      if (store === 'settings') {
        const saved = await this.get(store, 'core');
        return { store, data: saved || DEFAULT_STATE[store] };
      }
      const list = await this.getAll(store);
      return { store, data: list.length ? list : DEMO_DATA[store] || DEFAULT_STATE[store] };
    });
    const values = await Promise.all(promises);
    return values.reduce((acc, item) => ({ ...acc, [item.store]: item.data }), {});
  }
  async exportAll() {
    const payload = {};
    for (const store of DB_STORES) {
      payload[store] = await this.getAll(store);
    }
    return payload;
  }
}

class StateManager {
  constructor(initialState, eventBus, storage) {
    this.eventBus = eventBus;
    this.storage = storage;
    this.history = [];
    this.future = [];
    this.maxSnapshots = 50;
    this.state = this.createProxy(UTILS.clone(initialState));
    this.pushSnapshot();
  }
  createProxy(object) {
    if (object === null || typeof object !== 'object') return object;
    return new Proxy(object, {
      set: (target, key, value) => {
        const current = target[key];
        if (current === value) return true;
        target[key] = this.createProxy(value);
        this.pushSnapshot();
        this.eventBus.emit('state:updated', this.snapshot());
        return true;
      },
      deleteProperty: (target, key) => {
        delete target[key];
        this.pushSnapshot();
        this.eventBus.emit('state:updated', this.snapshot());
        return true;
      }
    });
  }
  pushSnapshot() {
    const snapshot = this.snapshot();
    this.history.push(snapshot);
    if (this.history.length > this.maxSnapshots) this.history.shift();
    this.future = [];
    this.saveCache(snapshot);
  }
  snapshot() {
    return UTILS.clone(this.state);
  }
  async undo() {
    if (this.history.length < 2) return;
    const last = this.history.pop();
    this.future.push(last);
    const previous = this.history[this.history.length - 1];
    this.state = this.createProxy(previous);
    this.eventBus.emit('state:updated', this.snapshot());
    this.saveCache(previous);
  }
  async redo() {
    if (!this.future.length) return;
    const next = this.future.pop();
    this.history.push(next);
    this.state = this.createProxy(next);
    this.eventBus.emit('state:updated', this.snapshot());
    this.saveCache(next);
  }
  async saveCache(snapshot) {
    try {
      await this.storage.set('settings', 'stateCache', snapshot);
    } catch {
      localStorage.setItem('ZenithStateCache', JSON.stringify(snapshot));
    }
  }
  async recover() {
    const cached = await this.storage.get('settings', 'stateCache');
    if (cached) {
      this.state = this.createProxy(cached);
      this.pushSnapshot();
      this.eventBus.emit('state:recovered', this.snapshot());
    }
  }
}

class ThemeManager {
  constructor(eventBus) {
    this.eventBus = eventBus;
    this.applyTheme(DEFAULT_STATE.settings.theme);
    this.applyScale(DEFAULT_STATE.settings.fontScale);
    this.applyRadius(DEFAULT_STATE.settings.radiusScale);
  }
  applyTheme(name) {
    const theme = THEMES[name] || THEMES.Ocean;
    Object.entries(theme).forEach(([key, value]) => {
      document.documentElement.style.setProperty(key, value);
    });
    this.eventBus.emit('theme:changed', name);
  }
  applyPrimaryColor(color) {
    document.documentElement.style.setProperty('--accent', color);
    document.documentElement.style.setProperty('--accent-strong', color);
  }
  applyScale(scale) {
    document.documentElement.style.fontSize = `${scale * 100}%`;
  }
  applyRadius(scale) {
    document.documentElement.style.setProperty('--radius', `${24 * scale}px`);
    document.documentElement.style.setProperty('--radius-sm', `${16 * scale}px`);
  }
}

class NotificationManager {
  constructor(eventBus) {
    this.eventBus = eventBus;
    this.installPrompt = null;
    this.registerInstallPrompt();
    this.eventBus.on('network:offline', () => this.toast('You are offline. Changes will sync when back online.', 'warning'));
    this.eventBus.on('network:online', () => this.toast('Online. Syncing your changes.', 'success'));
    this.eventBus.on('storage:synced', () => this.toast('Offline queue synchronized.', 'success'));
  }
  toast(message, type = 'neutral') {
    const toast = UTILS.createElement('div', { className: `toast toast-${type}`, text: message });
    toast.setAttribute('role', 'status');
    ELEMENTS.toastContainer.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('visible'));
    setTimeout(() => {
      toast.classList.remove('visible');
      toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 3600);
  }
  registerInstallPrompt() {
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      this.installPrompt = event;
      this.toast('Zenith OS can be installed to your device.', 'success');
    });
  }
  async promptInstall() {
    if (this.installPrompt) {
      this.installPrompt.prompt();
      const { outcome } = await this.installPrompt.userChoice;
      if (outcome === 'accepted') {
        this.toast('Zenith installed successfully.', 'success');
      }
      this.installPrompt = null;
    }
  }
}

class ServiceWorkerManager {
  constructor(eventBus) {
    this.eventBus = eventBus;
    this.register();
  }
  async register() {
    if ('serviceWorker' in navigator) {
      const swCode = `
        const CACHE_NAME = 'zenith-shell-v1';
        const ASSETS = ['/', 'index.html', 'style.css', 'script.js', 'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js'];
        self.addEventListener('install', (event) => {
          event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
          self.skipWaiting();
        });
        self.addEventListener('activate', (event) => {
          event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))));
          self.clients.claim();
        });
        self.addEventListener('fetch', (event) => {
          if (event.request.method !== 'GET') return;
          event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => {
            if (event.request.url.startsWith('http')) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
            }
            return response;
          }).catch(() => caches.match('index.html'))));
        });
        self.addEventListener('message', (event) => {
          if (event.data === 'refresh') self.skipWaiting();
        });
      `;
      const blob = new Blob([swCode], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      try {
        const registration = await navigator.serviceWorker.register(url);
        registration.addEventListener('updatefound', () => {
          this.eventBus.emit('serviceworker:update');
        });
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          this.eventBus.emit('serviceworker:activated');
        });
      } catch (error) {
        console.warn('Service worker registration failed', error);
      }
    }
  }
}

class AnimationEngine {
  ripple(element, event) {
    const circle = document.createElement('span');
    circle.className = 'ripple';
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = `${size * 1.6}px`;
    circle.style.left = `${event.clientX - rect.left - size / 2}px`;
    circle.style.top = `${event.clientY - rect.top - size / 2}px`;
    element.appendChild(circle);
    requestAnimationFrame(() => circle.classList.add('ripple-active'));
    circle.addEventListener('animationend', () => circle.remove(), { once: true });
  }
}

class CommandPalette {
  constructor(eventBus) {
    this.eventBus = eventBus;
    this.commands = [];
    this.activeIndex = 0;
    this.visible = false;
    this.bind();
  }
  bind() {
    ELEMENTS.commandPaletteButton.addEventListener('click', () => this.show());
    ELEMENTS.closePalette.addEventListener('click', () => this.hide());
    ELEMENTS.paletteSearch.addEventListener('input', () => this.filter(ELEMENTS.paletteSearch.value));
    ELEMENTS.paletteSearch.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') { event.preventDefault(); this.move(1); }
      if (event.key === 'ArrowUp') { event.preventDefault(); this.move(-1); }
      if (event.key === 'Enter') { event.preventDefault(); this.activate(); }
      if (event.key === 'Escape') { event.preventDefault(); this.hide(); }
    });
    this.eventBus.on('ui:commands', (commands) => {
      this.commands = commands;
      this.render(commands);
    });
    document.addEventListener('keydown', (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        this.visible ? this.hide() : this.show();
      }
    });
  }
  show() {
    this.visible = true;
    ELEMENTS.commandPalette.classList.remove('hidden');
    ELEMENTS.paletteSearch.value = '';
    this.render(this.commands);
    setTimeout(() => ELEMENTS.paletteSearch.focus(), 100);
  }
  hide() {
    this.visible = false;
    ELEMENTS.commandPalette.classList.add('hidden');
  }
  filter(query) {
    const normalized = query.toLowerCase();
    const filtered = this.commands.filter((command) => command.title.toLowerCase().includes(normalized));
    this.activeIndex = 0;
    this.render(filtered);
  }
  render(list) {
    ELEMENTS.commandList.innerHTML = '';
    list.forEach((command, index) => {
      const item = UTILS.createElement('button', {
        className: `command-item ${index === this.activeIndex ? 'active' : ''}`,
        text: command.title,
        attrs: { type: 'button', 'data-command-id': command.id }
      });
      item.addEventListener('click', () => this.execute(command));
      ELEMENTS.commandList.appendChild(item);
    });
  }
  move(direction) {
    const items = Array.from(document.querySelectorAll('.command-item'));
    if (!items.length) return;
    this.activeIndex = UTILS.clamp(this.activeIndex + direction, 0, items.length - 1);
    items.forEach((item, index) => item.classList.toggle('active', index === this.activeIndex));
    items[this.activeIndex]?.scrollIntoView({ block: 'nearest' });
  }
  activate() {
    const item = document.querySelector('.command-item.active');
    if (!item) return;
    const commandId = item.dataset.commandId;
    const command = this.commands.find((command) => command.id === commandId);
    if (command) this.execute(command);
  }
  execute(command) {
    this.eventBus.emit('command:execute', command);
    this.hide();
  }
}

class UIManager {
  constructor(stateManager, storage, eventBus, themeManager, notificationManager) {
    this.stateManager = stateManager;
    this.storage = storage;
    this.eventBus = eventBus;
    this.themeManager = themeManager;
    this.notificationManager = notificationManager;
    this.currentModule = 'dashboard';
    this.charts = {};
    this.init();
  }
  init() {
    this.bindNavigation();
    this.bindQuickActions();
    this.bindSettings();
    this.bindPanels();
    this.renderAll();
    this.registerObservers();
    this.eventBus.on('state:updated', () => this.renderAll());
    this.eventBus.on('state:recovered', () => this.renderAll());
    this.eventBus.on('serviceworker:update', () => this.notificationManager.toast('New version available. Reload to update.', 'success'));
    this.eventBus.on('network:offline', () => this.toggleOffline(true));
    this.eventBus.on('network:online', () => this.toggleOffline(false));
    this.eventBus.on('command:execute', (command) => this.handleCommand(command));
    this.bindKeyboardShortcuts();
    this.renderCommandPalette();
    this.renderVoiceNotes();
  }
  bindNavigation() {
    ELEMENTS.navItems.forEach((button) => {
      const moduleName = button.dataset.module;
      button.addEventListener('click', () => this.switchPanel(moduleName));
    });
    ELEMENTS.navItems.forEach((button) => {
      const name = button.dataset.module;
      if (name === 'calendar' && !FEATURES.calendar) button.remove();
      if (name === 'subjects' && !FEATURES.goals) button.remove();
      if (name === 'focus' && !FEATURES.focusMode) button.remove();
      if (name === 'analytics' && !FEATURES.analytics) button.remove();
      if (name === 'goals' && !FEATURES.goals) button.remove();
      if (name === 'health' && !FEATURES.healthTracking) button.remove();
    });
  }
  bindQuickActions() {
    ELEMENTS.quickActions.forEach((button) => {
      button.addEventListener('click', () => this.handleAction(button.dataset.action));
    });
    ELEMENTS.fabAction.addEventListener('click', () => {
      ELEMENTS.fabMenu.classList.toggle('open');
    });
    Array.from(ELEMENTS.fabMenu.children).forEach((button) => {
      button.addEventListener('click', () => this.handleAction(button.dataset.action));
    });
  }
  bindSettings() {
    ELEMENTS.settingsButton.addEventListener('click', () => ELEMENTS.settingsModal.classList.remove('hidden'));
    ELEMENTS.closeSettings.addEventListener('click', () => ELEMENTS.settingsModal.classList.add('hidden'));
    ELEMENTS.themeSelect.addEventListener('change', (event) => {
      const value = event.target.value;
      this.themeManager.applyTheme(value);
      this.stateManager.state.settings.theme = value;
    });
    ELEMENTS.primaryColor.addEventListener('input', (event) => {
      const value = event.target.value;
      this.themeManager.applyPrimaryColor(value);
      this.stateManager.state.settings.primaryColor = value;
    });
    ELEMENTS.fontScale.addEventListener('input', (event) => {
      const value = parseFloat(event.target.value);
      this.themeManager.applyScale(value);
      this.stateManager.state.settings.fontScale = value;
    });
    ELEMENTS.radiusScale.addEventListener('input', (event) => {
      const value = parseFloat(event.target.value);
      this.themeManager.applyRadius(value);
      this.stateManager.state.settings.radiusScale = value;
    });
    ELEMENTS.motionToggle.addEventListener('change', (event) => {
      const enabled = event.target.checked;
      document.documentElement.dataset.reduceMotion = enabled ? 'true' : 'false';
      this.stateManager.state.settings.reduceMotion = enabled;
    });
    ELEMENTS.compactToggle.addEventListener('change', (event) => {
      const enabled = event.target.checked;
      document.documentElement.dataset.compactMode = enabled ? 'true' : 'false';
      this.stateManager.state.settings.compactMode = enabled;
    });
    ELEMENTS.exportData.addEventListener('click', async () => {
      const payload = await this.storage.exportAll();
      const file = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(file);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = 'zenith-backup.json';
      anchor.click();
      URL.revokeObjectURL(url);
      this.notificationManager.toast('Backup exported successfully.', 'success');
    });
    ELEMENTS.resetData.addEventListener('click', () => {
      localStorage.clear();
      this.notificationManager.toast('Reset complete. Reloading app.', 'warning');
      setTimeout(() => window.location.reload(), 600);
    });
  }
  bindPanels() {
    ELEMENTS.refreshButton?.addEventListener('click', () => this.renderAll());
    ELEMENTS.newTaskButton?.addEventListener('click', () => this.openTaskModal());
    ELEMENTS.newJournalEntry?.addEventListener('click', () => this.openJournalEditor());
    ELEMENTS.exportJournal?.addEventListener('click', () => this.exportJournalEntries());
    ELEMENTS.closeJournalEditor?.addEventListener('click', () => ELEMENTS.journalEditor.classList.add('hidden'));
    ELEMENTS.discardJournal?.addEventListener('click', () => ELEMENTS.journalEditor.classList.add('hidden'));
    ELEMENTS.saveJournal?.addEventListener('click', () => this.saveJournalEntry());
    ELEMENTS.startFocusButton?.addEventListener('click', () => this.eventBus.emit('focus:start'));
    ELEMENTS.prevMonth?.addEventListener('click', () => this.eventBus.emit('calendar:move', -1));
    ELEMENTS.nextMonth?.addEventListener('click', () => this.eventBus.emit('calendar:move', 1));
    ELEMENTS.taskSearch?.addEventListener('input', UTILS.debounce((event) => this.filterTasks(event.target.value), 240));
    document.addEventListener('click', (event) => {
      if (!ELEMENTS.fabAction.contains(event.target) && !ELEMENTS.fabMenu.contains(event.target)) {
        ELEMENTS.fabMenu.classList.remove('open');
      }
    }, { passive: true });
  }
  bindKeyboardShortcuts() {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        ELEMENTS.settingsModal.classList.add('hidden');
        ELEMENTS.commandPalette.classList.add('hidden');
        ELEMENTS.journalEditor.classList.add('hidden');
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z' && !event.shiftKey) {
        event.preventDefault();
        this.stateManager.undo();
      }
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === 'z') {
        event.preventDefault();
        this.stateManager.redo();
      }
      if ((event.metaKey || event.ctrlKey) && /^[1-9]$/.test(event.key)) {
        event.preventDefault();
        const index = parseInt(event.key, 10) - 1;
        const nav = Array.from(document.querySelectorAll('.nav-item'))[index];
        if (nav) nav.click();
      }
    });
  }
  handleCommand(command) {
    if (command.type === 'navigate') this.switchPanel(command.target);
    if (command.type === 'action') this.handleAction(command.action);
  }
  handleAction(action) {
    const actions = {
      addTask: () => this.openTaskModal(),
      startFocus: () => this.eventBus.emit('focus:start'),
      logMood: () => this.openJournalEditor(),
      openJournal: () => this.switchPanel('journal')
    };
    const handler = actions[action];
    if (handler) handler();
  }
  switchPanel(name) {
    this.currentModule = name;
    ELEMENTS.navItems.forEach((button) => button.classList.toggle('active', button.dataset.module === name));
    this.panels.forEach((panel) => panel.id === `${name}Panel` ? panel.classList.add('active') : panel.classList.remove('active'));
    if (name === 'analytics') this.initCharts();
    this.eventBus.emit('panel:changed', name);
  }
  renderAll() {
    const state = this.stateManager.snapshot();
    this.renderDashboard(state);
    this.renderTasks(state.tasks);
    this.renderAchievements(state.achievements);
    this.renderMissions(state.tasks);
    if (FEATURES.calendar) this.renderCalendar(state.calendarEntries);
    if (FEATURES.goals) this.renderGoals(state.goals);
    if (FEATURES.healthTracking) this.renderHealth(state.health);
    this.renderSubjects(state.subjects);
    this.renderJournal(state.journal);
    if (FEATURES.analytics) this.prepareCharts(state.analytics);
  }
  renderDashboard(state) {
    ELEMENTS.xpCount.textContent = state.gamification.xp.toLocaleString();
    ELEMENTS.streakCount.textContent = state.gamification.streak;
    const totalFocus = state.focusSessions.reduce((sum, session) => sum + session.duration, 0);
    ELEMENTS.focusHours.textContent = `${Math.round(totalFocus / 60)}h`;
    const deadlineCount = state.tasks.filter((task) => !task.completed).length;
    const habitScore = state.habits.length ? Math.round(state.habits.reduce((sum, habit) => sum + habit.consistency, 0) / state.habits.length) : 0;
    const moodScore = state.health.mood.toFixed(1);
    const productScore = Math.min(100, Math.round((deadlineCount + habitScore + moodScore * 10) / 3));
    ELEMENTS.deadlineCount.textContent = deadlineCount;
    ELEMENTS.habitScore.textContent = `${habitScore}%`;
    ELEMENTS.moodScore.textContent = moodScore;
    ELEMENTS.taskFocusScore.textContent = productScore;
    ELEMENTS.progressPercent.textContent = `${Math.min(100, Math.max(46, productScore))}%`;
    document.documentElement.style.setProperty('--accent', state.settings.primaryColor);
    document.documentElement.style.setProperty('--accent-strong', state.settings.primaryColor);
    ELEMENTS.journalMood.textContent = state.health.mood >= 8 ? 'Calm' : state.health.mood >= 6 ? 'Balanced' : 'Alert';
  }
  renderTasks(tasks) {
    ELEMENTS.taskList.innerHTML = '';
    tasks.slice().sort((a, b) => (a.priority === 'High' ? -1 : 1)).forEach((task) => {
      const item = UTILS.createElement('article', { className: 'task-item', attrs: { draggable: 'true', 'data-task-id': task.id, tabindex: 0 } });
      const title = UTILS.createElement('h3', { text: task.title });
      const description = UTILS.createElement('p', { text: task.description });
      const tags = UTILS.createElement('div', { className: 'task-tags' });
      task.tags.forEach((tag) => tags.appendChild(UTILS.createElement('span', { text: tag })));
      const meta = UTILS.createElement('div', { className: 'task-meta' });
      meta.appendChild(UTILS.createElement('span', { text: `${task.due === 'today' ? 'Today' : UTILS.formatDate(task.due)}` }));
      meta.appendChild(UTILS.createElement('span', { text: task.priority }));
      const actions = UTILS.createElement('div', { className: 'task-actions' });
      const completeBtn = UTILS.createElement('button', { className: 'button ghost', text: task.completed ? 'Completed' : 'Complete' });
      completeBtn.addEventListener('click', () => this.toggleTask(task.id));
      actions.appendChild(completeBtn);
      item.appendChild(title);
      item.appendChild(description);
      item.appendChild(tags);
      item.appendChild(meta);
      item.appendChild(actions);
      item.addEventListener('dragstart', (event) => this.handleDragStart(event, task.id));
      item.addEventListener('dragover', (event) => event.preventDefault());
      item.addEventListener('drop', (event) => this.handleDrop(event, task.id));
      ELEMENTS.taskList.appendChild(item);
    });
  }
  renderAchievements(achievements) {
    ELEMENTS.achievementGrid.innerHTML = '';
    achievements.slice(0, 8).forEach((achievement) => {
      const card = UTILS.createElement('article', { className: 'achievement-card' });
      card.appendChild(UTILS.createElement('h3', { text: achievement.title }));
      card.appendChild(UTILS.createElement('p', { text: achievement.description }));
      card.appendChild(UTILS.createElement('span', { className: 'badge', text: achievement.tier }));
      ELEMENTS.achievementGrid.appendChild(card);
    });
  }
  renderMissions(tasks) {
    ELEMENTS.missionList.innerHTML = '';
    tasks.filter((task) => !task.completed).slice(0, 4).forEach((task) => {
      const mission = UTILS.createElement('article', { className: 'task-item' });
      mission.innerHTML = `<h3>${task.title}</h3><p>${task.description}</p>`;
      ELEMENTS.missionList.appendChild(mission);
    });
  }
  renderCalendar(entries) {
    ELEMENTS.calendarGrid.innerHTML = '';
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let offset = 0; offset < firstDay; offset++) {
      const spacer = UTILS.createElement('div', { className: 'calendar-cell' });
      spacer.style.visibility = 'hidden';
      ELEMENTS.calendarGrid.appendChild(spacer);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const eventEntries = entries.filter((entry) => entry.date === dateKey);
      const cell = UTILS.createElement('article', { className: 'calendar-cell', attrs: { 'data-level': eventEntries.length ? eventEntries[0].level : '0' } });
      cell.appendChild(UTILS.createElement('strong', { text: String(day) }));
      eventEntries.forEach((entry) => cell.appendChild(UTILS.createElement('span', { text: entry.title })));
      ELEMENTS.calendarGrid.appendChild(cell);
    }
    this.renderTimeline(entries);
  }
  renderTimeline(entries) {
    ELEMENTS.eventTimeline.innerHTML = '';
    entries.slice(0, 5).forEach((entry) => {
      const card = UTILS.createElement('article', { className: 'event-card' });
      card.innerHTML = `<strong>${UTILS.formatDate(entry.date)}</strong><p>${entry.title}</p>`;
      ELEMENTS.eventTimeline.appendChild(card);
    });
  }
  renderSubjects(subjects) {
    ELEMENTS.subjectGrid.innerHTML = '';
    subjects.forEach((subject) => {
      const card = UTILS.createElement('article', { className: 'subject-card' });
      card.innerHTML = `<h3>${subject.name}</h3><p>Mastery ${subject.mastery}%</p><div class="subject-bar"><div class="subject-progress" style="width:${subject.mastery}%"></div></div><p>Exam in ${subject.countdown} days</p><p>Weakness: ${subject.weakness}</p>`;
      ELEMENTS.subjectGrid.appendChild(card);
    });
  }
  renderGoals(goals) {
    if (!FEATURES.goals) return;
    ELEMENTS.goalGrid.innerHTML = '';
    goals.forEach((goal) => {
      const card = UTILS.createElement('article', { className: 'goal-card' });
      card.innerHTML = `<h3>${goal.title}</h3><p>${goal.category} • Target ${UTILS.formatDate(goal.targetDate)}</p><div class="goal-bar"><div class="goal-progress-fill" style="width:${goal.progress}%"></div></div><p>${goal.progress}% complete</p>`;
      ELEMENTS.goalGrid.appendChild(card);
    });
  }
  renderHealth(health) {
    ELEMENTS.energyScore.textContent = `${health.energy}%`;
    ELEMENTS.sleepScore.textContent = `${health.sleep}%`;
    ELEMENTS.wellnessScore.textContent = `${health.wellness}%`;
  }
  renderJournal(entries) {
    ELEMENTS.journalList.innerHTML = '';
    entries.slice().reverse().forEach((entry) => {
      const item = UTILS.createElement('article', { className: 'journal-item' });
      item.innerHTML = `<time>${UTILS.formatDate(entry.date)}</time><p>${entry.content}</p><span class="badge">${entry.mood}</span>`;
      ELEMENTS.journalList.appendChild(item);
    });
  }
  renderCommandPalette() {
    const commands = [
      { id: 'dashboard', title: 'Open Dashboard', type: 'navigate', target: 'dashboard' },
      { id: 'planner', title: 'Open Planner', type: 'navigate', target: 'planner' },
      { id: 'journal', title: 'Open Journal', type: 'navigate', target: 'journal' },
      { id: 'focus', title: 'Start Focus Session', type: 'action', action: 'startFocus' },
      { id: 'addTask', title: 'Add a New Task', type: 'action', action: 'addTask' },
      { id: 'logMood', title: 'Log a Mood Entry', type: 'action', action: 'logMood' }
    ];
    if (FEATURES.calendar) commands.push({ id: 'calendar', title: 'Open Calendar', type: 'navigate', target: 'calendar' });
    if (FEATURES.analytics) commands.push({ id: 'analytics', title: 'Open Analytics', type: 'navigate', target: 'analytics' });
    if (FEATURES.goals) commands.push({ id: 'goals', title: 'Open Goals', type: 'navigate', target: 'goals' });
    if (FEATURES.healthTracking) commands.push({ id: 'health', title: 'Open Health', type: 'navigate', target: 'health' });
    this.eventBus.emit('ui:commands', commands);
  }
  renderVoiceNotes() {
    if (!FEATURES.voiceNotes || !navigator.mediaDevices || !window.MediaRecorder) {
      ELEMENTS.voiceNotesControls?.remove();
      return;
    }
    ELEMENTS.voiceNotesControls.innerHTML = '';
    const recordButton = UTILS.createElement('button', { className: 'button', text: 'Record voice note' });
    const audioList = UTILS.createElement('div', { className: 'voice-list' });
    ELEMENTS.voiceNotesControls.append(recordButton, audioList);
    let recorder = null;
    let chunks = [];
    recordButton.addEventListener('click', async () => {
      if (!recorder) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => chunks.push(e.data);
        recorder.onstop = async () => {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          chunks = [];
          const url = URL.createObjectURL(blob);
          const entry = { id: `voice-${Date.now()}`, date: new Date().toISOString(), content: 'Voice note captured.', mood: 'Reflective', voice: url };
          this.stateManager.state.journal.push(entry);
          const audio = UTILS.createElement('audio', { attrs: { controls: 'true', src: entry.voice } });
          audioList.appendChild(audio);
          this.notificationManager.toast('Voice note saved.', 'success');
        };
        recorder.start();
        recordButton.textContent = 'Stop recording';
      } else if (recorder.state !== 'inactive') {
        recorder.stop();
        recordButton.textContent = 'Record voice note';
        recorder = null;
      }
    });
  }
  openTaskModal() {
    this.notificationManager.toast('Create a new task from the planner.', 'neutral');
  }
  openJournalEditor() {
    ELEMENTS.journalEditor.classList.remove('hidden');
    ELEMENTS.journalText.focus();
  }
  async saveJournalEntry() {
    const entry = {
      id: `journal-${Date.now()}`,
      date: new Date().toISOString(),
      mood: ELEMENTS.journalMoodSelect.value,
      content: ELEMENTS.journalText.value.trim() || 'Quick reflection saved.'
    };
    this.stateManager.state.journal.push(entry);
    ELEMENTS.journalText.value = '';
    ELEMENTS.journalEditor.classList.add('hidden');
    this.notificationManager.toast('Journal entry saved.', 'success');
  }
  async exportJournalEntries() {
    const entries = this.stateManager.state.journal;
    const file = new Blob([entries.map((entry) => `# ${UTILS.formatDate(entry.date)}\n\n${entry.content}\n\n---\n`).join('\n')], { type: 'text/markdown' });
    const url = URL.createObjectURL(file);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'zenith-journal.md';
    anchor.click();
    URL.revokeObjectURL(url);
    this.notificationManager.toast('Journal exported.', 'success');
  }
  filterTasks(query) {
    const tasks = this.stateManager.state.tasks.filter((task) => task.title.toLowerCase().includes(query.toLowerCase()) || task.description.toLowerCase().includes(query.toLowerCase()));
    this.renderTasks(tasks);
  }
  handleDragStart(event, taskId) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', taskId);
  }
  handleDrop(event, targetId) {
    event.preventDefault();
    const sourceId = event.dataTransfer.getData('text/plain');
    if (!sourceId) return;
    const tasks = this.stateManager.state.tasks;
    const sourceIndex = tasks.findIndex((task) => task.id === sourceId);
    const targetIndex = tasks.findIndex((task) => task.id === targetId);
    if (sourceIndex === -1 || targetIndex === -1) return;
    const [moved] = tasks.splice(sourceIndex, 1);
    tasks.splice(targetIndex, 0, moved);
    this.stateManager.state.tasks = tasks;
    this.renderTasks(tasks);
  }
  toggleTask(taskId) {
    const task = this.stateManager.state.tasks.find((item) => item.id === taskId);
    if (!task) return;
    task.completed = !task.completed;
    this.stateManager.state.tasks = this.stateManager.state.tasks;
    this.notificationManager.toast(task.completed ? 'Task completed.' : 'Task marked active.', 'success');
  }
  prepareCharts(analytics) {
    if (!FEATURES.analytics) return;
    this.charts.data = analytics;
  }
  initCharts() {
    if (!FEATURES.analytics || this.charts.initialized) return;
    const option = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { backgroundColor: 'rgba(8,12,22,0.96)' } } };
    this.charts.productivity = new Chart(ELEMENTS.productivityChart, {
      type: 'line', data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [{ data: this.charts.data.productivity, borderColor: 'rgba(82,199,255,0.9)', backgroundColor: 'rgba(82,199,255,0.14)', fill: true, tension: 0.4, pointRadius: 4 }] }, options: { ...option, scales: { y: { beginAtZero: true, max: 100 } } }
    });
    this.charts.focus = new Chart(ELEMENTS.focusChart, {
      type: 'bar', data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [{ data: this.charts.data.focus, backgroundColor: 'rgba(103, 198, 255, 0.8)' }] }, options: { ...option, scales: { y: { beginAtZero: true, max: 6 } } }
    });
    this.charts.mood = new Chart(ELEMENTS.moodChart, {
      type: 'line', data: { labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], datasets: [{ data: this.charts.data.mood, borderColor: '#9cf58f', backgroundColor: 'rgba(156, 245, 143, 0.18)', fill: true, tension: 0.45, pointRadius: 4 }] }, options: { ...option, scales: { y: { beginAtZero: true, max: 10 } } }
    });
    this.charts.initialized = true;
  }
  registerObservers() {
    if (!FEATURES.analytics) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target.id === 'analyticsPanel') {
          this.initCharts();
          observer.disconnect();
        }
      });
    }, { threshold: 0.2 });
    observer.observe(document.getElementById('analyticsPanel'));
  }
  toggleOffline(offline) {
    ELEMENTS.offlineBadge.classList.toggle('hidden', !offline);
    ELEMENTS.syncBadge.textContent = offline ? 'Waiting for network' : 'Sync complete';
  }
}

class App {
  constructor() {
    this.eventBus = new EventBus();
    this.storage = new StorageManager(this.eventBus);
    this.themeManager = new ThemeManager(this.eventBus);
    this.notificationManager = new NotificationManager(this.eventBus);
    this.serviceWorkerManager = new ServiceWorkerManager(this.eventBus);
    this.commandPalette = null;
    this.stateManager = null;
    this.uiManager = null;
    this.boot();
  }
  async boot() {
    try {
      const initialState = UTILS.clone(DEFAULT_STATE);
      Object.entries(DEMO_DATA).forEach(([key, value]) => {
        initialState[key] = UTILS.clone(value);
      });
      this.stateManager = new StateManager(initialState, this.eventBus, this.storage);
      this.uiManager = new UIManager(this.stateManager, this.storage, this.eventBus, this.themeManager, this.notificationManager);
      this.commandPalette = new CommandPalette(this.eventBus);
      this.eventBus.on('storage:ready', async () => {
        const loaded = await this.storage.loadInitial();
        Object.assign(this.stateManager.state, loaded);
        this.uiManager.renderAll();
      });
      this.applyFeatureFlags();
      this.registerManifest();
      this.registerGlobalEvents();
      this.storage.syncQueue();
    } catch (error) {
      console.error('App boot failed', error);
      this.notificationManager.toast('Recovery in progress. Restoring defaults.', 'warning');
      localStorage.clear();
      window.location.reload();
    }
  }
  applyFeatureFlags() {
    if (!FEATURES.calendar) document.getElementById('calendarPanel')?.remove();
    if (!FEATURES.focusMode) document.getElementById('focusPanel')?.remove();
    if (!FEATURES.analytics) document.getElementById('analyticsPanel')?.remove();
    if (!FEATURES.goals) document.getElementById('goalsPanel')?.remove();
    if (!FEATURES.healthTracking) document.getElementById('healthPanel')?.remove();
    if (!FEATURES.voiceNotes) ELEMENTS.voiceNotesControls?.remove();
    document.querySelectorAll('[data-module="japanese"]').forEach((el) => el.remove());
  }
  registerManifest() {
    const manifest = {
      name: APP_NAME,
      short_name: 'Zenith',
      start_url: '.',
      display: 'standalone',
      background_color: '#08111c',
      theme_color: '#052441',
      icons: [
        { src: 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 120 120\'%3E%3Crect width=\'120\' height=\'120\' rx=\'28\' fill=\'%2308121e%27/%3E%3Cpath d=\'M30 32h60v56H30z\' fill=\'%2352c7ff%27/%3E%3Cpath d=\'M34 36h52v48H34z\' fill=\'%230b152c%27/%3E%3C/svg%3E', sizes: '120x120', type: 'image/svg+xml' }
      ]
    };
    const manifestBlob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
    const manifestURL = URL.createObjectURL(manifestBlob);
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = manifestURL;
    document.head.appendChild(link);
  }
  registerGlobalEvents() {
    window.addEventListener('beforeunload', () => {
      this.stateManager.saveCache(this.stateManager.snapshot());
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.storage.syncQueue();
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new App();
});
