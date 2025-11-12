import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  features = [
    {
      icon: '💎',
      title: 'Premium Quality',
      description: 'Handpicked selection of the finest Italian and Indian marble with superior quality assurance.'
    },
    {
      icon: '🎨',
      title: 'Custom Designs',
      description: 'Bespoke marble solutions tailored to your unique vision and architectural requirements.'
    },
    {
      icon: '🔧',
      title: 'Expert Installation',
      description: 'Professional installation services by skilled craftsmen with years of experience.'
    },
    {
      icon: '⭐',
      title: 'Lifetime Support',
      description: 'Comprehensive after-sales support and maintenance guidance for lasting beauty.'
    }
  ];

  collections = [
    {
      title: 'Italian Marble',
      description: 'Luxurious Carrara, Statuario, and Calacatta marble imported from Italy.',
      image: 'assets/images/italian-marble.jpg',
      route: '/products'
    },
    {
      title: 'Indian Marble',
      description: 'Exquisite Makrana, Ambaji, and Rajasthan marble from India\'s finest quarries.',
      image: 'assets/images/indian-marble.jpg',
      route: '/products'
    },
    {
      title: 'Premium Granite',
      description: 'Durable and elegant granite for floors, countertops, and more.',
      image: 'assets/images/granite.jpg',
      route: '/products'
    }
  ];

  testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Homeowner',
      content: 'Mangalam Marbles transformed our home with their stunning Italian marble collection. The quality and service are exceptional!',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      role: 'Interior Designer',
      content: 'As an interior designer, I trust Mangalam Marbles for all my projects. Their range and expertise are unmatched.',
      rating: 5
    },
    {
      name: 'Amit Patel',
      role: 'Architect',
      content: 'Outstanding quality and professional installation. Highly recommended for premium marble solutions.',
      rating: 5
    }
  ];

  stats = [
    { value: '1000+', label: 'Happy Clients' },
    { value: '5000+', label: 'Projects Completed' },
    { value: '50+', label: 'Marble Varieties' },
    { value: '15+', label: 'Years Experience' }
  ];
}


