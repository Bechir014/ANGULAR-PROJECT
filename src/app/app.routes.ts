import { Routes } from '@angular/router';
import { ConferenceDetail } from './pages/conference-detail/conference-detail';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'conference/:id', component: ConferenceDetail },
  { path: '**', redirectTo: '' },
];
