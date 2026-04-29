import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NavbarAfterLogin } from '../../components/navbar-after-login/navbar-after-login';
import { FooterComponent } from '../../components/footer/footer';
import { Booking, BookingItem } from '../../services/booking';

@Component({
  selector: 'app-bookings',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarAfterLogin, FooterComponent],
  templateUrl: './bookings.html',
  styleUrl: './bookings.css',
})
export class Bookings implements OnInit {
  bookings: BookingItem[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(private bookingService: Booking, private router: Router, private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.bookingService.getMyBookings().subscribe({
      next: (res: any) => {
        this.bookings = Array.isArray(res?.data) ? res.data : [];
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Could not load your bookings.';
        this.isLoading = false;
        this.cd.detectChanges();
      }
    });
  }

  openTicket(bookingId: number): void {
    this.router.navigate(['/ticket'], {
      queryParams: { bookingId: bookingId }
    });
  }
}
