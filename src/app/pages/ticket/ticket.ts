import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { NavbarAfterLogin } from '../../components/navbar-after-login/navbar-after-login';
import { FooterComponent } from '../../components/footer/footer';
import { Booking, BookingItem } from '../../services/booking';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarAfterLogin, FooterComponent],
  templateUrl: './ticket.html',
  styleUrl: './ticket.css',
})
export class Ticket implements OnInit {
  booking: BookingItem | null = null;
  isLoading = false;
  errorMessage = '';

  constructor(
    private bookingService: Booking,
    private route: ActivatedRoute,
    private router: Router,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const bookingId = Number(params['bookingId'] || localStorage.getItem('lastBookingId'));

      if (!bookingId) {
        this.errorMessage = 'Booking id not found.';
        return;
      }

      this.loadBooking(bookingId);
    });
  }

  loadBooking(bookingId: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.bookingService.getBookingById(bookingId).subscribe({
      next: (res: any) => {
        this.booking = res?.data ?? null;
        this.isLoading = false;
        this.cd.detectChanges();
      },
      error: () => {
        this.errorMessage = 'Could not load your ticket.';
        this.isLoading = false;
        this.cd.detectChanges();
      }
    });
  }

  goToMyTrips(): void {
    this.router.navigate(['/show-my-ticket']);
  }
}
