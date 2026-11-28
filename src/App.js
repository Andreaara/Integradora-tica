import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { shuffleArray, QUESTION_BANK, UNITS_META } from './Utils/Cuestionario';
import CozyPixelScene from './Componente/CozyPixelScene';
import HomeScreen from './Pantallas/HomeScreen';
import PlayingScreen from './Pantallas/PlayingScreen';
import ResultsScreen from './Pantallas/ResultsScreen';
import './Estilos/michiJardin.css';

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'playing' | 'results'
  const [selectedScope, setSelectedScope] = useState('all'); // 'all' | 1 | 2 | 3 | 4

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const [correctCount, setCorrectCount] = useState(0);
  const [growth, setGrowth] = useState(0);
  const [careBoost, setCareBoost] = useState(0);
  const [wigglePlant, setWigglePlant] = useState(false);
  const [happyPlant, setHappyPlant] = useState(false);
  const [blinking, setBlinking] = useState(false);

  const [answerHistory, setAnswerHistory] = useState([]);

  useEffect(() => {
    const linkId = 'michi-jardin-fonts';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Poppins:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 200);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  const currentQuestion = questions[currentIndex] || null;

  const startSession = useCallback((scope, customList = null) => {
    const deck =
      customList && customList.length > 0
        ? shuffleArray(customList)
        : scope === 'all'
        ? shuffleArray(QUESTION_BANK)
        : shuffleArray(QUESTION_BANK.filter((q) => q.unit === scope));

    setQuestions(deck);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setGrowth(0);
    setCareBoost(0);
    setWigglePlant(false);
    setHappyPlant(false);
    setAnswerHistory([]);
    setScreen('playing');
  }, []);

  const handleSelectOption = (idx) => {
    if (isAnswered || !currentQuestion) return;

    const isRight = idx === currentQuestion.correctIndex;
    setSelectedOption(idx);
    setIsAnswered(true);

    const nextHistory = [
      ...answerHistory,
      {
        question: currentQuestion,
        selectedIndex: idx,
        isCorrect: isRight
      }
    ];
    setAnswerHistory(nextHistory);

    if (isRight) {
      const nextCorrect = correctCount + 1;
      setCorrectCount(nextCorrect);
      const baseGrowth = Math.round((nextCorrect / questions.length) * 100);
      setGrowth(Math.min(100, baseGrowth + careBoost));
      setHappyPlant(true);
      setWigglePlant(false);
      setTimeout(() => setHappyPlant(false), 600);
    } else {
      setWigglePlant(true);
      setHappyPlant(false);
      setTimeout(() => setWigglePlant(false), 550);
    }
  };

  const handleGentleCare = (amount) => {
    if (isAnswered) return;
    setCareBoost((prev) => {
      const nextBoost = Math.min(15, prev + amount);
      const baseGrowth = Math.round((correctCount / Math.max(1, questions.length)) * 100);
      setGrowth(Math.min(100, baseGrowth + nextBoost));
      return nextBoost;
    });
    setHappyPlant(true);
    setTimeout(() => setHappyPlant(false), 450);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setScreen('results');
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const failedQuestions = useMemo(
    () => answerHistory.filter((item) => !item.isCorrect).map((item) => item.question),
    [answerHistory]
  );

  return (
    <div className="michi-jardin-root min-h-screen w-full relative overflow-x-hidden flex flex-col">
      <CozyPixelScene blinking={blinking} />

      {screen === 'home' && (
        <HomeScreen
          unitsMeta={UNITS_META}
          selectedScope={selectedScope}
          onSelectScope={setSelectedScope}
          onStartSession={startSession}
        />
      )}

      {screen === 'playing' && (
        <PlayingScreen
          questions={questions}
          currentIndex={currentIndex}
          currentQuestion={currentQuestion}
          selectedOption={selectedOption}
          isAnswered={isAnswered}
          correctCount={correctCount}
          growth={growth}
          wigglePlant={wigglePlant}
          happyPlant={happyPlant}
          onBackHome={() => setScreen('home')}
          onGentleCare={handleGentleCare}
          onSelectOption={handleSelectOption}
          onNext={handleNext}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen
          questions={questions}
          correctCount={correctCount}
          growth={growth}
          failedQuestions={failedQuestions}
          selectedScope={selectedScope}
          onStartSession={startSession}
          onGoHome={() => setScreen('home')}
        />
      )}
    </div>
  );
}
