import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { PfeComponent } from './pages/pfe/pfe.component';
import { PfeDetailsComponent } from './pages/pfe/pfe-details/pfe-details.component';
import { PfeDocumentsComponent } from './pages/pfe/pfe-documents/pfe-documents.component';
import { PfeFeedbackComponent } from './pages/pfe/pfe-feedback/pfe-feedback.component';
import { PresentationComponent } from './pages/presentation/presentation.component';
import { StagesComponent } from './pages/stages/stages.component';
import { GuideVisasComponent } from './pages/guide-visas/guide-visas.component';
import { NotificationsComponent } from './pages/notifications/notifications.component';
import { ParametresComponent } from './pages/parametres/parametres.component';
import { StudentProfilesComponent } from './pages/student-profiles/student-profiles.component';
import { ConnexionComponent } from './pages/connexion/connexion.component';
import { ForgetPasswordComponent } from './pages/forget-password/forget-password.component';
import { InscriptionComponent } from './pages/inscription/inscription.component';
import { ContactComponent } from './pages/contact/contact.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'navbar', component: NavbarComponent },
  { path: 'footer', component: FooterComponent},
  { path: 'mes-projets', component: PfeComponent },
  { path: 'pfe/details/:id', component: PfeDetailsComponent },
  { path: 'pfe/documents/:id', component: PfeDocumentsComponent },
  { path: 'pfe/feedback/:id', component: PfeFeedbackComponent },
  { path: 'generate-presentation', component: PresentationComponent },
  { path: 'stages', component: StagesComponent },
  { path: 'Visa', component: GuideVisasComponent },
  { path: 'notifications', component: NotificationsComponent },
  { path: 'parametres', component: ParametresComponent },
  { path: 'students', component: StudentProfilesComponent },
  { path: 'profil', component: StudentProfilesComponent },
  { path: 'connexion', component: ConnexionComponent },
  { path: 'forget-password', component: ForgetPasswordComponent },
  { path: 'inscription', component: InscriptionComponent },
  { path: 'contact', component: ContactComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
