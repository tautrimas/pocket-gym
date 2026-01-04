import React, { useState } from 'react';
import { UserSettings } from '../types';
import { StorageService } from '../services/storage';

interface SettingsProps {
  settings: UserSettings;
  onSettingsChange: (settings: UserSettings) => void;
}

export const Settings: React.FC<SettingsProps> = ({ settings, onSettingsChange }) => {
  const [apiKey, setApiKey] = useState(settings.aiSettings.apiKey || '');

  const handleChange = (updates: Partial<UserSettings>) => {
    const newSettings = { ...settings, ...updates };
    onSettingsChange(newSettings);
  };

  const handleApiKeyChange = (key: string) => {
    setApiKey(key);
    handleChange({
      aiSettings: { ...settings.aiSettings, apiKey: key },
    });
  };

  const handleExport = () => {
    const data = StorageService.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pocket-gym-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = event.target?.result as string;
            StorageService.importData(data);
            alert('Data imported successfully! Please refresh the page.');
          } catch (error) {
            alert('Failed to import data. Please check the file format.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div>
      <div className="settings-section">
        <h3>General Settings</h3>
        <div className="setting-item">
          <span className="setting-label">Weight Unit</span>
          <select
            className="setting-input"
            value={settings.weightUnit}
            onChange={e => handleChange({ weightUnit: e.target.value as 'kg' | 'lbs' })}
          >
            <option value="kg">Kilograms (kg)</option>
            <option value="lbs">Pounds (lbs)</option>
          </select>
        </div>
        <div className="setting-item">
          <span className="setting-label">Theme</span>
          <select
            className="setting-input"
            value={settings.theme}
            onChange={e => handleChange({ theme: e.target.value as 'light' | 'dark' })}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </div>

      <div className="settings-section">
        <h3>Rest Timer Defaults (seconds)</h3>
        <div className="setting-item">
          <span className="setting-label">Default</span>
          <input
            type="number"
            className="setting-input"
            value={settings.defaultRestTimers.default}
            onChange={e =>
              handleChange({
                defaultRestTimers: {
                  ...settings.defaultRestTimers,
                  default: parseInt(e.target.value) || 90,
                },
              })
            }
          />
        </div>
        <div className="setting-item">
          <span className="setting-label">Compound Exercises</span>
          <input
            type="number"
            className="setting-input"
            value={settings.defaultRestTimers.compound}
            onChange={e =>
              handleChange({
                defaultRestTimers: {
                  ...settings.defaultRestTimers,
                  compound: parseInt(e.target.value) || 180,
                },
              })
            }
          />
        </div>
        <div className="setting-item">
          <span className="setting-label">Isolation Exercises</span>
          <input
            type="number"
            className="setting-input"
            value={settings.defaultRestTimers.isolation}
            onChange={e =>
              handleChange({
                defaultRestTimers: {
                  ...settings.defaultRestTimers,
                  isolation: parseInt(e.target.value) || 60,
                },
              })
            }
          />
        </div>
      </div>

      <div className="settings-section">
        <h3>AI Settings</h3>
        <div className="setting-item">
          <span className="setting-label">OpenAI API Key</span>
          <input
            type="password"
            className="setting-input"
            value={apiKey}
            onChange={e => handleApiKeyChange(e.target.value)}
            placeholder="sk-..."
            style={{ minWidth: '200px' }}
          />
        </div>
        <div className="setting-item">
          <span className="setting-label">Model</span>
          <select
            className="setting-input"
            value={settings.aiSettings.model}
            onChange={e =>
              handleChange({
                aiSettings: { ...settings.aiSettings, model: e.target.value },
              })
            }
          >
            <option value="gpt-4">GPT-4</option>
            <option value="gpt-4-turbo">GPT-4 Turbo</option>
            <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
          </select>
        </div>
      </div>

      <div className="settings-section">
        <h3>Data Management</h3>
        <div className="setting-item">
          <span className="setting-label">Export Data</span>
          <button className="btn btn-primary btn-small" onClick={handleExport}>
            Export JSON
          </button>
        </div>
        <div className="setting-item">
          <span className="setting-label">Import Data</span>
          <button className="btn btn-secondary btn-small" onClick={handleImport}>
            Import JSON
          </button>
        </div>
      </div>
    </div>
  );
};
