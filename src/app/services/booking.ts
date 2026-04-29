import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environment';
import { Observable } from 'rxjs';

export interface TicketItem {
  ticketId: number;
  ticketNumber: string;
  fare: number;
  passengerId: number;
  passengerFullName: string;
  seatId: number;
  seatNumber: string;
  seatClass: string;
}

export interface BookingItem {
  bookingId: number;
  status: string;
  bookingDate: string;
  totalFare: number;
  userId: number;
  userName: string;
  flightId: number;
  flightNumber: string;
  sourceCity: string;
  destinationCity: string;
  departureTime: string;
  arrivalTime: string;
  airlineName: string;
  tickets: TicketItem[];
}

@Injectable({
  providedIn: 'root',
})
export class Booking {
  
  private http = inject(HttpClient);

  createBooking(flightId: number, passengerPayload: any){
    const requestBody ={
      flightId : flightId,
      Passengers : [passengerPayload]
    }
   
    return this.http.post(`${environment.apiUrl}/booking`,requestBody);
  }

  getAvailableSeats(flightId : number){
    return this.http.get(`${environment.apiUrl}/flight/${flightId}/seats`);
  }

  getMyBookings(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/booking/my`);
  }

  getBookingById(bookingId: number): Observable<any> {
    return this.http.get(`${environment.apiUrl}/booking/${bookingId}`);
  }

  cancelBooking(bookingId: number): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/booking/${bookingId}`);
  }
}
