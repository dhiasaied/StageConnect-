import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  image: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  userName = 'Étudiant'; // This should be dynamic based on user data
  activeProjects = 0;
  applications = 0;
  visas = 0;
  
  newsArticles: NewsArticle[] = [
    {
      id: 1,
      title: 'Guide pour réussir votre PFE',
      excerpt: 'Découvrez nos conseils pour structurer et présenter votre projet de fin d\'études.',
      image: 'assets/images/news1.jpg'
    },
    {
      id: 2,
      title: 'Les meilleures destinations de stage',
      excerpt: 'Explorez les pays les plus attractifs pour vos stages internationaux.',
      image: 'assets/images/news2.jpg'
    },
    {
      id: 3,
      title: 'Guide des visas étudiants',
      excerpt: 'Tout ce que vous devez savoir sur les procédures de visa pour vos études à l\'étranger.',
      image: 'assets/images/news3.jpg'
    }
  ];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    // Fetch PFE projects count
    this.apiService.getPfeProjects().subscribe({
      next: (res) => {
        this.activeProjects = res.data ? res.data.length : 0;
      },
      error: () => {
        this.activeProjects = 0;
      }
    });
    // Fetch Presentations count
    this.apiService.getPresentations().subscribe({
      next: (res) => {
        this.applications = res.data ? res.data.length : 0;
      },
      error: () => {
        this.applications = 0;
      }
    });
    // Fetch Visas count
    this.apiService.getVisaGuides().subscribe({
      next: (res) => {
        this.visas = res.data ? res.data.length : 0;
      },
      error: () => {
        this.visas = 0;
      }
    });
  }

  readMore(articleId: number): void {
    // Navigate to article details
    console.log('Reading article:', articleId);
  }
}
