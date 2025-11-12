import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  values = [
    {
      icon: '💎',
      title: 'Quality Excellence',
      description: 'We source only the finest marble and granite from trusted quarries worldwide, ensuring premium quality in every piece.'
    },
    {
      icon: '🤝',
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We work closely with you to understand your vision and bring it to life.'
    },
    {
      icon: '🎨',
      title: 'Innovation',
      description: 'We stay ahead of trends and constantly update our collection with the latest designs and finishes.'
    },
    {
      icon: '✨',
      title: 'Integrity',
      description: 'Honest pricing, transparent processes, and ethical business practices are the foundation of our company.'
    }
  ];

  team = [
    {
      name: 'Rajesh Mangalam',
      role: 'Founder & CEO',
      description: 'With over 20 years in the marble industry, Rajesh leads our company with vision and expertise.',
      image: 'assets/images/team/ceo.jpg'
    },
    {
      name: 'Priya Sharma',
      role: 'Design Consultant',
      description: 'Expert in marble aesthetics and design, Priya helps clients choose the perfect stone for their projects.',
      image: 'assets/images/team/designer.jpg'
    },
    {
      name: 'Amit Kumar',
      role: 'Installation Manager',
      description: 'Leading our skilled team of installers, Amit ensures flawless execution of every project.',
      image: 'assets/images/team/manager.jpg'
    }
  ];

  milestones = [
    { year: '2008', event: 'Company Founded', description: 'Started with a vision to bring premium marble to every home' },
    { year: '2012', event: 'First Import', description: 'Began importing exclusive Italian marble collections' },
    { year: '2015', event: 'Expansion', description: 'Opened new showroom and expanded product range' },
    { year: '2020', event: '1000+ Projects', description: 'Completed over 1000 successful installations' },
    { year: '2023', event: 'Industry Leader', description: 'Recognized as a leading marble supplier in the region' }
  ];

  certifications = [
    { name: 'ISO 9001:2015', description: 'Quality Management' },
    { name: 'CE Certification', description: 'European Standards' },
    { name: 'Green Building', description: 'Sustainable Materials' },
    { name: 'Export Excellence', description: 'International Trade' }
  ];
}


