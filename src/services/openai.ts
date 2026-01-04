import { ChatMessage, Session, Template } from '../types';
import { StorageService } from './storage';

export interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export class OpenAIService {
  private apiKey: string;
  private model: string;
  private baseUrl = 'https://api.openai.com/v1/chat/completions';

  constructor() {
    const settings = StorageService.getSettings();
    this.apiKey = settings.aiSettings.apiKey || '';
    this.model = settings.aiSettings.model || 'gpt-4';
  }

  private getSystemPrompt(context?: { type: 'session' | 'template' | 'general'; data?: Session | Template }): string {
    let basePrompt = `You are a fitness AI assistant helping users manage their gym training sessions and programs.

Your responses should be technical and concise. When making modifications to sessions or templates:
1. Use normalized exercise names (e.g., "barbell_back_squat" instead of "Barbell Back Squat") in JSON diffs
2. Provide JSON diffs that can be directly applied to the data structure
3. Format diffs as JSON patches or clear before/after objects
4. Include an "Accept" action button context in your response when suggesting modifications

Data structure format:
- Sessions and Templates contain arrays of exercises
- Each exercise has: id, exerciseId, exerciseName, exerciseNormalizedName, sets[], restTimerSeconds
- Each set has: id, reps?, weight?, duration?, rpe?, notes?, completed, completedAt?

When suggesting exercise substitutions:
- Provide equivalent exercises for similar muscle groups
- Consider equipment availability
- Maintain similar difficulty and movement patterns`;

    if (context?.type === 'session' && context.data) {
      const session = context.data as Session;
      basePrompt += `\n\nCurrent active session: ${session.templateName}
Exercises in session: ${session.exercises.map(e => e.exerciseName).join(', ')}`;
    } else if (context?.type === 'template' && context.data) {
      const template = context.data as Template;
      basePrompt += `\n\nCurrent template: ${template.name}
Exercises: ${template.exercises.map(e => e.exerciseName).join(', ')}
Target muscle groups: ${template.targetMuscleGroups.join(', ')}`;
    }

    return basePrompt;
  }

  async sendMessage(
    messages: ChatMessage[],
    context?: { type: 'session' | 'template' | 'general'; data?: Session | Template }
  ): Promise<string> {
    if (!this.apiKey) {
      throw new Error('OpenAI API key not configured. Please add it in Settings.');
    }

    const openAIMessages: OpenAIMessage[] = [
      { role: 'system', content: this.getSystemPrompt(context) },
      ...messages.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
    ];

    try {
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          messages: openAIMessages,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'OpenAI API request failed');
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'No response from AI';
    } catch (error) {
      console.error('OpenAI API error:', error);
      throw error;
    }
  }

  updateApiKey(apiKey: string): void {
    this.apiKey = apiKey;
    const settings = StorageService.getSettings();
    settings.aiSettings.apiKey = apiKey;
    StorageService.saveSettings(settings);
  }

  updateModel(model: string): void {
    this.model = model;
    const settings = StorageService.getSettings();
    settings.aiSettings.model = model;
    StorageService.saveSettings(settings);
  }
}
