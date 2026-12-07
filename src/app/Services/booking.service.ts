import { computed, inject, Injectable, signal } from '@angular/core';
import { ConferenceService } from './conference.service';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingConferenceIdsState = signal<number[]>([]);

  readonly bookingConferenceIds = this.bookingConferenceIdsState.asReadonly();
  readonly bookingCount = computed(() => this.bookingConferenceIds().length);

  reserve(conferenceId: number): boolean {
    if (!this.conferenceService.addParticipant(conferenceId)) {
      return false;
    }

    this.bookingConferenceIdsState.update((ids) => [...ids, conferenceId]);
    return true;
  }
}
