import { Component, HostListener, Input, isWritableSignal, Signal, signal, WritableSignal } from '@angular/core';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-about',
  imports: [Navbar],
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

}
