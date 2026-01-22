import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  featuredProducts: Product[] = [];

  ngOnInit() {
    this.initializeFeaturedProducts();
  }

  initializeFeaturedProducts(): void {
    this.featuredProducts = [
      { 
        id: 1, 
        name: 'Wireless Headphones Pro', 
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
        category: 'Audio'
      },
      { 
        id: 2, 
        name: 'Smart Watch Ultra', 
        price: 199.99,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
        category: 'Wearables'
      },
      { 
        id: 3, 
        name: '4K Webcam', 
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=400&h=300&fit=crop',
        category: 'Cameras'
      },
      { 
        id: 4, 
        name: 'Portable Speaker', 
        price: 59.99,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
        category: 'Audio'
      },
      { 
        id: 5, 
        name: 'USB Hub 7-in-1', 
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=300&fit=crop',
        category: 'Accessories'
      },
      { 
        id: 6, 
        name: 'Mechanical Keyboard RGB', 
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop',
        category: 'Peripherals'
      },
      { 
        id: 7, 
        name: 'Noise Cancelling Earbuds', 
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop',
        category: 'Audio'
      },
      { 
        id: 8, 
        name: 'Fast Wireless Charger', 
        price: 34.99,
        image: 'https://images.unsplash.com/photo-1609592806596-4d1b5e5e0e1e?w=400&h=300&fit=crop',
        category: 'Accessories'
      }
    ];
  }
}
