import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { JobList } from './features/jobs/job-list/job-list';

export const routes: Routes = [
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
  { path: 'auth/login', component: Login },
  { path: 'jobs', component: JobList },
  { path: '**', redirectTo: 'auth/login' }
];
