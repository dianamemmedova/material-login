import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators ,FormGroup} from '@angular/forms';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  imports:  [MatToolbarModule,MatFormFieldModule,MatInputModule,ReactiveFormsModule,MatButtonModule,MatCardModule,RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  RegisterForm = new FormGroup({
  name: new FormControl('', [Validators.required]),
  lastname : new FormControl('', [Validators.required]),
  email: new FormControl('', [Validators.required, Validators.email]),
  password: new FormControl('', [Validators.required]),
  repassword: new FormControl('', [Validators.required]),
  address: new FormControl('',[Validators.required])
   })
   onRegister() {
    if (this.RegisterForm.valid) {
      console.log('Form Datası:', this.RegisterForm.value);
    }
  }
}
