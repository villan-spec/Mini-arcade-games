
import React from 'react';
import { Game, games } from '../types';

interface GameMenuProps {
  onSelectGame: (game: Game) => void;
}

const GameMenu: React.FC<GameMenuProps> = ({ onSelectGame }) => {
  return (
    <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {games.map((game) => (
        <div
          key={game.id}
          onClick={() => onSelectGame(game)}
          className="bg-slate-800 rounded-xl p-6 cursor-pointer border border-slate-700
                     transform transition-all duration-300 hover:scale-105 hover:bg-slate-700 hover:shadow-lg hover:shadow-cyan-500/20"
        >
          <div className="text-4xl mb-4">{game.emoji}</div>
          <h2 className="text-xl font-bold text-white mb-2">{game.name}</h2>
          <p className="text-slate-400">{game.description}</p>
        </div>
      ))}
    </div>
  );
};

export default GameMenu;
