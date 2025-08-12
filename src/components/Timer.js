
import React from 'react';
import './Timer.css';

const Timer = () => {
  return (
    <div className="timer-container">
      <div className="timer-display">
        <h1>00:00:00</h1>
      </div>
      <div className="timer-inputs">
        <div className="input-group">
          <label>Hours</label>
          <input type="number" placeholder="0" />
        </div>
        <div className="input-group">
          <label>Minutes</label>
          <input type="number" placeholder="0" />
        </div>
        <div className="input-group">
          <label>Seconds</label>
          <input type="number" placeholder="0" />
        </div>
      </div>
      <div className="timer-controls">
        <button>Start</button>
        <button>Reset</button>
      </div>
    </div>
  );
};

export default Timer;
