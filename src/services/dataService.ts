import type { Word, Level } from '../types';

export class DataService {
    private static words: Word[] = [];
    private static levels: Level[] = [];

    static async initialize() {
        try {
            const response = await fetch('/assets/words.csv');
            const csv = await response.text();
            this.words = this.parseCSV(csv);
            this.levels = this.generateLevels(this.words);
        } catch (error) {
            console.error('Failed to load words.csv', error);
        }
    }

    private static parseCSV(csv: string): Word[] {
        const lines = csv.trim().split('\n');
        const words: Word[] = [];
        // Skip header
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;
            // Handle potential quotes or commas in content (simple split for now as data seems simple)
            const [category, text, translation] = line.split(',');

            if (text && translation) {
                words.push({
                    id: i.toString(),
                    text: text.trim(),
                    translation: translation.trim(),
                    category: category?.trim() || 'Uncategorized',
                    // Audio URL will be generated or mapped later
                });
            }
        }
        return words;
    }

    private static generateLevels(words: Word[]): Level[] {
        const levels: Level[] = [];
        const wordsPerLevel = 9; // Approx 89 / 10

        for (let i = 1; i <= 10; i++) {
            const start = (i - 1) * wordsPerLevel;
            const end = start + wordsPerLevel;
            const levelWords = words.slice(start, end);

            levels.push({
                id: i,
                backgroundImage: `/assets/${i}.png`, // Assuming images are in public/assets or served correctly
                words: levelWords
            });
        }
        return levels;
    }

    static getLevels(): Level[] {
        return this.levels;
    }

    static getLevel(id: number): Level | undefined {
        return this.levels.find(l => l.id === id);
    }
}
