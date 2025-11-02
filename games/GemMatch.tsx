import React, { useState, useEffect, useCallback } from 'react';
import GameContainer from '../components/GameContainer';

const GRID_SIZE = 6;
const GEM_COLORS = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#ec4899'];

const GemMatch: React.FC = () => {
    const checkForMatches = useCallback((currentGrid: string[][]) => {
        const matches = new Set<string>();

        // Check horizontal matches
        for (let r = 0; r < GRID_SIZE; r++) {
            for (let c = 0; c < GRID_SIZE - 2; c++) {
                if (currentGrid[r][c] && currentGrid[r][c] === currentGrid[r][c + 1] && currentGrid[r][c] === currentGrid[r][c + 2]) {
                    matches.add(`${r}-${c}`);
                    matches.add(`${r}-${c + 1}`);
                    matches.add(`${r}-${c + 2}`);
                }
            }
        }

        // Check vertical matches
        for (let c = 0; c < GRID_SIZE; c++) {
            for (let r = 0; r < GRID_SIZE - 2; r++) {
                if (currentGrid[r][c] && currentGrid[r][c] === currentGrid[r + 1][c] && currentGrid[r][c] === currentGrid[r + 2][c]) {
                    matches.add(`${r}-${c}`);
                    matches.add(`${r + 1}-${c}`);
                    matches.add(`${r + 2}-${c}`);
                }
            }
        }
        return matches;
    }, []);

    const createInitialGrid = useCallback(() => {
        let newGrid: string[][];
        while (true) {
            newGrid = Array.from({ length: GRID_SIZE }, () => 
                Array.from({ length: GRID_SIZE }, () => GEM_COLORS[Math.floor(Math.random() * GEM_COLORS.length)])
            );
            if (checkForMatches(newGrid).size === 0) {
                return newGrid;
            }
        }
    }, [checkForMatches]);

    const [grid, setGrid] = useState<string[][]>(createInitialGrid);
    const [selectedGem, setSelectedGem] = useState<{ row: number; col: number } | null>(null);
    const [score, setScore] = useState(0);
    const [moves, setMoves] = useState(20);

    const handleGemClick = (row: number, col: number) => {
        if (moves <= 0) return;
        
        if (selectedGem) {
            const isAdjacent = Math.abs(selectedGem.row - row) + Math.abs(selectedGem.col - col) === 1;

            if (isAdjacent) {
                const newGrid = [...grid.map(r => [...r])];
                [newGrid[selectedGem.row][selectedGem.col], newGrid[row][col]] = [newGrid[row][col], newGrid[selectedGem.row][selectedGem.col]];
                
                if (checkForMatches(newGrid).size > 0) {
                    setGrid(newGrid);
                    setMoves(m => m - 1);
                }
            }
            setSelectedGem(null);
        } else {
            setSelectedGem({ row, col });
        }
    };
    
    const applyGravityAndRefill = useCallback((currentGrid: string[][]) => {
        // Apply gravity
        for (let c = 0; c < GRID_SIZE; c++) {
            let emptyRow = GRID_SIZE - 1;
            for (let r = GRID_SIZE - 1; r >= 0; r--) {
                if (currentGrid[r][c] !== '') {
                    [currentGrid[emptyRow][c], currentGrid[r][c]] = [currentGrid[r][c], currentGrid[emptyRow][c]];
                    emptyRow--;
                }
            }
        }

        // Refill empty cells
        for (let r = 0; r < GRID_SIZE; r++) {
            for (let c = 0; c < GRID_SIZE; c++) {
                if (currentGrid[r][c] === '') {
                    currentGrid[r][c] = GEM_COLORS[Math.floor(Math.random() * GEM_COLORS.length)];
                }
            }
        }
        return currentGrid;
    }, []);

    const processMatches = useCallback(() => {
        let matches = checkForMatches(grid);
        if (matches.size > 0) {
            setScore(s => s + matches.size * 10);
            const newGrid = [...grid.map(r => [...r])];
            matches.forEach(match => {
                const [r, c] = match.split('-').map(Number);
                newGrid[r][c] = '';
            });

            const gravityGrid = applyGravityAndRefill(newGrid);
            setGrid(gravityGrid);
        }
    }, [grid, applyGravityAndRefill, checkForMatches]);
    
    useEffect(() => {
        const timer = setTimeout(() => {
            processMatches();
        }, 200);
        return () => clearTimeout(timer);
    }, [processMatches]);

    const resetGame = () => {
        setGrid(createInitialGrid());
        setScore(0);
        setMoves(20);
        setSelectedGem(null);
    }

    const isGameOver = moves <= 0;

    return (
        <GameContainer title="Falling Gems">
            <div className="w-full flex justify-around items-center mb-4 p-2 bg-slate-900 rounded-lg">
                <div className="text-lg">Score: <span className="font-bold text-cyan-400">{score}</span></div>
                <div className="text-lg">Moves: <span className="font-bold text-pink-500">{moves}</span></div>
            </div>
            
            <div className={`relative grid grid-cols-6 gap-1 bg-slate-700 p-2 rounded-lg aspect-square w-full max-w-sm mx-auto`}>
                {grid.map((row, rIndex) =>
                    row.map((color, cIndex) => (
                        <div
                            key={`${rIndex}-${cIndex}`}
                            onClick={() => handleGemClick(rIndex, cIndex)}
                            className={`aspect-square rounded-md flex items-center justify-center cursor-pointer transition-transform duration-300 transform hover:scale-110
                                ${selectedGem && selectedGem.row === rIndex && selectedGem.col === cIndex ? 'ring-4 ring-white' : ''}`}
                            style={{ backgroundColor: color, transition: 'background-color 0.3s' }}
                        >
                            <div className="w-2/3 h-2/3 rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}></div>
                        </div>
                    ))
                )}
                {isGameOver && (
                    <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center rounded-lg">
                        <h3 className="text-3xl font-bold text-white mb-4">Game Over</h3>
                        <p className="text-xl text-white mb-4">Final Score: {score}</p>
                        <button onClick={resetGame} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200">Play Again</button>
                    </div>
                )}
            </div>
        </GameContainer>
    );
};

export default GemMatch;
