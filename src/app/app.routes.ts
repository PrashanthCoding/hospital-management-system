import { Routes } from '@angular/router';
import { Billing } from './components/billing/billing';
import { Dashboard } from './components/dashboard/dashboard';
import { Doctors } from './components/doctors/doctors';
import { Patients } from './components/patients/patients';
import { Pharmacy } from './components/pharmacy/pharmacy';
import { Reports } from './components/reports/reports';
import { Security } from './components/security/security';
import { Settings } from './components/settings/settings';

// Correct - export the routes array
export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'patients', component: Patients },
  { path: 'doctors', component: Doctors },
  { path: 'pharmacy', component: Pharmacy },
  { path: 'billing', component: Billing },
  { path: 'reports', component: Reports },
  { path: 'settings', component: Settings },
  { path: 'security', component: Security },
];
