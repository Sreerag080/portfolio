import { Routes } from '@angular/router';
import { Projects } from './projects/projects';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Skills } from './skills/skills';

export const routes: Routes = [
  { path: '', redirectTo: 'about', pathMatch: 'full' },
  { path: 'about', component: About },
  { path: 'projects', component: Projects },
  { path: 'contact', component: Contact },
  { path: 'skills', component: Skills },
];