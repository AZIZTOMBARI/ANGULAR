import { computed, inject, Injectable, signal } from '@angular/core';
import { ConferenceService } from './conference.service';

export interface Booking {
  conferenceId: number;
  name: string;
  email: string;
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingsState = signal<Booking[]>([]);

  readonly bookings = this.bookingsState.asReadonly();
  readonly bookingConferenceIds = computed(() =>
    this.bookings().map((booking) => booking.conferenceId),
  );
  readonly bookingCount = computed(() => this.bookings().length);

  reserve(conferenceId: number, attendee: Pick<Booking, 'name' | 'email'>): boolean {
    const name = attendee.name.trim();
    const email = attendee.email.trim();
    if (!name || !email) {
      return false;
    }

    if (!this.conferenceService.addParticipant(conferenceId)) {
      return false;
    }

    this.bookingsState.update((bookings) => [...bookings, { conferenceId, name, email }]);
    return true;
  }
}
