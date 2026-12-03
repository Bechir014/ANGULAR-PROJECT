import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Conference } from '../../models/conference';
import { ConferencesService } from '../../services/conferences.service';

@Component({
  selector: 'app-conference-detail',
  imports: [RouterLink],
  templateUrl: './conference-detail.html',
  styleUrl: './conference-detail.css',
})
export class ConferenceDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly conferencesService = inject(ConferencesService);

  private readonly routeId = toSignal(
    this.route.paramMap.pipe(
      map((params) => {
        const id = Number(params.get('id'));
        return Number.isInteger(id) && id > 0 ? id : null;
      }),
    ),
    { initialValue: null },
  );

  readonly conference = computed<Conference | undefined>(() => {
    const id = this.routeId();
    return id === null ? undefined : this.conferencesService.getById(id);
  });

  availablePlaces(conference: Conference): number {
    return this.conferencesService.availablePlaces(conference);
  }
}
