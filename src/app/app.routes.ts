import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'conferences',
  },
  {
    path: 'conferences',
    loadComponent: () =>
      import('./Components/conference-list/conference-list').then(
        (component) => component.ConferenceList,
      ),
    children: [
        {
          path: 'nouvelle',
          loadComponent: () =>
            import('./Components/conference-create/conference-create').then(
              (component) => component.ConferenceCreate,
            ),
        },
      {
        path: 'inscription/:id',
        loadComponent: () =>
          import('./Components/inscription-conference/inscription-conference').then(
            (component) => component.InscriptionConference,
          ),
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./Components/conference-details/conference-details').then(
            (component) => component.ConferenceDetails,
          ),
      },
    ],
  },
  {
    path: 'inscription/:id',
    loadComponent: () =>
      import('./Components/inscription-conference/inscription-conference').then(
        (component) => component.InscriptionConference,
      ),
  },
  {
    path: 'confirmation/:id',
    loadComponent: () =>
      import('./Components/booking-confirmation/booking-confirmation').then(
        (component) => component.BookingConfirmation,
      ),
  },
  {
    path: 'profil',
    loadComponent: () =>
      import('./Components/profil/profil').then((component) => component.Profil),
  },
  {
    path: 'amis',
    loadComponent: () =>
      import('./Components/friends/friends').then((component) => component.Friends),
  },
  {
    path: 'notifications',
    loadComponent: () =>
      import('./Components/notifications/notifications').then(
        (component) => component.Notifications,
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./Components/not-found/not-found').then(
        (component) => component.NotFound,
      ),
  },
];
