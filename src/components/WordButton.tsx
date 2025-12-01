import React from 'react';
import type { Word } from '../types';
import './WordButton.css';

interface WordButtonProps {
    word: Word;
    onClick: (word: Word) => void;
    active?: boolean;
}

export const WordButton: React.FC<WordButtonProps> = ({ word, onClick, active }) => {
    return (
        <button
            className={`word-button ${active ? 'active' : ''}`}
            onClick={() => onClick(word)}
        >
            <span className="word-text">{word.text}</span>
            {/* Optional: Show translation on hover or always? PRD says "點選單字發出聲音", maybe show text only initially */}
        </button>
    );
};
