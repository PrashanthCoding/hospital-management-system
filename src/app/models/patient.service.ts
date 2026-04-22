import { Injectable } from '@angular/core';
import { Appointment, BillingRecord, Patient } from '../models/patient.model';

@Injectable({
  providedIn: 'root',
})
export class PatientService {
  private patients: Patient[] = [
    {
      id: 'KN-2023-0876',
      name: 'John Otieno',
      county: 'Nairobi',
      hospital: 'Nairobi Central Hospital',
      admissionDate: '2023-10-15',
      status: 'Admitted',
      doctor: 'Dr. Wanjiku',
      ward: 'General Ward - Bed 12',
      phone: '+254 712 345 678',
      idNumber: '29875643',
      diagnosis: 'Malaria with complications',
      prescription: 'Artemether 20mg, Paracetamol 500mg',
      tests: 'Blood smear, Complete blood count',
    },
    {
      id: 'KN-2023-0875',
      name: 'Mary Wanjiku',
      county: 'Kisumu',
      hospital: 'Kisumu General Hospital',
      admissionDate: '2023-10-14',
      status: 'Discharged',
      doctor: 'Dr. Omondi',
      ward: 'Maternity Ward',
      phone: '+254 723 456 789',
      idNumber: '30123456',
      diagnosis: 'Normal delivery',
      prescription: 'Iron supplements, Pain relievers',
      tests: 'Ultrasound, Blood work',
    },
    {
      id: 'KN-2023-0874',
      name: 'Robert Kamau',
      county: 'Nakuru',
      hospital: 'Nakuru Premier Hospital',
      admissionDate: '2023-10-13',
      status: 'Admitted',
      doctor: 'Dr. Mwangi',
      ward: 'ICU - Bed 3',
      phone: '+254 734 567 890',
      idNumber: '28765432',
      diagnosis: 'Pneumonia',
      prescription: 'Antibiotics, Oxygen therapy',
      tests: 'Chest X-ray, Blood culture',
    },
    {
      id: 'KN-2023-0873',
      name: 'Susan Akinyi',
      county: 'Mombasa',
      hospital: 'Mombasa Coast Hospital',
      admissionDate: '2023-10-12',
      status: 'Surgery',
      doctor: 'Dr. Ali',
      ward: 'Surgical Ward - Bed 8',
      phone: '+254 745 678 901',
      idNumber: '31567890',
      diagnosis: 'Appendicitis',
      prescription: 'Pre-op antibiotics',
      tests: 'CT scan, Blood work',
    },
    {
      id: 'KN-2023-0872',
      name: 'James Mwangi',
      county: 'Kakamega',
      hospital: 'Kakamega County Hospital',
      admissionDate: '2023-10-11',
      status: 'Discharged',
      doctor: 'Dr. Simiyu',
      ward: 'General Ward',
      phone: '+254 756 789 012',
      idNumber: '29876123',
      diagnosis: 'Malaria',
      prescription: 'Artemether-Lumefantrine',
      tests: 'Blood smear',
    },
  ];

  private billingRecords: BillingRecord[] = [
    {
      id: 'B001',
      patientId: 'KN-2023-0876',
      patientName: 'John Otieno',
      amount: 25000,
      date: '2023-10-15',
      status: 'Pending',
    },
    {
      id: 'B002',
      patientId: 'KN-2023-0875',
      patientName: 'Mary Wanjiku',
      amount: 45000,
      date: '2023-10-14',
      status: 'Paid',
    },
    {
      id: 'B003',
      patientId: 'KN-2023-0874',
      patientName: 'Robert Kamau',
      amount: 78000,
      date: '2023-10-13',
      status: 'Pending',
    },
    {
      id: 'B004',
      patientId: 'KN-2023-0873',
      patientName: 'Susan Akinyi',
      amount: 35000,
      date: '2023-10-12',
      status: 'Overdue',
    },
    {
      id: 'B005',
      patientId: 'KN-2023-0872',
      patientName: 'James Mwangi',
      amount: 15000,
      date: '2023-10-11',
      status: 'Paid',
    },
  ];

  private appointments: Appointment[] = [
    {
      id: 'A001',
      patientId: 'KN-2023-0876',
      patientName: 'John Otieno',
      doctor: 'Dr. Wanjiku',
      date: '2023-10-20',
      time: '10:00 AM',
      type: 'Follow-up',
    },
    {
      id: 'A002',
      patientId: 'KN-2023-0874',
      patientName: 'Robert Kamau',
      doctor: 'Dr. Mwangi',
      date: '2023-10-19',
      time: '2:00 PM',
      type: 'Consultation',
    },
    {
      id: 'A003',
      patientId: 'KN-2023-0873',
      patientName: 'Susan Akinyi',
      doctor: 'Dr. Ali',
      date: '2023-10-18',
      time: '11:30 AM',
      type: 'Surgery Prep',
    },
    {
      id: 'A004',
      patientId: 'KN-2023-0875',
      patientName: 'Mary Wanjiku',
      doctor: 'Dr. Omondi',
      date: '2023-10-25',
      time: '9:00 AM',
      type: 'Postnatal Checkup',
    },
  ];

  getPatients(): Patient[] {
    return this.patients;
  }

  getPatientById(id: string): Patient | undefined {
    return this.patients.find((p) => p.id === id);
  }

  addPatient(patient: Patient): void {
    this.patients.push(patient);
  }

  updatePatient(updatedPatient: Patient): void {
    const index = this.patients.findIndex((p) => p.id === updatedPatient.id);
    if (index !== -1) {
      this.patients[index] = updatedPatient;
    }
  }

  deletePatient(id: string): void {
    this.patients = this.patients.filter((p) => p.id !== id);
  }

  getBillingRecords(): BillingRecord[] {
    return this.billingRecords;
  }

  getAppointments(): Appointment[] {
    return this.appointments;
  }

  getStats() {
    const totalPatients = this.patients.length;
    const outpatients = this.patients.filter((p) => p.status === 'Discharged').length;
    const inpatients = this.patients.filter((p) => p.status === 'Admitted').length;
    return { totalPatients, outpatients, inpatients };
  }

  filterPatients(criteria: {
    hospitalName?: string;
    patientId?: string;
    county?: string;
  }): Patient[] {
    return this.patients.filter((patient) => {
      let match = true;
      if (criteria.hospitalName && patient.hospital !== criteria.hospitalName) match = false;
      if (criteria.patientId && patient.id !== criteria.patientId) match = false;
      if (criteria.county && patient.county !== criteria.county) match = false;
      return match;
    });
  }
}
