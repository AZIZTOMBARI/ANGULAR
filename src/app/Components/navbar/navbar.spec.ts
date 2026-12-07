import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { BookingService } from '../../Services/booking.service';
import { routes } from '../../app.routes';

import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates the displayed reservation count when a booking is made', () => {
    TestBed.inject(BookingService).reserve(1, {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Réservations : 1');
  });

  it('does not count a booking for a full conference', () => {
    const bookingService = TestBed.inject(BookingService);

    expect(
      bookingService.reserve(3, { name: 'Ada Lovelace', email: 'ada@example.com' }),
    ).toBe(false);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Réservations : 0');
  });
});
