export interface Patient {
  id: string;
  name: string;
  county: string;
  hospital: string;
  admissionDate: string;
  status: 'Admitted' | 'Discharged' | 'Surgery';
  doctor: string;
  ward: string;
  phone: string;
  idNumber: string;
  diagnosis: string;
  prescription: string;
  tests: string;
}

export interface BillingRecord {
  id: string;
  patientId: string;
  patientName: string;
  amount: number;
  date: string;
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctor: string;
  date: string;
  time: string;
  type: string;
}
