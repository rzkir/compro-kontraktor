import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  PLATFORM_ID,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';
import { ButtonComponent } from '../../components/ui/button/button.components';

interface ServiceItem {
  number: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
}

interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-services-page',
  imports: [HeaderComponent, FooterComponent, MatIconModule, ButtonComponent],
  templateUrl: './services.page.html',
  styleUrl: './services.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class ServicesPageComponent implements AfterViewInit {
  private readonly el = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly stats = [
    { value: '25+', label: 'Years Experience' },
    { value: '100+', label: 'Projects Completed' },
    { value: '50+', label: 'Heavy Equipment Units' },
    { value: '30+', label: 'Professional Team Members' },
  ];

  protected readonly services: ServiceItem[] = [
    {
      number: '01',
      title: 'Heavy Equipment Rental',
      description:
        'Excavators, bulldozers, dump trucks, and support units ready for demanding site work.',
      icon: 'agriculture',
      image:
        'https://images.pexels.com/photos/29281411/pexels-photo-29281411.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
      features: [
        'Daily, weekly, and monthly rental terms',
        'Certified operators available',
        'Telematics-enabled fleet monitoring',
        'On-site maintenance support',
      ],
    },
    {
      number: '02',
      title: 'Construction Services',
      description:
        'Reliable civil works execution backed by disciplined project supervision and modern machinery.',
      icon: 'foundation',
      image:
        'https://images.pexels.com/photos/36842322/pexels-photo-36842322.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
      features: [
        'Site preparation and foundation work',
        'Road and infrastructure construction',
        'Project management and supervision',
        'Quality-controlled execution standards',
      ],
    },
    {
      number: '03',
      title: 'Earthmoving & Excavation',
      description:
        'Cut, fill, site preparation, and excavation packages delivered with productivity and safety in mind.',
      icon: 'landscape',
      image:
        'https://images.pexels.com/photos/30810999/pexels-photo-30810999.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
      features: [
        'Bulk cut and fill operations',
        'Trenching and deep excavation',
        'Grading and compaction services',
        'Soil management and disposal coordination',
      ],
    },
    {
      number: '04',
      title: 'Land Clearing',
      description:
        'Fast land opening and terrain preparation for industrial, infrastructure, and mining projects.',
      icon: 'forest',
      image:
        'https://images.pexels.com/photos/15493415/pexels-photo-15493415.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
      features: [
        'Vegetation and obstacle removal',
        'Topsoil stripping and stockpiling',
        'Terrain leveling and access roads',
        'Environmental compliance procedures',
      ],
    },
    {
      number: '05',
      title: 'Mining Support',
      description:
        'Heavy logistics and haulage support for ore extraction, overburden removal, and mine site operations.',
      icon: 'precision_manufacturing',
      image:
        'https://images.pexels.com/photos/37416308/pexels-photo-37416308.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600',
      features: [
        'Haul road construction and maintenance',
        'Overburden and ore hauling fleets',
        '24/7 shift-based operations',
        'Remote site mobilization capability',
      ],
    },
  ];

  protected readonly advantages: AdvantageItem[] = [
    {
      number: '01',
      title: 'Reliable Equipment',
      description:
        'Modern machinery maintained to high standards to keep site productivity consistent.',
    },
    {
      number: '02',
      title: 'Experienced Team',
      description:
        'Certified operators and field supervisors with years of experience on complex projects.',
    },
    {
      number: '03',
      title: 'Safety First',
      description:
        'Disciplined operational procedures and continuous training that protect people and assets.',
    },
    {
      number: '04',
      title: 'On-Time Delivery',
      description:
        'Structured scheduling and strong field coordination to keep milestones on track.',
    },
  ];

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
}
