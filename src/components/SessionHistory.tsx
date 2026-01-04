import React from 'react';
import { Session } from '../types';
import { formatTimestamp, formatDuration } from '../utils/helpers';

interface SessionHistoryProps {
  sessions: Session[];
}

export const SessionHistory: React.FC<SessionHistoryProps> = ({ sessions }) => {
  const completedSessions = sessions
    .filter(s => s.completedAt)
    .sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0));

  if (completedSessions.length === 0) {
    return (
      <div className="empty-state">
        <h3>No Session History</h3>
        <p>Complete your first training session to see it here</p>
      </div>
    );
  }

  return (
    <div className="history-list">
      {completedSessions.map(session => {
        const duration = session.completedAt
          ? Math.floor((session.completedAt - session.startedAt) / 1000)
          : 0;
        const totalSets = session.exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
        const completedSets = session.exercises.reduce(
          (sum, ex) => sum + ex.sets.filter(s => s.completed).length,
          0
        );

        return (
          <div key={session.id} className="history-card">
            <h4>{session.templateName}</h4>
            <div className="history-meta">
              <div>{formatTimestamp(session.startedAt)}</div>
              <div>Duration: {formatDuration(duration)}</div>
              <div>
                {completedSets} / {totalSets} sets
              </div>
            </div>
            <div style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#888' }}>
              {session.exercises.map(e => e.exerciseName).join(', ')}
            </div>
          </div>
        );
      })}
    </div>
  );
};
