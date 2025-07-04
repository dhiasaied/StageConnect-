import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ApiService, PfeProject as BackendPfeProject } from '../../services/api.service';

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
  startDate?: Date;
  endDate?: Date;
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
export class PfeComponent implements OnInit {
  title = 'Mes Projets PFE / Stage';
  projects: PFEProject[] = [];

  constructor(private router: Router, private apiService: ApiService) {}

  ngOnInit(): void {
    this.apiService.getPfeProjects().subscribe({
      next: (response) => {
        if (response && response.data) {
          this.projects = response.data.map((p: BackendPfeProject) => ({
            id: p.id,
            title: p.title,
            supervisor: p.supervisor || '',
            status: this.mapStatus(p.status),
            progress: this.calculateProgress(p.status),
            startDate: p.start_date ? new Date(p.start_date) : undefined,
            endDate: p.end_date ? new Date(p.end_date) : undefined,
            documents: 0, // Replace with real value if available
            feedbacks: 0  // Replace with real value if available
          }));
        }
      },
      error: (err) => {
        console.error('Erreur lors du chargement des projets PFE:', err);
      }
    });
  }

  // Sample project statuses
  projectStatuses: ProjectStatus[] = [
    { id: 1, name: 'En cours', color: '#2563eb' },
    { id: 2, name: 'Validé', color: '#10b981' },
    { id: 3, name: 'En attente', color: '#f59e0b' },
    { id: 4, name: 'Terminé', color: '#1e40af' }
  ];

  mapStatus(status: string): ProjectStatus {
    switch (status) {
      case 'in_progress': return this.projectStatuses[0];
      case 'completed': return this.projectStatuses[3];
      case 'defended': return this.projectStatuses[1];
      case 'planning': return this.projectStatuses[2];
      default: return this.projectStatuses[2];
    }
  }

  calculateProgress(status: string): number {
    switch (status) {
      case 'planning': return 10;
      case 'in_progress': return 50;
      case 'completed': return 90;
      case 'defended': return 100;
      default: return 0;
    }
  }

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
