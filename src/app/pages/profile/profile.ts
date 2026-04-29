import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NavbarAfterLogin } from '../../components/navbar-after-login/navbar-after-login';
import { FooterComponent } from '../../components/footer/footer';
import { User, UserProfile } from '../../services/user';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, NavbarAfterLogin, FooterComponent],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  profile: UserProfile | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(private userService: User, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.userService.getProfile().subscribe({
      next: (res: any) => {
        this.profile = res?.data ?? null;
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Could not load profile.';
        this.isLoading = false;
        this.cd.detectChanges();
      }
    });
  }
}
