import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentProfilesComponent } from './student-profiles.component';

@NgModule({
  declarations: [StudentProfilesComponent],
  imports: [CommonModule],
  exports: [StudentProfilesComponent]
})
export class StudentProfilesModule {} 