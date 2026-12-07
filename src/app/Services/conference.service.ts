import { Injectable, signal } from '@angular/core';
import { Conference } from '../Models/conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private readonly conferenceState = signal<Conference[]>([
    {
      id: 1,
      title: 'Angular et le développement moderne',
      description: 'Découvrez les nouveautés d Angular 21.',
      category: 'Angular',
      date: new Date(2026, 9, 15, 9, 30),
      place: 'Amphithéâtre A',
      maxParticipants: 50,
      nbParticipants: 35,
    },
    {
      id: 2,
      title: 'Les bonnes pratiques TypeScript',
      description: 'Améliorez la qualité et la maintenabilité de vos applications.',
      category: 'TypeScript',
      date: new Date(2026, 10, 4, 14, 0),
      place: 'Salle B12',
      maxParticipants: 30,
      nbParticipants: 24,
    },
    {
      id: 3,
      title: 'Architecture des applications web',
      description: 'Une conférence dédiée aux architectures robustes et évolutives.',
      category: 'Architecture',
      date: new Date(2026, 11, 2, 10, 0),
      place: 'Salle C03',
      maxParticipants: 20,
      nbParticipants: 20,
    },
  ]);

  readonly conferences = this.conferenceState.asReadonly();

  hasTitle(title: string): boolean {
    const normalizedTitle = title.trim().toLowerCase();
    return this.conferences().some(
      (conference) => conference.title.trim().toLowerCase() === normalizedTitle,
    );
  }

  addConference(
    details: Omit<Conference, 'id' | 'nbParticipants'>,
  ): Conference | null {
    const title = details.title.trim();
    const description = details.description.trim();
    const category = details.category.trim();
    const place = details.place.trim();

    if (
      !title ||
      !description ||
      !category ||
      !place ||
      this.hasTitle(title) ||
      !(details.date instanceof Date) ||
      !Number.isFinite(details.date.getTime()) ||
      details.date.getTime() <= Date.now() ||
      !Number.isInteger(details.maxParticipants) ||
      details.maxParticipants < 1
    ) {
      return null;
    }

    const conference: Conference = {
      ...details,
      id: Math.max(0, ...this.conferences().map((item) => item.id)) + 1,
      title,
      description,
      category,
      place,
      nbParticipants: 0,
    };

    this.conferenceState.update((conferences) => [...conferences, conference]);
    return conference;
  }

  filterConferences(searchTerm: string): Conference[] {
    const term = searchTerm.trim().toLowerCase();
    return this.conferences().filter((conference) =>
      conference.title.toLowerCase().includes(term),
    );
  }

  addParticipant(conferenceId: number): boolean {
    const conference = this.conferences().find((item) => item.id === conferenceId);
    if (!conference || conference.nbParticipants >= conference.maxParticipants) {
      return false;
    }

    this.conferenceState.update((conferences) =>
      conferences.map((item) =>
        item.id === conferenceId
          ? { ...item, nbParticipants: item.nbParticipants + 1 }
          : item,
      ),
    );
    return true;
  }
}
