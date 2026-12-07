import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Conference } from './Models/conference';
import { BookingService } from './Services/booking.service';
import { ConferenceService } from './Services/conference.service';

@Component({
  selector: 'app-conference-list',
  imports: [FormsModule, DatePipe, UpperCasePipe],
  templateUrl: './conference-list.component.html',
  styleUrl: './conference-list.component.css',
})
export class ConferenceListComponent {
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);
  readonly searchTerm = signal('');
  readonly filteredConferences = computed(() =>
    this.conferenceService.filterConferences(this.searchTerm()),
  );

  remainingPlaces(conference: Conference): number {
    return Math.max(conference.maxParticipants - conference.nbParticipants, 0);
  }

  register(conference: Conference): void {
    this.bookingService.reserve(conference.id);
  }
}
