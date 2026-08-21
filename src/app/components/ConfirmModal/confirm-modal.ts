import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-confirm-modal',
  styleUrl: './confirm-modal.css',
  templateUrl: './confirm-modal.html',
})
export class ConfirmModal {
  readonly confirm = output<void>();
  readonly cancel = output<void>();
}
