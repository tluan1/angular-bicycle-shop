import { Routes } from '@angular/router';
import { ProductDetail } from './product-detail/product-detail';
import { Home } from './home/home';
import { ProductList } from './product-list/product-list';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { EbookComponent } from './ebook/ebook';
import { About } from './about/about';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'dashboard', component: Dashboard},
    {path: 'products', component: ProductList},
    {path: 'product/:id', component: ProductDetail},
    {path: 'cart', component: Cart},
    {path: 'checkout', component: Checkout},
    {path: 'ebooks', component: EbookComponent},
    {path: 'about', component: About},
    {path: 'login', component: Login}
];
