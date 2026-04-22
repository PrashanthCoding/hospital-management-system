import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Billing } from './components/billing/billing';
import { Dashboard } from './components/dashboard/dashboard';
import { Doctors } from './components/doctors/doctors';
import { Header } from './components/header/header';
import { Patients } from './components/patients/patients';
import { Pharmacy } from './components/pharmacy/pharmacy';
import { Reports } from './components/reports/reports';
import { Security } from './components/security/security';
import { Settings } from './components/settings/settings';
import { Sidbar } from './components/sidbar/sidbar';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Sidbar,
    Header,
    Dashboard,
    Patients,
    Doctors,
    Pharmacy,
    Billing,
    Reports,
    Settings,
    Security,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'Hospital Management System';
}
