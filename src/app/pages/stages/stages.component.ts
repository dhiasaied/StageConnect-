import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ApiService, Internship } from '../../services/api.service';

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
  is_active: boolean;
  salary_range?: string;
  applied?: boolean;
  appliedDate?: Date;
}

interface Filter {
  location: string;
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
    location: '',
    domain: '',
    duration: 0
  };
  loading = true;
  error: string | null = null;
  showSuccessMessage = false;
  successMessage = '';
  domains: string[] = [];
  durations: number[] = [];
  locations: string[] = [
    'Abou Dabi', 'Abuja', 'Accra', 'Addis-Abeba', 'Amman', 'Amsterdam', 'Andorre-la-Vieille', 'Ankara', 'Antananarivo', 'Asuncion', 'Athènes', 'Bagdad', 'Bakou', 'Bamako', 'Bangui', 'Banjul', 'Bangkok', 'Basse-Terre', 'Basseterre', 'Beijing (Pékin)', 'Belgrade', 'Berlin', 'Berne', 'Brasília', 'Bratislava', 'Brazzaville', 'Bridgetown', 'Bruxelles', 'Bucarest', 'Budapest', 'Buenos Aires', 'Bujumbura', 'Cairo (Le Caire)', 'Canberra', 'Caracas', 'Casablanca', 'Chisinau', 'Colombo', 'Conakry', 'Copenhagen (Copenhague)', 'Dakar', 'Damascus (Damas)', 'Dhaka', 'Doha', 'Dublin', 'Dushanbe', 'Freetown', 'Gaborone', 'Georgetown', 'Guatemala', 'Hanoi', 'Harare', 'Havana', 'Helsinki', 'Honiara', 'Islamabad', 'Jakarta', 'Jerusalem (Jérusalem)', 'Kabul', 'Kampala', 'Kathmandu', 'Khartoum', 'Kiev', 'Kigali', 'Kingstown', 'Kinshasa', 'Kuala Lumpur', 'Kuwait City (Koweït)', 'La Paz', 'Lagos', 'Lahore', 'Lima', 'Lisbon', 'Ljubljana', 'Lomé', 'London (Londres)', 'Luanda', 'Luxembourg', 'Lusaka', 'Madrid', 'Majuro', 'Malabo', 'Male', 'Managua', 'Manila', 'Maputo', 'Maseru', 'Mbabane', 'Mexico City (Mexique)', 'Minsk', 'Mogadishu', 'Monaco', 'Montevideo', 'Moroni', 'Moscow (Moscou)', 'Nairobi', 'Nassau', 
    "N'Djamena", 'New Delhi', 'Niamey', 'Nicosia (Chypre)', 'Nouakchott', 'Oslo', 'Ottawa', 'Ouagadougou', 'Panama City (Panama)', 'Paramaribo', 'Paris', 'Phnom Penh', 'Port-au-Prince', 'Port Louis', 'Port Moresby', 'Porto-Novo', 'Prague', 'Praia', 'Pretoria', 'Quito', 'Rabat', 'Reykjavik', 'Riga', 'Riyadh', 'Rome', 'Roseau', 'San José', 'San Marino', 'Sana\'a', 'Santiago', 'Santo Domingo', 'São Tomé', 'Sarajevo', 'Seoul (Corée du Sud)', 'Singapore (Singapour)', 'Skopje', 'Sofia', 'Stockholm', 'Sucre', 'Suva', 'Taipei', 'Tallinn', 'Tarawa', 'Tashkent', 'Tbilisi', 'Tehran (Téhéran)', 'Thimphu', 'Tijuana', 'Tirana', 'Tokyo', 'Tripoli', 'Tunis', 'Ulaanbaatar', 'Valletta', 'Vatican City (Vatican)', 'Victoria', 'Vienna (Vienne)', 'Vientiane', 'Vilnius', 'Warsaw (Varsovie)', 'Washington D.C.', 'Wellington', 'Windhoek', 'Yaoundé', 'Yaren', 'Yerevan', 'Zagreb', 'Zanzibar City', 'Zaporozhye', 'Zurich'
  ];

  constructor(private apiService: ApiService) {}

  clearFilters() {
    this.filter = {
      location: '',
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
    this.apiService.getInternships().subscribe({
      next: (response) => {
        if (response && response.data) {
          this.stages = response.data.map((i: Internship) => ({
            id: i.id,
            title: i.title,
            company: i.company_name || '',
            location: i.location,
            country: '', // Add mapping if available
            domain: i.industry || '',
            duration: i.duration ? parseInt(i.duration) : 0,
            latitude: 0, // Add mapping if available
            longitude: 0, // Add mapping if available
            description: i.description,
            applyUrl: '#', // Add mapping if available
            is_active: i.is_active,
            salary_range: i.salary_range,
            applied: false
          }));
          this.filteredStages = [...this.stages];
          // Extract unique domains and durations
          this.domains = Array.from(new Set(this.stages.map(s => s.domain).filter(Boolean)));
          this.durations = Array.from(new Set(this.stages.map(s => s.duration).filter(d => !!d))).sort((a, b) => a - b);
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Erreur lors du chargement des stages';
        this.loading = false;
      }
    });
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
      const matchesLocation = !this.filter.location || stage.location.toLowerCase().includes(this.filter.location.toLowerCase());
      const matchesDomain = !this.filter.domain || stage.domain.toLowerCase().includes(this.filter.domain.toLowerCase());
      const matchesDuration = !this.filter.duration || stage.duration === this.filter.duration;
      return matchesLocation && matchesDomain && matchesDuration;
    });
  }
}
