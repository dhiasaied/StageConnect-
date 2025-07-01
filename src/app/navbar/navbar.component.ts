import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isExpanded = false;

  constructor(private router: Router) {}

  toggleMenu(): void {
    this.isExpanded = !this.isExpanded;
  }

  goToSettings(): void {
    this.router.navigate(['/parametres']);
    this.isExpanded = false;
  }

  logout(): void {
    // TODO: Ajouter la logique de déconnexion (vider le token, rediriger, etc.)
    this.isExpanded = false;
    alert('Déconnexion !');
  }
}
