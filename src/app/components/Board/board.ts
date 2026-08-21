import { Component, computed, input, output, signal } from '@angular/core';
import type { Mark } from '../../models/mark';
import { Visuals } from '../Visuals/visuals';
import { Modal } from '../Modal/modal';
import { ConfirmModal } from '../ConfirmModal/confirm-modal';

const WIN_LINES: readonly (readonly [number, number, number])[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

@Component({
  imports: [Visuals, Modal, ConfirmModal],
  selector: 'app-board',
  styleUrl: './board.css',
  templateUrl: './board.html',
})
export class Board {
  readonly disabled = input<boolean>(false);
  readonly gameWon = output<'X' | 'O'>();
  readonly gameDraw = output<void>();

  protected readonly cells = signal<Mark[]>(Array(9).fill(null));
  readonly currentTurn = signal<'X' | 'O'>('X');
  protected readonly pendingIndex = signal<number | null>(null);

  protected readonly winner = computed<Mark>(() => {
    const cells = this.cells();

    for (const [a, b, c] of WIN_LINES) {
      if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
        return cells[a];
      }
    }

    return null;
  });

  protected readonly isDraw = computed(
    () => !this.winner() && this.cells().every((cell) => cell !== null),
  );

  readonly isGameOver = computed(() => this.winner() !== null || this.isDraw());

  protected playCell(index: number): void {
    if (this.disabled() || this.cells()[index] || this.winner()) {
      return;
    }

    this.pendingIndex.set(index);
  }

  protected confirmPlacement(): void {
    const index = this.pendingIndex();
    if (index === null) {
      return;
    }

    const mark = this.currentTurn();

    this.cells.update((cells) => {
      const next = [...cells];
      next[index] = mark;
      return next;
    });

    this.currentTurn.set(mark === 'X' ? 'O' : 'X');
    this.pendingIndex.set(null);

    const winner = this.winner();
    if (winner) {
      this.gameWon.emit(winner);
    } else if (this.isDraw()) {
      this.gameDraw.emit();
    }
  }

  protected cancelPlacement(): void {
    this.pendingIndex.set(null);
  }

  reset(): void {
    this.cells.set(Array(9).fill(null));
    this.currentTurn.set('X');
    this.pendingIndex.set(null);
  }
}
