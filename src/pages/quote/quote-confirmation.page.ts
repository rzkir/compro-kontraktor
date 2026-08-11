import { isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, ViewEncapsulation, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';
import { QuoteRequest } from './quote.model';
import { QuoteService } from './quote.service';

interface QuoteLineItem {
  label: string;
  value: string;
}

interface NextStep {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-quote-confirmation-page',
  imports: [HeaderComponent, FooterComponent, RouterLink, MatIconModule],
  templateUrl: './quote-confirmation.page.html',
  styleUrl: './quote-confirmation.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class QuoteConfirmationPageComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly quoteService = inject(QuoteService);
  private readonly platformId = inject(PLATFORM_ID);

  protected quote: QuoteRequest | null = null;

  protected readonly equipmentImage =
    'https://images.unsplash.com/photo-1590422501869-d933e4b7b25f?auto=format&fit=crop&q=80&w=300';

  protected readonly lineItems: QuoteLineItem[] = [
    { label: 'Base Rental Rate (Daily)', value: '$450.00' },
    { label: 'Mobilization & Demobilization', value: '$1,200.00' },
    { label: 'Operator Service Fee', value: 'Included' },
  ];

  protected readonly specifications = [
    '24/7 Support Coverage',
    'Daily Maintenance Log',
    'Fuel Management System',
  ];

  protected readonly nextSteps: NextStep[] = [
    {
      number: '1',
      title: 'Account Manager Review',
      description: 'Our specialist will verify equipment availability for your dates.',
    },
    {
      number: '2',
      title: 'Contract Issuance',
      description: 'A formal rental agreement will be sent to your email for signature.',
    },
    {
      number: '3',
      title: 'Mobilization Plan',
      description: 'Logistics team will coordinate the transport schedule to your site.',
    },
  ];

  ngOnInit(): void {
    this.quote = this.quoteService.getLastQuote();
    if (!this.quote) {
      void this.router.navigate(['/quote']);
    }
  }

  protected get equipmentTitle(): string {
    if (this.quote?.equipmentNeeded) {
      return this.quote.equipmentNeeded;
    }
    return 'CAT 320D Hydraulic';
  }

  protected get projectLocation(): string {
    if (this.quote?.projectDescription) {
      const firstLine = this.quote.projectDescription.split('\n')[0]?.trim();
      if (firstLine) {
        return firstLine;
      }
    }
    return `${this.quote?.projectType ?? 'Project'} Site`;
  }

  protected onDownloadPdf(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    window.alert('Generating PDF Quote Summary... Your download will start shortly.');
  }
}
