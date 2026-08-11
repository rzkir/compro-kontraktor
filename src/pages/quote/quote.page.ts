import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  PLATFORM_ID,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';
import { InputComponent } from '../../components/ui/input/input.components';
import { SelectComponent } from '../../components/ui/select/select.components';
import { TextareaComponent } from '../../components/ui/textarea/textarea.components';
import { QuoteService } from './quote.service';

@Component({
  selector: 'app-quote-page',
  imports: [
    HeaderComponent,
    FooterComponent,
    RouterLink,
    MatIconModule,
    InputComponent,
    SelectComponent,
    TextareaComponent,
  ],
  templateUrl: './quote.page.html',
  styleUrl: './quote.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class QuotePageComponent implements AfterViewInit {
  private readonly el = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private readonly quoteService = inject(QuoteService);

  protected readonly projectTypeOptions = [
    'Construction',
    'Mining',
    'Infrastructure',
    'Land Development',
    'Other',
  ];

  protected readonly projectTimelineOptions = [
    'Immediate (0-1 Month)',
    'Planning (1-3 Months)',
    'Future (6+ Months)',
  ];

  protected readonly fieldClass = 'py-3 placeholder:text-black/20';

  protected fullName = '';
  protected companyName = '';
  protected email = '';
  protected phone = '';
  protected projectType = this.projectTypeOptions[0];
  protected projectTimeline = this.projectTimelineOptions[0];
  protected equipmentNeeded = '';
  protected projectDescription = '';

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 },
    );

    this.el.nativeElement.querySelectorAll('.reveal-on-scroll').forEach((element: Element) => {
      observer.observe(element);
    });
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();

    if (!this.fullName || !this.companyName || !this.email || !this.phone) {
      return;
    }

    this.quoteService.submit({
      fullName: this.fullName,
      companyName: this.companyName,
      email: this.email,
      phone: this.phone,
      projectType: this.projectType,
      projectTimeline: this.projectTimeline,
      equipmentNeeded: this.equipmentNeeded,
      projectDescription: this.projectDescription,
    });

    void this.router.navigate(['/quote/confirmation']);
  }
}
