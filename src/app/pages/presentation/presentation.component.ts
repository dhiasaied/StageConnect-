import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService, Presentation } from '../../services/api.service';

export interface PresentationType {
  id: number;
  name: string;
}

export interface PresentationTemplate {
  id: number;
  name: string;
  type: PresentationType;
  coverImage: string;
  description: string;
  downloadUrl: string;
  previewUrl: string;
  slides: number;
  fileSize: string;
  lastUpdated: string;
}

@Component({
  selector: 'app-presentation',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './presentation.component.html',
  styleUrls: ['./presentation.component.scss']
})
export class PresentationComponent implements OnInit {
  title = 'Présentations';
  description = 'Modèles PowerPoint professionnelles';

  // Modal state
  showPreviewModal = false;
  selectedTemplate: PresentationTemplate | null = null;

  // Types de présentations (dynamique)
  presentationTypes: PresentationType[] = [];

  // Modèles de présentation
  templates: PresentationTemplate[] = [];
  // Ajout d'un indicateur de chargement
  isLoading = false;
  // Filtre actuel (utiliser l'id pour le select)
  selectedTypeId: number | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.isLoading = true;
    this.apiService.getPresentations().subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response && response.data) {
          // Get unique categories from API response
          const uniqueCategories = Array.from(new Set(response.data.map((p: any) => p.category).filter(Boolean)));
          this.presentationTypes = uniqueCategories.map((cat, idx) => ({ id: idx + 1, name: cat }));

          this.templates = response.data.map((p: any) => ({
            id: p.id,
            name: p.title,
            // Use the dynamic type from the generated list
            type: this.presentationTypes.find(t => t.name === p.category) || { id: 0, name: 'Non spécifié' },
            coverImage: p.thumbnail_url, // Utiliser le chemin complet fourni par l'API
            description: p.description || 'Présentation générée',
            downloadUrl: p.file_url,
            previewUrl: p.thumbnail_url, // Utiliser la miniature comme preview
            slides: 20, // Always set to 20 slides
            fileSize: '1 KO', // Always set to 1 KO
            lastUpdated: p.created_at || ''
          }));
        }
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Erreur lors du chargement des présentations:', err);
      }
    });
  }

  // Méthode pour filtrer les templates
  getFilteredTemplates(): PresentationTemplate[] {
    if (!this.selectedTypeId) {
      return this.templates;
    }
    return this.templates.filter(template => template.type.id === this.selectedTypeId);
  }

  // Méthode pour prévisualiser
  previewTemplate(template: PresentationTemplate) {
    this.selectedTemplate = template;
    this.showPreviewModal = true;
  }

  // Méthode pour fermer le modal
  closePreviewModal() {
    this.showPreviewModal = false;
    this.selectedTemplate = null;
  }

  // Méthode pour télécharger
  downloadTemplate(template: PresentationTemplate) {
    // Déduire l'extension réelle du fichier à partir de l'URL
    const url = template.downloadUrl;
    const extension = url.split('.').pop()?.split('?')[0] || 'pptx';
    const fileName = `${template.name}.${extension}`;

    // Créer un lien temporaire pour le téléchargement
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Afficher un message de confirmation
    this.showDownloadMessage(template.name);
  }

  // Méthode pour afficher un message de téléchargement
  private showDownloadMessage(templateName: string) {
    // Créer un élément de notification temporaire
    const notification = document.createElement('div');
    notification.className = 'download-notification';
    notification.innerHTML = `
      <div class="notification-content">
        <i class="fas fa-check-circle"></i>
        <span>Téléchargement de "${templateName}" en cours...</span>
      </div>
    `;
    
    // Ajouter les styles
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #28a745;
      color: white;
      padding: 15px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 10000;
      animation: slideIn 0.3s ease-out;
    `;

    // Ajouter l'animation CSS
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Supprimer la notification après 3 secondes
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
        if (document.head.contains(style)) {
          document.head.removeChild(style);
        }
      }, 300);
    }, 3000);
  }

  // Méthode pour empêcher la propagation des événements
  stopPropagation(event: Event) {
    event.stopPropagation();
  }

  // Méthode pour vérifier si le template est valide
  isTemplateValid(template: PresentationTemplate | null): template is PresentationTemplate {
    return template !== null && template.type !== undefined;
  }

  // Méthode pour obtenir le nom du type de manière sécurisée
  getTemplateTypeName(template: PresentationTemplate | null): string {
    return template?.type?.name || 'Non spécifié';
  }
}

// Add more properties and methods as needed
