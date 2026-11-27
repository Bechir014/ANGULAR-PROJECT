import { Component } from '@angular/core';
import { ORGANIZERS } from '../../data/organizers';
import { Organizer } from '../../models/organizer';

@Component({
  selector: 'app-organizer-list',
  imports: [],
  templateUrl: './organizer-list.html',
  styleUrl: './organizer-list.css'
})
export class OrganizerList {
  readonly organizers: Organizer[] = ORGANIZERS;
}
