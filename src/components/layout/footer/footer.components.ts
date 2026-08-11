import { Component, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-footer',
  imports: [MatButtonModule, MatDividerModule, MatIconModule],
  templateUrl: './footer.components.html',
  encapsulation: ViewEncapsulation.None,
})
export class FooterComponent {
  protected readonly companyLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Projects', href: '/projects' },
    { label: 'Equipment List', href: '/equipment' },
    { label: 'Careers', href: '/#careers' },
  ];
  protected readonly serviceLinks = [
    { label: 'Equipment Rental', href: '/services/equipment-rental' },
    { label: 'Construction', href: '/services/construction' },
    { label: 'Earthmoving', href: '/services/earthmoving' },
    { label: 'Mining Support', href: '/services/mining' },
  ];
  protected readonly socialLinks = [
    { label: 'LinkedIn', icon: 'business', href: '#' },
    { label: 'Instagram', icon: 'photo_camera', href: '#' },
    { label: 'Facebook', icon: 'groups', href: '#' },
  ];
  protected readonly currentYear = new Date().getFullYear();
}
