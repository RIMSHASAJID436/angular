import { Component, HostListener, Input, isWritableSignal, Signal, signal, WritableSignal } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { CommonModule, SlicePipe } from '@angular/common';
import { TrimPipe } from '../customPipe/trim-pipe';

@Component({
  selector: 'app-about',
  imports: [Navbar , CommonModule , TrimPipe , SlicePipe],
  standalone: true,
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  counter: number = 0;

  incrementValue(): void {
    this.counter++;
  }

  decrementValue(): void {
    if (this.counter > 0) {
      this.counter--;
    }
  }

  bg: string = '#ffc107';

  @HostListener('mouseenter') onMouseEnter() {
    this.bg = '#17a2b8';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.bg = '#28a745';
  }

  @HostListener('click') onMouseClick() {
    this.bg = '#fd7e14';
  }

  // @Input() messageProp : string ='about';

  // property binding
  name: WritableSignal<string> = signal('');

  setValue(val: string) {
    this.name.set(val);
  }
  reset(){
    this.name.set('');
  }

  show = signal(false);
  ShowContent(status:boolean){
this.show.set(status)
  }
  // property binding
  
// two way data binding 
username = signal('Rimsha');

// two way data binding 

// pipes 
  title = 'rimsha';
  price = 1234.5;
  today = new Date();
  percent = 0.3495;

  user =  signal({name:'rimsha' , age :24 , education : 'Engineer'});

  para = 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Et provident, harum cupiditate placeat ex facilis.';

  items = ['apple' , 'banana' ,'mango' , 'cherry', 'blueberry'];

}
