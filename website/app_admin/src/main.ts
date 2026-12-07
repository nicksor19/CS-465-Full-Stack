import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { TripListingComponent } from './app/trip-listing/trip-listing.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TripListingComponent],
  template: '<app-trip-listing></app-trip-listing>'
})
class App {}

bootstrapApplication(App, {
  providers: [provideHttpClient()]
}).catch(console.error);
