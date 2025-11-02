
import React, { useState, useCallback } from 'react';
import { Game } from './types';
import GameMenu from './components/GameMenu';
import SpaceShooter from './games/SpaceShooter';
import Snake from './games/Snake';
import AvoidBlocks from './games/AvoidBlocks';
import Simon from './games/Simon';
import TicTacToe from './games/TicTacToe';
import WhackAMole from './games/WhackAMole';

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<Game | null>(null);

  const renderGame = useCallback(() => {
    if (!activeGame) return null;

    switch (activeGame.id) {
      case 'space-shooter':
        return <SpaceShooter />;
      case 'snake':
        return <Snake />;
      case 'avoid-blocks':
        return <AvoidBlocks />;
      case 'simon':
        return <Simon />;
      case 'tic-tac-toe':
        return <TicTacToe />;
      case 'whack-a-mole':
        return <WhackAMole />;
      default:
        return null;
    }
  }, [activeGame]);
  
  const handleBackToMenu = () => {
      setActiveGame(null);
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans p-4 sm:p-6 lg:p-8 flex flex-col items-center">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-cyan-400">
          <span role="img" aria-label="controller">🎮</span> Mini Game Arcade
        </h1>
        <p className="text-slate-400 mt-2 text-sm sm:text-base">Play Anytime, Anywhere!</p>
      </header>
      
      <main className="w-full flex-grow flex flex-col items-center">
        {activeGame ? (
          <div className="w-full max-w-5xl">
            <button 
              onClick={handleBackToMenu}
              className="mb-4 bg-pink-600 hover:bg-pink-700 text-white font-bold py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-opacity-50">
              &larr; Back to Menu
            </button>
            {renderGame()}
          </div>
        ) : (
          <GameMenu onSelectGame={setActiveGame} />
        )}
      </main>
    </div>
  );
};

export default App;
