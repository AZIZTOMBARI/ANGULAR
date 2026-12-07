import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section>
      <h2>Page introuvable</h2>
      <p>L'adresse demandée ne correspond à aucune page de l'application.</p>
      <a routerLink="/conferences">Retour aux conférences</a>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {}
