
export interface Game {
  id: string;
  name: string;
  description: string;
  emoji: string;
}

export const games: Game[] = [
  {
    id: 'space-shooter',
    name: 'Space Shooter',
    description: 'Shoot falling asteroids to survive as long as you can.',
    emoji: '🚀',
  },
  {
    id: 'snake',
    name: 'Snake',
    description: 'Eat the food to grow longer, but don\'t hit the wall or yourself.',
    emoji: '🐍',
  },
  {
    id: 'avoid-blocks',
    name: 'Avoid the Blocks',
    description: 'Move left and right to dodge the falling obstacles.',
    emoji: '🧱',
  },
  {
    id: 'simon',
    name: 'Simon Says',
    description: 'Memorize and repeat the flashing color sequence.',
    emoji: '🧠',
  },
  {
    id: 'tic-tac-toe',
    name: 'Tic-Tac-Toe',
    description: 'Play against the computer in this classic XO game.',
    emoji: '⭕',
  },
  {
    id: 'whack-a-mole',
    name: 'Whack-A-Mole',
    description: 'Tap the moles as they pop up to score points before time runs out.',
    emoji: '🔨',
  },
];
