
import React, { useState, useEffect, useCallback } from 'react';
import GameContainer from '../components/GameContainer';

type Player = 'X' | 'O' | null;

const TicTacToe: React.FC = () => {
  const initialBoard = Array(9).fill(null);
  const [board, setBoard] = useState<(Player)[]>(initialBoard);
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<Player>(null);
  const [isDraw, setIsDraw] = useState(false);

  const calculateWinner = useCallback((squares: Player[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6],           // diagonals
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  }, []);

  const computerMove = useCallback((currentBoard: Player[]) => {
    const availableMoves = currentBoard
        .map((val, idx) => val === null ? idx : null)
        .filter(val => val !== null) as number[];

    if (availableMoves.length === 0) return;
    
    // Simple AI: find a random available spot
    const randomMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
    
    setTimeout(() => {
        const newBoard = [...currentBoard];
        newBoard[randomMove] = 'O';
        setBoard(newBoard);
        setIsXNext(true);
    }, 500);
  }, []);

  useEffect(() => {
    const gameWinner = calculateWinner(board);
    if (gameWinner) {
      setWinner(gameWinner);
    } else if (!board.includes(null)) {
      setIsDraw(true);
    } else if (!isXNext) {
      computerMove(board);
    }
  }, [board, isXNext, calculateWinner, computerMove]);

  const handleClick = (index: number) => {
    if (board[index] || winner || !isXNext) {
      return;
    }
    const newBoard = [...board];
    newBoard[index] = 'X';
    setBoard(newBoard);
    setIsXNext(false);
  };
  
  const resetGame = () => {
    setBoard(initialBoard);
    setIsXNext(true);
    setWinner(null);
    setIsDraw(false);
  };

  const getStatusMessage = () => {
    if (winner) return `Winner: ${winner}!`;
    if (isDraw) return 'It\'s a Draw!';
    return `Next player: ${isXNext ? 'X' : 'O'}`;
  };

  return (
    <GameContainer title="Tic-Tac-Toe">
      <div className="w-full flex justify-center items-center mb-4 p-2 bg-slate-900 rounded-lg">
        <div className={`text-lg font-bold ${winner ? 'text-cyan-400' : 'text-white'}`}>
            {getStatusMessage()}
        </div>
      </div>
      <div className="relative aspect-square w-full max-w-xs sm:max-w-sm mx-auto grid grid-cols-3 gap-2 bg-slate-700 p-2 rounded-lg">
        {board.map((value, index) => (
          <button
            key={index}
            onClick={() => handleClick(index)}
            className={`aspect-square w-full h-full bg-slate-800 rounded-md text-4xl sm:text-6xl font-bold flex items-center justify-center
              ${value === 'X' ? 'text-cyan-400' : 'text-pink-500'}
              ${!value && !winner && isXNext ? 'cursor-pointer hover:bg-slate-600' : 'cursor-not-allowed'}`}
          >
            {value}
          </button>
        ))}
         {(winner || isDraw) && (
            <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col justify-center items-center rounded-lg">
                <h3 className="text-3xl font-bold text-white mb-4">
                    {winner ? `Player ${winner} Wins!` : 'Game is a Draw!'}
                </h3>
                <button onClick={resetGame} className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200">Play Again</button>
            </div>
         )}
      </div>
    </GameContainer>
  );
};

export default TicTacToe;
