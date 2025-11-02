
import React, { useState, useEffect, useCallback } from 'react';
import GameContainer from '../components/GameContainer';

const COLORS = ['green', 'red', 'yellow', 'blue'];
const COLOR_CLASSES = {
  green: { base: 'bg-green-500', active: 'bg-green-300' },
  red: { base: 'bg-red-500', active: 'bg-red-300' },
  yellow: { base: 'bg-yellow-500', active: 'bg-yellow-300' },
  blue: { base: 'bg-blue-500', active: 'bg-blue-300' },
};

const Simon: React.FC = () => {
  const [sequence, setSequence] = useState<string[]>([]);
  const [playerSequence, setPlayerSequence] = useState<string[]>([]);
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [gameState, setGameState] = useState<'start' | 'computer' | 'player' | 'gameover'>('start');
  const [score, setScore] = useState(0);

  const addToSequence = useCallback(() => {
    const nextColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    setSequence(seq => [...seq, nextColor]);
  }, []);

  const playSequence = useCallback(() => {
    let i = 0;
    const interval = setInterval(() => {
      setActiveColor(sequence[i]);
      setTimeout(() => setActiveColor(null), 500);
      i++;
      if (i >= sequence.length) {
        clearInterval(interval);
        setGameState('player');
      }
    }, 800);
  }, [sequence]);
  
  useEffect(() => {
      if (gameState === 'computer' && sequence.length > 0) {
          setPlayerSequence([]);
          playSequence();
      }
  }, [gameState, sequence, playSequence]);
  
  useEffect(() => {
    if (gameState === 'player' && playerSequence.length > 0) {
      const lastPlayerColor = playerSequence[playerSequence.length - 1];
      const correspondingSequenceColor = sequence[playerSequence.length - 1];

      if (lastPlayerColor !== correspondingSequenceColor) {
        setGameState('gameover');
      } else if (playerSequence.length === sequence.length) {
        setScore(s => s + 1);
        setGameState('computer');
        setTimeout(() => {
            addToSequence();
        }, 1000);
      }
    }
  }, [playerSequence, sequence, gameState, addToSequence]);
  
  const handleColorClick = (color: string) => {
    if (gameState !== 'player') return;
    setPlayerSequence(pSeq => [...pSeq, color]);
  };
  
  const startGame = () => {
    setSequence([]);
    setPlayerSequence([]);
    setScore(0);
    setGameState('computer');
    addToSequence();
  };

  return (
    <GameContainer title="Simon Says">
      <div className="w-full flex justify-around items-center mb-4 p-2 bg-slate-900 rounded-lg">
        <div className="text-lg">Score: <span className="font-bold text-cyan-400">{score}</span></div>
        <div className="text-lg font-bold text-pink-500">
            {gameState === 'start' && 'Press Start'}
            {gameState === 'computer' && 'Watch...'}
            {gameState === 'player' && 'Your Turn!'}
            {gameState === 'gameover' && 'Game Over!'}
        </div>
      </div>
      <div className="relative aspect-square w-full max-w-sm mx-auto grid grid-cols-2 grid-rows-2 gap-4">
        {COLORS.map(color => (
          <button
            key={color}
            onClick={() => handleColorClick(color)}
            className={`w-full h-full rounded-full transition-colors duration-200
              ${activeColor === color ? COLOR_CLASSES[color as keyof typeof COLOR_CLASSES].active : COLOR_CLASSES[color as keyof typeof COLOR_CLASSES].base}
              ${gameState === 'player' ? 'cursor-pointer' : 'cursor-default'}`}
          />
        ))}
         <div className="absolute inset-1/4 bg-slate-800 rounded-full flex justify-center items-center">
            {gameState === 'start' || gameState === 'gameover' ? (
                 <button onClick={startGame} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 px-4 rounded-full text-lg">
                    {gameState === 'start' ? 'Start' : 'Retry'}
                </button>
            ) : (
                <div className="text-4xl font-bold">{score}</div>
            )}
         </div>
      </div>
    </GameContainer>
  );
};

export default Simon;
