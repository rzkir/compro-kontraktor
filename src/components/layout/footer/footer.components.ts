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
  protected readonly companyLinks = ['About Us', 'Projects', 'Equipment List', 'Careers'];
  protected readonly serviceLinks = [
    'Equipment Rental',
    'Construction',
    'Earthmoving',
    'Mining Support',
  ];
  protected readonly socialLinks = [
    { label: 'LinkedIn', icon: 'business', href: '#' },
    { label: 'Instagram', icon: 'photo_camera', href: '#' },
    { label: 'Facebook', icon: 'groups', href: '#' },
  ];
  protected readonly currentYear = new Date().getFullYear();
}
