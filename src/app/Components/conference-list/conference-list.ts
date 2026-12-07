import { DatePipe, UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Conference } from '../../Models/conference';
import { ConferenceService } from '../../Services/conference.service';

@Component({
  selector: 'app-conference-list',
  imports: [DatePipe, FormsModule, RouterLink, RouterOutlet, UpperCasePipe],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceList {
  private readonly conferenceService = inject(ConferenceService);

  readonly searchTerm = signal('');
  readonly filteredConferences = computed(() =>
    this.conferenceService.filterConferences(this.searchTerm()),
  );

  getRemainingPlaces(conference: Conference): number {
    return Math.max(conference.maxParticipants - conference.nbParticipants, 0);
  }
}
