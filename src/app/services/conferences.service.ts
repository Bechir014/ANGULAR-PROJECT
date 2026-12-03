import { Injectable, signal } from '@angular/core';
import { ORGANIZERS } from '../data/organizers';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferencesService {
  private readonly conferenceState = signal<Conference[]>([
    {
      id: 1,
      picture: 'images/conference-ai.svg',
      category: 'Intelligence artificielle',
      title: 'L’IA au service des idées humaines',
      description: 'Explorer une intelligence artificielle utile, responsable et centrée sur l’humain.',
      date: '12 décembre 2026 · 09:00',
      address: 'The Dot, Lac 2 — Tunis',
      nbr_Max: 50,
      nbr_Participation: 8,
      organizers: [ORGANIZERS[0], ORGANIZERS[1], ORGANIZERS[2]],
    },
    {
      id: 2,
      picture: 'images/conference-web.svg',
      category: 'Développement web',
      title: 'Construire le web de demain',
      description: 'Des pratiques modernes pour créer des applications rapides, accessibles et durables.',
      date: '19 décembre 2026 · 10:30',
      address: 'Technopole El Ghazala — Ariana',
      nbr_Max: 40,
      nbr_Participation: 22,
      organizers: [ORGANIZERS[1], ORGANIZERS[3]],
    },
    {
      id: 3,
      picture: 'images/conference-cloud.svg',
      category: 'Cloud & sécurité',
      title: 'Le cloud, sans compromis',
      description: 'Concevoir une infrastructure performante tout en gardant la sécurité au premier plan.',
      date: '09 janvier 2027 · 14:00',
      address: 'Novation City — Sousse',
      nbr_Max: 30,
      nbr_Participation: 23,
      organizers: [ORGANIZERS[0]],
    },
    {
      id: 4,
      picture: 'images/conference-startup.svg',
      category: 'Entrepreneuriat',
      title: 'De l’idée à l’impact',
      description: 'Transformer une intuition en projet concret grâce aux retours de fondateurs tunisiens.',
      date: '23 janvier 2027 · 09:30',
      address: 'Technopark — Sfax',
      nbr_Max: 35,
      nbr_Participation: 35,
      organizers: [],
    },
  ]);

  readonly conferences = this.conferenceState.asReadonly();

  getById(id: number): Conference | undefined {
    return this.conferenceState().find((conference) => conference.id === id);
  }

  availablePlaces(conference: Conference): number {
    return conference.nbr_Max - conference.nbr_Participation;
  }

  participate(id: number): void {
    this.conferenceState.update((conferences) =>
      conferences.map((conference) =>
        conference.id === id && this.availablePlaces(conference) > 0
          ? { ...conference, nbr_Participation: conference.nbr_Participation + 1 }
          : conference,
      ),
    );
  }
}
