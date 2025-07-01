import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';

export interface ProjectStatus {
  id: number;
  name: string;
  color: string;
}

export interface PFEProject {
  id: number;
  title: string;
  supervisor: string;
  status: ProjectStatus;
  progress: number;
  startDate: Date;
  endDate: Date;
  documents: number;
  feedbacks: number;
}

@Component({
  selector: 'app-pfe',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pfe.component.html',
  styleUrl: './pfe.component.scss'
})
export class PfeComponent {
  title = 'Mes Projets PFE / Stage';

  constructor(private router: Router) {}

  // Sample project statuses
  projectStatuses: ProjectStatus[] = [
    { id: 1, name: 'En cours', color: '#2563eb' },
    { id: 2, name: 'Validé', color: '#10b981' },
    { id: 3, name: 'En attente', color: '#f59e0b' },
    { id: 4, name: 'Terminé', color: '#1e40af' }
  ];

  // Sample projects (in real app, this would come from a service)
  projects: PFEProject[] = [
    {
      id: 1,
      title: 'Développement d\'une Application Full Stack pour la Gestion de Projet',
      supervisor: 'Dr. Ahmed Ben Salem',
      status: this.projectStatuses[0],
      progress: 50,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-06-30'),
      documents: 5,
      feedbacks: 3
    },
    {
      id: 2,
      title: 'Système d\'Intelligence Artificielle',
      supervisor: 'Pr. Mohamed Amine',
      status: this.projectStatuses[1],
      progress: 100,
      startDate: new Date('2023-09-01'),
      endDate: new Date('2024-02-15'),
      documents: 8,
      feedbacks: 4
    },
    {
      id: 3,
      title: 'Plateforme de E-commerce Full Stack',
      supervisor: 'Mme. Fatima Zohra',
      status: this.projectStatuses[2],
      progress: 45,
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-07-15'),
      documents: 3,
      feedbacks: 2
    },
    {
      id: 4,
      title: 'Système de Gestion de Réservations en Ligne',
      supervisor: 'Dr. Ali Ben Khelifa',
      status: this.projectStatuses[0],
      progress: 60,
      startDate: new Date('2024-03-01'),
      endDate: new Date('2024-08-31'),
      documents: 4,
      feedbacks: 1
    },
    {
      id: 5,
      title: 'Application de Suivi de Santé et Bien-être',
      supervisor: 'Pr. Leila Ben Miled',
      status: this.projectStatuses[3],
      progress: 90,
      startDate: new Date('2024-01-10'),
      endDate: new Date('2024-06-15'),
      documents: 7,
      feedbacks: 3
    },
    {
      id: 6,
      title: 'Plateforme d\'Éducation en Ligne',
      supervisor: 'M. Sami Ben Salem',
      status: this.projectStatuses[0],
      progress: 55,
      startDate: new Date('2024-02-15'),
      endDate: new Date('2024-07-30'),
      documents: 6,
      feedbacks: 2
    }
  ];

  // Methods for project management
  createNewProject() {
    // Navigate to project creation form
    // In real app, this would be handled by router
    console.log('Creating new project...');
  }

  viewProjectDetails(project: PFEProject) {
    // Navigate to project details with project ID
    this.router.navigate(['/pfe/details', project.id], {
      state: { project: project }
    });
  }

  viewDocuments(project: PFEProject) {
    // Navigate to documents section with project ID
    this.router.navigate(['/pfe/documents', project.id], {
      state: { project: project }
    });
  }

  viewFeedback(project: PFEProject) {
    // Navigate to feedback section with project ID
    this.router.navigate(['/pfe/feedback', project.id], {
      state: { project: project }
    });
  }
}
