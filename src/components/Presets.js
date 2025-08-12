import React from 'react';
import './Presets.css';

const Presets = ({ onPresetSelect, disabled }) => {
  const presets = [
    { label: '2 min', minutes: 2, emoji: '💊' },
    { label: '5 min', minutes: 5, emoji: '🍵' },
    { label: '10 min', minutes: 10, emoji: '☕' },
    { label: '15 min', minutes: 15, emoji: '🌸' },
    { label: '30 min', minutes: 30, emoji: '🍃' },
    { label: '1 hour', hours: 1, emoji: '🐱' }
  ];

  const handlePresetClick = (preset) => {
    const hours = preset.hours || 0;
    const minutes = preset.minutes || 0;
    const seconds = preset.seconds || 0;
    
    onPresetSelect({ hours, minutes, seconds });
  };

  return (
    <div className="presets">
      <h3 className="presets-title">🌿 Quick Presets</h3>
      <div className="preset-buttons">
        {presets.map((preset, index) => (
          <button
            key={index}
            className="preset-btn"
            onClick={() => handlePresetClick(preset)}
            disabled={disabled}
            aria-label={`Set timer to ${preset.label}`}
          >
            <span className="preset-emoji">{preset.emoji}</span>
            <span className="preset-label">{preset.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Presets;