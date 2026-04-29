import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment';
import { Observable } from 'rxjs';

export interface UserProfile {
  userId: number;
  userName: string;
  userEmail: string;
  role: string;
  createdAt: string;
  totalBookings: number;
}

@Injectable({
  providedIn: 'root',
})
export class User {
  constructor(private http: HttpClient) {}

  getProfile(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/user/profile`);
  }
}
