import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { isPlatformBrowser } from '@angular/common';

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: any[];
  pagination?: {
    current_page: number;
    total_pages: number;
    total_items: number;
    items_per_page: number;
  };
}

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  date_of_birth?: string;
  nationality?: string;
  profile_picture?: string;
  role: 'student' | 'company' | 'admin';
  is_verified: boolean;
  created_at: string;
  university?: string;
  field_of_study?: string;
  current_year?: number;
  gpa?: number;
  skills?: string;
  languages?: string;
  resume_url?: string;
  linkedin_url?: string;
  github_url?: string;
  company_name?: string;
  industry?: string;
  company_size?: string;
  website?: string;
  description?: string;
  logo_url?: string;
}

export interface Internship {
  id: number;
  company_id: number;
  title: string;
  description: string;
  requirements?: string;
  duration?: string;
  location: string;
  salary_range?: string;
  is_remote: boolean;
  is_active: boolean;
  application_deadline?: string;
  created_at: string;
  updated_at: string;
  company_name?: string;
  industry?: string;
  logo_url?: string;
  company_size?: string;
  company_description?: string;
}

export interface Application {
  id: number;
  internship_id: number;
  student_id: number;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected' | 'interviewed';
  cover_letter: string;
  resume_url?: string;
  applied_at: string;
  reviewed_at?: string;
  notes?: string;
  title?: string;
  location?: string;
  duration?: string;
  company_name?: string;
  logo_url?: string;
}

export interface PfeProject {
  id: number;
  student_id: number;
  title: string;
  description: string;
  supervisor?: string;
  company_partner?: string;
  start_date?: string;
  end_date?: string;
  status: 'planning' | 'in_progress' | 'completed' | 'defended';
  grade?: number;
  report_url?: string;
  presentation_url?: string;
  created_at: string;
  updated_at: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  profile_picture?: string;
}

export interface VisaGuide {
  id: number;
  country: string;
  flag_url?: string;
  continent: string;
  summary: string;
  passport_requirement: string;
  visa_type: string;
  duration: string;
  entry_requirements: string;
  documents_required: string | string[];
  additional_info?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
  date_of_birth?: string;
  nationality?: string;
  role?: 'student' | 'company' | 'admin';
}

export interface InternshipRequest {
  title: string;
  description: string;
  requirements?: string;
  duration?: string;
  location: string;
  salary_range?: string;
  is_remote?: boolean;
  application_deadline?: string;
}

export interface ApplicationRequest {
  cover_letter: string;
  resume_url?: string;
}

export interface PfeProjectRequest {
  title: string;
  description: string;
  supervisor?: string;
  company_partner?: string;
  start_date?: string;
  end_date?: string;
}

export interface Presentation {
  id: number;
  user_id: number;
  title: string;
  file_url: string;
  created_at?: string;
  updated_at?: string;
}

export interface Notification {
  id: number;
  user_id: number;
  type: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = environment.apiUrl || 'http://localhost:3000/api';

  constructor(private http: HttpClient, @Inject(PLATFORM_ID) private platformId: Object) {}

