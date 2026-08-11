import { Component, Input, ViewEncapsulation, model } from '@angular/core';

export type UiInputType = 'text' | 'email' | 'tel' | 'password' | 'number';

@Component({
  selector: 'ui-input',
  standalone: true,
  templateUrl: './input.components.html',
  styles: [
    `
      :host {
        display: block;
      }

      .ui-field-label {
        display: block;
        margin-bottom: 0.5rem;
        font-size: 10px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: #6b6b6b;
      }

      .ui-field-control {
        background-color: transparent !important;
        border: none;
        border-bottom: 2px solid rgba(17, 17, 17, 0.1) !important;
        transition: border-color 0.3s ease;
      }

      .ui-field-control:focus {
        outline: none !important;
        border-bottom-color: #f5b700 !important;
      }
    `,
  ],
  encapsulation: ViewEncapsulation.None,
})
export class InputComponent {
  @Input() label = '';
  @Input() fieldId = '';
  @Input() name = '';
  @Input() type: UiInputType = 'text';
  @Input() placeholder = '';
  @Input() extraClass = '';

  readonly value = model('');

  protected get computedClass(): string {
    return [
      'ui-field-control',
      'w-full py-4 text-lg font-medium placeholder:text-black/10',
      this.extraClass,
    ]
      .filter(Boolean)
      .join(' ');
  }
}
