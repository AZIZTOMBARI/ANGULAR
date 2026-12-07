import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ConferenceCreate } from './conference-create';
import { routes } from '../../app.routes';
import { ConferenceService } from '../../Services/conference.service';

describe('ConferenceCreate', () => {
  let component: ConferenceCreate;
  let fixture: ComponentFixture<ConferenceCreate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConferenceCreate],
      providers: [provideRouter(routes)],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceCreate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('does not create a conference when the form is invalid', () => {
    const conferenceService = TestBed.inject(ConferenceService);
    component.submit();

    expect(component.conferenceForm.touched).toBe(true);
    expect(conferenceService.conferences()).toHaveLength(3);
  });

  it('validates duplicate titles, past dates, and non-integer capacity', () => {
    component.conferenceForm.setValue({
      title: 'Angular et le développement moderne',
      description: 'Une description suffisamment longue.',
      category: 'Angular',
      place: 'Salle de conférence',
      date: '2020-01-01T10:00',
      maxParticipants: 2.5,
    });

    expect(component.conferenceForm.controls.title.hasError('duplicateTitle')).toBe(true);
    expect(component.conferenceForm.controls.date.hasError('futureDate')).toBe(true);
    expect(component.conferenceForm.controls.maxParticipants.hasError('integer')).toBe(true);
  });

  it('adds a valid conference and navigates back to the list', async () => {
    const futureDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const localDate = new Date(
      futureDate.getTime() - futureDate.getTimezoneOffset() * 60_000,
    )
      .toISOString()
      .slice(0, 16);

    component.conferenceForm.setValue({
      title: 'Reactive Forms avancés',
      description: 'Construire des formulaires Angular bien validés.',
      category: 'Angular',
      place: 'Amphithéâtre D',
      date: localDate,
      maxParticipants: 45,
    });
    component.submit();
    await fixture.whenStable();

    const conferences = TestBed.inject(ConferenceService).conferences();
    expect(conferences).toHaveLength(4);
    expect(conferences[3]).toMatchObject({
      id: 4,
      category: 'Angular',
      maxParticipants: 45,
      nbParticipants: 0,
    });
    expect(TestBed.inject(Router).url).toBe('/conferences');
  });
});
