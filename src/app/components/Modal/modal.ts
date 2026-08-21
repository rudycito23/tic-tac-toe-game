import { Component, computed, input, output } from '@angular/core';
import type { Mark } from '../../models/mark';

@Component({
  imports: [],
  selector: 'app-modal',
  styleUrl: './modal.css',
  templateUrl: './modal.html',
})
export class Modal {
  readonly winner = input.required<Mark>();
  readonly playAgain = output<void>();

  protected readonly winnerLabel = computed(() => {
    const winner = this.winner();
    return winner === 'X' ? 'Player 1' : winner === 'O' ? 'Player 2' : null;
  });
}
