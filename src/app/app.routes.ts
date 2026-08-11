import { Routes } from '@angular/router';
import { EquipmentPageComponent } from '../pages/equipment/equipment.page';
import { HomePageComponent } from '../pages/home/home.page';

export const routes: Routes = [
  { path: '', component: HomePageComponent },
  { path: 'equipment', component: EquipmentPageComponent },
];
