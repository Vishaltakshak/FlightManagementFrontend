import { Component, inject } from '@angular/core';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-navbar-after-login',
  imports: [DrawerModule, ButtonModule, RouterLink],
  templateUrl: './navbar-after-login.html',
  styleUrls: ['./navbar-after-login.css'],
})
export class NavbarAfterLogin {
   visible: boolean = false;
   private authService = inject(Auth);

   logout(): void {
     this.authService.logout();
   }
}
