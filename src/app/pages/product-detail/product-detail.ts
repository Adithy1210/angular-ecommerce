import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../../cart.service';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
  rating?: {
    rate: number;
    count: number;
  };
}

// Local featured products data
const FEATURED_PRODUCTS = [
  { 
    id: 1, 
    title: 'Wireless Headphones Pro', 
    price: 79.99,
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    category: 'Audio',
    rating: { rate: 4.5, count: 128 }
  },
  { 
    id: 2, 
    title: 'Smart Watch Ultra', 
    price: 199.99,
    description: 'Advanced smartwatch with health monitoring, GPS tracking, water resistance, and 7-day battery life. Stay connected and healthy.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    category: 'Wearables',
    rating: { rate: 4.7, count: 89 }
  },
  { 
    id: 3, 
    title: '4K Webcam', 
    price: 129.99,
    description: 'Ultra HD 4K webcam with auto-focus, built-in microphone, and wide-angle lens. Perfect for streaming and video calls.',
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=300&fit=crop',
    category: 'Cameras',
    rating: { rate: 4.3, count: 67 }
  },
  { 
    id: 4, 
    title: 'Portable Speaker', 
    price: 59.99,
    description: 'Compact Bluetooth speaker with 360-degree sound, waterproof design, and 12-hour battery life. Take your music anywhere.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
    category: 'Audio',
    rating: { rate: 4.4, count: 156 }
  },
  { 
    id: 5, 
    title: 'USB Hub 7-in-1', 
    price: 49.99,
    description: '7-port USB hub with fast charging, data transfer, and compact design. Expand your connectivity options effortlessly.',
    image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=300&fit=crop',
    category: 'Accessories',
    rating: { rate: 4.2, count: 94 }
  },
  { 
    id: 6, 
    title: 'Mechanical Keyboard RGB', 
    price: 149.99,
    description: 'Premium mechanical keyboard with RGB backlighting, tactile switches, and programmable keys. Enhance your typing experience.',
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop',
    category: 'Peripherals',
    rating: { rate: 4.6, count: 203 }
  },
  { 
    id: 7, 
    title: 'Noise Cancelling Earbuds', 
    price: 89.99,
    description: 'True wireless earbuds with active noise cancellation, touch controls, and premium sound quality. Perfect for on-the-go listening.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop',
    category: 'Audio',
    rating: { rate: 4.5, count: 178 }
  },
  { 
    id: 8, 
    title: 'Fast Wireless Charger', 
    price: 34.99,
    description: '15W fast wireless charger with LED indicator, overcharge protection, and universal compatibility. Charge your devices safely.',
    image: 'https://images.unsplash.com/photo-1609592806596-4d1b5e5e0e1e?w=400&h=300&fit=crop',
    category: 'Accessories',
    rating: { rate: 4.1, count: 112 }
  }
];

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail implements OnInit {
  product: Product | null = null;
  loading: boolean = true;
  error: string = '';
  addedToCart: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.fetchProduct(id);
    } else {
      this.error = 'No product ID provided';
      this.loading = false;
    }
  }

  fetchProduct(id: string): void {
    console.log('Fetching product with ID:', id);
    const productId = parseInt(id);
    
    // Check if it's a featured product first
    const featuredProduct = FEATURED_PRODUCTS.find(p => p.id === productId);
    
    if (featuredProduct) {
      console.log('Found featured product:', featuredProduct);
      this.product = featuredProduct;
      this.loading = false;
    } else {
      console.log('Fetching from API for ID:', id);
      // Try API for other products
      this.http.get<any>(`https://fakestoreapi.com/products/${id}`)
        .subscribe({
          next: (data) => {
            console.log('API response:', data);
            this.product = data;
            this.loading = false;
          },
          error: (error) => {
            console.error('API error:', error);
            this.error = 'Product not found';
            this.loading = false;
          }
        });
    }
  }

  addToCart(): void {
    if (this.product) {
      this.cartService.addToCart(this.product);
      this.addedToCart = true;
      setTimeout(() => {
        this.addedToCart = false;
      }, 2000);
    }
  }

  goToCart(): void {
    this.router.navigate(['/cart']);
  }
}
