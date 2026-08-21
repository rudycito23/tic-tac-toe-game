import { Component, input } from '@angular/core';
import type { Mark } from '../../models/mark';

@Component({
  imports: [],
  selector: 'app-visuals',
  styleUrl: './visuals.css',
  templateUrl: './visuals.html',
})
export class Visuals {
  readonly mark = input.required<Mark>();
}
