import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent {
  selectedCategory = 'all';
  selectedImage: any = null;

  categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'residential', name: 'Residential' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'flooring', name: 'Flooring' },
    { id: 'walls', name: 'Walls' },
    { id: 'countertops', name: 'Countertops' }
  ];

  galleryItems = [
    {
      id: 1,
      title: 'Luxury Living Room',
      category: 'residential',
      type: 'flooring',
      image: 'assets/images/gallery/living-room.jpg',
      description: 'Elegant Italian marble flooring with intricate patterns'
    },
    {
      id: 2,
      title: 'Modern Kitchen',
      category: 'residential',
      type: 'countertops',
      image: 'assets/images/gallery/kitchen.jpg',
      description: 'Premium granite countertops with matching backsplash'
    },
    {
      id: 3,
      title: 'Hotel Lobby',
      category: 'commercial',
      type: 'flooring',
      image: 'assets/images/gallery/hotel-lobby.jpg',
      description: 'Grand entrance with imported marble flooring'
    },
    {
      id: 4,
      title: 'Bathroom Suite',
      category: 'residential',
      type: 'walls',
      image: 'assets/images/gallery/bathroom.jpg',
      description: 'Luxurious marble walls and flooring combination'
    },
    {
      id: 5,
      title: 'Office Reception',
      category: 'commercial',
      type: 'walls',
      image: 'assets/images/gallery/office.jpg',
      description: 'Professional marble wall cladding'
    },
    {
      id: 6,
      title: 'Master Bedroom',
      category: 'residential',
      type: 'flooring',
      image: 'assets/images/gallery/bedroom.jpg',
      description: 'Warm Italian marble with subtle veining'
    },
    {
      id: 7,
      title: 'Restaurant Interior',
      category: 'commercial',
      type: 'flooring',
      image: 'assets/images/gallery/restaurant.jpg',
      description: 'Elegant marble flooring for upscale dining'
    },
    {
      id: 8,
      title: 'Feature Wall',
      category: 'residential',
      type: 'walls',
      image: 'assets/images/gallery/feature-wall.jpg',
      description: 'Stunning onyx feature wall with backlighting'
    },
    {
      id: 9,
      title: 'Kitchen Island',
      category: 'residential',
      type: 'countertops',
      image: 'assets/images/gallery/island.jpg',
      description: 'Beautiful marble island countertop'
    },
    {
      id: 10,
      title: 'Retail Store',
      category: 'commercial',
      type: 'flooring',
      image: 'assets/images/gallery/retail.jpg',
      description: 'High-traffic commercial marble flooring'
    },
    {
      id: 11,
      title: 'Bathroom Vanity',
      category: 'residential',
      type: 'countertops',
      image: 'assets/images/gallery/vanity.jpg',
      description: 'Custom marble vanity top with vessel sink'
    },
    {
      id: 12,
      title: 'Corporate Office',
      category: 'commercial',
      type: 'walls',
      image: 'assets/images/gallery/corporate.jpg',
      description: 'Premium marble wall panels for executive offices'
    }
  ];

  get filteredItems() {
    if (this.selectedCategory === 'all') {
      return this.galleryItems;
    }
    return this.galleryItems.filter(item => 
      item.category === this.selectedCategory || item.type === this.selectedCategory
    );
  }

  selectCategory(categoryId: string) {
    this.selectedCategory = categoryId;
  }

  openLightbox(item: any) {
    this.selectedImage = item;
  }

  closeLightbox() {
    this.selectedImage = null;
  }

  nextImage() {
    const currentIndex = this.filteredItems.findIndex(item => item.id === this.selectedImage.id);
    const nextIndex = (currentIndex + 1) % this.filteredItems.length;
    this.selectedImage = this.filteredItems[nextIndex];
  }

  previousImage() {
    const currentIndex = this.filteredItems.findIndex(item => item.id === this.selectedImage.id);
    const previousIndex = currentIndex === 0 ? this.filteredItems.length - 1 : currentIndex - 1;
    this.selectedImage = this.filteredItems[previousIndex];
  }
}


