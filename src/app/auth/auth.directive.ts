import { Directive, effect, inject, input } from '@angular/core';
import { Permission } from './auth.model';
import { AuthService } from './auth.service';

@Directive({
  selector: '[appAuthDirective]',
})
export class AuthDirective {

  userType = input.required<Permission>({alias: 'appAuthDirective'});
  private authService = inject(AuthService);

  constructor() {
    effect(() => {
      if (this.authService.activePermission() === this.userType()) {
        console.log('User has permission to view this content');
      }
      else {
        console.log('User does not have permission to view this content');
      }
    });

  }
}
