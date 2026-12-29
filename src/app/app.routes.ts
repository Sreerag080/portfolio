import { Routes } from '@angular/router';
import { Projects } from './projects/projects';
import { About } from './about/about';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: '', redirectTo: 'projects', pathMatch: 'full' },
  { path: 'projects', component: Projects },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
];