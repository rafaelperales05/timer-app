import React, { useState, useEffect } from 'react';
import { FaTimes, FaCheck } from 'react-icons/fa';
import './PresetModal.css';

const PresetModal = ({ isOpen, onClose, onSave, editingPreset }) => {
  const [label, setLabel] = useState('');
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [emoji, setEmoji] = useState('⏰');

  const commonEmojis = ['⏰', '☕', '🍵', '💊', '🌸', '🍃', '🏃', '💻', '📚', '🧘', '🍕', '🎵'];

  useEffect(() => {
    if (editingPreset) {
      setLabel(editingPreset.label);
      setHours(editingPreset.hours);
      setMinutes(editingPreset.minutes);
      setSeconds(editingPreset.seconds);
      setEmoji(editingPreset.emoji);
    } else {
      // Reset form for new preset
      setLabel('');
      setHours(0);
      setMinutes(5);
      setSeconds(0);
      setEmoji('⏰');
    }
  }, [editingPreset, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!label.trim()) {
      alert('Please enter a label for your preset');
      return;
    }

    if (hours === 0 && minutes === 0 && seconds === 0) {
      alert('Please set a time greater than 0');
      return;
    }

    onSave({
      label: label.trim(),
      hours: Math.max(0, Math.min(23, hours)),
      minutes: Math.max(0, Math.min(59, minutes)),
      seconds: Math.max(0, Math.min(59, seconds)),
      emoji
    });
  };

  const handleInputChange = (type, value) => {
    const numValue = Math.max(0, parseInt(value) || 0);
    
    switch(type) {
      case 'hours':
        setHours(Math.min(numValue, 23));
        break;
      case 'minutes':
      case 'seconds':
        setMinutes(type === 'minutes' ? Math.min(numValue, 59) : minutes);
        setSeconds(type === 'seconds' ? Math.min(numValue, 59) : seconds);
        break;
      default:
        break;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editingPreset ? 'Edit Preset' : 'Add New Preset'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="preset-form">
          <div className="form-group">
            <label htmlFor="preset-label">Label</label>
            <input
              id="preset-label"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="e.g., Coffee Break"
              maxLength={20}
              required
            />
          </div>

          <div className="form-group">
            <label>Time</label>
            <div className="time-inputs">
              <div className="time-input-group">
                <label htmlFor="preset-hours">Hours</label>
                <input
                  id="preset-hours"
                  type="number"
                  min="0"
                  max="23"
                  value={hours}
                  onChange={(e) => handleInputChange('hours', e.target.value)}
                />
              </div>
              <div className="time-input-group">
                <label htmlFor="preset-minutes">Minutes</label>
                <input
                  id="preset-minutes"
                  type="number"
                  min="0"
                  max="59"
                  value={minutes}
                  onChange={(e) => handleInputChange('minutes', e.target.value)}
                />
              </div>
              <div className="time-input-group">
                <label htmlFor="preset-seconds">Seconds</label>
                <input
                  id="preset-seconds"
                  type="number"
                  min="0"
                  max="59"
                  value={seconds}
                  onChange={(e) => handleInputChange('seconds', e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Icon</label>
            <div className="emoji-picker">
              {commonEmojis.map((emojiOption) => (
                <button
                  key={emojiOption}
                  type="button"
                  className={`emoji-option ${emoji === emojiOption ? 'selected' : ''}`}
                  onClick={() => setEmoji(emojiOption)}
                  aria-label={`Select ${emojiOption} emoji`}
                >
                  {emojiOption}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={emoji}
              onChange={(e) => setEmoji(e.target.value.slice(0, 2))}
              placeholder="Or type your own emoji"
              className="custom-emoji-input"
              maxLength={2}
            />
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-save">
              <FaCheck />
              {editingPreset ? 'Update' : 'Add'} Preset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PresetModal;