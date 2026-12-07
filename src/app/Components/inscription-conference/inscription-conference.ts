import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BookingService } from '../../Services/booking.service';
import { ConferenceService } from '../../Services/conference.service';

@Component({
  selector: 'app-inscription-conference',
  imports: [RouterLink],
  template: `
    <section class="registration-card">
      @if (conference(); as conference) {
        <h2>Inscription à la conférence</h2>
        <p><strong>Identifiant :</strong> {{ id() }}</p>
        <h3>{{ conference.title }}</h3>
        @if (canRegister()) {
          <button type="button" (click)="confirmRegistration()">Confirmer l'inscription</button>
        } @else {
          <p role="status">Cette conférence est complète.</p>
        }
        @if (errorMessage()) {
          <p role="alert">{{ errorMessage() }}</p>
        }
      } @else {
        <h2>Conférence introuvable</h2>
        <p>Aucune conférence ne correspond à l'identifiant {{ id() }}.</p>
      }
      <a routerLink="/conferences">Retour aux conférences</a>
    </section>
  `,
  styles: `
    .registration-card {
      margin: 1.5rem auto;
      padding: 1.5rem;
      background: #fff;
      border: 1px solid #e2e8f0;
      border-left: 5px solid #2563eb;
      border-radius: 12px;
    }

    button {
      padding: 0.75rem 1rem;
      border: 0;
      border-radius: 6px;
      background: #2563eb;
      color: #fff;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
    }

    a {
      display: block;
      margin-top: 1rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InscriptionConference {
  readonly id = input.required<string>();
  private readonly conferenceService = inject(ConferenceService);
  private readonly bookingService = inject(BookingService);
  private readonly router = inject(Router);

  readonly conference = computed(() => {
    const conferenceId = Number(this.id());
    return this.conferenceService.conferences().find((item) => item.id === conferenceId) ?? null;
  });
  readonly canRegister = computed(() => {
    const conference = this.conference();
    return conference !== null && conference.nbParticipants < conference.maxParticipants;
  });
  readonly errorMessage = signal<string | null>(null);

  confirmRegistration(): void {
    const conference = this.conference();
    if (!conference) {
      this.errorMessage.set('Cette conférence est introuvable.');
      return;
    }

    if (!this.bookingService.reserve(conference.id)) {
      this.errorMessage.set("L'inscription n'a pas pu être effectuée.");
      return;
    }

    void this.router.navigate(['/confirmation', conference.id]);
  }
}
