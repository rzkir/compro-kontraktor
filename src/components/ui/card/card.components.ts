import { Component, Input, ViewEncapsulation } from '@angular/core';

export type UiCardAppearance = 'outlined' | 'flat';

@Component({
  selector: 'ui-card',
  standalone: true,
  imports: [],
  templateUrl: './card.components.html',
  encapsulation: ViewEncapsulation.None,
})
export class CardComponent {
  @Input() appearance: UiCardAppearance = 'outlined';
  @Input() extraClass = '';

  protected get computedClass(): string {
    const base = ['overflow-hidden', '!rounded-none', '!bg-white'];

    if (this.appearance === 'outlined') {
      base.push('!border-black/10');
    }

    return [...base, this.extraClass].join(' ').trim();
  }
}
