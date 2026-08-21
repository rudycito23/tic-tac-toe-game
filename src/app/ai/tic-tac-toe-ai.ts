import type { Mark } from '../models/mark';
import { getWinner } from '../models/win-lines';

export type Difficulty = 'easy' | 'medium' | 'hard';

function emptyIndices(cells: readonly Mark[]): number[] {
  return cells.reduce<number[]>((indices, cell, index) => {
    if (!cell) {
      indices.push(index);
    }
    return indices;
  }, []);
}

function randomMove(cells: readonly Mark[]): number {
  const empty = emptyIndices(cells);
  return empty[Math.floor(Math.random() * empty.length)];
}

function findWinningMove(cells: readonly Mark[], mark: 'X' | 'O'): number | null {
  for (const index of emptyIndices(cells)) {
    const next = [...cells];
    next[index] = mark;
    if (getWinner(next) === mark) {
      return index;
    }
  }

  return null;
}

function heuristicMove(cells: readonly Mark[], aiMark: 'X' | 'O'): number {
  const opponentMark = aiMark === 'X' ? 'O' : 'X';

  const winningMove = findWinningMove(cells, aiMark);
  if (winningMove !== null) {
    return winningMove;
  }

  const blockingMove = findWinningMove(cells, opponentMark);
  if (blockingMove !== null) {
    return blockingMove;
  }

  if (!cells[4]) {
    return 4;
  }

  const openCorners = [0, 2, 6, 8].filter((index) => !cells[index]);
  if (openCorners.length > 0) {
    return openCorners[Math.floor(Math.random() * openCorners.length)];
  }

  return randomMove(cells);
}

function minimaxScore(cells: readonly Mark[], mark: 'X' | 'O', aiMark: 'X' | 'O'): number {
  const winner = getWinner(cells);
  if (winner === aiMark) {
    return 10;
  }
  if (winner !== null) {
    return -10;
  }
  if (cells.every((cell) => cell !== null)) {
    return 0;
  }

  const nextMark = mark === 'X' ? 'O' : 'X';
  const scores = emptyIndices(cells).map((index) => {
    const next = [...cells];
    next[index] = mark;
    return minimaxScore(next, nextMark, aiMark);
  });

  return mark === aiMark ? Math.max(...scores) : Math.min(...scores);
}

function minimaxMove(cells: readonly Mark[], aiMark: 'X' | 'O'): number {
  const opponentMark = aiMark === 'X' ? 'O' : 'X';
  let bestIndex = emptyIndices(cells)[0];
  let bestScore = -Infinity;

  for (const index of emptyIndices(cells)) {
    const next = [...cells];
    next[index] = aiMark;
    const score = minimaxScore(next, opponentMark, aiMark);
    if (score > bestScore) {
      bestScore = score;
      bestIndex = index;
    }
  }

  return bestIndex;
}

export function getAiMove(cells: readonly Mark[], aiMark: 'X' | 'O', difficulty: Difficulty): number {
  switch (difficulty) {
    case 'easy':
      return randomMove(cells);
    case 'medium':
      return heuristicMove(cells, aiMark);
    case 'hard':
      return minimaxMove(cells, aiMark);
  }
}
