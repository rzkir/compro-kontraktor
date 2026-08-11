import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  PLATFORM_ID,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';
import { ButtonComponent } from '../../components/ui/button/button.components';
import { getServiceListItems } from './services.data';

interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-services-page',
  imports: [HeaderComponent, FooterComponent, RouterLink, MatIconModule, ButtonComponent],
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

  protected readonly services = getServiceListItems();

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
