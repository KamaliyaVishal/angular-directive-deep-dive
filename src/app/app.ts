import { Component } from '@angular/core';
import { LearningResource } from './learning-resource/learning-resource';
import { AuthComponent } from './auth/auth';



@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [AuthComponent, LearningResource],
})
export class AppComponent { }
