import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-connexion',
  templateUrl: './connexion.component.html',
  styleUrl: './connexion.component.scss',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ConnexionComponent {
  email = '';
  password = '';
  error: string | null = null;
  loading = false;

  constructor(private apiService: ApiService, private router: Router) {}

  onSubmit() {
    this.error = null;
    this.loading = true;
    this.apiService.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        if (res && res.data && res.data.token) {
          this.apiService.setToken(res.data.token);
          this.router.navigate(['/']);
        } else {
          this.error = 'Identifiants invalides';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = err || 'Erreur de connexion';
        this.loading = false;
      }
    });
  }
}
