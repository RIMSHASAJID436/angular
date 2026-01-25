import { Routes } from '@angular/router';
import { About } from './about/about';
import { Home } from './home/home';
import { Product } from './product/product';
import { Contact } from './contact/contact';



export const routes: Routes = [
    {path:"" , component:Home },
    {path:"about" , component:About },
    {path:'product', component :Product},
    {path : 'contact', component :Contact},
      { path: '**', redirectTo: '' }

];
