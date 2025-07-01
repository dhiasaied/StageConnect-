import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { PFEProject, ProjectStatus } from '../pfe.component';

@Component({
  selector: 'app-pfe-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pfe-details.component.html',
  styleUrl: './pfe-details.component.scss'
})
export class PfeDetailsComponent implements OnInit {
  project: PFEProject | null = null;
  projectId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    // Get project from router state or fetch by ID
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state) {
      this.project = navigation.extras.state['project'];
    }

    // If no project in state, get from route params
    if (!this.project) {
      this.route.params.subscribe(params => {
        this.projectId = +params['id'];
        // In a real app, you would fetch the project by ID from a service
        this.loadProjectDetails(this.projectId);
      });
    }
  }

  loadProjectDetails(projectId: number) {
    // Mock data - in real app, this would come from a service
    const mockProject: PFEProject = {
      id: projectId,
      title: 'Développement d\'une Application Full Stack pour la Gestion de Projet',
      supervisor: 'Dr. Ahmed Ben Salem',
      status: { id: 1, name: 'En cours', color: '#2563eb' },
      progress: 50,
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-06-30'),
      documents: 5,
      feedbacks: 3
    };
    this.project = mockProject;
  }

  goBack() {
    this.router.navigate(['/mes-projets']);
  }

  editProject() {
    // Navigate to edit form
    console.log('Edit project:', this.project?.id);
  }

  deleteProject() {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      // Delete project logic
      console.log('Delete project:', this.project?.id);
      this.goBack();
    }
  }
} 