import { Template, Session, UserSettings, Exercise, ChatSession } from '../types';

const STORAGE_KEYS = {
  TEMPLATES: 'pocket-gym-templates',
  SESSIONS: 'pocket-gym-sessions',
  SETTINGS: 'pocket-gym-settings',
  EXERCISES: 'pocket-gym-exercises',
  CHAT_SESSIONS: 'pocket-gym-chat-sessions',
  ACTIVE_SESSION: 'pocket-gym-active-session',
};

export class StorageService {
  private static getItem<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Error reading ${key} from storage:`, error);
      return defaultValue;
    }
  }

  private static setItem<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error writing ${key} to storage:`, error);
    }
  }

  // Templates
  static getTemplates(): Template[] {
    return this.getItem<Template[]>(STORAGE_KEYS.TEMPLATES, []);
  }

  static saveTemplate(template: Template): void {
    const templates = this.getTemplates();
    const index = templates.findIndex(t => t.id === template.id);
    if (index >= 0) {
      templates[index] = template;
    } else {
      templates.push(template);
    }
    this.setItem(STORAGE_KEYS.TEMPLATES, templates);
  }

  static deleteTemplate(templateId: string): void {
    const templates = this.getTemplates().filter(t => t.id !== templateId);
    this.setItem(STORAGE_KEYS.TEMPLATES, templates);
  }

  // Sessions
  static getSessions(): Session[] {
    return this.getItem<Session[]>(STORAGE_KEYS.SESSIONS, []);
  }

  static saveSession(session: Session): void {
    const sessions = this.getSessions();
    const index = sessions.findIndex(s => s.id === session.id);
    if (index >= 0) {
      sessions[index] = session;
    } else {
      sessions.push(session);
    }
    this.setItem(STORAGE_KEYS.SESSIONS, sessions);
  }

  static getActiveSession(): Session | null {
    return this.getItem<Session | null>(STORAGE_KEYS.ACTIVE_SESSION, null);
  }

  static setActiveSession(session: Session | null): void {
    this.setItem(STORAGE_KEYS.ACTIVE_SESSION, session);
  }

  // Settings
  static getSettings(): UserSettings {
    return this.getItem<UserSettings>(STORAGE_KEYS.SETTINGS, {
      weightUnit: 'kg',
      defaultRestTimers: {
        default: 90,
        compound: 180,
        isolation: 60,
        cardio: 30,
      },
      notifications: {
        enabled: true,
        sound: true,
        vibration: true,
      },
      theme: 'light',
      autoBackup: false,
      aiSettings: {
        model: 'gpt-4',
      },
    });
  }

  static saveSettings(settings: UserSettings): void {
    this.setItem(STORAGE_KEYS.SETTINGS, settings);
  }

  // Exercises
  static getExercises(): Exercise[] {
    return this.getItem<Exercise[]>(STORAGE_KEYS.EXERCISES, []);
  }

  static saveExercises(exercises: Exercise[]): void {
    this.setItem(STORAGE_KEYS.EXERCISES, exercises);
  }

  // Chat Sessions
  static getChatSessions(): ChatSession[] {
    return this.getItem<ChatSession[]>(STORAGE_KEYS.CHAT_SESSIONS, []);
  }

  static saveChatSession(chatSession: ChatSession): void {
    const chatSessions = this.getChatSessions();
    const index = chatSessions.findIndex(cs => cs.id === chatSession.id);
    if (index >= 0) {
      chatSessions[index] = chatSession;
    } else {
      chatSessions.push(chatSession);
    }
    this.setItem(STORAGE_KEYS.CHAT_SESSIONS, chatSessions);
  }

  static exportData(): string {
    return JSON.stringify({
      templates: this.getTemplates(),
      sessions: this.getSessions(),
      settings: this.getSettings(),
      exercises: this.getExercises(),
      chatSessions: this.getChatSessions(),
    }, null, 2);
  }

  static importData(jsonData: string): void {
    try {
      const data = JSON.parse(jsonData);
      if (data.templates) this.setItem(STORAGE_KEYS.TEMPLATES, data.templates);
      if (data.sessions) this.setItem(STORAGE_KEYS.SESSIONS, data.sessions);
      if (data.settings) this.setItem(STORAGE_KEYS.SETTINGS, data.settings);
      if (data.exercises) this.setItem(STORAGE_KEYS.EXERCISES, data.exercises);
      if (data.chatSessions) this.setItem(STORAGE_KEYS.CHAT_SESSIONS, data.chatSessions);
    } catch (error) {
      console.error('Error importing data:', error);
      throw new Error('Invalid import data format');
    }
  }
}
