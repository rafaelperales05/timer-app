import React from 'react';
import './TimeInput.css';

const TimeInput = ({ hours, minutes, seconds, onTimeChange, disabled }) => {
  const handleInputChange = (type, value) => {
    const numValue = Math.max(0, parseInt(value) || 0);
    let maxValue;
    
    switch(type) {
      case 'hours':
        maxValue = 23;
        break;
      case 'minutes':
      case 'seconds':
        maxValue = 59;
        break;
      default:
        maxValue = 999;
    }
    
    const clampedValue = Math.min(numValue, maxValue);
    onTimeChange(type, clampedValue);
  };

  return (
    <div className="time-input">
      <div className="input-group">
        <label htmlFor="hours">🕐 Hours</label>
        <input
          id="hours"
          type="number"
          min="0"
          max="23"
          value={hours}
          onChange={(e) => handleInputChange('hours', e.target.value)}
          disabled={disabled}
          aria-label="Hours"
        />
      </div>
      <div className="input-group">
        <label htmlFor="minutes">⏰ Minutes</label>
        <input
          id="minutes"
          type="number"
          min="0"
          max="59"
          value={minutes}
          onChange={(e) => handleInputChange('minutes', e.target.value)}
          disabled={disabled}
          aria-label="Minutes"
        />
      </div>
      <div className="input-group">
        <label htmlFor="seconds">⏱️ Seconds</label>
        <input
          id="seconds"
          type="number"
          min="0"
          max="59"
          value={seconds}
          onChange={(e) => handleInputChange('seconds', e.target.value)}
          disabled={disabled}
          aria-label="Seconds"
        />
      </div>
    </div>
  );
};

export default TimeInput;