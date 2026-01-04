import React, { useState, useEffect } from 'react';
import { Session, ExerciseSet } from '../types';
import { formatDuration } from '../utils/helpers';
import { InputDialog } from './InputDialog';

interface ActiveSessionProps {
  session: Session;
  onUpdateSession: (session: Session) => void;
  onEndSession: () => void;
  restTimerActive: { exerciseId: string; setId: string; remaining: number } | null;
  onRestTimerComplete: () => void;
}

export const ActiveSession: React.FC<ActiveSessionProps> = ({
  session,
  onUpdateSession,
  onEndSession,
  restTimerActive,
  onRestTimerComplete,
}) => {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [editingValue, setEditingValue] = useState<{
    exerciseId: string;
    setId: string;
    field: 'reps' | 'weight' | 'duration';
    currentValue: number;
  } | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - session.startedAt) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [session.startedAt]);

  const handleSetComplete = (exerciseId: string, setId: string, completed: boolean) => {
    const updatedSession = { ...session };
    const exercise = updatedSession.exercises.find(e => e.id === exerciseId);
    if (exercise) {
      const set = exercise.sets.find(s => s.id === setId);
      if (set) {
        set.completed = completed;
        set.completedAt = completed ? Date.now() : undefined;
      }
    }
    onUpdateSession(updatedSession);
  };

  const handleValueClick = (exerciseId: string, setId: string, field: 'reps' | 'weight' | 'duration', currentValue: number) => {
    setEditingValue({ exerciseId, setId, field, currentValue });
  };

  const handleValueUpdate = (newValue: number) => {
    if (!editingValue) return;

    const updatedSession = { ...session };
    const exercise = updatedSession.exercises.find(e => e.id === editingValue.exerciseId);
    if (exercise) {
      const set = exercise.sets.find(s => s.id === editingValue.setId);
      if (set) {
        if (editingValue.field === 'reps') set.reps = newValue;
        else if (editingValue.field === 'weight') set.weight = newValue;
        else if (editingValue.field === 'duration') set.duration = newValue;
      }
    }
    onUpdateSession(updatedSession);
    setEditingValue(null);
  };

  const totalSets = session.exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
  const completedSets = session.exercises.reduce(
    (sum, ex) => sum + ex.sets.filter(s => s.completed).length,
    0
  );

  return (
    <div className="session-view">
      <div className="session-header">
        <h2>{session.templateName}</h2>
        <div className="session-timer">{formatDuration(elapsedTime)}</div>
        <div style={{ marginTop: '0.5rem', color: '#666' }}>
          {completedSets} / {totalSets} sets completed
        </div>
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-danger" onClick={onEndSession}>
            End Session
          </button>
        </div>
      </div>

      {session.exercises.map(exercise => {
        const lastCompletedSet = [...exercise.sets]
          .reverse()
          .find(s => s.completed);

        const showRestTimer =
          restTimerActive &&
          restTimerActive.exerciseId === exercise.id &&
          lastCompletedSet?.id === restTimerActive.setId;

        return (
          <div key={exercise.id} className="exercise-card">
            <h3>{exercise.exerciseName}</h3>
            <div className="sets-list">
              {exercise.sets.map((set, index) => (
                <div
                  key={set.id}
                  className={`set-row ${set.completed ? 'completed' : ''}`}
                >
                  <div className="set-number">{index + 1}</div>
                  {set.reps !== undefined && (
                    <div
                      className="set-input"
                      onClick={() => handleValueClick(exercise.id, set.id, 'reps', set.reps!)}
                    >
                      {set.reps} reps
                    </div>
                  )}
                  {set.weight !== undefined && (
                    <div
                      className="set-input"
                      onClick={() => handleValueClick(exercise.id, set.id, 'weight', set.weight!)}
                    >
                      {set.weight} kg
                    </div>
                  )}
                  {set.duration !== undefined && (
                    <div
                      className="set-input"
                      onClick={() => handleValueClick(exercise.id, set.id, 'duration', set.duration!)}
                    >
                      {set.duration}s
                    </div>
                  )}
                  <div style={{ fontSize: '0.8rem', color: '#888' }}>
                    {set.rpe ? `RPE ${set.rpe}` : ''}
                  </div>
                  <input
                    type="checkbox"
                    className="set-checkbox"
                    checked={set.completed}
                    onChange={e => handleSetComplete(exercise.id, set.id, e.target.checked)}
                  />
                </div>
              ))}
            </div>
            {showRestTimer && (
              <div className="rest-timer-bar">
                <div
                  className="rest-timer-progress"
                  style={{
                    width: `${(restTimerActive.remaining / exercise.restTimerSeconds) * 100}%`,
                  }}
                />
              </div>
            )}
          </div>
        );
      })}

      {editingValue && (
        <InputDialog
          title={`Edit ${editingValue.field}`}
          currentValue={editingValue.currentValue}
          onSave={handleValueUpdate}
          onCancel={() => setEditingValue(null)}
        />
      )}
    </div>
  );
};
