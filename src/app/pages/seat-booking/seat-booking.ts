import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarAfterLogin } from '../../components/navbar-after-login/navbar-after-login';
import { FooterComponent } from '../../components/footer/footer';
import { PassengerDetails } from '../passenger-details/passenger-details';
import { Booking } from '../../services/booking';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

interface Seat {
  seatId: number;
  seatNumber: string;
  class: "Economy" | "Business" | "First";
  price: number;
  isAvailable: boolean;
  row: number;
  column: string;
  type: "economy" | "business" | "first";
}

@Component({
  selector: 'app-seat-booking',
  standalone: true,
  imports: [CommonModule, NavbarAfterLogin, FooterComponent, PassengerDetails],
  templateUrl: './seat-booking.html',
  styleUrl: './seat-booking.css',
})
export class SeatBooking implements OnInit {

  private bookingService = inject(Booking);
  private route = inject(ActivatedRoute);
  private toastr = inject(ToastrService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  selectedSeatId: number | null = null;
  seats: Seat[] = [];
  flightId: number = 0;
  isLoadingSeats = false;


  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.flightId = Number(params['flightId']);

      if (!this.flightId) {
        this.toastr.error("Invalid flight ID");
        return;
      }

      this.loadSeats(); 
    });
  }

 
  loadSeats(): void {
    this.isLoadingSeats = true;
    this.selectedSeatId = null;
    this.seats = [];

    this.bookingService.getAvailableSeats(this.flightId).subscribe({
      next: (res: any) => {
        const seatsData = Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res)
            ? res
            : [];

        this.mapSeats(seatsData);
        this.isLoadingSeats = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.isLoadingSeats = false;
        this.toastr.error("Failed to fetch seats");
        this.cdr.detectChanges();
      }
    });
  }

  mapSeats(apiSeats: any[]): void {
    this.seats = apiSeats.map(seat => {
      const { row, column } = this.parseSeatNumber(seat.seatNumber);

      return {
        seatId: seat.seatId,
        seatNumber: seat.seatNumber,
        class: seat.class,
        price: seat.price,
        isAvailable: seat.isAvailable,

        row,
        column,
        type: seat.class.toLowerCase() as "economy" | "business" | "first"
      };
    }).sort((a, b) => {
      if (a.row !== b.row) {
        return a.row - b.row;
      }

      return a.column.localeCompare(b.column);
    });
  }

  private parseSeatNumber(seatNumber: string): { row: number; column: string } {
    const trailingLetterMatch = seatNumber?.match(/^(\d+)([A-Z])$/i);
    if (trailingLetterMatch) {
      return {
        row: Number(trailingLetterMatch[1]),
        column: trailingLetterMatch[2].toUpperCase(),
      };
    }

    const leadingLetterMatch = seatNumber?.match(/^([A-Z])(\d+)$/i);
    if (leadingLetterMatch) {
      return {
        row: Number(leadingLetterMatch[2]),
        column: leadingLetterMatch[1].toUpperCase(),
      };
    }

    return { row: 0, column: '' };
  }

  getRows(): number[] {
    return [...new Set(this.seats.map(s => s.row).filter(row => row > 0))].sort((a, b) => a - b);
  }

  hasSeatLayout(): boolean {
    return this.getRows().length > 0;
  }

  getSeatsByRow(row: number): Seat[] {
    return this.seats
      .filter(s => s.row === row)
      .sort((a, b) => a.column.localeCompare(b.column));
  }

  getLeftSeats(row: number): Seat[] {
    const seats = this.getSeatsByRow(row);
    const midpoint = Math.ceil(seats.length / 2);
    return seats.slice(0, midpoint);
  }

  getRightSeats(row: number): Seat[] {
    const seats = this.getSeatsByRow(row);
    const midpoint = Math.ceil(seats.length / 2);
    return seats.slice(midpoint);
  }

  selectSeat(seat: Seat): void {
    if (seat.isAvailable) {
      this.selectedSeatId = seat.seatId;
    }
  }

  
  handlePassengerSubmit(flightId: number, payload: any): void {
    this.bookingService.createBooking(flightId, payload).subscribe({
      next: (res: any) => {
        console.log(res);
        const bookingId = res?.data?.bookingId;

        if (bookingId) {
          localStorage.setItem('lastBookingId', bookingId.toString());
        }

        this.toastr.success("Booking Successful");
        this.router.navigate(["/ticket"], {
          queryParams: bookingId ? { bookingId: bookingId } : {}
        });
      },
      error: (err) => {
        console.error(err);
        this.toastr.error("Booking Failed");
      }
    });
  }
}
