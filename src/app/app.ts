import { Component, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators ,FormGroup} from '@angular/forms';
import {MatToolbarModule} from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [MatToolbarModule,MatFormFieldModule,MatInputModule,ReactiveFormsModule,MatButtonModule,MatCardModule,RouterOutlet , RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  
}
