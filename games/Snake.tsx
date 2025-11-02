
import React, { useState, useEffect, useCallback, useRef } from 'react';
import GameContainer from '../components/GameContainer';

const GRID_SIZE = 20;
const GAME_DIMENSIONS = 400; // 20 * 20
const TILE_SIZE = GAME_DIMENSIONS / GRID_SIZE;

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
interface Point { x: number; y: number; }

const Snake: React.FC = () => {
    const createInitialSnake = () => [{ x: 10, y: 10 }];
    const createInitialFood = () => ({
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
    });

    const [snake, setSnake] = useState<Point[]>(createInitialSnake);
    const [food, setFood] = useState<Point>(createInitialFood);
    const [direction, setDirection] = useState<Direction>('RIGHT');
    const [speed, setSpeed] = useState<number | null>(200);
    const [score, setScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);
    
    const directionRef = useRef(direction);

    const changeDirection = useCallback((e: KeyboardEvent) => {
        const key = e.key;
        const currentDirection = directionRef.current;

        if ((key === 'ArrowUp' || key === 'w') && currentDirection !== 'DOWN') directionRef.current = 'UP';
        if ((key === 'ArrowDown' || key === 's') && currentDirection !== 'UP') directionRef.current = 'DOWN';
        if ((key === 'ArrowLeft' || key === 'a') && currentDirection !== 'RIGHT') directionRef.current = 'LEFT';
        if ((key === 'ArrowRight' || key === 'd') && currentDirection !== 'RIGHT') directionRef.current = 'RIGHT';
    }, []);
    
    useEffect(() => {
        window.addEventListener('keydown', changeDirection);
        return () => window.removeEventListener('keydown', changeDirection);
    }, [changeDirection]);

    useEffect(() => {
        if (!speed || isGameOver) {
            return;
        }

        const gameInterval = setInterval(() => {
            setDirection(directionRef.current);
            setSnake(prevSnake => {
                const newSnake = [...prevSnake];
                const head = { ...newSnake[0] };

                switch (directionRef.current) {
                    case 'UP': head.y -= 1; break;
                    case 'DOWN': head.y += 1; break;
                    case 'LEFT': head.x -= 1; break;
                    case 'RIGHT': head.x += 1; break;
                }

                // Wall collision
                if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
                    setIsGameOver(true);
                    return prevSnake;
                }

                // Self collision
                for (let i = 1; i < newSnake.length; i++) {
                    if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
                        setIsGameOver(true);
                        return prevSnake;
                    }
                }
                
                newSnake.unshift(head);

                // Food collision
                if (head.x === food.x && head.y === food.y) {
                    setScore(s => s + 10);
                    let newFoodPos;
                    do {
                        newFoodPos = createInitialFood();
                    } while (newSnake.some(segment => segment.x === newFoodPos.x && segment.y === newFoodPos.y));
                    setFood(newFoodPos);
                } else {
                    newSnake.pop();
                }

                return newSnake;
            });
        }, speed);

        return () => clearInterval(gameInterval);
    }, [speed, isGameOver, food]);

    const resetGame = () => {
        setSnake(createInitialSnake());
        setFood(createInitialFood());
        setDirection('RIGHT');
        directionRef.current = 'RIGHT';
        setSpeed(200);
        setScore(0);
        setIsGameOver(false);
    };

    const handleMobileDirection = (dir: Direction) => {
        const currentDirection = directionRef.current;
        if (dir === 'UP' && currentDirection !== 'DOWN') directionRef.current = 'UP';
        if (dir === 'DOWN' && currentDirection !== 'UP') directionRef.current = 'DOWN';
        if (dir === 'LEFT' && currentDirection !== 'RIGHT') directionRef.current = 'LEFT';
        if (dir === 'RIGHT' && currentDirection !== 'LEFT') directionRef.current = 'RIGHT';
    };

    return (
        <GameContainer title="Snake">
            <div className="w-full flex justify-center items-center mb-4 p-2 bg-slate-900 rounded-lg">
                <div className="text-lg">Score: <span className="font-bold text-cyan-400">{score}</span></div>
            </div>
            <div className="relative bg-slate-700 rounded-lg border-2 border-slate-600" style={{ width: GAME_DIMENSIONS, height: GAME_DIMENSIONS }}>
                {snake.map((segment, index) => (
                    <div
                        key={index}
                        className={`absolute rounded ${index === 0 ? 'bg-green-400' : 'bg-green-600'}`}
                        style={{ width: TILE_SIZE, height: TILE_SIZE, left: segment.x * TILE_SIZE, top: segment.y * TILE_SIZE, transition: 'all 0.1s linear' }}
                    />
                ))}
                <div
                    className="absolute text-lg"
                    style={{ left: food.x * TILE_SIZE, top: food.y * TILE_SIZE, width: TILE_SIZE, height: TILE_SIZE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >🍎</div>
                
                {isGameOver && (
                    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center rounded-sm">
                        <h3 className="text-3xl font-bold text-white mb-4">Game Over</h3>
                        <p className="text-xl text-white mb-4">Final Score: {score}</p>
                        <button onClick={resetGame} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200">Play Again</button>
                    </div>
                )}
            </div>
            <div className="w-full max-w-xs mt-4 grid grid-cols-3 grid-rows-3 gap-2 md:hidden">
                <div className="col-start-2 row-start-1 flex justify-center"><button onClick={() => handleMobileDirection('UP')} className="bg-pink-600 text-white font-bold p-4 rounded-lg">↑</button></div>
                <div className="col-start-1 row-start-2 flex justify-center"><button onClick={() => handleMobileDirection('LEFT')} className="bg-pink-600 text-white font-bold p-4 rounded-lg">←</button></div>
                <div className="col-start-3 row-start-2 flex justify-center"><button onClick={() => handleMobileDirection('RIGHT')} className="bg-pink-600 text-white font-bold p-4 rounded-lg">→</button></div>
                <div className="col-start-2 row-start-3 flex justify-center"><button onClick={() => handleMobileDirection('DOWN')} className="bg-pink-600 text-white font-bold p-4 rounded-lg">↓</button></div>
            </div>
            <p className="mt-4 text-slate-400 hidden md:block">Use Arrow Keys or WASD to move.</p>
        </GameContainer>
    );
};

export default Snake;
