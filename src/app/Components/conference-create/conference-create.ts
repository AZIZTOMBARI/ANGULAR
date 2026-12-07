import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ConferenceService } from '../../Services/conference.service';

const futureDateValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  if (typeof control.value !== 'string' || control.value.length === 0) {
    return null;
  }

  const date = new Date(control.value);
  return Number.isFinite(date.getTime()) && date.getTime() > Date.now()
    ? null
    : { futureDate: true };
};

const integerValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  if (control.value === null || control.value === '') {
    return null;
  }

  return Number.isInteger(control.value) ? null : { integer: true };
};

@Component({
  selector: 'app-conference-create',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="form-card">
      <h2>Ajouter une conférence</h2>
      <p>Les champs marqués d'un astérisque sont obligatoires.</p>

      <form [formGroup]="conferenceForm" (ngSubmit)="submit()" novalidate>
        <label for="conference-title">Titre *</label>
        <input
          id="conference-title"
          type="text"
          formControlName="title"
          maxlength="100"
          required
          [attr.aria-invalid]="conferenceForm.controls.title.invalid && conferenceForm.controls.title.touched"
          [attr.aria-describedby]="conferenceForm.controls.title.invalid && conferenceForm.controls.title.touched ? 'title-error' : null"
        />
        @if (conferenceForm.controls.title.touched && conferenceForm.controls.title.invalid) {
          <p id="title-error" class="field-error" role="alert">
            @if (conferenceForm.controls.title.hasError('required')) {
              Le titre est obligatoire.
            } @else if (conferenceForm.controls.title.hasError('pattern')) {
              Le titre ne peut pas contenir uniquement des espaces.
            } @else if (conferenceForm.controls.title.hasError('minlength')) {
              Le titre doit contenir au moins 3 caractères.
            } @else if (conferenceForm.controls.title.hasError('maxlength')) {
              Le titre ne peut pas dépasser 100 caractères.
            } @else {
              Ce titre est déjà utilisé.
            }
          </p>
        }

        <label for="conference-description">Description *</label>
        <textarea
          id="conference-description"
          formControlName="description"
          rows="4"
          maxlength="1000"
          required
          [attr.aria-invalid]="conferenceForm.controls.description.invalid && conferenceForm.controls.description.touched"
          [attr.aria-describedby]="conferenceForm.controls.description.invalid && conferenceForm.controls.description.touched ? 'description-error' : null"
        ></textarea>
        @if (conferenceForm.controls.description.touched && conferenceForm.controls.description.invalid) {
          <p id="description-error" class="field-error" role="alert">
            @if (conferenceForm.controls.description.hasError('required')) {
              La description est obligatoire.
            } @else if (conferenceForm.controls.description.hasError('pattern')) {
              La description ne peut pas contenir uniquement des espaces.
            } @else if (conferenceForm.controls.description.hasError('minlength')) {
              La description doit contenir au moins 10 caractères.
            } @else {
              La description ne peut pas dépasser 1000 caractères.
            }
          </p>
        }

        <label for="conference-category">Catégorie *</label>
        <select
          id="conference-category"
          formControlName="category"
          required
          [attr.aria-invalid]="conferenceForm.controls.category.invalid && conferenceForm.controls.category.touched"
          [attr.aria-describedby]="conferenceForm.controls.category.invalid && conferenceForm.controls.category.touched ? 'category-error' : null"
        >
          <option value="">Choisir une catégorie</option>
          @for (category of categories; track category) {
            <option [value]="category">{{ category }}</option>
          }
        </select>
        @if (conferenceForm.controls.category.touched && conferenceForm.controls.category.invalid) {
          <p id="category-error" class="field-error" role="alert">
            Choisissez une catégorie.
          </p>
        }

        <label for="conference-place">Lieu *</label>
        <input
          id="conference-place"
          type="text"
          formControlName="place"
          maxlength="120"
          required
          [attr.aria-invalid]="conferenceForm.controls.place.invalid && conferenceForm.controls.place.touched"
          [attr.aria-describedby]="conferenceForm.controls.place.invalid && conferenceForm.controls.place.touched ? 'place-error' : null"
        />
        @if (conferenceForm.controls.place.touched && conferenceForm.controls.place.invalid) {
          <p id="place-error" class="field-error" role="alert">
            @if (conferenceForm.controls.place.hasError('required')) {
              Le lieu est obligatoire.
            } @else if (conferenceForm.controls.place.hasError('pattern')) {
              Le lieu ne peut pas contenir uniquement des espaces.
            } @else {
              Le lieu ne peut pas dépasser 120 caractères.
            }
          </p>
        }

        <label for="conference-date">Date et heure *</label>
        <input
          id="conference-date"
          type="datetime-local"
          formControlName="date"
          required
          [attr.aria-invalid]="conferenceForm.controls.date.invalid && conferenceForm.controls.date.touched"
          [attr.aria-describedby]="conferenceForm.controls.date.invalid && conferenceForm.controls.date.touched ? 'date-error' : null"
        />
        @if (conferenceForm.controls.date.touched && conferenceForm.controls.date.invalid) {
          <p id="date-error" class="field-error" role="alert">
            @if (conferenceForm.controls.date.hasError('required')) {
              La date est obligatoire.
            } @else {
              La date doit être dans le futur.
            }
          </p>
        }

        <label for="conference-capacity">Nombre maximal de participants *</label>
        <input
          id="conference-capacity"
          type="number"
          formControlName="maxParticipants"
          min="1"
          step="1"
          required
          [attr.aria-invalid]="conferenceForm.controls.maxParticipants.invalid && conferenceForm.controls.maxParticipants.touched"
          [attr.aria-describedby]="conferenceForm.controls.maxParticipants.invalid && conferenceForm.controls.maxParticipants.touched ? 'capacity-error' : null"
        />
        @if (conferenceForm.controls.maxParticipants.touched && conferenceForm.controls.maxParticipants.invalid) {
          <p id="capacity-error" class="field-error" role="alert">
            @if (conferenceForm.controls.maxParticipants.hasError('required')) {
              Le nombre maximal de participants est obligatoire.
            } @else if (conferenceForm.controls.maxParticipants.hasError('min')) {
              La capacité doit être au moins égale à 1.
            } @else {
              La capacité doit être un nombre entier.
            }
          </p>
        }

        @if (errorMessage()) {
          <p class="field-error" role="alert">{{ errorMessage() }}</p>
        }

        <div class="form-actions">
          <button type="submit">Créer la conférence</button>
          <a routerLink="/conferences">Annuler</a>
        </div>
      </form>
    </section>
  `,
  styles: `
    .form-card {
      max-width: 46rem;
      margin: 1.5rem auto;
      padding: 1.5rem;
      background: #fff;
      border: 1px solid #e2e8f0;
      border-left: 5px solid #0f766e;
      border-radius: 12px;
    }

    form {
      display: grid;
      gap: 0.5rem;
    }

    input,
    textarea,
    select {
      width: 100%;
      padding: 0.7rem;
      border: 1px solid #94a3b8;
      border-radius: 6px;
      font: inherit;
    }

    input[aria-invalid='true'],
    textarea[aria-invalid='true'],
    select[aria-invalid='true'] {
      border-color: #b91c1c;
    }

    .field-error {
      margin: 0 0 0.5rem;
      color: #b91c1c;
    }

    .form-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1rem;
      margin-top: 0.75rem;
    }

    button {
      padding: 0.75rem 1rem;
      border: 0;
      border-radius: 6px;
      background: #0f766e;
      color: #fff;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceCreate {
  private readonly conferenceService = inject(ConferenceService);
  private readonly router = inject(Router);

  readonly categories = ['Angular', 'TypeScript', 'Architecture', 'Cloud', 'Autre'];
  readonly errorMessage = signal<string | null>(null);

  readonly conferenceForm = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/),
        Validators.minLength(3),
        Validators.maxLength(100),
        (control: AbstractControl) =>
          this.conferenceService.hasTitle(String(control.value))
            ? { duplicateTitle: true }
            : null,
      ],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/),
        Validators.minLength(10),
        Validators.maxLength(1000),
      ],
    }),
    category: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    place: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/\S/),
        Validators.maxLength(120),
      ],
    }),
    date: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, futureDateValidator],
    }),
    maxParticipants: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(1), integerValidator],
    }),
  });

  submit(): void {
    if (this.conferenceForm.invalid) {
      this.conferenceForm.markAllAsTouched();
      return;
    }

    const values = this.conferenceForm.getRawValue();
    if (values.maxParticipants === null) {
      this.errorMessage.set('La capacité doit être un nombre entier positif.');
      return;
    }

    const conference = this.conferenceService.addConference({
      title: values.title,
      description: values.description,
      category: values.category,
      place: values.place,
      date: new Date(values.date),
      maxParticipants: values.maxParticipants,
    });

    if (!conference) {
      this.errorMessage.set(
        'La conférence n’a pas pu être créée. Vérifiez le titre, la date et les autres champs.',
      );
      return;
    }

    void this.router.navigate(['/conferences']);
  }
}
