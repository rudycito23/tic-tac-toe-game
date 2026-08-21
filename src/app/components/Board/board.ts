import { Component, computed, effect, input, output, signal } from '@angular/core';
import type { Mark } from '../../models/mark';
import { getWinner } from '../../models/win-lines';
import { getAiMove, type Difficulty } from '../../ai/tic-tac-toe-ai';
import { Visuals } from '../Visuals/visuals';
import { Modal } from '../Modal/modal';
import { ConfirmModal } from '../ConfirmModal/confirm-modal';

const AI_MOVE_DELAY_MS = 500;

@Component({
  imports: [Visuals, Modal, ConfirmModal],
  selector: 'app-board',
  styleUrl: './board.css',
  templateUrl: './board.html',
})
export class Board {
  readonly disabled = input<boolean>(false);
  readonly vsComputer = input<boolean>(false);
  readonly aiDifficulty = input<Difficulty>('medium');
  readonly gameWon = output<'X' | 'O'>();
  readonly gameDraw = output<void>();

  protected readonly cells = signal<Mark[]>(Array(9).fill(null));
  readonly currentTurn = signal<'X' | 'O'>('X');
  protected readonly pendingIndex = signal<number | null>(null);

  protected readonly winner = computed<Mark>(() => getWinner(this.cells()));

  protected readonly isDraw = computed(
    () => !this.winner() && this.cells().every((cell) => cell !== null),
  );

  readonly isGameOver = computed(() => this.winner() !== null || this.isDraw());

  constructor() {
    effect(() => {
      const isAiTurn =
        this.vsComputer() && this.currentTurn() === 'O' && !this.isGameOver() && !this.disabled();

      if (!isAiTurn) {
        return;
      }

      setTimeout(() => this.placeAiMove(), AI_MOVE_DELAY_MS);
    });
  }

  protected playCell(index: number): void {
    const isHumansTurn = !this.vsComputer() || this.currentTurn() === 'X';

    if (this.disabled() || this.cells()[index] || this.winner() || !isHumansTurn) {
      return;
    }

    this.pendingIndex.set(index);
  }

  protected confirmPlacement(): void {
    const index = this.pendingIndex();
    if (index === null) {
      return;
    }

    this.placeMark(index, this.currentTurn());
    this.pendingIndex.set(null);
  }

  protected cancelPlacement(): void {
    this.pendingIndex.set(null);
  }

  private placeAiMove(): void {
    const isStillAiTurn =
      this.vsComputer() && this.currentTurn() === 'O' && !this.isGameOver() && !this.disabled();

    if (!isStillAiTurn) {
      return;
    }

    const index = getAiMove(this.cells(), 'O', this.aiDifficulty());
    this.placeMark(index, 'O');
  }

  private placeMark(index: number, mark: 'X' | 'O'): void {
    this.cells.update((cells) => {
      const next = [...cells];
      next[index] = mark;
      return next;
    });

    this.currentTurn.set(mark === 'X' ? 'O' : 'X');

    const winner = this.winner();
    if (winner) {
      this.gameWon.emit(winner);
    } else if (this.isDraw()) {
      this.gameDraw.emit();
    }
  }

  reset(): void {
    this.cells.set(Array(9).fill(null));
    this.currentTurn.set('X');
    this.pendingIndex.set(null);
  }
}
