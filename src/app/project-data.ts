import { Service } from '@angular/core';

export interface Project {
  title: string;
  tech: string[];
  description: string;
}

@Service()
export class ProjectData {
    getProjects(): Project[] {
  return [
{ title: 'Portfolio', tech: ['Angular', 'CSS' , 'HTML'],
  description: 'Designed and developed a responsive personal portfolio website to showcase my profile, technical skills, projects, and contact information. Built as a hands-on project to strengthen my web development skills, gain practical experience in frontend development, and create a professional online presence. Focused on clean UI, user-friendly navigation, and responsive design.' },

  
{ title: 'Employee Management System', tech: ['Java', 'Spring Boot'],
  description: 'Developed a web-based Employee Management System using Java, Spring Boot, Spring Data JPA, Hibernate, and MySQL to manage employee records efficiently. Implemented CRUD operations to add, view, update, and delete employee details, following a structured backend architecture. This project helped strengthen my understanding of REST APIs, database integration, ORM concepts, and backend application development.' },


{ title: 'Banking Management System', tech: ['Core Java'],
  description: 'Developed a console-based Banking Management System using Core Java and Object-Oriented Programming principles. Implemented essential banking operations such as account creation, deposits, withdrawals, balance enquiries, and transaction management. Used Java Collections and file handling for data storage and management, following a modular and structured approach to improve code reusability and maintainability' },
  ];
}
}
