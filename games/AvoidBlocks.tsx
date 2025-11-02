
import React, { useState, useEffect, useCallback, useRef } from 'react';
import GameContainer from '../components/GameContainer';

const GAME_WIDTH = 320;
const GAME_HEIGHT = 480;
const PLAYER_WIDTH = 40;
const BLOCK_WIDTH = 30;
const BLOCK_HEIGHT = 20;

interface Block {
  x: number;
  y: number;
  id: number;
}

const AvoidBlocks: React.FC = () => {
  const [playerX, setPlayerX] = useState(GAME_WIDTH / 2 - PLAYER_WIDTH / 2);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const gameLoopRef = useRef<number>();
  const blockSpawnerRef = useRef<number>();
  const scoreIntervalRef = useRef<number>();

  const playerXRef = useRef(playerX);
  useEffect(() => { playerXRef.current = playerX; }, [playerX]);

  const resetGame = useCallback(() => {
    setPlayerX(GAME_WIDTH / 2 - PLAYER_WIDTH / 2);
    setBlocks([]);
    setScore(0);
    setIsGameOver(false);
  }, []);

  const movePlayer = useCallback((e: KeyboardEvent) => {
    if (isGameOver) return;
    setPlayerX(prevX => {
        let newX = prevX;
        if (e.key === 'ArrowLeft') newX -= 20;
        if (e.key === 'ArrowRight') newX += 20;
        return Math.max(0, Math.min(GAME_WIDTH - PLAYER_WIDTH, newX));
    });
  }, [isGameOver]);

  useEffect(() => {
    window.addEventListener('keydown', movePlayer);
    return () => window.removeEventListener('keydown', movePlayer);
  }, [movePlayer]);

  useEffect(() => {
    if (isGameOver) {
      clearInterval(gameLoopRef.current);
      clearInterval(blockSpawnerRef.current);
      clearInterval(scoreIntervalRef.current);
      return;
    }

    gameLoopRef.current = window.setInterval(() => {
      setBlocks(prevBlocks => {
        const newBlocks = prevBlocks
            .map(block => ({ ...block, y: block.y + 5 }))
            .filter(block => block.y < GAME_HEIGHT);

        const currentPlayerX = playerXRef.current;
        let collision = false;
        for (const block of newBlocks) {
            if (
              block.x < currentPlayerX + PLAYER_WIDTH &&
              block.x + BLOCK_WIDTH > currentPlayerX &&
              block.y < GAME_HEIGHT &&
              block.y + BLOCK_HEIGHT > GAME_HEIGHT - 30
            ) {
                collision = true;
                break;
            }
        }
        
        if (collision) {
            setIsGameOver(true);
        }
        
        return newBlocks;
      });
    }, 1000 / 60);

    blockSpawnerRef.current = window.setInterval(() => {
      setBlocks(b => [...b, { x: Math.random() * (GAME_WIDTH - BLOCK_WIDTH), y: -BLOCK_HEIGHT, id: Date.now() }]);
    }, 500);

    scoreIntervalRef.current = window.setInterval(() => {
      setScore(s => s + 1);
    }, 100);

    return () => {
      clearInterval(gameLoopRef.current);
      clearInterval(blockSpawnerRef.current);
      clearInterval(scoreIntervalRef.current);
    };
  }, [isGameOver]);
  
  const handleMobileMove = (direction: 'left' | 'right') => {
    if (isGameOver) return;
    setPlayerX(prevX => {
        let newX = prevX;
        if (direction === 'left') newX -= 30;
        if (direction === 'right') newX += 30;
        return Math.max(0, Math.min(GAME_WIDTH - PLAYER_WIDTH, newX));
    });
  };

  return (
    <GameContainer title="Avoid The Blocks">
      <div className="w-full flex justify-center items-center mb-4 p-2 bg-slate-900 rounded-lg">
        <div className="text-lg">Score: <span className="font-bold text-cyan-400">{score}</span></div>
      </div>
      <div className="relative bg-slate-700 rounded-lg overflow-hidden border-2 border-slate-600" style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}>
        {/* Player */}
        <div className="absolute bg-cyan-400 rounded" style={{ width: PLAYER_WIDTH, height: 20, bottom: 10, left: playerX, transition: 'left 0.1s linear' }}></div>
        
        {/* Blocks */}
        {blocks.map(b => (
          <div key={b.id} className="absolute bg-pink-500 rounded" style={{ width: BLOCK_WIDTH, height: BLOCK_HEIGHT, left: b.x, top: b.y }}></div>
        ))}
        
        {isGameOver && (
          <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center">
            <h3 className="text-3xl font-bold text-white mb-4">Game Over</h3>
            <p className="text-xl text-white mb-4">Final Score: {score}</p>
            <button onClick={resetGame} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200">Play Again</button>
          </div>
        )}
      </div>
      <div className="w-full max-w-sm mt-4 flex justify-between md:hidden">
        <button onClick={() => handleMobileMove('left')} className="bg-pink-600 text-white font-bold py-4 px-6 rounded-lg">← Left</button>
        <button onClick={() => handleMobileMove('right')} className="bg-pink-600 text-white font-bold py-4 px-6 rounded-lg">Right →</button>
      </div>
      <p className="mt-4 text-slate-400 hidden md:block">Use Arrow Keys to move.</p>
    </GameContainer>
  );
};

export default AvoidBlocks;
