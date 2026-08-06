import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { EntryComponent } from './pages/entry/entry.component';

export const routes: Routes = [
  { path: '', component: LoginComponent, title: 'CivicDesk | Login' },
  { path: 'entry', component: EntryComponent, title: 'CivicDesk | Citizen service details' },
  { path: '**', redirectTo: '' }
];
