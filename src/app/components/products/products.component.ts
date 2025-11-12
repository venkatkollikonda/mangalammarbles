import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent {
  selectedCategory = 'all';

  categories = [
    { id: 'all', name: 'All Products' },
    { id: 'italian', name: 'Italian Marble' },
    { id: 'indian', name: 'Indian Marble' },
    { id: 'granite', name: 'Granite' },
    { id: 'onyx', name: 'Onyx' }
  ];

  products = [
    {
      id: 1,
      name: 'Statuario Marble',
      category: 'italian',
      price: 'Premium',
      description: 'Luxurious white marble with bold grey veining from Italy',
      image: 'assets/images/products/statuario.jpg',
      features: ['High durability', 'Heat resistant', 'Easy maintenance']
    },
    {
      id: 2,
      name: 'Carrara Marble',
      category: 'italian',
      price: 'Premium',
      description: 'Classic white marble with soft grey undertones',
      image: 'assets/images/products/carrara.jpg',
      features: ['Elegant finish', 'Versatile', 'Timeless beauty']
    },
    {
      id: 3,
      name: 'Calacatta Gold',
      category: 'italian',
      price: 'Luxury',
      description: 'Stunning white marble with golden veining',
      image: 'assets/images/products/calacatta.jpg',
      features: ['Unique patterns', 'Premium quality', 'Exclusive']
    },
    {
      id: 4,
      name: 'Makrana White',
      category: 'indian',
      price: 'Standard',
      description: 'Pure white marble used in the Taj Mahal',
      image: 'assets/images/products/makrana.jpg',
      features: ['Historical significance', 'Pure white', 'Durable']
    },
    {
      id: 5,
      name: 'Ambaji Marble',
      category: 'indian',
      price: 'Standard',
      description: 'Beautiful white marble with subtle veining',
      image: 'assets/images/products/ambaji.jpg',
      features: ['Cost-effective', 'Good quality', 'Versatile']
    },
    {
      id: 6,
      name: 'Indian Green Marble',
      category: 'indian',
      price: 'Standard',
      description: 'Exotic green marble with natural patterns',
      image: 'assets/images/products/green-marble.jpg',
      features: ['Unique color', 'Natural beauty', 'Elegant']
    },
    {
      id: 7,
      name: 'Black Galaxy Granite',
      category: 'granite',
      price: 'Premium',
      description: 'Deep black granite with golden speckles',
      image: 'assets/images/products/black-galaxy.jpg',
      features: ['Scratch resistant', 'Low maintenance', 'Elegant']
    },
    {
      id: 8,
      name: 'Kashmir White Granite',
      category: 'granite',
      price: 'Standard',
      description: 'Light granite with burgundy and grey flecks',
      image: 'assets/images/products/kashmir-white.jpg',
      features: ['Versatile', 'Durable', 'Beautiful']
    },
    {
      id: 9,
      name: 'Absolute Black Granite',
      category: 'granite',
      price: 'Standard',
      description: 'Pure black granite with uniform appearance',
      image: 'assets/images/products/absolute-black.jpg',
      features: ['Consistent color', 'Durable', 'Modern look']
    },
    {
      id: 10,
      name: 'White Onyx',
      category: 'onyx',
      price: 'Luxury',
      description: 'Translucent white onyx with natural veining',
      image: 'assets/images/products/white-onyx.jpg',
      features: ['Translucent', 'Backlit compatible', 'Unique']
    },
    {
      id: 11,
      name: 'Honey Onyx',
      category: 'onyx',
      price: 'Luxury',
      description: 'Warm honey-colored onyx with beautiful banding',
      image: 'assets/images/products/honey-onyx.jpg',
      features: ['Warm tones', 'Decorative', 'Exclusive']
    },
    {
      id: 12,
      name: 'Green Onyx',
      category: 'onyx',
      price: 'Luxury',
      description: 'Vibrant green onyx with striking patterns',
      image: 'assets/images/products/green-onyx.jpg',
      features: ['Bold color', 'Artistic', 'Statement piece']
    }
  ];

  get filteredProducts() {
    if (this.selectedCategory === 'all') {
      return this.products;
    }
    return this.products.filter(product => product.category === this.selectedCategory);
  }

  selectCategory(categoryId: string) {
    this.selectedCategory = categoryId;
  }
}


