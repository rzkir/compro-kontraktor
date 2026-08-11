import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnInit,
  PLATFORM_ID,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';
import { ButtonComponent } from '../../components/ui/button/button.components';
import { ServiceDetail, getServiceBySlug } from './services.data';

@Component({
  selector: 'app-service-detail-page',
  imports: [HeaderComponent, FooterComponent, RouterLink, MatIconModule, ButtonComponent],
  templateUrl: './service-detail.page.html',
  styleUrl: './service-detail.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class ServiceDetailPageComponent implements OnInit, AfterViewInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly el = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  protected service: ServiceDetail | undefined;

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    this.service = getServiceBySlug(slug);

    if (!this.service) {
      void this.router.navigate(['/services']);
    }
  }

  protected get heroTitleLines(): string[] {
    return (this.service?.heroTitle ?? '').split('\n');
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
