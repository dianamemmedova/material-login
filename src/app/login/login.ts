import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators ,FormGroup} from '@angular/forms';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Register  } from '../register/register';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [MatToolbarModule,MatFormFieldModule,MatInputModule,ReactiveFormsModule,MatButtonModule,MatCardModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
  password : new FormControl('', [Validators.required])
  })
  onLogin() {
    if (this.loginForm.valid) {
      console.log('Form Datası:', this.loginForm.value);
    }
  }
}
