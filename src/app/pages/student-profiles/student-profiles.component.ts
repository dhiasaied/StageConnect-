import { Component, OnInit } from '@angular/core';
import { ApiService, User, ApiResponse } from '../../services/api.service';

@Component({
  selector: 'app-student-profiles',
  templateUrl: './student-profiles.component.html',
  styleUrls: ['./student-profiles.component.scss']
})
export class StudentProfilesComponent implements OnInit {
  students: User[] = [];
  loading = false;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.fetchStudentProfiles();
  }

  fetchStudentProfiles(): void {
    this.loading = true;
    this.error = null;
    this.apiService.getPfeProjects({ limit: 100 }).subscribe({
      next: (response: ApiResponse<any>) => {
        if (response.success && response.data) {
          // Extraire les étudiants uniques à partir des projets PFE
          const uniqueStudents: { [id: number]: User } = {};
          response.data.forEach((pfe: any) => {
            if (pfe.student_id && !uniqueStudents[pfe.student_id]) {
              uniqueStudents[pfe.student_id] = {
                id: pfe.student_id,
                first_name: pfe.first_name,
                last_name: pfe.last_name,
                email: pfe.email,
                profile_picture: pfe.profile_picture,
                role: 'student',
                is_verified: true,
                created_at: '',
              };
            }
          });
          this.students = Object.values(uniqueStudents);
        } else {
          this.error = response.message || 'Erreur lors du chargement des profils.';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = err;
        this.loading = false;
      }
    });
  }
} 