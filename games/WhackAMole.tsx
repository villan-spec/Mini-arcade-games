
import React, { useState, useEffect } from 'react';
import GameContainer from '../components/GameContainer';

const GAME_DURATION = 20; // in seconds
const MOLE_SVG = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIHZpZXdCb3g9IjAgMCA3MiA3MiI+PGcgZmlsbC1ydWxlPSJldmVub2RkIj48cGF0aCBmaWxsPSIjNUE0MzNBIiBkPSJtMzYgNjFjLTguODMyIDAtMTYtNy4xNjgtMTYtMTZzNy4xNjgtMTYgMTYtMTYgMTYgNy4xNjggMTYgMTZzLTcuMTY4IDE2LTE2IDE2eiIvPjxwYXRoIGZpbGw9IiM5YTdhNmMiIGQ9Im0yNSA1MWgxLjAwMnMxLjAwMy00IDQtNCA0IDQgNCA0aDEwczAtNCA0LTQgNC0zIDQgMCAwIDQgNCA0aDF2LTE1YzAtOC44MjMtNy4xNzctMTYtMTYtMTZzLTE2IDcuMTc3LTE2IDE2djE1eiIvPjxwYXRoIGZpbGw9IiM1QTQzM0EiIGQ9Im0zNiAyOWMtNS41MjMgMC0xMCA0LjQ3Ny0xMCAxMCAwIDQuNTMgNC42ODggOSAxMCA5IDUuMzEzIDAgMTAtNC40NyAxMC05IDAtNS41MjMtNC40NzctMTAtMTAtMTB6Ii8+PHBhdGggZmlsbD0iI2Y0OGJiYSIgZD0ibTMxIDM3LjI1MWMwLTEuMjQzIDEuMTItMS4yNSAyLjUtMS4yNXMyLjUuMDA3IDIuNSAxLjI1YzAgMS4yNDItMS4xMiAxLjI1LTIuNSAxLjI1cy0yLjUtLjAwOC0yLjUtMS4yNXoiLz48cGF0aCBmaWxsPSIjNDAyYTFlIiBkPSJtMjkgMzVjLS41NTMgMC0xLS40NDctMS0xcy40NDctMSAxLTEgMSAuNDQ3IDEgMXMtLjQ0NyAxLTEgMXptMTQgMGMtLjU1MyAwLTEtLjQ0Ny0xLTFzLjQ0Ny0xIDEtMSAxIC40NDcgMSAxLS40NDcgMS0xIDF6Ii8+PC9nPjwvc3ZnPg==";


const WhackAMole: React.FC = () => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [activeMole, setActiveMole] = useState<number | null>(null);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'gameover'>('start');

  const startGame = () => {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setGameState('playing');
  };

  useEffect(() => {
    if (gameState !== 'playing') return;

    if (timeLeft <= 0) {
      setGameState('gameover');
      setActiveMole(null);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(t => t - 1);
    }, 1000);

    const moleTimer = setInterval(() => {
      setActiveMole(Math.floor(Math.random() * 9));
    }, 800);

    return () => {
      clearInterval(timer);
      clearInterval(moleTimer);
    };
  }, [gameState, timeLeft]);

  const handleWhack = (moleIndex: number) => {
    if (gameState !== 'playing' || activeMole !== moleIndex) return;
    setScore(s => s + 10);
    setActiveMole(null); // Make mole disappear immediately
  };

  return (
    <GameContainer title="Whack-A-Mole">
      <div className="w-full flex justify-around items-center mb-4 p-2 bg-slate-900 rounded-lg">
        <div className="text-lg">Score: <span className="font-bold text-cyan-400">{score}</span></div>
        <div className="text-lg">Time: <span className="font-bold text-pink-500">{timeLeft}</span></div>
      </div>
      
      <div className="relative aspect-square w-full max-w-sm mx-auto grid grid-cols-3 gap-4">
        {Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className="w-full h-full bg-slate-700 rounded-full flex items-center justify-center p-2">
                <div 
                    onClick={() => handleWhack(index)}
                    className={`w-full h-full bg-slate-900 rounded-full transition-transform duration-200 flex items-center justify-center
                        ${activeMole === index ? 'transform scale-100 cursor-pointer' : 'transform scale-0'}`}>
                    <img src={MOLE_SVG} alt="Mole" className="w-4/5 h-4/5" />
                </div>
            </div>
        ))}
        {(gameState === 'start' || gameState === 'gameover') && (
            <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center rounded-lg">
                <h3 className="text-3xl font-bold text-white mb-4">
                    {gameState === 'start' ? 'Ready?' : 'Game Over!'}
                </h3>
                {gameState === 'gameover' && <p className="text-xl text-white mb-4">Final Score: {score}</p>}
                <button onClick={startGame} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200">
                    {gameState === 'start' ? 'Start Game' : 'Play Again'}
                </button>
            </div>
        )}
      </div>
    </GameContainer>
  );
};

export default WhackAMole;
