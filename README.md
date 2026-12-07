# Conferencia

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.29.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Architecture des conférences

`ConferenceService` centralise le catalogue, le filtrage par titre et la mise à jour réactive des participants. `BookingService` gère les inscriptions et expose leur nombre sous forme de signal calculé. Les deux services utilisent `providedIn: 'root'` : la liste et la barre de navigation partagent ainsi les mêmes instances, sans instanciation manuelle ni état dupliqué. Les composants conservent uniquement l'affichage et les interactions utilisateur.

## Navigation

Le shell conserve l'entête, la barre de navigation et le pied de page, tandis que le `RouterOutlet` principal affiche la page sélectionnée. `/` redirige vers `/conferences`; les routes paramétrées `/conferences/:id` et `/inscription/:id` affichent les détails et le formulaire d'inscription d'une conférence. L'inscription est aussi disponible dans le `RouterOutlet` enfant de la liste via `/conferences/inscription/:id`. `withComponentInputBinding()` transmet les paramètres aux inputs Signals. Les formulaires Reactive Forms valident l'inscription (nom et e-mail) et la création de conférence (titre unique, catégorie, lieu, date future et capacité entière positive). Une réservation valide enregistre le participant et redirige vers `/conferences`; une conférence nouvellement créée est ajoutée au catalogue partagé et apparaît dans la liste. Les URL inconnues affichent une page 404.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
"# WorkshopAngular_DAS" 
