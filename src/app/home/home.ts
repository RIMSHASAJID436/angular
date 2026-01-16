import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Slider } from '../slider/slider';
import { Cards } from '../cards/cards';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  imports: [Navbar,Slider,Cards,Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
