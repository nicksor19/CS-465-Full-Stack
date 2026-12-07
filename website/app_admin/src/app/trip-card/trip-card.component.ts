import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  template: `
    <div class="card h-100 shadow-sm">
      <img [src]="'http://localhost:3000/images/' + trip.image"
           class="card-img-top"
           style="height:180px;object-fit:cover"
           [alt]="trip.name">
      <div class="card-body">
        <h4>{{trip.name}}</h4>
        <p>{{trip.resort}}</p>
        <p>{{trip.length}}</p>
        <p>Price: {{trip.perPerson}}</p>
        <p [innerHTML]="trip.description"></p>
      </div>
      <div class="card-footer">
        <button class="btn btn-primary me-2"
          (click)="edit.emit(trip)">Edit Trip</button>
        <button class="btn btn-danger"
          (click)="remove.emit(trip.code)">Delete</button>
      </div>
    </div>
  `
})
export class TripCardComponent {
  @Input({required:true}) trip!: Trip;
  @Output() edit = new EventEmitter<Trip>();
  @Output() remove = new EventEmitter<string>();
}
