import React from 'react';

export const Progress: React.FC = () => {
  return (
    <div className="progress-placeholder">
      <h3>Progress Tracking</h3>
      <p>This feature is coming soon!</p>
      <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
        Future features will include:
      </p>
      <ul style={{ textAlign: 'left', marginTop: '0.5rem', color: '#666' }}>
        <li>Exercise performance charts</li>
        <li>Weight and volume progression tracking</li>
        <li>Personal records</li>
        <li>Training frequency analysis</li>
        <li>Muscle group balance</li>
      </ul>
    </div>
  );
};
