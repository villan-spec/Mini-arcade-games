
import React from 'react';

interface GameContainerProps {
  title: string;
  children: React.ReactNode;
}

const GameContainer: React.FC<GameContainerProps> = ({ title, children }) => {
  return (
    <div className="w-full bg-slate-800 rounded-xl p-4 sm:p-6 border border-slate-700 shadow-lg shadow-cyan-500/10 flex flex-col items-center">
      <h2 className="text-2xl font-bold text-cyan-400 mb-4">{title}</h2>
      {children}
    </div>
  );
};

export default GameContainer;
