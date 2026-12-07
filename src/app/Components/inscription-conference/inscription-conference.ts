import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { BookingService } from '../../Services/booking.service';
import { ConferenceService } from '../../Services/conference.service';

@Component({
  selector: 'app-inscription-conference',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="registration-card">
      @if (conference(); as conference) {
        <h2>Inscription à la conférence</h2>
        <p><strong>Identifiant :</strong> {{ id() }}</p>
        <h3>{{ conference.title }}</h3>
        @if (canRegister()) {
          <form [formGroup]="registrationForm" (ngSubmit)="confirmRegistration()" novalidate>
            <label for="attendee-name">Nom et prénom</label>
            <input
              id="attendee-name"
              type="text"
              formControlName="name"
              autocomplete="name"
              required
              [attr.aria-invalid]="registrationForm.controls.name.invalid && registrationForm.controls.name.touched"
              aria-describedby="attendee-name-error"
            />
            @if (registrationForm.controls.name.touched && registrationForm.controls.name.invalid) {
              <p id="attendee-name-error" class="field-error" role="alert">
                @if (registrationForm.controls.name.hasError('required')) {
                  Le nom est obligatoire.
                } @else {
                  Le nom ne peut pas contenir uniquement des espaces.
                }
              </p>
            }

            <label for="attendee-email">Adresse e-mail</label>
            <input
              id="attendee-email"
              type="email"
              formControlName="email"
              autocomplete="email"
              required
              [attr.aria-invalid]="registrationForm.controls.email.invalid && registrationForm.controls.email.touched"
              aria-describedby="attendee-email-error"
            />
            @if (registrationForm.controls.email.touched && registrationForm.controls.email.invalid) {
              <p id="attendee-email-error" class="field-error" role="alert">
                @if (registrationForm.controls.email.hasError('required')) {
                  L'adresse e-mail est obligatoire.
                } @else {
                  Saisissez une adresse e-mail valide.
                }
              </p>
            }

            @if (errorMessage()) {
              <p role="alert">{{ errorMessage() }}</p>
            }

            <button type="submit">Confirmer l'inscription</button>
          </form>
        } @else {
          <p role="status">Cette conférence est complète.</p>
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

    form {
      display: grid;
      gap: 0.5rem;
      max-width: 32rem;
    }

    input {
      padding: 0.7rem;
      border: 1px solid #94a3b8;
      border-radius: 6px;
      font: inherit;
    }

    input[aria-invalid='true'] {
      border-color: #b91c1c;
    }

    .field-error {
      margin: 0 0 0.5rem;
      color: #b91c1c;
    }

    button {
      justify-self: start;
      margin-top: 0.5rem;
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
  readonly registrationForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/\S/)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
  });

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
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }

    const conference = this.conference();
    if (!conference) {
      this.errorMessage.set('Cette conférence est introuvable.');
      return;
    }

    if (!this.bookingService.reserve(conference.id, this.registrationForm.getRawValue())) {
      this.errorMessage.set("L'inscription n'a pas pu être effectuée. Vérifiez les places disponibles.");
      return;
    }

    void this.router.navigate(['/conferences']);
  }
}
