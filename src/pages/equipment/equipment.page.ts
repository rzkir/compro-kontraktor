import { Component, ViewEncapsulation, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';
import { ButtonComponent } from '../../components/ui/button/button.components';
import { CardComponent } from '../../components/ui/card/card.components';

type EquipmentFilter =
  | 'All Equipment'
  | 'Heavy Equipment Rental'
  | 'Earthmoving & Excavation'
  | 'Mining Support'
  | 'Construction Services';

interface EquipmentCatalogItem {
  category: string;
  name: string;
  status: string;
  pricePerDay: string;
  specs: string[];
  service: Exclude<EquipmentFilter, 'All Equipment'>;
  image: string;
}

@Component({
  selector: 'app-equipment-page',
  imports: [
    HeaderComponent,
    FooterComponent,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    ButtonComponent,
    CardComponent,
  ],
  templateUrl: './equipment.page.html',
  styleUrl: './equipment.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class EquipmentPageComponent {
  protected readonly filters: EquipmentFilter[] = [
    'All Equipment',
    'Heavy Equipment Rental',
    'Earthmoving & Excavation',
    'Mining Support',
    'Construction Services',
  ];
  protected readonly activeFilter = signal<EquipmentFilter>('All Equipment');

  protected readonly catalog: EquipmentCatalogItem[] = [
    {
      category: 'Excavator',
      name: 'CAT 320D Next Gen',
      status: 'Available Now',
      pricePerDay: '$450/day',
      service: 'Earthmoving & Excavation',
      specs: ['22,500 KG', '117 KW Diesel', 'Heavy Duty Boom', '360° Vision'],
      image:
        'https://images.pexels.com/photos/29281411/pexels-photo-29281411.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000',
    },
    {
      category: 'Bulldozer',
      name: 'Komatsu D155AX-8',
      status: 'In Stock',
      pricePerDay: '$820/day',
      service: 'Heavy Equipment Rental',
      specs: ['41,700 KG', '264 KW Diesel', 'SIGMADOZER Blade', 'ROPS/FOPS Cab'],
      image:
        'https://images.pexels.com/photos/15493415/pexels-photo-15493415.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000',
    },
    {
      category: 'Dump Truck',
      name: 'Volvo FMX 440 6x4',
      status: 'Available Now',
      pricePerDay: '$380/day',
      service: 'Mining Support',
      specs: ['32 Ton Payload', '440 HP Euro 5', 'Mining Spec Body', 'GPS Telematics'],
      image:
        'https://images.pexels.com/photos/37416308/pexels-photo-37416308.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000',
    },
    {
      category: 'Wheel Loader',
      name: 'CAT 966M XE',
      status: 'Available Now',
      pricePerDay: '$520/day',
      service: 'Construction Services',
      specs: ['23,200 KG', '230 KW XE Drive', '4.2 m3 Bucket', 'Scale System'],
      image:
        'https://images.pexels.com/photos/30810999/pexels-photo-30810999.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000',
    },
    {
      category: 'Crane',
      name: 'Liebherr LTM 1060',
      status: 'In Stock',
      pricePerDay: '$1,250/day',
      service: 'Construction Services',
      specs: ['60 Ton Max Lift', '48m Boom Length', 'All-Terrain 8x6', 'Safety System'],
      image:
        'https://images.pexels.com/photos/33676900/pexels-photo-33676900.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000',
    },
    {
      category: 'Compactor',
      name: 'Bomag BW 213 D-5',
      status: 'In Stock',
      pricePerDay: '$320/day',
      service: 'Earthmoving & Excavation',
      specs: ['12,700 KG', '95 KW Diesel', '2130mm Drum', 'Economizer System'],
      image:
        'https://images.pexels.com/photos/36842322/pexels-photo-36842322.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000',
    },
  ];

  protected readonly filteredCatalog = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'All Equipment') {
      return this.catalog;
    }
    return this.catalog.filter((item) => item.service === filter);
  });

  protected setFilter(filter: EquipmentFilter): void {
    this.activeFilter.set(filter);
  }
}
