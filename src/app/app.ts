import { Component, computed, inject } from '@angular/core';
import { LearningResource } from './learning-resource/learning-resource';
import { AuthComponent } from './auth/auth';
import { AuthService } from './auth/auth.service';
import { AuthDirective } from './auth/auth.directive';
import { ɵEmptyOutletComponent } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [AuthComponent, AuthDirective, LearningResource],
})
export class AppComponent {
  private authService = inject(AuthService);

  isAdmin = computed(() => this.authService.activePermission() === 'admin');
}
