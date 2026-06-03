export interface PastHistoryItem {
  id: string;
  condition: string;
  year: string;
  notes: string;
}

export interface PresentHistoryItem {
  chiefComplaint: string;
  historyOfPresentIllness: string;
  erCourse?: string;
  allergies?: string;
}

export interface ProgressNote {
  id: string;
  date: string;
  writtenBy: string;
  respiratoryRating?: 'met' | 'borderline' | 'failing';
  respiratoryNotes: string;
  cardiovascularRating?: 'met' | 'borderline' | 'failing';
  cardiovascularNotes: string;
  neurologicalRating?: 'met' | 'borderline' | 'failing';
  neurologicalNotes: string;
  renalRating?: 'met' | 'borderline' | 'failing';
  renalNotes: string;
  gastrointestinalRating?: 'met' | 'borderline' | 'failing';
  gastrointestinalNotes: string;
  otherNotes?: string;
}

export interface LabResult {
  id: string;
  date: string;
  category: 'ABG' | 'CBC' | 'BMP' | 'LFT' | 'Coagulation' | 'Other';
  testName: string; // e.g. pH, pCO2, WBC, Hb, Creatinine, INR, etc.
  value: number;
  unit: string;
  normalMin?: number;
  normalMax?: number;
  notes?: string;
}

export interface AdministrationLogEntry {
  id: string;
  givenAt: string;
  givenBy: string;
  status: 'given' | 'missed' | 'refused';
  notes?: string;
}

export interface Medication {
  id: string;
  name: string;
  dose: string;
  frequency: string;
  route: string;
  status: 'active' | 'suspended' | 'discontinued';
  startDate: string;
  notes?: string;
  administrationLog: AdministrationLogEntry[];
}

export interface VitalSignRecord {
  id: string;
  timestamp: string;
  bloodPressure: string; // e.g. "120/80"
  heartRate: number; // BPM
  oxygenSaturation: number; // SpO2 %
  temperature?: number; // C
  loggedBy: string;
  notes?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | string;
  bedNumber: string;
  admissionDate: string;
  primaryDiagnosis: string;
  status: 'critical' | 'guarded' | 'stable'; // حرج | حذر | مستقر
  pastHistory: PastHistoryItem[];
  presentHistory: PresentHistoryItem;
  progressNotes: ProgressNote[];
  labResults: LabResult[];
  medications: Medication[];
  vitalSigns?: VitalSignRecord[]; // Hourly vital signs
}
