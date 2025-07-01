import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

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
export class PresentationComponent {
  title = 'Présentations';
  description = 'Modèles PowerPoint professionnelles';

  // Modal state
  showPreviewModal = false;
  selectedTemplate: PresentationTemplate | null = null;

  // Types de présentations
  presentationTypes: PresentationType[] = [
    { id: 1, name: 'Business' },
    { id: 2, name: 'Éducation' },
    { id: 3, name: 'Marketing' },
    { id: 4, name: 'Technologie' },
    { id: 5, name: 'Général' }
  ];

  // Modèles de présentation
  templates: PresentationTemplate[] = [
    {
      id: 1,
      name: 'Modern Business',
      type: this.presentationTypes[0],
      coverImage: 'assets/presentations/modern-business.jpg',
      description: 'Modèle moderne pour présentations d\'entreprise avec design professionnel et élégant',
      downloadUrl: 'assets/presentations/modern-business.pptx',
      previewUrl: 'assets/presentations/modern-business.jpg',
      slides: 25,
      fileSize: '2.4 MB',
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      name: 'Education Course',
      type: this.presentationTypes[1],
      coverImage: 'assets/presentations/education.jpg',
      description: 'Modèle pour présentations éducatives avec sections interactives',
      downloadUrl: 'assets/presentations/education.pptx',
      previewUrl: 'assets/presentations/education.jpg',
      slides: 30,
      fileSize: '3.1 MB',
      lastUpdated: '2024-01-10'
    },
    {
      id: 3,
      name: 'Tech Presentation',
      type: this.presentationTypes[3],
      coverImage: 'assets/presentations/tech.jpg',
      description: 'Modèle pour présentations technologiques avec graphiques avancés',
      downloadUrl: 'assets/presentations/tech.pptx',
      previewUrl: 'assets/presentations/tech.jpg',
      slides: 20,
      fileSize: '2.8 MB',
      lastUpdated: '2024-01-12'
    },
    {
      id: 4,
      name: 'Marketing Strategy',
      type: this.presentationTypes[2],
      coverImage: 'assets/presentations/marketing.jpg',
      description: 'Modèle pour présentations marketing avec analyses de données',
      downloadUrl: 'assets/presentations/marketing.pptx',
      previewUrl: 'assets/presentations/marketing.jpg',
      slides: 28,
      fileSize: '2.9 MB',
      lastUpdated: '2024-01-08'
    },
    {
      id: 5,
      name: 'General Purpose',
      type: this.presentationTypes[4],
      coverImage: 'assets/presentations/general.jpg',
      description: 'Modèle polyvalent adapté à tous types de présentations',
      downloadUrl: 'assets/presentations/general.pptx',
      previewUrl: 'assets/presentations/general.jpg',
      slides: 22,
      fileSize: '2.2 MB',
      lastUpdated: '2024-01-05'
    }
  ];

  // Filtre actuel
  selectedType: PresentationType | null = null;

  // Méthode pour filtrer les templates
  getFilteredTemplates(): PresentationTemplate[] {
    if (!this.selectedType) {
      return this.templates;
    }
    return this.templates.filter(template => template.type.id === this.selectedType!.id);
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
    // Créer un lien temporaire pour le téléchargement
    const link = document.createElement('a');
    link.href = template.downloadUrl;
    link.download = `${template.name}.pptx`;
    
    // Ajouter le lien au DOM, cliquer dessus, puis le supprimer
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
