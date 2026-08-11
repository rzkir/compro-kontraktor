import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  PLATFORM_ID,
  ViewEncapsulation,
  inject,
} from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from '../../components/layout/footer/footer.components';
import { HeaderComponent } from '../../components/layout/header/header.components';
import { InputComponent } from '../../components/ui/input/input.components';
import { SelectComponent } from '../../components/ui/select/select.components';
import { TextareaComponent } from '../../components/ui/textarea/textarea.components';

interface ContactDetail {
  icon: string;
  label: string;
  lines: string[];
}

interface RegionalOffice {
  name: string;
  address: string;
  phone: string;
  tag: string;
}

@Component({
  selector: 'app-contact-page',
  imports: [HeaderComponent, FooterComponent, MatIconModule, InputComponent, SelectComponent, TextareaComponent],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.css',
  encapsulation: ViewEncapsulation.None,
})
export class ContactPageComponent implements AfterViewInit {
  private readonly el = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly serviceOptions = [
    'Heavy Equipment Rental',
    'Construction Services',
    'Earthmoving & Excavation',
    'Mining Support',
    'Other Inquiries',
  ];

  protected selectedService = this.serviceOptions[0];

  protected readonly headquarters: ContactDetail[] = [
    {
      icon: 'location_on',
      label: 'Address',
      lines: [
        'SCBD District 8, Treasury Tower 45th Floor,',
        'Sudirman, South Jakarta 12190, Indonesia',
      ],
    },
    {
      icon: 'phone',
      label: 'Direct Lines',
      lines: ['+62 21 4567 890 (HQ)', '+62 21 4567 891 (Ops)'],
    },
    {
      icon: 'mail',
      label: 'Digital',
      lines: ['hello@titanheavy.com', 'quotes@titanheavy.com'],
    },
    {
      icon: 'schedule',
      label: 'Operating Hours',
      lines: ['Mon — Fri: 08:00 - 18:00', 'Sat: 08:00 - 13:00'],
    },
  ];

  protected readonly socialLinks = [
    { label: 'LinkedIn', icon: 'business', href: '#' },
    { label: 'Instagram', icon: 'photo_camera', href: '#' },
    { label: 'Facebook', icon: 'groups', href: '#' },
  ];

  protected readonly regionalOffices: RegionalOffice[] = [
    {
      name: 'Jakarta HQ',
      address: 'SCBD District 8, Treasury Tower 45, South Jakarta',
      phone: '+62 21 4567 890',
      tag: 'Main Hub',
    },
    {
      name: 'Surabaya Office',
      address: 'Jl. Raya Darmo Permai III No. 88, Surabaya',
      phone: '+62 31 5567 123',
      tag: 'Logistics Center',
    },
    {
      name: 'Kalimantan Ops',
      address: 'Balikpapan Industrial Park, Sector 4-B, East Kalimantan',
      phone: '+62 542 899 456',
      tag: 'Mining Logistics',
    },
  ];

  protected readonly mapEmbedUrl: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126907.03926839176!2d106.78918204642436!3d-6.224742491103738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e494589d71%3A0x933010b98544d673!2sSudirman%20Central%20Business%20District!5e0!3m2!1sen!2sid!4v1709214589421!5m2!1sen!2sid',
  );

  protected onSubmit(event: Event): void {
    event.preventDefault();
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
