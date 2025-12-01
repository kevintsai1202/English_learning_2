import React from 'react';
import type { Level } from '../types';
import './LevelSelect.css';

interface LevelSelectProps {
    levels: Level[];
    onLevelSelect: (level: Level) => void;
}

export const LevelSelect: React.FC<LevelSelectProps> = ({ levels, onLevelSelect }) => {
    return (
        <div className="level-select">
            <h1>Select a Level</h1>
            <div className="levels-grid">
                {levels.map(level => (
                    <button
                        key={level.id}
                        className="level-card"
                        onClick={() => onLevelSelect(level)}
                        style={{ backgroundImage: `url(${level.backgroundImage})` }}
                    >
                        <span className="level-number">{level.id}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};
