import { Component, input, model } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-player-card',
  styleUrl: './player-card.css',
  templateUrl: './player-card.html',
})
export class PlayerCard {
  readonly mark = input.required<'X' | 'O'>();
  readonly active = input<boolean>(false);
  readonly locked = input<boolean>(false);
  readonly name = model<string>('');

  protected onNameInput(event: Event): void {
    this.name.set((event.target as HTMLInputElement).value);
  }
}
