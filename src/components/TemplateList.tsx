import React from 'react';
import { Template } from '../types';
import { formatDuration, formatDate } from '../utils/helpers';

interface TemplateListProps {
  templates: Template[];
  onSelectTemplate: (template: Template) => void;
}

export const TemplateList: React.FC<TemplateListProps> = ({ templates, onSelectTemplate }) => {
  const sortedTemplates = [...templates].sort((a, b) => {
    if (a.isFavorite && !b.isFavorite) return -1;
    if (!a.isFavorite && b.isFavorite) return 1;
    const aTime = a.lastUsed || a.lastModified;
    const bTime = b.lastUsed || b.lastModified;
    return bTime - aTime;
  });

  if (templates.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Templates</h3>
        <p>Use the AI chat to create your first training template</p>
      </div>
    );
  }

  return (
    <div className="template-list">
      {sortedTemplates.map(template => (
        <div
          key={template.id}
          className="template-card"
          onClick={() => onSelectTemplate(template)}
        >
          <h3>{template.name} {template.isFavorite && '⭐'}</h3>
          <div className="template-meta">
            <span>{template.exercises.length} exercises</span>
            {template.durationEstimate && (
              <span>{template.durationEstimate} min</span>
            )}
            {template.lastUsed && (
              <span>Last used: {formatDate(template.lastUsed)}</span>
            )}
          </div>
          <div className="template-exercises">
            {template.exercises.map(e => e.exerciseName).join(', ')}
          </div>
        </div>
      ))}
    </div>
  );
};
