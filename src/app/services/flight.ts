import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class Flight {
  private http = inject(HttpClient);

  getAirports() {
    return this.http.get(`${environment.apiUrl}/airport`);
  }

  getAirport(id: string) {
    return this.http.get(`${environment.apiUrl}/airport/${id}`);
  }

  searchFlights(from: string, to: string, date: string) {
    const params = new HttpParams()
      .set('SourceCity', from)
      .set('DestinationCity', to)
      .set('date', date);
    return this.http.get(`${environment.apiUrl}/flight/search`, { params });
  }


}
