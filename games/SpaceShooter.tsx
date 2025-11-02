
import React, { useState, useEffect, useCallback, useRef } from 'react';
import GameContainer from '../components/GameContainer';

const GAME_WIDTH = 320;
const GAME_HEIGHT = 480;

interface GameObject {
  x: number;
  y: number;
  id: number;
}

const SpaceShooter: React.FC = () => {
  const [player, setPlayer] = useState({ x: GAME_WIDTH / 2 - 15, y: GAME_HEIGHT - 40 });
  const [bullets, setBullets] = useState<GameObject[]>([]);
  const [asteroids, setAsteroids] = useState<GameObject[]>([]);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const gameLoopRef = useRef<number>();
  const asteroidSpawnerRef = useRef<number>();

  // Use refs to hold the latest state for access inside setInterval
  const bulletsRef = useRef(bullets);
  useEffect(() => { bulletsRef.current = bullets; }, [bullets]);
  
  const asteroidsRef = useRef(asteroids);
  useEffect(() => { asteroidsRef.current = asteroids; }, [asteroids]);
  
  const playerRef = useRef(player);
  useEffect(() => { playerRef.current = player; }, [player]);

  const resetGame = useCallback(() => {
    setPlayer({ x: GAME_WIDTH / 2 - 15, y: GAME_HEIGHT - 40 });
    setBullets([]);
    setAsteroids([]);
    setScore(0);
    setIsGameOver(false);
  }, []);

  const movePlayer = useCallback((e: KeyboardEvent) => {
    if (isGameOver) return;
    setPlayer(p => {
        let newX = p.x;
        if (e.key === 'ArrowLeft') newX -= 15;
        if (e.key === 'ArrowRight') newX += 15;
        return { ...p, x: Math.max(0, Math.min(GAME_WIDTH - 30, newX)) };
    });
    if (e.key === ' ') {
      e.preventDefault();
      const currentPlayer = playerRef.current;
      setBullets(b => [...b, { x: currentPlayer.x + 13, y: currentPlayer.y, id: Date.now() }]);
    }
  }, [isGameOver]);

  useEffect(() => {
    window.addEventListener('keydown', movePlayer);
    return () => window.removeEventListener('keydown', movePlayer);
  }, [movePlayer]);

  useEffect(() => {
    if (isGameOver) {
      clearInterval(gameLoopRef.current);
      clearInterval(asteroidSpawnerRef.current);
      return;
    }

    gameLoopRef.current = window.setInterval(() => {
      // Move bullets and asteroids (these functional updates are safe)
      setBullets(b => b.map(bullet => ({ ...bullet, y: bullet.y - 10 })).filter(bullet => bullet.y > 0));
      setAsteroids(a => a.map(asteroid => ({ ...asteroid, y: asteroid.y + 3 })).filter(asteroid => asteroid.y < GAME_HEIGHT));

      // Use refs for collision detection to get latest state
      const currentBullets = bulletsRef.current;
      const currentAsteroids = asteroidsRef.current;
      const currentPlayer = playerRef.current;

      const bulletsToRemove = new Set<number>();
      const asteroidsToRemove = new Set<number>();
      
      // Bullet-asteroid collision
      currentBullets.forEach(bullet => {
        currentAsteroids.forEach(asteroid => {
          if (
            bullet.x < asteroid.x + 20 &&
            bullet.x + 5 > asteroid.x &&
            bullet.y < asteroid.y + 20 &&
            bullet.y + 10 > asteroid.y
          ) {
            bulletsToRemove.add(bullet.id);
            asteroidsToRemove.add(asteroid.id);
            setScore(s => s + 10);
          }
        });
      });
      
      // Player collision, using the latest asteroid ref
      currentAsteroids.forEach(asteroid => {
        // Only check collision if asteroid wasn't just destroyed
        if (!asteroidsToRemove.has(asteroid.id)) {
            if (
              currentPlayer.x < asteroid.x + 20 &&
              currentPlayer.x + 30 > asteroid.x &&
              currentPlayer.y < asteroid.y + 20 &&
              currentPlayer.y + 30 > asteroid.y
            ) {
              setIsGameOver(true);
            }
        }
      });

      if (bulletsToRemove.size > 0 || asteroidsToRemove.size > 0) {
        setBullets(b => b.filter(bullet => !bulletsToRemove.has(bullet.id)));
        setAsteroids(a => a.filter(asteroid => !asteroidsToRemove.has(asteroid.id)));
      }
    }, 1000 / 60);

    asteroidSpawnerRef.current = window.setInterval(() => {
      setAsteroids(a => [...a, { x: Math.random() * (GAME_WIDTH - 20), y: -20, id: Date.now() }]);
    }, 1000);

    return () => {
      clearInterval(gameLoopRef.current);
      clearInterval(asteroidSpawnerRef.current);
    };
  }, [isGameOver]);

  const handleMobileMove = (direction: 'left' | 'right') => {
    if (isGameOver) return;
    setPlayer(p => {
        let newX = p.x;
        if (direction === 'left') newX -= 20;
        if (direction === 'right') newX += 20;
        return { ...p, x: Math.max(0, Math.min(GAME_WIDTH - 30, newX)) };
    });
  };

  const handleMobileShoot = () => {
    if (isGameOver) return;
    const currentPlayer = playerRef.current;
    setBullets(b => [...b, { x: currentPlayer.x + 13, y: currentPlayer.y, id: Date.now() }]);
  };

  return (
    <GameContainer title="Space Shooter">
      <div className="w-full flex justify-center items-center mb-4 p-2 bg-slate-900 rounded-lg">
        <div className="text-lg">Score: <span className="font-bold text-cyan-400">{score}</span></div>
      </div>
      <div className="relative bg-black rounded-lg overflow-hidden border-2 border-slate-600" style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}>
        {/* Player */}
        <div className="text-2xl absolute transition-transform duration-100" style={{ transform: `translate(${player.x}px, ${player.y}px) rotate(-45deg)` }}>🚀</div>
        
        {/* Bullets */}
        {bullets.map(b => (
          <div key={b.id} className="absolute w-1 h-3 bg-yellow-400 rounded-full" style={{ left: b.x, top: b.y }}></div>
        ))}

        {/* Asteroids */}
        {asteroids.map(a => (
            <div key={a.id} className="text-xl absolute" style={{ left: a.x, top: a.y }}>🪨</div>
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
            <button onClick={() => handleMobileMove('left')} className="bg-pink-600 text-white font-bold py-4 px-6 rounded-lg">Left</button>
            <button onClick={handleMobileShoot} className="bg-cyan-500 text-white font-bold py-4 px-6 rounded-lg">Shoot</button>
            <button onClick={() => handleMobileMove('right')} className="bg-pink-600 text-white font-bold py-4 px-6 rounded-lg">Right</button>
        </div>
        <p className="mt-4 text-slate-400 hidden md:block">Use Arrow Keys to move and Space to shoot.</p>
    </GameContainer>
  );
};

export default SpaceShooter;
