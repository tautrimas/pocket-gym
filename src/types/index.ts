export type ExerciseType = 'reps' | 'timed' | 'bodyweight';

export interface Exercise {
  id: string;
  name: string; // Display name, e.g., "Barbell Back Squat"
  normalizedName: string; // For AI, e.g., "barbell_back_squat"
  type: ExerciseType;
  muscleGroups: string[];
  equipment: string[];
  instructions?: string;
}

export interface ExerciseSet {
  id: string;
  reps?: number;
  weight?: number;
  duration?: number; // For timed exercises in seconds
  rpe?: number; // Rate of Perceived Exertion (1-10)
  notes?: string;
  completed: boolean;
  completedAt?: number; // timestamp
}

export interface SessionExercise {
  id: string;
  exerciseId: string;
  exerciseName: string;
  exerciseNormalizedName: string;
  sets: ExerciseSet[];
  restTimerSeconds: number; // Default rest time for this exercise
}

export interface Template {
  id: string;
  name: string;
  exercises: SessionExercise[];
  durationEstimate?: number; // in minutes
  targetMuscleGroups: string[];
  lastUsed?: number; // timestamp
  lastModified: number; // timestamp
  isFavorite?: boolean;
}

export interface Session {
  id: string;
  templateId: string;
  templateName: string;
  exercises: SessionExercise[];
  startedAt: number; // timestamp
  completedAt?: number; // timestamp
  notes?: string;
}

export interface UserSettings {
  weightUnit: 'kg' | 'lbs';
  defaultRestTimers: {
    default: number;
    compound: number;
    isolation: number;
    cardio: number;
  };
  notifications: {
    enabled: boolean;
    sound: boolean;
    vibration: boolean;
  };
  theme: 'light' | 'dark';
  autoBackup: boolean;
  aiSettings: {
    apiKey?: string;
    model: string;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  diff?: any; // JSON diff for modifications
  accepted?: boolean;
}

export interface ChatSession {
  id: string;
  messages: ChatMessage[];
  context?: 'session' | 'template' | 'general';
  contextId?: string; // Session ID or Template ID
  createdAt: number;
}
