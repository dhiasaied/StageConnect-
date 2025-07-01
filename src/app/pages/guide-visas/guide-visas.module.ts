import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GuideVisasComponent } from './guide-visas.component';

@NgModule({
  declarations: [
    GuideVisasComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    GuideVisasComponent
  ]
})
export class GuideVisasModule { }
