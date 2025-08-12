
import React, { useState, useEffect, useRef } from 'react';
import TimeInput from './TimeInput';
import Controls from './Controls';
import Presets from './Presets';
import PresetModal from './PresetModal';
import './Timer.css';

const Timer = () => {
  const [time, setTime] = useState({ hours: 0, minutes: 5, seconds: 0 });
  const [timeLeft, setTimeLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [customPresets, setCustomPresets] = useState([]);
  const [showPresetModal, setShowPresetModal] = useState(false);
  const [editingPreset, setEditingPreset] = useState(null);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  // Load saved settings from localStorage
  useEffect(() => {
    const savedTime = localStorage.getItem('timerSettings');
    if (savedTime) {
      const parsed = JSON.parse(savedTime);
      setTime(parsed);
      setTimeLeft(parsed.hours * 3600 + parsed.minutes * 60 + parsed.seconds);
    } else {
      setTimeLeft(300); // Default 5 minutes
    }

    // Load custom presets
    const savedPresets = localStorage.getItem('customTimerPresets');
    if (savedPresets) {
      try {
        const parsed = JSON.parse(savedPresets);
        setCustomPresets(parsed);
      } catch (err) {
        console.error('Failed to load custom presets:', err);
      }
    }
  }, []);

  // Save settings to localStorage whenever time changes
  useEffect(() => {
    localStorage.setItem('timerSettings', JSON.stringify(time));
  }, [time]);

  // Save custom presets to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('customTimerPresets', JSON.stringify(customPresets));
  }, [customPresets]);

  // Timer countdown logic
  useEffect(() => {
    if (isRunning && !isPaused && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsCompleted(true);
            playCompletionSound();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, isPaused, timeLeft]);

  // Handle visibility change to continue timer in background
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && isRunning && !isPaused) {
        // Store the timestamp when tab becomes hidden
        localStorage.setItem('timerHiddenAt', Date.now().toString());
      } else if (!document.hidden && isRunning && !isPaused) {
        // Calculate elapsed time when tab becomes visible
        const hiddenAt = localStorage.getItem('timerHiddenAt');
        if (hiddenAt) {
          const elapsed = Math.floor((Date.now() - parseInt(hiddenAt)) / 1000);
          setTimeLeft(prev => Math.max(0, prev - elapsed));
          localStorage.removeItem('timerHiddenAt');
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [isRunning, isPaused]);

  const playCompletionSound = () => {
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log('Audio play failed:', err));
    }
    
    // Show notification if permission is granted
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Timer Complete!', {
        body: 'Your timer has finished!',
        icon: '/logo192.png',
        tag: 'timer-complete',
        requireInteraction: true
      });
    }
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    const totalTime = time.hours * 3600 + time.minutes * 60 + time.seconds;
    if (totalTime === 0) return 0;
    return ((totalTime - timeLeft) / totalTime) * 100;
  };

  const handleTimeChange = (type, value) => {
    if (!isRunning) {
      const newTime = { ...time, [type]: value };
      setTime(newTime);
      setTimeLeft(newTime.hours * 3600 + newTime.minutes * 60 + newTime.seconds);
      setIsCompleted(false);
    }
  };

  const handlePresetSelect = (preset) => {
    if (!isRunning) {
      setTime(preset);
      setTimeLeft(preset.hours * 3600 + preset.minutes * 60 + preset.seconds);
      setIsCompleted(false);
    }
  };

  const handleStart = () => {
    if (timeLeft > 0) {
      setIsRunning(true);
      setIsPaused(false);
      setIsCompleted(false);
    }
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeLeft(time.hours * 3600 + time.minutes * 60 + time.seconds);
  };

  const handleReset = () => {
    setIsRunning(false);
    setIsPaused(false);
    setIsCompleted(false);
    setTimeLeft(time.hours * 3600 + time.minutes * 60 + time.seconds);
  };

  // Custom preset management functions
  const handleAddCustomPreset = (presetData) => {
    const newPreset = {
      id: `custom_${Date.now()}`,
      label: presetData.label,
      hours: presetData.hours,
      minutes: presetData.minutes,
      seconds: presetData.seconds,
      emoji: presetData.emoji,
      isCustom: true
    };
    setCustomPresets(prev => [...prev, newPreset]);
    setShowPresetModal(false);
  };

  const handleEditCustomPreset = (presetData) => {
    setCustomPresets(prev => 
      prev.map(preset => 
        preset.id === editingPreset.id 
          ? { ...preset, ...presetData }
          : preset
      )
    );
    setEditingPreset(null);
    setShowPresetModal(false);
  };

  const handleDeleteCustomPreset = (presetId) => {
    setCustomPresets(prev => prev.filter(preset => preset.id !== presetId));
  };

  const openEditModal = (preset) => {
    setEditingPreset(preset);
    setShowPresetModal(true);
  };

  const closeModal = () => {
    setShowPresetModal(false);
    setEditingPreset(null);
  };

  const isWarning = timeLeft <= 60 && timeLeft > 0;
  const isCritical = timeLeft <= 10 && timeLeft > 0;

  return (
    <div className={`timer-container ${isCompleted ? 'completed' : ''} ${isWarning ? 'warning' : ''} ${isCritical ? 'critical' : ''}`}>
      <div className="timer-header">
        <h1 className="app-title">Timer</h1>
      </div>

      <div className="timer-display">
        <div className="time-circle">
          <svg className="progress-ring" width="200" height="200">
            <circle
              className="progress-ring-background"
              cx="100"
              cy="100"
              r="85"
            />
            <circle
              className="progress-ring-progress"
              cx="100"
              cy="100"
              r="85"
              style={{
                strokeDasharray: `${2 * Math.PI * 85}`,
                strokeDashoffset: `${2 * Math.PI * 85 * (1 - getProgressPercentage() / 100)}`
              }}
            />
          </svg>
          <div className="time-text">
            <span className="time-display">{formatTime(timeLeft)}</span>
            {isCompleted && <div className="completion-message">Time's up!</div>}
            {isPaused && <div className="status-message">⏸️ Paused</div>}
          </div>
        </div>
      </div>

      {!isRunning && (
        <>
          <Presets 
            onPresetSelect={handlePresetSelect}
            disabled={isRunning}
            customPresets={customPresets}
            onAddPreset={() => setShowPresetModal(true)}
            onEditPreset={openEditModal}
            onDeletePreset={handleDeleteCustomPreset}
          />
          
          <TimeInput
            hours={time.hours}
            minutes={time.minutes}
            seconds={time.seconds}
            onTimeChange={handleTimeChange}
            disabled={isRunning}
          />
        </>
      )}

      <Controls
        isRunning={isRunning}
        isPaused={isPaused}
        onStart={handleStart}
        onPause={handlePause}
        onResume={handleResume}
        onStop={handleStop}
        onReset={handleReset}
        disabled={timeLeft === 0 && !isRunning}
      />

      <audio
        ref={audioRef}
        preload="auto"
        aria-label="Timer completion sound"
      >
        <source src="/sounds/completion.mp3" type="audio/mpeg" />
        <source src="/sounds/completion.wav" type="audio/wav" />
      </audio>

      <PresetModal
        isOpen={showPresetModal}
        onClose={closeModal}
        onSave={editingPreset ? handleEditCustomPreset : handleAddCustomPreset}
        editingPreset={editingPreset}
      />
    </div>
  );
};

export default Timer;
