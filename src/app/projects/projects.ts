import { Component } from '@angular/core';
import { inject,signal } from '@angular/core';
import { ProjectData } from '../project-data';

@Component({
  imports: [],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  private readonly data = inject(ProjectData);
protected readonly projects = this.data.getProjects();

protected readonly openTitle = signal('');

protected toggle(title: string) {
  this.openTitle.set(this.openTitle() === title ? '' : title);
}
}
