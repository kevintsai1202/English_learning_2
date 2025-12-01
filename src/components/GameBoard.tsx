import React from 'react';
import type { Level, Word } from '../types';
import { WordButton } from './WordButton';
import './GameBoard.css';

interface GameBoardProps {
    level: Level;
    onWordClick: (word: Word) => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({ level, onWordClick }) => {
    return (
        <div
            className="game-board"
            style={{ backgroundImage: `url(${level.backgroundImage})` }}
        >
            <div className="level-info">Level {level.id}</div>
            <div className="words-container">
                {level.words.map(word => (
                    <WordButton
                        key={word.id}
                        word={word}
                        onClick={onWordClick}
                    />
                ))}
            </div>
        </div>
    );
};
