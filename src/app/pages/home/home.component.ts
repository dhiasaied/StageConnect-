import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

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
export class HomeComponent {
  userName = 'Étudiant'; // This should be dynamic based on user data
  activeProjects = 300;
  applications = 500;
  visas = 2000;
  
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

  readMore(articleId: number): void {
    // Navigate to article details
    console.log('Reading article:', articleId);
  }
}
