import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Trip } from '../models/trip';
import { TripDataService } from '../trip-data/trip-data.service';
import { TripCardComponent } from '../trip-card/trip-card.component';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [FormsModule, CommonModule, TripCardComponent],
  templateUrl: './trip-listing.component.html'
})
export class TripListingComponent implements OnInit {
  trips = signal<Trip[]>([]);
  message = signal('');
  showForm = signal(false);
  editing = false;
  originalCode = '';

  fields = [
    'code','name','length','start',
    'resort','perPerson','image','description'
  ] as const;

  trip: Trip = this.empty();

  constructor(private service: TripDataService) {}

  empty(): Trip {
    return {
      code:'', name:'', length:'', start:'',
      resort:'', perPerson:'', image:'', description:''
    };
  }

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getTrips().subscribe({
      next: data => this.trips.set(data),
      error: () => this.message.set('Unable to load trips')
    });
  }

  add() {
    this.trip = {
      code: 'ZION001',
      name: 'Zion National Park',
      length: '5 days',
      start: '2027-01-01',
      resort: 'Zion Adventure Resort',
      perPerson: '1200',
      image: this.trips()[0]?.image || 'reef1.jpg',
      description: 'Explore Zion National Park.'
    };
    this.editing = false;
    this.message.set('');
    this.showForm.set(true);
  }

  edit(trip: Trip) {
    this.trip = {...trip, start: String(trip.start).slice(0,10)};
    this.originalCode = trip.code;
    this.editing = true;
    this.message.set('');
    this.showForm.set(true);
  }

  save() {
    const request = this.editing
      ? this.service.updateTrip(this.originalCode,this.trip)
      : this.service.addTrip(this.trip);

    request.subscribe({
      next: () => {
        this.message.set(this.editing
          ? 'Trip updated successfully!'
          : 'Trip added successfully!');
        this.showForm.set(false);
        this.load();
      },
      error: err => this.message.set(
        err.error?.error || 'Unable to save trip'
      )
    });
  }

  remove(code: string) {
    if (!confirm('Delete trip?')) return;
    this.service.deleteTrip(code).subscribe({
      next: () => {
        this.message.set('Trip deleted successfully');
        this.load();
      },
      error: () => this.message.set('Unable to delete trip')
    });
  }
}
