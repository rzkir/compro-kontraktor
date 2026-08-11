import { Injectable } from '@angular/core';
import { QuoteFormData, QuoteRequest } from './quote.model';

@Injectable({ providedIn: 'root' })
export class QuoteService {
  private lastQuote: QuoteRequest | null = null;

  submit(data: QuoteFormData): QuoteRequest {
    const quote: QuoteRequest = {
      ...data,
      referenceNumber: this.generateReference(),
      submittedAt: new Date(),
    };
    this.lastQuote = quote;
    return quote;
  }

  getLastQuote(): QuoteRequest | null {
    return this.lastQuote;
  }

  clear(): void {
    this.lastQuote = null;
  }

  private generateReference(): string {
    const year = new Date().getFullYear();
    const num = Math.floor(1000 + Math.random() * 9000);
    return `#TH-${year}-${num}`;
  }
}
