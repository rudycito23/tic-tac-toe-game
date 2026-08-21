import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Board } from './components/Board/board';
import { PlayerCard } from './components/PlayerCard/player-card';
import { Scoreboard } from './components/Scoreboard/scoreboard';
import type { Difficulty } from './ai/tic-tac-toe-ai';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Board, PlayerCard, Scoreboard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Tic-tac-toe!');
  protected readonly playerXName = signal('');
  protected readonly playerOName = signal('');
  protected readonly vsComputer = signal(false);
  protected readonly aiDifficulty = signal<Difficulty>('medium');
  protected readonly xWins = signal(0);
  protected readonly oWins = signal(0);
  protected readonly draws = signal(0);

  protected readonly readyToPlay = computed(() => {
    const hasPlayerX = this.playerXName().trim() !== '';
    const hasPlayerO = this.vsComputer() || this.playerOName().trim() !== '';
    return hasPlayerX && hasPlayerO;
  });

  protected onVsComputerToggle(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.vsComputer.set(checked);
    this.playerOName.set(checked ? 'Computer' : '');
  }

  protected onDifficultyChange(event: Event): void {
    this.aiDifficulty.set((event.target as HTMLSelectElement).value as Difficulty);
  }

  protected onGameWon(winner: 'X' | 'O'): void {
    if (winner === 'X') {
      this.xWins.update((wins) => wins + 1);
    } else {
      this.oWins.update((wins) => wins + 1);
    }
  }

  protected onGameDraw(): void {
    this.draws.update((draws) => draws + 1);
  }

  protected resetScoreboard(): void {
    this.xWins.set(0);
    this.oWins.set(0);
    this.draws.set(0);
  }
}
