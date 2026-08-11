export interface QuoteRequest {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  projectType: string;
  projectTimeline: string;
  equipmentNeeded: string;
  projectDescription: string;
  referenceNumber: string;
  submittedAt: Date;
}

export type QuoteFormData = Omit<QuoteRequest, 'referenceNumber' | 'submittedAt'>;
