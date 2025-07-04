import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PFEProject } from '../pfe.component';

export interface Feedback {
  id: number;
  author: string;
  authorRole: 'supervisor' | 'reviewer' | 'coordinator';
  content: string;
  rating: number;
  date: Date;
  status: 'pending' | 'resolved' | 'in_progress';
  category: 'technical' | 'content' | 'presentation' | 'general';
  attachments?: string[];
}

@Component({
  selector: 'app-pfe-feedback',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './pfe-feedback.component.html',
  styleUrl: './pfe-feedback.component.scss'
})
export class PfeFeedbackComponent implements OnInit {
  project: PFEProject | null = null;
  projectId: number | null = null;
  feedbacks: Feedback[] = [];
  showAddForm = false;
  newFeedback = {
    content: '',
    category: 'general' as Feedback['category'],
    rating: 5
  };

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
        this.loadProjectDetails(this.projectId);
      });
    }

    this.loadFeedbacks();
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

  loadFeedbacks() {
    // Mock feedback data
    this.feedbacks = [
      {
        id: 1,
        author: 'Dr. Ahmed Ben Salem',
        authorRole: 'supervisor',
        content: 'Excellent travail sur l\'architecture du projet. Les choix technologiques sont pertinents et bien justifiés. Continuez dans cette direction.',
        rating: 5,
        date: new Date('2024-02-15'),
        status: 'resolved',
        category: 'technical'
      },
      {
        id: 2,
        author: 'Pr. Mohamed Amine',
        authorRole: 'reviewer',
        content: 'Le rapport intermédiaire présente bien les objectifs et la méthodologie. Cependant, il faudrait approfondir l\'analyse des risques.',
        rating: 4,
        date: new Date('2024-03-01'),
        status: 'in_progress',
        category: 'content'
      },
      {
        id: 3,
        author: 'Mme. Fatima Zohra',
        authorRole: 'coordinator',
        content: 'La présentation était claire et bien structurée. Quelques améliorations possibles sur la gestion du temps et la communication des résultats.',
        rating: 4,
        date: new Date('2024-03-20'),
        status: 'pending',
        category: 'presentation'
      },
      {
        id: 4,
        author: 'Dr. Ahmed Ben Salem',
        authorRole: 'supervisor',
        content: 'Bon progrès sur l\'implémentation. N\'oubliez pas de documenter le code et de préparer les tests unitaires.',
        rating: 4,
        date: new Date('2024-04-05'),
        status: 'resolved',
        category: 'technical'
      },
      {
        id: 5,
        author: 'Pr. Leila Ben Miled',
        authorRole: 'reviewer',
        content: 'Le projet répond bien aux exigences initiales. La qualité du code et la documentation sont satisfaisantes.',
        rating: 5,
        date: new Date('2024-04-15'),
        status: 'resolved',
        category: 'general'
      }
    ];
  }

  goBack() {
    this.router.navigate(['/mes-projets']);
  }

  toggleAddForm() {
    this.showAddForm = !this.showAddForm;
  }

  addFeedback() {
    if (this.newFeedback.content.trim()) {
      const feedback: Feedback = {
        id: this.feedbacks.length + 1,
        author: 'Vous',
        authorRole: 'supervisor',
        content: this.newFeedback.content,
        rating: this.newFeedback.rating,
        date: new Date(),
        status: 'pending',
        category: this.newFeedback.category
      };

      this.feedbacks.unshift(feedback);
      
      // Reset form
      this.newFeedback = {
        content: '',
        category: 'general',
        rating: 5
      };
      this.showAddForm = false;

      // Update project feedback count
      if (this.project) {
        this.project.feedbacks = this.feedbacks.length;
      }
    }
  }

  updateFeedbackStatus(feedback: Feedback, status: Feedback['status']) {
    feedback.status = status;
  }

  deleteFeedback(feedback: Feedback) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce feedback ?')) {
      this.feedbacks = this.feedbacks.filter(f => f.id !== feedback.id);
      
      // Update project feedback count
      if (this.project) {
        this.project.feedbacks = this.feedbacks.length;
      }
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'resolved': return '#28a745';
      case 'in_progress': return '#ffc107';
      case 'pending': return '#6c757d';
      default: return '#6c757d';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'resolved': return 'Résolu';
      case 'in_progress': return 'En cours';
      case 'pending': return 'En attente';
      default: return 'Inconnu';
    }
  }

  getCategoryText(category: string): string {
    switch (category) {
      case 'technical': return 'Technique';
      case 'content': return 'Contenu';
      case 'presentation': return 'Présentation';
      case 'general': return 'Général';
      default: return 'Autre';
    }
  }

  getCategoryColor(category: string): string {
    switch (category) {
      case 'technical': return '#007bff';
      case 'content': return '#28a745';
      case 'presentation': return '#ffc107';
      case 'general': return '#6c757d';
      default: return '#6c757d';
    }
  }

  getAuthorRoleText(role: string): string {
    switch (role) {
      case 'supervisor': return 'Superviseur';
      case 'reviewer': return 'Rapporteur';
      case 'coordinator': return 'Coordinateur';
      default: return 'Autre';
    }
  }

  getAverageRating(): number {
    if (this.feedbacks.length === 0) return 0;
    const total = this.feedbacks.reduce((sum, feedback) => sum + feedback.rating, 0);
    return Math.round(total / this.feedbacks.length * 10) / 10;
  }

  getRatingStars(rating: number): string[] {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(i <= rating ? 'fas fa-star' : 'far fa-star');
    }
    return stars;
  }

  getResolvedCount(): number {
    return this.feedbacks.filter(f => f.status === 'resolved').length;
  }

  getPendingCount(): number {
    return this.feedbacks.filter(f => f.status === 'pending').length;
  }

  // Add this getter for unique categories
  get uniqueCategories(): string[] {
    return this.feedbacks
      .map(f => f.category)
      .filter((cat, i, arr) => arr.indexOf(cat) === i);
  }
} 