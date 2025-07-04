import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { isPlatformBrowser } from '@angular/common';

interface UserSettings {
  // Profile Settings
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  studentId: string;
  university: string;
  fieldOfStudy: string;
  graduationYear: number;
  
  // Notification Settings
  emailNotifications: boolean;
  pushNotifications: boolean;
  applicationUpdates: boolean;
  newInternships: boolean;
  deadlineReminders: boolean;
  
  // Privacy Settings
  profileVisibility: 'public' | 'private' | 'contacts';
  showContactInfo: boolean;
  allowMessages: boolean;
  
  // Application Preferences
  preferredCountries: string[];
  preferredDomains: string[];
  minDuration: number;
  maxDuration: number;
  remoteWork: boolean;
  paidInternships: boolean;
  
  // Language & Region
  language: string;
  timezone: string;
  dateFormat: string;
  
  // Security Settings
  twoFactorAuth: boolean;
  sessionTimeout: number;
  loginNotifications: boolean;
}

@Component({
  selector: 'app-parametres',
  templateUrl: './parametres.component.html',
  styleUrls: ['./parametres.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ParametresComponent implements OnInit {
  settings: UserSettings;
  activeTab = 'profile';
  showSuccessMessage = false;
  successMessage = '';
  isSaving = false;

  // Available options
  countries = [
    'France', 'Royaume-Uni', 'Allemagne', 'Espagne', 'Italie', 
    'Pays-Bas', 'Belgique', 'Suisse', 'Canada', 'États-Unis',
    'Australie', 'Japon', 'Singapour', 'Émirats arabes unis'
  ];

  domains = [
    'Développement Web', 'Développement Mobile', 'Data Science', 
    'Marketing Digital', 'Finance', 'Ressources Humaines',
    'Design', 'Communication', 'Logistique', 'Vente',
    'Recherche', 'Enseignement', 'Santé', 'Environnement'
  ];

  languages = [
    { code: 'fr', name: 'Français' },
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'de', name: 'Deutsch' }
  ];

  timezones = [
    'Europe/Paris', 'Europe/London', 'Europe/Berlin',
    'America/New_York', 'America/Toronto', 'Asia/Tokyo'
  ];

  dateFormats = [
    'DD/MM/YYYY',
    'MM/DD/YYYY', 
    'YYYY-MM-DD'
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.settings = this.getDefaultSettings();
  }

  ngOnInit() {
    this.loadSettings();
  }

  getDefaultSettings(): UserSettings {
    return {
      // Profile Settings
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      studentId: '',
      university: '',
      fieldOfStudy: '',
      graduationYear: new Date().getFullYear() + 1,
      
      // Notification Settings
      emailNotifications: true,
      pushNotifications: true,
      applicationUpdates: true,
      newInternships: true,
      deadlineReminders: true,
      
      // Privacy Settings
      profileVisibility: 'public',
      showContactInfo: true,
      allowMessages: true,
      
      // Application Preferences
      preferredCountries: ['France', 'Royaume-Uni'],
      preferredDomains: ['Développement Web', 'Marketing Digital'],
      minDuration: 3,
      maxDuration: 6,
      remoteWork: false,
      paidInternships: true,
      
      // Language & Region
      language: 'fr',
      timezone: 'Europe/Paris',
      dateFormat: 'DD/MM/YYYY',
      
      // Security Settings
      twoFactorAuth: false,
      sessionTimeout: 30,
      loginNotifications: true
    };
  }

  loadSettings() {
    // Load settings from localStorage or API
    let savedSettings: string | null = null;
    if (isPlatformBrowser(this.platformId)) {
      savedSettings = localStorage.getItem('userSettings');
    }
    if (savedSettings) {
      this.settings = { ...this.getDefaultSettings(), ...JSON.parse(savedSettings) };
    }
  }

  saveSettings() {
    this.isSaving = true;
    
    // Simulate API call
    setTimeout(() => {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('userSettings', JSON.stringify(this.settings));
      }
      this.isSaving = false;
      this.showSuccessMessage = true;
      this.successMessage = 'Paramètres sauvegardés avec succès !';
      
      setTimeout(() => {
        this.showSuccessMessage = false;
        this.successMessage = '';
      }, 3000);
    }, 1000);
  }

  resetSettings() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser tous les paramètres ?')) {
      this.settings = this.getDefaultSettings();
      if (isPlatformBrowser(this.platformId)) {
        localStorage.removeItem('userSettings');
      }
      this.showSuccessMessage = true;
      this.successMessage = 'Paramètres réinitialisés !';
      
      setTimeout(() => {
        this.showSuccessMessage = false;
        this.successMessage = '';
      }, 3000);
    }
  }

  addPreferredCountry(event: Event) {
    const select = event.target as HTMLSelectElement;
    const country = select.value;
    if (country && !this.settings.preferredCountries.includes(country)) {
      this.settings.preferredCountries.push(country);
    }
    select.value = '';
  }

  removePreferredCountry(country: string) {
    this.settings.preferredCountries = this.settings.preferredCountries.filter(c => c !== country);
  }

  addPreferredDomain(event: Event) {
    const select = event.target as HTMLSelectElement;
    const domain = select.value;
    if (domain && !this.settings.preferredDomains.includes(domain)) {
      this.settings.preferredDomains.push(domain);
    }
    select.value = '';
  }

  removePreferredDomain(domain: string) {
    this.settings.preferredDomains = this.settings.preferredDomains.filter(d => d !== domain);
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  exportSettings() {
    const dataStr = JSON.stringify(this.settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'parametres-stage-connect.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  importSettings(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        try {
          const importedSettings = JSON.parse(e.target.result);
          this.settings = { ...this.getDefaultSettings(), ...importedSettings };
          this.showSuccessMessage = true;
          this.successMessage = 'Paramètres importés avec succès !';
          
          setTimeout(() => {
            this.showSuccessMessage = false;
            this.successMessage = '';
          }, 3000);
        } catch (error) {
          alert('Erreur lors de l\'importation du fichier');
        }
      };
      reader.readAsText(file);
    }
  }
}
