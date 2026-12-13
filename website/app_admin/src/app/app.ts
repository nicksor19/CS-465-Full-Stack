import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from './auth/auth.service';
import { TripListingComponent } from './trip-listing/trip-listing.component';

@Component({
  selector: 'app-root',
  imports: [FormsModule, TripListingComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  email = '';
  password = '';
  message = signal('');

  constructor(public auth: AuthService) {}

  login() {
    this.message.set('');
    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.password = '';
        this.message.set('');
      },
      error: () => this.message.set('Invalid email or password')
    });
  }

  logout() {
    this.auth.logout();
    this.password = '';
  }
}
