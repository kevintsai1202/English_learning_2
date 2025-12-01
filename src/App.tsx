import { useState, useEffect } from 'react';
import { DataService } from './services/dataService';
import { GameBoard } from './components/GameBoard';
import { LevelSelect } from './components/LevelSelect';
import type { Level, Word } from './types';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);
  const [currentLevel, setCurrentLevel] = useState<Level | null>(null);
  const [levels, setLevels] = useState<Level[]>([]);

  useEffect(() => {
    const init = async () => {
      await DataService.initialize();
      setLevels(DataService.getLevels());
      setLoading(false);
    };
    init();
  }, []);

  const handleLevelSelect = (level: Level) => {
    setCurrentLevel(level);
  };

  const handleWordClick = (word: Word) => {
    console.log('Word clicked:', word);
    // TODO: Play sound, show effect
    const audio = new SpeechSynthesisUtterance(word.text);
    audio.lang = 'en-US';
    window.speechSynthesis.speak(audio);
  };

  const handleBack = () => {
    setCurrentLevel(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="app">
      {currentLevel ? (
        <>
          <button className="back-button" onClick={handleBack}>Back</button>
          <GameBoard level={currentLevel} onWordClick={handleWordClick} />
        </>
      ) : (
        <LevelSelect levels={levels} onLevelSelect={handleLevelSelect} />
      )}
    </div>
  );
}

export default App;
