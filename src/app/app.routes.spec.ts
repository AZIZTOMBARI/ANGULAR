import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ConferenceList } from './Components/conference-list/conference-list';
import { InscriptionConference } from './Components/inscription-conference/inscription-conference';
import { NotFound } from './Components/not-found/not-found';
import { routes } from './app.routes';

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
  });

  it('renders the registration route inside the conference list', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/conferences/inscription/2', ConferenceList);

    expect(harness.routeNativeElement?.textContent).toContain('Identifiant : 2');
  });

  it('navigates to confirmation after a successful reservation', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/inscription/1', InscriptionConference);
    component.confirmRegistration();
    await harness.fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/confirmation/1');
  });

  it('shows a not-found page for an unknown URL', async () => {
    const harness = await RouterTestingHarness.create();
    const component = await harness.navigateByUrl('/unknown-page', NotFound);

    expect(component).toBeInstanceOf(NotFound);
  });
});
