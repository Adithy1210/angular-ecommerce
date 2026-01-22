import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../../apiservice';
import { CartService } from '../../cart.service';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products: any[] = [];
  loading: boolean = true;
  error: string = '';
  addedToCartIds: Set<number> = new Set();

  constructor(private api: Apiservice, private cartService: CartService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.api.getAllGadgets().subscribe({
      next: (data) => {
        console.log('Products loaded:', data);
        this.products = Array.isArray(data) ? data : [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching gadgets:', error);
        this.error = 'Failed to load gadgets. Please try again later.';
        this.loading = false;
      }
    });
  }

  addToCart(product: any, event: Event): void {
    event.stopPropagation();
    this.cartService.addToCart(product);
    this.addedToCartIds.add(product.id);
    setTimeout(() => {
      this.addedToCartIds.delete(product.id);
    }, 2000);
  }

  isAddedToCart(productId: number): boolean {
    return this.addedToCartIds.has(productId);
  }
}
