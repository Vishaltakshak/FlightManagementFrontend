import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { NavbarAfterLogin } from '../../components/navbar-after-login/navbar-after-login';
import { Flight } from '../../services/flight';
import { AsyncPipe, CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DatePickerModule } from 'primeng/datepicker';
import { FooterComponent } from '../../components/footer/footer';
export interface Airport {
  airportId: string;
  airportName: string;
  city: string;
  iataCode: string;

}

@Component({
  selector: 'app-homeafterlogin',
  imports: [NavbarAfterLogin, CommonModule, ReactiveFormsModule, DatePickerModule, FooterComponent],
  templateUrl: './homeafterlogin.html',
  styleUrl: './homeafterlogin.css',
})
export class Homeafterlogin implements OnInit {
  private flightService = inject(Flight);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private toastr = inject(ToastrService);
  private cd = inject(ChangeDetectorRef);

  airports: Airport[] = [];
  isLoading = false;
  minDate: Date = new Date();

  searchForm: FormGroup = this.fb.group({
    departingAirport: ['', Validators.required],
    arrivalAirport: ['', Validators.required],
    departureDate: ['', Validators.required],
  });

  ngOnInit(): void {
    this.flightService.getAirports().subscribe({
      next: (data: any) => {
        console.log(data);
        this.airports = Array.isArray(data) ? data : (data?.data ?? []);
        this.cd.detectChanges();
      },
      error: (Error) => {
        console.log(Error)
       
      }
    });
  }

  

  onSearch(): void {
    
    if (this.searchForm.invalid) {
      this.searchForm.markAllAsTouched();
      this.toastr.warning('Please fill in all fields before searching.', 'Missing Info');
      return;
    }

    const { departingAirport, arrivalAirport, departureDate } = this.searchForm.value;

    if (departingAirport === arrivalAirport) {
      this.toastr.error('Departure and arrival airports cannot be the same.', 'Invalid Selection');
      return;
    }
    this.isLoading = true;
    const dateStr = departureDate instanceof Date
      ? `${departureDate.getFullYear()}-${String(departureDate.getMonth() + 1).padStart(2, '0')}-${String(departureDate.getDate()).padStart(2, '0')}`
      : departureDate;

    this.router.navigate(['/flights'], {
      queryParams: { from: departingAirport, to: arrivalAirport, date: dateStr }
    });
  }
}
