import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, PLATFORM_ID, ViewEncapsulation, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';
import { ButtonComponent } from '../../components/ui/button/button.components';

type ProjectFilter =
  | 'All Projects'
  | 'Infrastructure'
  | 'Mining'
  | 'Land Development'
  | 'Construction';

interface PortfolioProject {
  category: Exclude<ProjectFilter, 'All Projects'>;
  title: string;
  location: string;
  year: string;
  image: string;
  colSpan: string;
  height: string;
  titleClass: string;
  metaClass: string;
  padding: string;
}

@Component({
  selector: 'app-projects-page',
  imports: [HeaderComponent, FooterComponent, MatIconModule, ButtonComponent],
  templateUrl: './projects.page.html',
  styleUrl: './projects.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class ProjectsPageComponent implements AfterViewInit {
  private readonly el = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly filters: ProjectFilter[] = [
    'All Projects',
    'Infrastructure',
    'Mining',
    'Land Development',
    'Construction',
  ];

  protected readonly activeFilter = signal<ProjectFilter>('All Projects');

  protected readonly portfolio: PortfolioProject[] = [
    {
      category: 'Infrastructure',
      title: 'Strategic Port Expansion',
      location: 'Surabaya, East Java',
      year: '2024',
      image:
        'https://images.unsplash.com/photo-1590487988256-9ed24133863e?auto=format&fit=crop&q=80&w=1600',
      colSpan: 'col-span-12 lg:col-span-8',
      height: 'h-[600px]',
      titleClass: 'text-4xl',
      metaClass: 'text-sm',
      padding: 'p-12',
    },
    {
      category: 'Mining',
      title: 'Coal Extraction Phase IV',
      location: 'Kalimantan',
      year: '2025',
      image:
        'https://images.unsplash.com/photo-1589939705384-5185138a04b9?auto=format&fit=crop&q=80&w=800',
      colSpan: 'col-span-12 lg:col-span-4',
      height: 'h-[600px]',
      titleClass: 'text-2xl',
      metaClass: 'text-xs',
      padding: 'p-10',
    },
    {
      category: 'Land Development',
      title: 'Industrial Estate Clearing',
      location: 'West Java',
      year: '2024',
      image:
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
      colSpan: 'col-span-12 lg:col-span-4',
      height: 'h-[500px]',
      titleClass: 'text-2xl',
      metaClass: 'text-xs',
      padding: 'p-10',
    },
    {
      category: 'Construction',
      title: 'Central Business District Foundation',
      location: 'Jakarta',
      year: '2023',
      image:
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600',
      colSpan: 'col-span-12 lg:col-span-8',
      height: 'h-[500px]',
      titleClass: 'text-3xl',
      metaClass: 'text-sm',
      padding: 'p-12',
    },
    {
      category: 'Mining',
      title: 'Gold Mine Haulage Road',
      location: 'Papua',
      year: '2025',
      image:
        'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&q=80&w=800',
      colSpan: 'col-span-12 lg:col-span-6',
      height: 'h-[450px]',
      titleClass: 'text-2xl',
      metaClass: 'text-xs',
      padding: 'p-10',
    },
    {
      category: 'Infrastructure',
      title: 'Trans-Java Toll Earthworks',
      location: 'Central Java',
      year: '2023',
      image:
        'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&q=80&w=800',
      colSpan: 'col-span-12 lg:col-span-6',
      height: 'h-[450px]',
      titleClass: 'text-2xl',
      metaClass: 'text-xs',
      padding: 'p-10',
    },
  ];

  protected readonly filteredPortfolio = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'All Projects') {
      return this.portfolio;
    }
    return this.portfolio.filter((project) => project.category === filter);
  });

  protected setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }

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
