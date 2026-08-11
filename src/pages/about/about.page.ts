import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, PLATFORM_ID, ViewEncapsulation, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';
import { ButtonComponent } from '../../components/ui/button/button.components';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  align: 'left' | 'right';
}

interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

interface TeamHighlight {
  image: string;
  alt: string;
  label: string;
  title: string;
  colSpan: string;
  aspect: string;
  grayscale?: boolean;
}

@Component({
  selector: 'app-about-page',
  imports: [HeaderComponent, FooterComponent, MatIconModule, ButtonComponent],
  templateUrl: './about.page.html',
  styleUrl: './about.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class AboutPageComponent implements AfterViewInit {
  private readonly el = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly stats = [
    { value: '2010', label: 'Founded' },
    { value: '150+', label: 'Projects' },
    { value: '50+', label: 'Machines' },
  ];

  protected readonly timeline: TimelineItem[] = [
    {
      year: '2010',
      title: 'The Foundation',
      description:
        'Established in Jakarta with a primary focus on heavy duty excavation rental for urban infrastructure.',
      align: 'left',
    },
    {
      year: '2016',
      title: 'Mining Expansion',
      description:
        'Secured major contracts for ore mining logistics in Kalimantan, doubling our heavy-duty fleet.',
      align: 'right',
    },
    {
      year: '2024',
      title: 'Strategic Modernization',
      description:
        '150+ major projects completed and full implementation of telematics-driven fleet management.',
      align: 'left',
    },
  ];

  protected readonly coreValues: CoreValue[] = [
    {
      icon: 'verified_user',
      title: 'Reliability',
      description:
        "We deliver on every promise. Our machines and our word are the constants in your project's variables.",
    },
    {
      icon: 'engineering',
      title: 'Safety',
      description:
        'Zero harm is our baseline. We maintain rigorous standards to protect every individual and asset on site.',
    },
    {
      icon: 'work',
      title: 'Professionalism',
      description:
        'From certified operators to executive consultants, our conduct reflects decades of industry mastery.',
    },
    {
      icon: 'bolt',
      title: 'Innovation',
      description:
        'Leveraging the latest in fleet telematics and site management to maximize your operational output.',
    },
  ];

  protected readonly teamHighlights: TeamHighlight[] = [
    {
      image:
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1200',
      alt: 'Engineering Team',
      label: 'Site Engineering',
      title: 'Technical Precision.',
      colSpan: 'col-span-12 lg:col-span-7',
      aspect: 'aspect-video',
    },
    {
      image:
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1200',
      alt: 'Machine Operator',
      label: 'Certified Operators',
      title: 'Expert Handling.',
      colSpan: 'col-span-12 lg:col-span-5',
      aspect: 'aspect-square',
      grayscale: true,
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
