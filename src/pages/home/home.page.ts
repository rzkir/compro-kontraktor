import { Component, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { CardComponent } from '../../components/ui/card/card.components';
import { ButtonComponent } from '../../components/ui/button/button.components';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';

@Component({
  selector: 'app-home-page',
  imports: [
    HeaderComponent,
    FooterComponent,
    RouterLink,
    MatButtonModule,
    MatChipsModule,
    MatDividerModule,
    MatIconModule,
    CardComponent,
    ButtonComponent,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class HomePageComponent {
  protected readonly stats = [
    { value: '25+', label: 'Years Experience' },
    { value: '100+', label: 'Projects Completed' },
    { value: '50+', label: 'Heavy Equipment Units' },
    { value: '30+', label: 'Professional Team Members' },
  ];

  protected readonly services = [
    {
      number: '01',
      title: 'Heavy Equipment Rental',
      description: 'Excavators, bulldozers, dump trucks, and support units ready for demanding site work.',
    },
    {
      number: '02',
      title: 'Construction Services',
      description: 'Reliable civil works execution backed by disciplined project supervision and modern machinery.',
    },
    {
      number: '03',
      title: 'Earthmoving & Excavation',
      description: 'Cut, fill, site preparation, and excavation packages delivered with productivity and safety in mind.',
    },
    {
      number: '04',
      title: 'Land Clearing',
      description: 'Fast land opening and terrain preparation for industrial, infrastructure, and mining projects.',
    },
  ];

  protected readonly equipment = [
    {
      category: 'Excavator',
      name: 'CAT 320D',
      specs: ['20 Ton', 'Diesel', 'Heavy Duty'],
      image:
        'https://images.pexels.com/photos/21033111/pexels-photo-21033111.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
    },
    {
      category: 'Bulldozer',
      name: 'Komatsu D155',
      specs: ['40 Ton', 'Crawler', 'Max Load'],
      image:
        'https://images.pexels.com/photos/15493415/pexels-photo-15493415.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
    },
    {
      category: 'Dump Truck',
      name: 'Volvo FMX 440',
      specs: ['32 Ton', '6x4', 'Mining Spec'],
      image:
        'https://images.pexels.com/photos/36656998/pexels-photo-36656998.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
    },
  ];

  protected readonly projects = [
    {
      type: 'Infrastructure',
      title: 'Industrial Estate Development',
      location: 'West Java',
      year: '2025',
      image:
        'https://images.pexels.com/photos/33676900/pexels-photo-33676900.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
      featured: true,
    },
    {
      type: 'Mining',
      title: 'Ore Mining Logistics',
      location: 'Kalimantan',
      year: '2024',
      image:
        'https://images.pexels.com/photos/37416308/pexels-photo-37416308.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
      featured: false,
    },
    {
      type: 'Urban Development',
      title: 'High-Rise Foundation',
      location: 'Jakarta',
      year: '2024',
      image:
        'https://images.pexels.com/photos/9370034/pexels-photo-9370034.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200',
      featured: false,
    },
    {
      type: 'Infrastructure',
      title: 'Strategic Port Expansion',
      location: 'Surabaya',
      year: '2023',
      image:
        'https://images.pexels.com/photos/9850156/pexels-photo-9850156.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
      featured: true,
    },
  ];

  protected readonly advantages = [
    {
      number: '01',
      title: 'Reliable Equipment',
      description: 'Modern machinery maintained to high standards to keep site productivity consistent.',
    },
    {
      number: '02',
      title: 'Experienced Team',
      description: 'Certified operators and field supervisors with years of experience on complex projects.',
    },
    {
      number: '03',
      title: 'Safety First',
      description: 'Disciplined operational procedures and continuous training that protect people and assets.',
    },
    {
      number: '04',
      title: 'On-Time Delivery',
      description: 'Structured scheduling and strong field coordination to keep milestones on track.',
    },
  ];
}
