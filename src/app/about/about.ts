import { Component, HostListener, Input, isWritableSignal, Signal, signal, WritableSignal } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { CommonModule, SlicePipe } from '@angular/common';
import { TrimPipe } from '../customPipe/trim-pipe';
import { from, Observable, of } from 'rxjs';
import { resolve } from 'path';
import { rejects } from 'assert';

@Component({
  selector: 'app-about',
  imports: [Navbar, CommonModule, TrimPipe, SlicePipe],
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
  reset() {
    this.name.set('');
  }

  show = signal(false);
  ShowContent(status: boolean) {
    this.show.set(status)
  }
  // property binding

  // two way data binding 
  username = signal('Rimsha');

  // two way data binding 

  // pipes 
  // titlecase uppercase lowercase 3no use kr skty h 
  title = 'rimsha';
  // number
  price = 1234.5;
  // date 
  today = new Date();
  // percent
  percent = 0.3495;
  // json
  user = signal({ name: 'rimsha', age: 24, education: 'Engineer' });
  // custom pipe trimtext
  para = 'Lorem ipsum dolor sit, amet consectetur adipisicing elit. Et provident, harum cupiditate placeat ex facilis.';
  // slice
  items = ['apple', 'banana', 'mango', 'cherry', 'blueberry'];
  // async observables
  msg1 = 'Msg without of()'
  msg2 = of('Message With Of()');
  // async with promise
  students = ['Rimsha', 'Sara'];
  TotalStd = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (this.students && Array.isArray(this.students)) {
        resolve(this.students.length);
      } else {
        reject('Student List Not Found');
      }
    },2000)
  })
  // async as keywrd 
  userDetails = of({
    name: 'rimsha sajid',
    education: 'BA',
    age: 24
  })
// Async Pipe with API data (JSONPlaceholder)
  posts$: Observable<any[]> = from(
    fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json())
  );
 // Async Pipe with Promise (same API)
  postsPromise = fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json());
}
