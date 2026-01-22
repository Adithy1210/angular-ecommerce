import { Routes } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Products } from './pages/products/products';
import { Contact } from './pages/contact/contact';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Cart } from './pages/cart/cart';
import { SingleViewlist } from './pages/products/single-viewlist/single-viewlist';  

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    {path:'home', component: Home},
    {path: 'about', component:About},
    {path:'products',component: Products},
    {path:'contact',component: Contact},
    {path: 'product/:id', component: ProductDetail},
    {path: 'cart', component: Cart},
    {path: 'single-viewlist/:titleid', component: SingleViewlist},
];
