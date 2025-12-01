export interface Word {
    id: string;
    text: string;
    translation: string;
    category: string;
    audioUrl?: string;
}

export interface Level {
    id: number;
    backgroundImage: string;
    words: Word[];
}

export interface GameState {
    currentLevel: number;
    score: number;
    status: 'idle' | 'playing' | 'completed';
    currentWord?: Word;
}
