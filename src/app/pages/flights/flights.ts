import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Flight } from '../../services/flight';
import { NavbarAfterLogin } from '../../components/navbar-after-login/navbar-after-login';
import { FooterComponent } from '../../components/footer/footer';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-flights',
  imports: [NavbarAfterLogin, FooterComponent, CommonModule],
  templateUrl: './flights.html',
  styleUrl: './flights.css',
})
export class Flights implements OnInit {
  private route = inject(ActivatedRoute)
  private flightServices = inject(Flight);
  private cd = inject(ChangeDetectorRef);
  private router = inject(Router);
  flights: FlightArr[] = [];
  ngOnInit(): void {
    this.route.queryParams.subscribe( p =>{
      const from = p['from'];
      const to = p['to'];
      const date = p['date'];
      
      console.log(from, to, date);
      this.flightServices.searchFlights(from, to, date).subscribe(
        {
          next: (flightsData: any) => {
             this.flights = Array.isArray(flightsData) ? flightsData : (flightsData?.data ?? []);
             console.log(this.flights);
             this.cd.detectChanges();
          },
          error: (Error) => {
           console.log(Error)
       
          }
        }

        
      )
    })
  }
  onBookClick(flighId:number){
    this.router.navigate(['/seats'], {queryParams: {flightId: flighId}})
    
  }
  
}
export interface FlightArr {
  flightId: number;
  flightNumber: string;
  flightName: string;
  status: string;

  departureTime: string; 
  arrivalTime: string;
  duration: string;

  airlineId: number;
  airlineName: string;
  airlineIataCode: string;

  sourceAirportId: number;
  sourceAirportName: string;
  sourceCity: string;
  sourceIataCode: string;

  destinationAirportId: number;
  destinationAirportName: string;
  destinationAirportCity: string;
  destinationIataCode: string;

  totalSeats: number;
  availableSeats: number;

  economyPrice?: number;
  businessPrice?: number;
  firstClassPrice?: number;
}