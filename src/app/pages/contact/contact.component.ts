import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  constructor(private apiService: ApiService) {}

  onSubmit(event: Event) {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const email = (form.elements.namedItem('email') as HTMLInputElement)?.value.trim();
    const name = (form.elements.namedItem('name') as HTMLInputElement)?.value.trim();
    const phone = (form.elements.namedItem('phone') as HTMLInputElement)?.value.trim();
    const subject = (form.elements.namedItem('subject') as HTMLSelectElement)?.value.trim();
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement)?.value.trim();

    console.log({ email, name, phone, subject, message });

    if (!email || !name || !phone || !subject || !message) {
      Swal.fire({
        icon: 'warning',
        title: 'Remplir tous les champs obligatoires',
        confirmButtonColor: '#1e40af'
      });
      return;
    }

    this.apiService.createContact({ name, email, phone, subject, message }).subscribe({
      next: (res) => {
        Swal.fire({
          icon: 'success',
          title: 'Message envoyé avec succès',
          confirmButtonColor: '#1e40af'
        });
        form.reset();
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur lors de l\'envoi du message',
          text: err || 'Veuillez réessayer plus tard.',
          confirmButtonColor: '#1e40af'
        });
      }
    });
  }
}
