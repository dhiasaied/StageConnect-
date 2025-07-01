import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface Stage {
  id: number;
  title: string;
  company: string;
  location: string;
  country: string;
  domain: string;
  duration: number;
  latitude: number;
  longitude: number;
  description: string;
  applyUrl: string;
  applied?: boolean;
  appliedDate?: Date;
}

interface Filter {
  country: string;
  domain: string;
  duration: number;
}

@Component({
  selector: 'app-stages',
  templateUrl: './stages.component.html',
  styleUrls: ['./stages.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule]
})
export class StagesComponent implements OnInit {
  title = 'Stages Internationaux';
  description = 'Gestion des stages internationaux';
  
  stages: Stage[] = [];
  filteredStages: Stage[] = [];
  filter: Filter = {
    country: '',
    domain: '',
    duration: 0
  };
  loading = true;
  error: string | null = null;
  showSuccessMessage = false;
  successMessage = '';

  constructor(private http: HttpClient) {}

  clearFilters() {
    this.filter = {
      country: '',
      domain: '',
      duration: 0
    };
    this.applyFilters();
  }

  ngOnInit() {
    this.loadStages();
  }

  loadStages() {
    this.loading = true;
    this.error = null;
    
    // Simulating API call with mock data
    setTimeout(() => {
      try {
        this.stages = [
          {
            id: 1,
            title: 'Stage en Marketing Digital',
            company: 'Tech Corp',
            location: 'Paris',
            country: 'France',
            domain: 'Marketing',
            duration: 6,
            latitude: 48.8566,
            longitude: 2.3522,
            description: 'Stage de 6 mois en marketing digital',
            applyUrl: '#',
            applied: false
          },
          {
            id: 2,
            title: 'Stage en Développement',
            company: 'Dev Solutions',
            location: 'Londres',
            country: 'Royaume-Uni',
            domain: 'Développement',
            duration: 3,
            latitude: 51.5074,
            longitude: -0.1278,
            description: 'Stage de 3 mois en développement web',
            applyUrl: '#',
            applied: false
          }
        ];
        this.filteredStages = [...this.stages];
        this.loading = false;
      } catch (err) {
        this.error = 'Erreur lors du chargement des stages';
        this.loading = false;
      }
    }, 1000); // Simulating network delay
  }

  applyForStage(stage: Stage) {
    // Simulate application process
    stage.applied = true;
    stage.appliedDate = new Date();
    
    // Show success message
    this.successMessage = `Candidature envoyée pour "${stage.title}" chez ${stage.company}`;
    this.showSuccessMessage = true;
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      this.showSuccessMessage = false;
      this.successMessage = '';
    }, 5000);
    
    // Update filtered stages to reflect the change
    this.applyFilters();
  }

  applyFilters() {
    this.filteredStages = this.stages.filter(stage => {
      const matchesCountry = !this.filter.country || stage.country.toLowerCase().includes(this.filter.country.toLowerCase());
      const matchesDomain = !this.filter.domain || stage.domain.toLowerCase().includes(this.filter.domain.toLowerCase());
      const matchesDuration = !this.filter.duration || stage.duration === this.filter.duration;
      return matchesCountry && matchesDomain && matchesDuration;
    });
  }
}
