import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OrganizerList } from '../../components/organizer-list/organizer-list';
import { Conference } from '../../models/conference';
import { ConferencesService } from '../../services/conferences.service';

@Component({
  selector: 'app-home',
  imports: [OrganizerList, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly conferencesService = inject(ConferencesService);
  readonly conferences = this.conferencesService.conferences;

  availablePlaces(conference: Conference): number {
    return this.conferencesService.availablePlaces(conference);
  }

  participate(conference: Conference): void {
    this.conferencesService.participate(conference.id);
  }
}
