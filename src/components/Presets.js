import React from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import './Presets.css';

const Presets = ({ 
  onPresetSelect, 
  disabled, 
  customPresets, 
  onAddPreset, 
  onEditPreset, 
  onDeletePreset 
}) => {
  const builtInPresets = [
    { id: 'builtin_1', label: '2 min', minutes: 2, emoji: '💊', isBuiltIn: true }
  ];

  const handlePresetClick = (preset) => {
    const hours = preset.hours || 0;
    const minutes = preset.minutes || 0;
    const seconds = preset.seconds || 0;
    
    onPresetSelect({ hours, minutes, seconds });
  };

  const handleDeleteClick = (e, presetId) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this preset?')) {
      onDeletePreset(presetId);
    }
  };

  const formatDuration = (hours, minutes, seconds) => {
    const parts = [];
    if (hours > 0) parts.push(`${hours}h`);
    if (minutes > 0) parts.push(`${minutes}m`);
    if (seconds > 0) parts.push(`${seconds}s`);
    return parts.join(' ');
  };

  const getPresetDisplayLabel = (preset) => {
    const duration = formatDuration(
      preset.hours || 0, 
      preset.minutes || 0, 
      preset.seconds || 0
    );
    
    // For built-in presets, show just the duration
    if (preset.isBuiltIn) {
      return duration;
    }
    
    // For custom presets, show label with duration
    return `${preset.label} (${duration})`;
  };

  const renderPresetButton = (preset) => (
    <div key={preset.id} className="preset-item">
      <button
        className="preset-btn"
        onClick={() => handlePresetClick(preset)}
        disabled={disabled}
        aria-label={`Set timer to ${getPresetDisplayLabel(preset)}`}
      >
        <span className="preset-emoji">{preset.emoji}</span>
        <span className="preset-label">{getPresetDisplayLabel(preset)}</span>
      </button>
      {preset.isCustom && (
        <div className="preset-actions">
          <button
            className="preset-action-btn edit"
            onClick={(e) => {
              e.stopPropagation();
              onEditPreset(preset);
            }}
            disabled={disabled}
            aria-label={`Edit ${preset.label} preset`}
          >
            <FaEdit />
          </button>
          <button
            className="preset-action-btn delete"
            onClick={(e) => handleDeleteClick(e, preset.id)}
            disabled={disabled}
            aria-label={`Delete ${preset.label} preset`}
          >
            <FaTrash />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="presets">
      <div className="presets-section">
        <h3 className="presets-title">🌿 Quick Presets</h3>
        <div className="preset-buttons">
          {builtInPresets.map(renderPresetButton)}
        </div>
      </div>

      {(customPresets.length > 0 || !disabled) && (
        <div className="presets-section">
          <div className="custom-presets-header">
            <h3 className="presets-title">My Presets</h3>
            <button
              className="add-preset-btn"
              onClick={onAddPreset}
              disabled={disabled}
              aria-label="Add new custom preset"
            >
              <FaPlus />
              Add
            </button>
          </div>
          <div className="preset-buttons">
            {customPresets.map(renderPresetButton)}
            {customPresets.length === 0 && !disabled && (
              <div className="empty-custom-presets">
                <p>No custom presets yet. Click "Add" to create your first one!</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Presets;