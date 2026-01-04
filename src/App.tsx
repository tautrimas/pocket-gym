import React, { useState, useEffect } from 'react';
import { Template, Session, UserSettings } from './types';
import { StorageService } from './services/storage';
import { SEED_EXERCISES, createSeedTemplates } from './services/seedData';
import { generateId } from './utils/helpers';
import { TemplateList } from './components/TemplateList';
import { ActiveSession } from './components/ActiveSession';
import { SessionHistory } from './components/SessionHistory';
import { AIChat } from './components/AIChat';
import { Settings } from './components/Settings';
import { Progress } from './components/Progress';

type Tab = 'templates' | 'session' | 'history' | 'progress' | 'chat' | 'settings';

export const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<Tab>('templates');
  const [templates, setTemplates] = useState<Template[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeSession, setActiveSession] = useState<Session | null>(null);
  const [settings, setSettings] = useState<UserSettings>(StorageService.getSettings());
  const [restTimer, setRestTimer] = useState<{
    exerciseId: string;
    setId: string;
    remaining: number;
  } | null>(null);

  useEffect(() => {
    // Initialize data
    let loadedTemplates = StorageService.getTemplates();
    const loadedSessions = StorageService.getSessions();
    const loadedActiveSession = StorageService.getActiveSession();

    // Seed data if empty
    if (loadedTemplates.length === 0) {
      const exercises = StorageService.getExercises();
      if (exercises.length === 0) {
        StorageService.saveExercises(SEED_EXERCISES);
      }
      const seedTemplates = createSeedTemplates(SEED_EXERCISES);
      seedTemplates.forEach(t => StorageService.saveTemplate(t));
      loadedTemplates = seedTemplates;
    }

    setTemplates(loadedTemplates);
    setSessions(loadedSessions);
    setActiveSession(loadedActiveSession);

    if (loadedActiveSession) {
      setCurrentTab('session');
    }
  }, []);

  useEffect(() => {
    // Rest timer countdown
    if (!restTimer) return;

    const interval = setInterval(() => {
      setRestTimer(prev => {
        if (!prev || prev.remaining <= 0) {
          // Timer complete - notify user
          if (settings.notifications.sound) {
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZRQ0PVKvn77BdGAg+ltrzxnMpBSuAzvLaiTYIGGe77OVpEQoqb8Pw2YA0BxtQp+Tw');
            audio.play().catch(() => {});
          }
          return null;
        }
        return { ...prev, remaining: prev.remaining - 1 };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [restTimer, settings.notifications.sound]);

  const handleSelectTemplate = (template: Template) => {
    const session: Session = {
      id: generateId(),
      templateId: template.id,
      templateName: template.name,
      exercises: JSON.parse(JSON.stringify(template.exercises)), // Deep copy
      startedAt: Date.now(),
    };

    setActiveSession(session);
    StorageService.setActiveSession(session);

    // Update template's last used time
    const updatedTemplate = { ...template, lastUsed: Date.now() };
    StorageService.saveTemplate(updatedTemplate);
    setTemplates(prev => prev.map(t => (t.id === template.id ? updatedTemplate : t)));

    setCurrentTab('session');
  };

  const handleUpdateSession = (session: Session) => {
    setActiveSession(session);
    StorageService.setActiveSession(session);

    // Check if a set was just completed and start rest timer
    session.exercises.forEach(exercise => {
      const lastCompletedSet = [...exercise.sets]
        .reverse()
        .find(s => s.completed);

      if (lastCompletedSet && lastCompletedSet.completedAt) {
        const timeSinceCompletion = Date.now() - lastCompletedSet.completedAt;
        if (timeSinceCompletion < 1000) { // Just completed
          setRestTimer({
            exerciseId: exercise.id,
            setId: lastCompletedSet.id,
            remaining: exercise.restTimerSeconds,
          });
        }
      }
    });
  };

  const handleEndSession = () => {
    if (!activeSession) return;

    const completedSession: Session = {
      ...activeSession,
      completedAt: Date.now(),
    };

    StorageService.saveSession(completedSession);
    StorageService.setActiveSession(null);
    setSessions(prev => [...prev, completedSession]);
    setActiveSession(null);
    setRestTimer(null);
    setCurrentTab('history');
  };

  const handleSettingsChange = (newSettings: UserSettings) => {
    setSettings(newSettings);
    StorageService.saveSettings(newSettings);
  };

  const renderContent = () => {
    switch (currentTab) {
      case 'templates':
        return <TemplateList templates={templates} onSelectTemplate={handleSelectTemplate} />;
      case 'session':
        return activeSession ? (
          <ActiveSession
            session={activeSession}
            onUpdateSession={handleUpdateSession}
            onEndSession={handleEndSession}
            restTimerActive={restTimer}
            onRestTimerComplete={() => setRestTimer(null)}
          />
        ) : (
          <div className="empty-state">
            <h3>No Active Session</h3>
            <p>Select a template to start a new workout</p>
          </div>
        );
      case 'history':
        return <SessionHistory sessions={sessions} />;
      case 'progress':
        return <Progress />;
      case 'chat':
        return (
          <AIChat
            context={
              activeSession
                ? { type: 'session', data: activeSession }
                : undefined
            }
          />
        );
      case 'settings':
        return <Settings settings={settings} onSettingsChange={handleSettingsChange} />;
      default:
        return null;
    }
  };

  return (
    <div className="app">
      <div className="header">
        <h1>Pocket Gym</h1>
        <div className="header-actions">
          {restTimer && (
            <div style={{ color: 'white', fontSize: '0.9rem' }}>
              Rest: {restTimer.remaining}s
            </div>
          )}
        </div>
      </div>

      <div className="main-content">{renderContent()}</div>

      <div className="bottom-nav">
        <button
          className={`nav-item ${currentTab === 'templates' ? 'active' : ''}`}
          onClick={() => setCurrentTab('templates')}
        >
          Templates
        </button>
        <button
          className={`nav-item ${currentTab === 'session' ? 'active' : ''}`}
          onClick={() => setCurrentTab('session')}
        >
          Session
        </button>
        <button
          className={`nav-item ${currentTab === 'history' ? 'active' : ''}`}
          onClick={() => setCurrentTab('history')}
        >
          History
        </button>
        <button
          className={`nav-item ${currentTab === 'progress' ? 'active' : ''}`}
          onClick={() => setCurrentTab('progress')}
        >
          Progress
        </button>
        <button
          className={`nav-item ${currentTab === 'chat' ? 'active' : ''}`}
          onClick={() => setCurrentTab('chat')}
        >
          AI Chat
        </button>
        <button
          className={`nav-item ${currentTab === 'settings' ? 'active' : ''}`}
          onClick={() => setCurrentTab('settings')}
        >
          Settings
        </button>
      </div>
    </div>
  );
};
