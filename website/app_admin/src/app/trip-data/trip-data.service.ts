import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Trip } from '../models/trip';

@Injectable({providedIn: 'root'})
export class TripDataService {
  api = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) {}

  getTrips() {
    return this.http.get<Trip[]>(this.api);
  }

  getTrip(code: string) {
    return this.http.get<Trip>(this.api + '/' + encodeURIComponent(code));
  }

  addTrip(trip: Trip) {
    return this.http.post<Trip>(this.api, trip);
  }

  updateTrip(code: string, trip: Trip) {
    return this.http.put<Trip>(
      this.api + '/' + encodeURIComponent(code), trip
    );
  }

  deleteTrip(code: string) {
    return this.http.delete(this.api + '/' + encodeURIComponent(code));
  }
}
