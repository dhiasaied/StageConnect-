import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  styleUrl: './inscription.component.scss',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class InscriptionComponent {
  name = '';
  email = '';
  password = '';
  error: string | null = null;
  loading = false;

  constructor(private apiService: ApiService, private router: Router) {}

  onSubmit() {
    this.error = null;
    this.loading = true;
    const [first_name, ...lastArr] = this.name.trim().split(' ');
    const last_name = lastArr.join(' ');
    this.apiService.register({ email: this.email, password: this.password, first_name, last_name }).subscribe({
      next: (res) => {
        if (res && res.data && res.data.token) {
          this.apiService.setToken(res.data.token);
          this.router.navigate(['/']);
        } else {
          this.error = 'Erreur lors de l’inscription';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = err || 'Erreur lors de l’inscription';
        this.loading = false;
      }
    });
  }
}
