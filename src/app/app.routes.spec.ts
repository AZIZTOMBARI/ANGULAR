import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ConferenceList } from './Components/conference-list/conference-list';
import { InscriptionConference } from './Components/inscription-conference/inscription-conference';
import { NotFound } from './Components/not-found/not-found';
import { routes } from './app.routes';
import { BookingService } from './Services/booking.service';

describe('application routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it('redirects the root URL to the conference list', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/', ConferenceList);

    expect(component).toBeInstanceOf(ConferenceList);
  });

  it('binds a conference ID to the registration signal input', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/inscription/2', InscriptionConference);

    expect(component.id()).toBe('2');
    expect(harness.routeNativeElement?.querySelector('#attendee-name')).toBeTruthy();
    expect(harness.routeNativeElement?.querySelector('#attendee-email')).toBeTruthy();
  });

  it('renders the registration route inside the conference list', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/inscription/2', ConferenceList);

    expect(harness.routeNativeElement?.textContent).toContain('Identifiant : 2');
  });

  it('rejects invalid form values without reserving a place', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/inscription/1', InscriptionConference);
    component.registrationForm.setValue({ name: '   ', email: 'not-an-email' });
    component.confirmRegistration();

    expect(component.registrationForm.touched).toBe(true);
    expect(TestBed.inject(BookingService).bookingCount()).toBe(0);
    expect(TestBed.inject(Router).url).toBe('/inscription/1');
  });

  it('stores attendee details and returns to the conference list after confirmation', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/inscription/1', InscriptionConference);
    component.registrationForm.setValue({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
    });
    component.confirmRegistration();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/conferences');
    expect(TestBed.inject(BookingService).bookings()).toEqual([
      { conferenceId: 1, name: 'Ada Lovelace', email: 'ada@example.com' },
    ]);
  });

  it('shows a not-found page for an unknown URL', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/unknown-page', NotFound);

    expect(component).toBeInstanceOf(NotFound);
  });
});
