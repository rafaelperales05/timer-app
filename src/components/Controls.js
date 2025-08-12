import React from 'react';
import { FaPlay, FaPause, FaStop, FaRedo } from 'react-icons/fa';
import './Controls.css';

const Controls = ({ 
  isRunning, 
  isPaused, 
  onStart, 
  onPause, 
  onResume, 
  onStop, 
  onReset,
  disabled 
}) => {
  const handlePlayPause = () => {
    if (isRunning && !isPaused) {
      onPause();
    } else if (isPaused) {
      onResume();
    } else {
      onStart();
    }
  };

  return (
    <div className="timer-controls">
      <button
        className={`control-btn primary ${isRunning && !isPaused ? 'pause' : 'play'}`}
        onClick={handlePlayPause}
        disabled={disabled}
        aria-label={isRunning && !isPaused ? 'Pause Timer' : 'Start Timer'}
      >
        <span className="btn-icon">
          {isRunning && !isPaused ? <FaPause /> : <FaPlay />}
        </span>
        <span className="btn-text">
          {isRunning && !isPaused ? 'Pause' : (isPaused ? 'Resume' : 'Start')}
        </span>
      </button>
      
      {isRunning && (
        <button
          className="control-btn secondary stop"
          onClick={onStop}
          aria-label="Stop Timer"
        >
          <span className="btn-icon">
            <FaStop />
          </span>
          <span className="btn-text">Stop</span>
        </button>
      )}
      
      <button
        className="control-btn secondary reset"
        onClick={onReset}
        disabled={disabled && !isRunning}
        aria-label="Reset Timer"
      >
        <span className="btn-icon">
          <FaRedo />
        </span>
        <span className="btn-text">Reset</span>
      </button>
    </div>
  );
};

export default Controls;