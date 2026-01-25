import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-contact',
  imports: [Navbar, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  loginForm = new FormGroup({
    name: new FormControl('',[Validators.required,Validators.minLength(4)]),
    email: new FormControl('',[Validators.email]),
    password: new FormControl('',[Validators.required,Validators.minLength(8)])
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