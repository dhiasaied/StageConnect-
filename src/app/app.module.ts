import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { CommonModule } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GuideVisasModule } from './pages/guide-visas/guide-visas.module';
import { StudentProfilesModule } from './pages/student-profiles/student-profiles.module';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { ConnexionComponent } from './pages/connexion/connexion.component';
import { InscriptionComponent } from './pages/inscription/inscription.component';
import { ForgetPasswordComponent } from './pages/forget-password/forget-password.component';
import { HomeComponent } from './pages/home/home.component';
import { PfeComponent } from './pages/pfe/pfe.component';
import { PfeDetailsComponent } from './pages/pfe/pfe-details/pfe-details.component';
import { PfeDocumentsComponent } from './pages/pfe/pfe-documents/pfe-documents.component';
import { PfeFeedbackComponent } from './pages/pfe/pfe-feedback/pfe-feedback.component';
import { PresentationComponent } from './pages/presentation/presentation.component';
import { StagesComponent } from './pages/stages/stages.component';
import { NotificationsComponent } from './pages/notifications/notifications.component';
import { ParametresComponent } from './pages/parametres/parametres.component';

@NgModule({
  declarations: [
    AppComponent,
    ConnexionComponent,
    InscriptionComponent,
    ForgetPasswordComponent,
    NotificationsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CommonModule,
    GuideVisasModule,
    StudentProfilesModule,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    PfeComponent,
    PfeDetailsComponent,
    PfeDocumentsComponent,
    PfeFeedbackComponent,
    PresentationComponent,
    StagesComponent,
    ParametresComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [provideClientHydration()],
  bootstrap: [AppComponent]
})
export class AppModule { }
