import React, { useState } from 'react';

interface InputDialogProps {
  title: string;
  currentValue: number;
  onSave: (value: number) => void;
  onCancel: () => void;
}

export const InputDialog: React.FC<InputDialogProps> = ({
  title,
  currentValue,
  onSave,
  onCancel,
}) => {
  const [value, setValue] = useState(currentValue.toString());

  const handleNumpadClick = (num: string) => {
    if (num === 'clear') {
      setValue('0');
    } else if (num === 'backspace') {
      setValue(v => (v.length > 1 ? v.slice(0, -1) : '0'));
    } else {
      setValue(v => (v === '0' ? num : v + num));
    }
  };

  const handleAdjust = (delta: number) => {
    const current = parseFloat(value) || 0;
    setValue(Math.max(0, current + delta).toString());
  };

  const handleSave = () => {
    const numValue = parseFloat(value) || 0;
    onSave(numValue);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{title}</h3>
        <div className="input-dialog">
          <div className="current-value">{value}</div>
          <div className="quick-adjust">
            <button className="btn btn-small" onClick={() => handleAdjust(-5)}>
              -5
            </button>
            <button className="btn btn-small" onClick={() => handleAdjust(-1)}>
              -1
            </button>
            <button className="btn btn-small" onClick={() => handleAdjust(1)}>
              +1
            </button>
            <button className="btn btn-small" onClick={() => handleAdjust(5)}>
              +5
            </button>
          </div>
          <div className="numpad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
              <button
                key={num}
                className="numpad-btn"
                onClick={() => handleNumpadClick(num.toString())}
              >
                {num}
              </button>
            ))}
            <button className="numpad-btn" onClick={() => handleNumpadClick('clear')}>
              C
            </button>
            <button className="numpad-btn" onClick={() => handleNumpadClick('0')}>
              0
            </button>
            <button className="numpad-btn" onClick={() => handleNumpadClick('backspace')}>
              ⌫
            </button>
          </div>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
