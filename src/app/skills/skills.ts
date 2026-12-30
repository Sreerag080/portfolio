import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.css',
  templateUrl: './skills.html',
})
export class Skills {
  private readonly base =
  'https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/';

protected readonly skills = [
  { name: 'Java', icon: 'java/java' },
  { name: 'Spring Boot', icon: 'spring/spring' },
  { name: 'Angular', icon: 'angular/angular' },
  { name: 'TypeScript', icon: 'typescript/typescript' },
  { name: 'JavaScript', icon: 'javascript/javascript' },
  { name: 'HTML', icon: 'html5/html5' },
  { name: 'CSS', icon: 'css3/css3' },
  { name: 'Git', icon: 'git/git' },
].map(s => ({ name: s.name, image: `${this.base}${s.icon}-original.svg` }));
}
