import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Board } from './components/Board/board';
import { PlayerCard } from './components/PlayerCard/player-card';
import { Scoreboard } from './components/Scoreboard/scoreboard';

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
  protected readonly xWins = signal(0);
  protected readonly oWins = signal(0);
  protected readonly draws = signal(0);

  protected readonly readyToPlay = computed(
    () => this.playerXName().trim() !== '' && this.playerOName().trim() !== '',
  );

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
