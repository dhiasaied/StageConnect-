import { Component, OnInit } from '@angular/core';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { VisaService } from './visa.service';
import { Visa } from './visa.model';

@Component({
  selector: 'app-guide-visas',
  templateUrl: './guide-visas.component.html',
  styleUrls: ['./guide-visas.component.scss']
})
export class GuideVisasComponent implements OnInit {
  countries: Visa[] = [];
  selectedCountry: Visa | null = null;

  constructor(private visaService: VisaService) { }

  ngOnInit() {
    // Initial load
    this.visaService.getCountries().subscribe(countries => {
      this.countries = countries;
    });
  }

  onSearchChange(query: string) {
    if (query && query.trim()) {
      this.countries = this.countries.filter(visa =>
        visa.country.toLowerCase().includes(query.toLowerCase())
      );
    } else {
      this.visaService.getCountries().subscribe(countries => {
        this.countries = countries;
      });
    }
  }

  viewDetails(country: Visa) {
    this.selectedCountry = country;
  }

  closeDetails() {
    this.selectedCountry = null;
  }
}
