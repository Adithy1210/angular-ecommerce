import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  formData: FormData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  };

  submitForm(): void {
    if (
      this.formData.name &&
      this.formData.email &&
      this.formData.subject &&
      this.formData.message
    ) {
      console.log('Form Submitted:', this.formData);
      alert('Thank you for your message! We will get back to you soon.');
      // Reset form
      this.formData = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      };
    } else {
      alert('Please fill in all required fields.');
    }
  }
}
