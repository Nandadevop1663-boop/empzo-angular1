import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ServicesComponent } from './pages/services/services.component';
import { SolutionsComponent } from './pages/solutions/solutions.component';
import { ClientsComponent } from './pages/clients/clients.component';
import { CompanyComponent } from './pages/company/company.component';
import { ContactComponent } from './pages/contact/contact.component';
import { SearchJobsComponent } from './pages/search-jobs/search-jobs.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Empzo — Lift Your Business Beyond Gravity' },
  { path: 'services', component: ServicesComponent, title: 'Services — Empzo' },
  { path: 'solutions', component: SolutionsComponent, title: 'Solutions — Empzo' },
  { path: 'clients', component: ClientsComponent, title: 'Clients — Empzo' },
  { path: 'company', component: CompanyComponent, title: 'Company — Empzo' },
  { path: 'contact', component: ContactComponent, title: 'Contact — Empzo' },
  { path: 'search-jobs', component: SearchJobsComponent, title: 'Search Jobs — Empzo' },
  { path: '**', redirectTo: '' },
];
