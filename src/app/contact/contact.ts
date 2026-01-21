import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { join } from 'path';
import { json } from 'stream/consumers';

@Component({
  selector: 'app-contact',
  imports: [Navbar, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  loginForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl('')
  });

  handleLogin() {
    const formData = this.loginForm.value
    
    console.log(formData);
    console.log('Name:' + this.loginForm.value.name,
      'Email:' + this.loginForm.value.email,
      'Password:' + this.loginForm.value.password);

    const existingData = JSON.parse(localStorage.getItem('UserData') || '[]');
    existingData.push(formData);

    localStorage.setItem('UserData', JSON.stringify(existingData));

    this.loginForm.reset();

    alert('Data Successfully Saved!!')

  }
}