  private getHeaders(): HttpHeaders {
    let token: string | null = null;
    if (isPlatformBrowser(this.platformId)) {
      token = localStorage.getItem('token');
    }
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    });
  }

  private handleError(error: any): Observable<never> {
    console.error('API Error:', error);
    return throwError(() => error.error?.message || 'Une erreur est survenue');
  }

  // Authentification
  login(credentials: LoginRequest): Observable<ApiResponse<{ user: User; token: string }>> {
    return this.http.post<ApiResponse<{ user: User; token: string }>>(
      `${this.baseUrl}/auth/login`,
      credentials
    ).pipe(catchError(this.handleError));
  }

  register(userData: RegisterRequest): Observable<ApiResponse<{ user: User; token: string }>> {
    return this.http.post<ApiResponse<{ user: User; token: string }>>(
      `${this.baseUrl}/auth/register`,
      userData
    ).pipe(catchError(this.handleError));
  }

  getProfile(): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(
      `${this.baseUrl}/auth/profile`,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  updateProfile(profileData: Partial<User>): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(
      `${this.baseUrl}/auth/profile`,
      profileData,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  changePassword(passwords: { currentPassword: string; newPassword: string }): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(
      `${this.baseUrl}/auth/change-password`,
      passwords,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  // Stages
  getInternships(params?: {
    page?: number;
    limit?: number;
    location?: string;
    is_remote?: boolean;
    company_id?: number;
  }): Observable<ApiResponse<Internship[]>> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key as keyof typeof params] !== undefined) {
          httpParams = httpParams.set(key, params[key as keyof typeof params]!.toString());
        }
      });
    }

    return this.http.get<ApiResponse<Internship[]>>(
      `${this.baseUrl}/internships`,
      { params: httpParams }
    ).pipe(catchError(this.handleError));
  }

  getInternship(id: number): Observable<ApiResponse<Internship>> {
    return this.http.get<ApiResponse<Internship>>(
      `${this.baseUrl}/internships/${id}`
    ).pipe(catchError(this.handleError));
  }

  createInternship(internshipData: InternshipRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(
      `${this.baseUrl}/internships`,
      internshipData,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  updateInternship(id: number, internshipData: InternshipRequest & { is_active?: boolean }): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(
      `${this.baseUrl}/internships/${id}`,
      internshipData,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  deleteInternship(id: number): Observable<ApiResponse> {
    return this.http.delete<ApiResponse>(
      `${this.baseUrl}/internships/${id}`,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  applyToInternship(internshipId: number, applicationData: ApplicationRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(
      `${this.baseUrl}/internships/${internshipId}/apply`,
      applicationData,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  getMyApplications(): Observable<ApiResponse<Application[]>> {
    return this.http.get<ApiResponse<Application[]>>(
      `${this.baseUrl}/internships/applications/my`,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  // Projets PFE
  getPfeProjects(params?: {
    page?: number;
    limit?: number;
    status?: string;
    student_id?: number;
  }): Observable<ApiResponse<PfeProject[]>> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key as keyof typeof params] !== undefined) {
          httpParams = httpParams.set(key, params[key as keyof typeof params]!.toString());
        }
      });
    }

    return this.http.get<ApiResponse<PfeProject[]>>(
      `${this.baseUrl}/pfe`,
      { params: httpParams }
    ).pipe(catchError(this.handleError));
  }

  getPfeProject(id: number): Observable<ApiResponse<PfeProject>> {
    return this.http.get<ApiResponse<PfeProject>>(
      `${this.baseUrl}/pfe/${id}`
    ).pipe(catchError(this.handleError));
  }

  createPfeProject(projectData: PfeProjectRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(
      `${this.baseUrl}/pfe`,
      projectData,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  updatePfeProject(id: number, projectData: PfeProjectRequest & {
    status?: string;
    grade?: number;
    report_url?: string;
    presentation_url?: string;
  }): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(
      `${this.baseUrl}/pfe/${id}`,
      projectData,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  deletePfeProject(id: number): Observable<ApiResponse> {
    return this.http.delete<ApiResponse>(
      `${this.baseUrl}/pfe/${id}`,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  getMyPfeProjects(): Observable<ApiResponse<PfeProject[]>> {
    return this.http.get<ApiResponse<PfeProject[]>>(
      `${this.baseUrl}/pfe/my/projects`,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  updatePfeStatus(id: number, statusData: { status: string; grade?: number }): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(
      `${this.baseUrl}/pfe/${id}/status`,
      statusData,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  // Guides de visas
  getVisaGuides(params?: {
    continent?: string;
    country?: string;
  }): Observable<ApiResponse<VisaGuide[]>> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key as keyof typeof params] !== undefined) {
          httpParams = httpParams.set(key, params[key as keyof typeof params]!);
        }
      });
    }

    return this.http.get<ApiResponse<VisaGuide[]>>(
      `${this.baseUrl}/visas`,
      { params: httpParams }
    ).pipe(catchError(this.handleError));
  }

  getVisaGuide(id: number): Observable<ApiResponse<VisaGuide>> {
    return this.http.get<ApiResponse<VisaGuide>>(
      `${this.baseUrl}/visas/${id}`
    ).pipe(catchError(this.handleError));
  }

  searchVisaGuides(params?: {
    q?: string;
    continent?: string;
  }): Observable<ApiResponse<VisaGuide[]>> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key as keyof typeof params] !== undefined) {
          httpParams = httpParams.set(key, params[key as keyof typeof params]!);
        }
      });
    }

    return this.http.get<ApiResponse<VisaGuide[]>>(
      `${this.baseUrl}/visas/search`,
      { params: httpParams }
    ).pipe(catchError(this.handleError));
  }

  getContinents(): Observable<ApiResponse<string[]>> {
    return this.http.get<ApiResponse<string[]>>(
      `${this.baseUrl}/visas/continents`
    ).pipe(catchError(this.handleError));
  }

  // Présentations
  getPresentations(): Observable<ApiResponse<Presentation[]>> {
    return this.http.get<ApiResponse<Presentation[]>>(
      `${this.baseUrl}/presentations`,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  getPresentation(id: number): Observable<ApiResponse<Presentation>> {
    return this.http.get<ApiResponse<Presentation>>(
      `${this.baseUrl}/presentations/${id}`,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  // Méthodes utilitaires
  isAuthenticated(): boolean {
    if (isPlatformBrowser(this.platformId)) {
      return !!localStorage.getItem('token');
    }
    return false;
  }

  getToken(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('token');
    }
    return null;
  }

  setToken(token: string): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('token', token);
    }
  }

  removeToken(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('token');
    }
  }

  logout(): void {
    this.removeToken();
    // Rediriger vers la page de connexion ou rafraîchir la page
    window.location.href = '/login';
  }

  getNotifications(): Observable<ApiResponse<Notification[]>> {
    return this.http.get<ApiResponse<Notification[]>>(
      `${this.baseUrl}/notifications`,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }

  // Contact
  createContact(contactData: { name: string; email: string; phone: string; subject: string; message: string }): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(
      `${this.baseUrl}/contacts`,
      contactData,
      { headers: this.getHeaders() }
    ).pipe(catchError(this.handleError));
  }
} 