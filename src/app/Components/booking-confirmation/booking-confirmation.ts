import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookingService } from '../../Services/booking.service';
import { ConferenceService } from '../../Services/conference.service';

@Component({
  selector: 'app-booking-confirmation',
  imports: [RouterLink],
  template: `
    <section class="confirmation-card">
      @if (conference(); as conference) {
        @if (isBooked()) {
          <h2>Inscription confirmée</h2>
          <p>Votre réservation pour « {{ conference.title }} » est confirmée.</p>
          <p><strong>Identifiant :</strong> {{ id() }}</p>
        } @else {
          <h2>Aucune réservation active</h2>
          <p>Cette conférence ne figure pas dans vos réservations pour cette session.</p>
        }
      } @else {
        <h2>Conférence introuvable</h2>
        <p>Aucune conférence ne correspond à l'identifiant {{ id() }}.</p>
      }
      <a routerLink="/conferences">Retour aux conférences</a>
    </section>
  `,
  styles: `
    .confirmation-card {
      margin: 1.5rem auto;
      padding: 1.5rem;
      background: #fff;
      border: 1px solid #bbf7d0;
      border-left: 5px solid #15803d;
      border-radius: 12px;
    }

    a {
      display: inline-block;
      margin-top: 1rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookingConfirmation {
  readonly id = input.required<string>();
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);

  readonly conference = computed(() => {
    const conferenceId = Number(this.id());
    return this.conferenceService.conferences().find((item) => item.id === conferenceId) ?? null;
  });
  readonly isBooked = computed(() =>
    this.bookingService.bookingConferenceIds().includes(Number(this.id())),
  );
}
