import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Visa } from './visa.model';

@Injectable({
  providedIn: 'root'
})
export class VisaService {
  private mockVisas: Visa[] = [
    {
      id: '1',
      country: 'France',
      flag: '🇫🇷',
      continent: 'Europe',
      summary: 'Schengen visa for France',
      requirements: {
        passport: 'Valid passport',
        visaType: 'Schengen',
        duration: '90 days',
        entry: 'Multiple entries',
        documents: [
          'Valid passport',
          'Travel insurance',
          'Proof of accommodation',
          'Financial means proof'
        ],
        additionalInfo: 'Visa application can be submitted up to 3 months before travel date'
      }
    },
    {
      id: '2',
      country: 'United States',
      flag: '🇺🇸',
      continent: 'Amériques',
      summary: 'B1/B2 visa for USA',
      requirements: {
        passport: 'Valid passport',
        visaType: 'B1/B2',
        duration: '6 months',
        entry: 'Single entry',
        documents: [
          'Valid passport',
          'DS-160 form',
          'Interview at embassy',
          'Financial means proof'
        ],
        additionalInfo: 'Interview required at US embassy/consulate'
      }
    },
    {
      id: '3',
      country: 'Canada',
      continent: 'Amériques',
      flag: '🇨🇦',
      summary: 'TRV visa for Canada',
      requirements: {
        passport: 'Valid passport',
        visaType: 'TRV',
        duration: '6 months',
        entry: 'Multiple entries',
        documents: [
          'Valid passport',
          'Proof of funds',
          'Study or work permit',
          'Letter of invitation'
        ],
        additionalInfo: 'Electronic Travel Authorization (eTA) required for visa-exempt countries'
      }
    },
    {
      id: '4',
      country: 'España',
      continent: 'Europe',
      flag: '🇪🇸',
      summary: 'Schengen visa for Spain',
      requirements: {
        passport: 'Valid passport',
        visaType: 'Schengen',
        duration: '90 days',
        entry: 'Multiple entries',
        documents: [
          'Valid passport',
          'Travel insurance',
          'Proof of accommodation',
          'Financial means proof'
        ],
        additionalInfo: 'Spain is part of the Schengen Area'
      }
    },
    {
      id: '5',
      country: 'Tunisie',
      continent: 'Afrique',
      flag: '🇹🇳',
      summary: 'Tourist visa for Tunisia',
      requirements: {
        passport: 'Valid passport',
        visaType: 'Tourist',
        duration: '90 days',
        entry: 'Single entry',
        documents: [
          'Valid passport',
          'Round-trip ticket',
          'Proof of accommodation',
          'Financial means proof'
        ],
        additionalInfo: 'Visa on arrival available for some countries'
      }
    },
    {
      id: '6',
      country: 'Brésil',
      continent: 'Amériques',
      flag: '🇧🇷',
      summary: 'Tourist visa for Brazil',
      requirements: {
        passport: 'Valid passport',
        visaType: 'Tourist',
        duration: '90 days',
        entry: 'Multiple entries',
        documents: [
          'Valid passport',
          'Round-trip ticket',
          'Proof of accommodation',
          'Financial means proof'
        ],
        additionalInfo: 'Visa application required for most countries'
      }
    }
  ];

  constructor() { }

  getCountries(): Observable<Visa[]> {
    return of(this.mockVisas);
  }

  searchCountries(query: string): Observable<Visa[]> {
    return of(this.mockVisas.filter(visa => 
      visa.country.toLowerCase().includes(query.toLowerCase())
    ));
  }

  getCountryDetails(countryId: string): Observable<Visa> {
    const visa = this.mockVisas.find(visa => visa.id === countryId);
    if (!visa) {
      throw new Error(`Visa with ID ${countryId} not found`);
    }
    return of(visa);
  }
}
