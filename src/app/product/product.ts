import { Component, OnInit } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [CommonModule, Navbar],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {

products : any[] = []; 
constructor(private http:HttpClient){}
 ngOnInit(): void { this.http.get<any>('https://dummyjson.com/products')
  .subscribe(response =>{ this.products = response.products }

  ) }
}
