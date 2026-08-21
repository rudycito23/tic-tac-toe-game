import { Component, signal } from '@angular/core';
import type { Mark } from '../../models/mark';
import { Visuals } from '../Visuals/visuals';

@Component({
  imports: [Visuals],
  selector: 'app-board',
  styleUrl: './board.css',
  templateUrl: './board.html',
})
export class Board {
  protected readonly cells = signal<Mark[]>(Array(9).fill(null));

  protected playCell(index: number): void {
    if (this.cells()[index]) {
      return;
    }

    this.cells.update((cells) => {
      const next = [...cells];
      next[index] = 'X';
      return next;
    });
  }
}
