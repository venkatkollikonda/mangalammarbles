import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  formSubmitted = false;

  contactInfo = [
    {
      icon: '📍',
      title: 'Visit Us',
      details: ['123 Marble Street', 'City, State 12345', 'India']
    },
    {
      icon: '📞',
      title: 'Call Us',
      details: ['+91 98765 43210', '+91 98765 43211', 'Mon - Sat: 9 AM - 7 PM']
    },
    {
      icon: '✉️',
      title: 'Email Us',
      details: ['info@mangalammarbles.com', 'sales@mangalammarbles.com', 'support@mangalammarbles.com']
    }
  ];

  services = [
    'Marble Supply',
    'Granite Supply',
    'Custom Design',
    'Professional Installation',
    'Consultation Services',
    'Maintenance & Care'
  ];

  onSubmit() {
    if (this.isFormValid()) {
      // In a real application, this would send data to a backend
      console.log('Form submitted:', this.contactForm);
      this.formSubmitted = true;
      
      // Reset form after 3 seconds
      setTimeout(() => {
        this.resetForm();
      }, 3000);
    }
  }

  isFormValid(): boolean {
    return !!(
      this.contactForm.name &&
      this.contactForm.email &&
      this.contactForm.phone &&
      this.contactForm.subject &&
      this.contactForm.message
    );
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
    this.formSubmitted = false;
  }
}


