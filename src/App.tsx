import React, { useState, useEffect } from 'react';
import { Patient } from './types';
import { INITIAL_PATIENTS } from './data';
import PatientList from './components/PatientList';
import PatientDetails from './components/PatientDetails';
import PatientForm from './components/PatientForm';
import { HeartPulse, Activity, LogOut, CheckSquare, PlusCircle } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'icu_patient_tracker_records';

export default function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingPatientId, setEditingPatientId] = useState<string | null>(null);

  // Initialize patients
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        setPatients(JSON.parse(stored));
      } catch (e) {
        console.error('Error loading stored patients', e);
        setPatients(INITIAL_PATIENTS);
      }
    } else {
      setPatients(INITIAL_PATIENTS);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(INITIAL_PATIENTS));
    }
  }, []);

  // Sync to local storage
  const savePatientsToStorage = (updatedPatients: Patient[]) => {
    setPatients(updatedPatients);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedPatients));
  };

  // Selected patient accessor
  const selectedPatient = patients.find(p => p.id === selectedPatientId);
  const patientToEdit = patients.find(p => p.id === editingPatientId);

  // Handlers
  const handleSelectPatient = (id: string) => {
    setSelectedPatientId(id);
    setShowAddForm(false);
    setEditingPatientId(null);
  };

  const handleCreatePatient = () => {
    setShowAddForm(true);
    setSelectedPatientId(null);
    setEditingPatientId(null);
  };

  const handleEditPatientTrigger = () => {
    if (!selectedPatientId) return;
    setEditingPatientId(selectedPatientId);
    setShowAddForm(false);
  };

  const handleDeletePatient = (id: string) => {
    const updated = patients.filter(p => p.id !== id);
    savePatientsToStorage(updated);
    if (selectedPatientId === id) {
      setSelectedPatientId(null);
    }
  };

  const handleSavePatient = (patientData: Omit<Patient, 'id' | 'progressNotes' | 'labResults' | 'medications'> & { id?: string }) => {
    if (patientData.id) {
      // Editing
      const updated = patients.map(p => {
        if (p.id === patientData.id) {
          return {
            ...p,
            name: patientData.name,
            age: patientData.age,
            gender: patientData.gender,
            bedNumber: patientData.bedNumber,
            admissionDate: patientData.admissionDate,
            primaryDiagnosis: patientData.primaryDiagnosis,
            status: patientData.status,
            pastHistory: patientData.pastHistory,
            presentHistory: patientData.presentHistory
          };
        }
        return p;
      });
      savePatientsToStorage(updated);
      setSelectedPatientId(patientData.id);
      setEditingPatientId(null);
    } else {
      // Direct adding
      const newPatient: Patient = {
        ...patientData,
        id: 'pt-' + Date.now(),
        progressNotes: [],
        labResults: [],
        medications: []
      } as Patient;

      const updated = [newPatient, ...patients];
      savePatientsToStorage(updated);
      setSelectedPatientId(newPatient.id);
      setShowAddForm(false);
    }
  };

  const handleUpdatePatientDetails = (updatedPatient: Patient) => {
    const updated = patients.map(p => p.id === updatedPatient.id ? updatedPatient : p);
    savePatientsToStorage(updated);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans selection:bg-teal-500/20" dir="rtl">
      
      {/* Top Professional Banner */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo & Medical Brand */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-teal-600 text-white rounded-xl shadow-sm hover:scale-105 transition-transform">
              <HeartPulse className="h-6 w-6" id="app-logo-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs bg-teal-50 text-teal-700 px-2.5 py-0.5 rounded-full font-bold">بوابة الاستشاريين</span>
                <span className="text-[10px] text-slate-400 font-mono font-medium">v1.2</span>
              </div>
              <h1 className="text-md sm:text-lg font-extrabold text-slate-800 tracking-tight">نظام متابعة مرضى العناية المركزة الذكي</h1>
            </div>
          </div>

          {/* Time & Department */}
          <div className="flex items-center gap-4 text-xs font-serif">
            <div className="text-left hidden sm:block">
              <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-wider">القسم والمنشأة</span>
              <span className="font-semibold text-slate-700 font-sans">وحدة الرعاية الفائقة (ICU Block-A)</span>
            </div>
            <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
            <div className="text-right">
              <span className="text-[10px] font-semibold text-slate-400 block uppercase tracking-wider font-sans">توقيت المستشفى المعتمد</span>
              <span className="font-bold font-mono text-teal-700 font-sans">{new Date().toLocaleDateString('ar-SA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Navigation Indicator */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-sans font-medium">
            <span className="hover:text-teal-600 cursor-pointer" onClick={() => { setSelectedPatientId(null); setShowAddForm(false); setEditingPatientId(null); }}>غرف العناية المركزة</span>
            {selectedPatientId && (
              <>
                <span>/</span>
                <span className="text-teal-700 font-semibold">{selectedPatient?.name}</span>
              </>
            )}
            {showAddForm && (
              <>
                <span>/</span>
                <span className="text-teal-700 font-semibold">تسجيل مريض جديد</span>
              </>
            )}
            {editingPatientId && (
              <>
                <span>/</span>
                <span className="text-teal-700 font-semibold">تعديل بيانات {patientToEdit?.name}</span>
              </>
            )}
          </div>
          
          {selectedPatientId && !editingPatientId && (
            <button
              onClick={() => { setSelectedPatientId(null); }}
              className="text-xs text-teal-600 hover:text-teal-800 font-bold flex items-center gap-1 transition-colors"
            >
              ← العودة للقائمة الرئيسية
            </button>
          )}
        </div>

        {/* Dynamic Route views */}
        <div className="space-y-6">
          {showAddForm ? (
            <div className="animate-fade-in">
              <PatientForm 
                onSave={handleSavePatient}
                onCancel={() => setShowAddForm(false)}
              />
            </div>
          ) : editingPatientId && patientToEdit ? (
            <div className="animate-fade-in">
              <PatientForm 
                patient={patientToEdit}
                onSave={handleSavePatient}
                onCancel={() => setEditingPatientId(null)}
              />
            </div>
          ) : selectedPatient ? (
            <div className="animate-fade-in">
              <PatientDetails 
                patient={selectedPatient}
                onUpdatePatient={handleUpdatePatientDetails}
                onEditPatient={handleEditPatientTrigger}
                onBack={() => setSelectedPatientId(null)}
              />
            </div>
          ) : (
            <div className="animate-fade-in">
              <PatientList 
                patients={patients}
                onSelectPatient={handleSelectPatient}
                onAddPatient={handleCreatePatient}
                onDeletePatient={handleDeletePatient}
              />
            </div>
          )}
        </div>

      </main>

      {/* Simple Aesthetic Footer */}
      <footer className="mt-16 border-t border-slate-100 bg-white py-6 text-center text-xs text-slate-400 font-sans">
        <p>© {new Date().getFullYear()} نظام متابعة العناية المركزة السريري الرقمي - مرخص للطواقم الطبية والتمريضية المعتمدة</p>
      </footer>

    </div>
  );
}
