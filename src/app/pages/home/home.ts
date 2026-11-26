import { Component, signal } from '@angular/core';

interface Conference {
  id: number;
  picture: string;
  category: string;
  title: string;
  date: string;
  adress: string;
  available_Places: number;
}

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly conferences = signal<Conference[]>([
    {
      id: 1,
      picture: 'images/conference-ai.svg',
      category: 'Intelligence artificielle',
      title: 'L’IA au service des idées humaines',
      date: '12 décembre 2026 · 09:00',
      adress: 'The Dot, Lac 2 — Tunis',
      available_Places: 42,
    },
    {
      id: 2,
      picture: 'images/conference-web.svg',
      category: 'Développement web',
      title: 'Construire le web de demain',
      date: '19 décembre 2026 · 10:30',
      adress: 'Technopole El Ghazala — Ariana',
      available_Places: 18,
    },
    {
      id: 3,
      picture: 'images/conference-cloud.svg',
      category: 'Cloud & sécurité',
      title: 'Le cloud, sans compromis',
      date: '09 janvier 2027 · 14:00',
      adress: 'Novation City — Sousse',
      available_Places: 7,
    },
    {
      id: 4,
      picture: 'images/conference-startup.svg',
      category: 'Entrepreneuriat',
      title: 'De l’idée à l’impact',
      date: '23 janvier 2027 · 09:30',
      adress: 'Technopark — Sfax',
      available_Places: 0,
    },
  ]);
}

