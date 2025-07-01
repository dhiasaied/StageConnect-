import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { PFEProject } from '../pfe.component';

export interface Document {
  id: number;
  name: string;
  type: string;
  size: string;
  uploadDate: Date;
  status: 'pending' | 'approved' | 'rejected';
  description?: string;
}

@Component({
  selector: 'app-pfe-documents',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pfe-documents.component.html',
  styleUrl: './pfe-documents.component.scss'
})
export class PfeDocumentsComponent implements OnInit {
  project: PFEProject | null = null;
  projectId: number | null = null;
  documents: Document[] = [];
  selectedFile: File | null = null;
  showUploadForm = false;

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

    this.loadDocuments();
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

  loadDocuments() {
    // Mock documents data
    this.documents = [
      {
        id: 1,
        name: 'Cahier des charges.pdf',
        type: 'PDF',
        size: '2.5 MB',
        uploadDate: new Date('2024-01-20'),
        status: 'approved',
        description: 'Document détaillant les spécifications du projet'
      },
      {
        id: 2,
        name: 'Architecture système.docx',
        type: 'DOCX',
        size: '1.8 MB',
        uploadDate: new Date('2024-02-05'),
        status: 'approved',
        description: 'Description de l\'architecture technique'
      },
      {
        id: 3,
        name: 'Rapport intermédiaire.pdf',
        type: 'PDF',
        size: '3.2 MB',
        uploadDate: new Date('2024-03-15'),
        status: 'pending',
        description: 'Rapport de progression à mi-parcours'
      },
      {
        id: 4,
        name: 'Code source.zip',
        type: 'ZIP',
        size: '15.7 MB',
        uploadDate: new Date('2024-04-01'),
        status: 'pending',
        description: 'Archive du code source du projet'
      },
      {
        id: 5,
        name: 'Présentation finale.pptx',
        type: 'PPTX',
        size: '8.9 MB',
        uploadDate: new Date('2024-05-10'),
        status: 'rejected',
        description: 'Présentation pour la soutenance finale'
      }
    ];
  }

  goBack() {
    this.router.navigate(['/mes-projets']);
  }

  toggleUploadForm() {
    this.showUploadForm = !this.showUploadForm;
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  uploadDocument() {
    if (this.selectedFile) {
      // Mock upload - in real app, this would upload to server
      const newDocument: Document = {
        id: this.documents.length + 1,
        name: this.selectedFile.name,
        type: this.selectedFile.name.split('.').pop()?.toUpperCase() || 'UNKNOWN',
        size: this.formatFileSize(this.selectedFile.size),
        uploadDate: new Date(),
        status: 'pending',
        description: 'Document uploadé récemment'
      };

      this.documents.unshift(newDocument);
      this.selectedFile = null;
      this.showUploadForm = false;
      
      // Update project document count
      if (this.project) {
        this.project.documents = this.documents.length;
      }
    }
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  downloadDocument(document: Document) {
    // Mock download - in real app, this would trigger file download
    console.log('Downloading document:', document.name);
    alert(`Téléchargement de ${document.name}...`);
  }

  deleteDocument(document: Document) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer ${document.name} ?`)) {
      this.documents = this.documents.filter(doc => doc.id !== document.id);
      
      // Update project document count
      if (this.project) {
        this.project.documents = this.documents.length;
      }
    }
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'approved': return '#28a745';
      case 'rejected': return '#dc3545';
      case 'pending': return '#ffc107';
      default: return '#6c757d';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'approved': return 'Approuvé';
      case 'rejected': return 'Rejeté';
      case 'pending': return 'En attente';
      default: return 'Inconnu';
    }
  }

  getApprovedCount(): number {
    return this.documents.filter(d => d.status === 'approved').length;
  }

  getPendingCount(): number {
    return this.documents.filter(d => d.status === 'pending').length;
  }

  getRejectedCount(): number {
    return this.documents.filter(d => d.status === 'rejected').length;
  }
} 