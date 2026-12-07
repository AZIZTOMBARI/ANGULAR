import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ConferenceService } from '../../Services/conference.service';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceDetails {
  readonly id = input.required<string>();
  private readonly conferenceService = inject(ConferenceService);
  readonly conference = computed(() => {
    const conferenceId = Number(this.id());
    return this.conferenceService.conferences().find((item) => item.id === conferenceId) ?? null;
  });
}
