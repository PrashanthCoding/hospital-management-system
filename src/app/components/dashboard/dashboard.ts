import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Appointment, BillingRecord, Patient } from '../../models/patient.model';
import { PatientService } from '../../models/patient.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  stats = { totalPatients: 0, outpatients: 0, inpatients: 0 };
  allPatients: Patient[] = [];
  filteredPatients: Patient[] = [];
  billingRecords: BillingRecord[] = [];
  appointments: Appointment[] = [];
  selectedPatient: Patient | null = null;
  activeTab: string = 'all';

  searchCriteria = {
    hospitalName: '',
    patientId: '',
    county: '',
  };

  constructor(private patientService: PatientService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.allPatients = this.patientService.getPatients();
    this.stats = this.patientService.getStats();
    this.billingRecords = this.patientService.getBillingRecords();
    this.appointments = this.patientService.getAppointments();
    this.applyFilter();
  }

  applyFilter() {
    if (this.activeTab === 'all') {
      this.filteredPatients = [...this.allPatients];
    } else if (this.activeTab === 'outpatients') {
      this.filteredPatients = this.allPatients.filter((p) => p.status === 'Discharged');
    } else if (this.activeTab === 'inpatients') {
      this.filteredPatients = this.allPatients.filter((p) => p.status === 'Admitted');
    }
  }

  searchPatients() {
    const criteria: any = {};
    if (this.searchCriteria.hospitalName) criteria.hospitalName = this.searchCriteria.hospitalName;
    if (this.searchCriteria.patientId) criteria.patientId = this.searchCriteria.patientId;
    if (this.searchCriteria.county) criteria.county = this.searchCriteria.county;

    if (Object.keys(criteria).length > 0) {
      this.filteredPatients = this.patientService.filterPatients(criteria);
    } else {
      this.applyFilter();
    }
  }

  setTab(tab: string) {
    this.activeTab = tab;
    if (tab !== 'billing' && tab !== 'appointments') {
      this.applyFilter();
    }
  }

  viewPatientDetails(patient: Patient) {
    this.selectedPatient = { ...patient };
    this.selectedPatient.admissionDate = patient.admissionDate;
  }

  editPatient(patient: Patient) {
    this.viewPatientDetails(patient);
  }

  deletePatient(id: string) {
    if (confirm('Are you sure you want to delete this patient?')) {
      this.patientService.deletePatient(id);
      this.loadData();
      if (this.selectedPatient && this.selectedPatient.id === id) {
        this.selectedPatient = null;
      }
    }
  }

  updatePatientRecord() {
    if (this.selectedPatient) {
      this.patientService.updatePatient(this.selectedPatient);
      this.loadData();
      alert('Patient record updated successfully!');
    }
  }

  dischargePatient() {
    if (this.selectedPatient && this.selectedPatient.status === 'Admitted') {
      this.selectedPatient.status = 'Discharged';
      this.patientService.updatePatient(this.selectedPatient);
      this.loadData();
      alert('Patient has been discharged successfully!');
    }
  }

  generateReport() {
    alert('Report generation feature coming soon!');
  }

  closeDetails() {
    this.selectedPatient = null;
  }
}
