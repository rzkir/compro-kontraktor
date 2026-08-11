import { Component, Input, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';

export type UiButtonVariant = 'flat' | 'stroked';
export type UiButtonTone = 'dark' | 'yellow' | 'ghost';

@Component({
  selector: 'ui-button',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './button.components.html',
  styles: [`:host { display: contents; }`],
  encapsulation: ViewEncapsulation.None,
})
export class ButtonComponent {
  @Input() href?: string;
  @Input() routerLink?: string | any[];
  @Input() fragment?: string;

  @Input() variant: UiButtonVariant = 'flat';
  @Input() tone: UiButtonTone = 'dark';

  @Input() extraClass = '';

  protected get computedClass(): string {
    const base =
      'inline-flex items-center justify-center gap-3 no-underline cursor-pointer !rounded-none !text-xs !font-bold !uppercase !tracking-[0.16em] transition-all duration-200';

    const variantClass =
      this.variant === 'stroked'
        ? '!border !border-black/20'
        : this.variant === 'flat'
          ? '!bg-[#111111]'
          : '';

    const toneClass =
      this.tone === 'dark'
        ? this.variant === 'flat'
          ? '!text-white'
          : '!text-[#111111]'
        : this.tone === 'yellow'
          ? this.variant === 'flat'
            ? '!bg-[#f5b700] !text-[#111111]'
            : '!border-[#f5b700] !text-[#f5b700]'
          : '!bg-transparent !text-[#111111]';

    return [base, variantClass, toneClass, this.extraClass].filter(Boolean).join(' ');
  }
}
