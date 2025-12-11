import React from 'react';

interface ControlPanelProps {
  speed: number;
  onSpeedChange: (speed: number) => void;
}

export function ControlPanel({ speed, onSpeedChange }: ControlPanelProps) {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 p-4">
      <div className="flex items-center gap-4">
        <label className="text-sm text-gray-300">Animation Speed:</label>
        <input
          type="range"
          min="0.5"
          max="3"
          step="0.5"
          value={speed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="flex-1"
        />
        <span className="text-sm text-gray-400">{speed}x</span>
      </div>
    </div>
  );
}
