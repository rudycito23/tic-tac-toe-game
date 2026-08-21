import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-scoreboard',
  styleUrl: './scoreboard.css',
  templateUrl: './scoreboard.html',
})
export class Scoreboard {
  readonly playerXName = input<string>('');
  readonly playerOName = input<string>('');
  readonly xWins = input.required<number>();
  readonly oWins = input.required<number>();
  readonly draws = input.required<number>();
}
