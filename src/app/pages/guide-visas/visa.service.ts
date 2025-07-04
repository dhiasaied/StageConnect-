import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Visa } from './visa.model';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class VisaService {
  private apiUrl = environment.apiUrl || 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  getCountries(): Observable<Visa[]> {
    return this.http.get<any>(`${this.apiUrl}/visas`).pipe(
      map((response) => {
        if (response && response.data) {
          return response.data.map((v: any) => ({
            id: v.id.toString(),
            country: v.country,
            flag: '', // Optionally map if available
            continent: '', // Optionally map if available
            summary: '', // Optionally map if available
            requirements: {
              passport: v.passport_requirement || '',
              visaType: v.visa_type || '',
              duration: v.duration || '',
              entry: v.entry_requirements || '',
              documents: v.documents_required ? v.documents_required.split(',').map((d: string) => d.trim()) : [],
              additionalInfo: v.additional_info || ''
            }
          }));
        }
        return [];
      })
    );
  }
}
