import { Routes } from '@angular/router';
import { AboutPageComponent } from '../pages/about/about.page';
import { ContactPageComponent } from '../pages/contact/contact.page';
import { EquipmentPageComponent } from '../pages/equipment/equipment.page';
import { HomePageComponent } from '../pages/home/home.page';
import { ProjectsPageComponent } from '../pages/projects/projects.page';
import { QuoteConfirmationPageComponent } from '../pages/quote/quote-confirmation.page';
import { QuotePageComponent } from '../pages/quote/quote.page';
import { ServicesPageComponent } from '../pages/services/services.page';
import { ServiceDetailPageComponent } from '../pages/services/service-detail.page';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'about', component: AboutPageComponent },
  { path: 'services', component: ServicesPageComponent },
  { path: 'services/:slug', component: ServiceDetailPageComponent },
  { path: 'equipment', component: EquipmentPageComponent },
  { path: 'projects', component: ProjectsPageComponent },
  { path: 'contact', component: ContactPageComponent },
  { path: 'quote', component: QuotePageComponent },
  { path: 'quote/confirmation', component: QuoteConfirmationPageComponent },
];
