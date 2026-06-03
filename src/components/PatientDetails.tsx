import React, { useState } from 'react';
import { Patient, ProgressNote, LabResult, Medication, AdministrationLogEntry } from '../types';
import { 
  FileText, FlaskConical, Pill, Calendar, User, Plus, 
  Clock, Stethoscope, CheckCircle, AlertCircle, Trash2, Edit, Check, ShieldAlert, Thermometer, UserCheck
} from 'lucide-react';
import ProgressNoteForm from './ProgressNoteForm';
import LabResultForm from './LabResultForm';
import MedicationForm from './MedicationForm';
import VitalSignsTab from './VitalSignsTab';

interface PatientDetailsProps {
  patient: Patient;
  onUpdatePatient: (updatedPatient: Patient) => void;
  onEditPatient: () => void;
  onBack: () => void;
}

type TabType = 'overview' | 'vitals' | 'progress' | 'labs' | 'meds';

export default function PatientDetails({ patient, onUpdatePatient, onEditPatient, onBack }: PatientDetailsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [showLabForm, setShowLabForm] = useState(false);
  const [showMedForm, setShowMedForm] = useState(false);

  // Administration state
  const [administeringMedId, setAdministeringMedId] = useState<string | null>(null);
  const [nurseName, setNurseName] = useState('ممرض مناوب: سارة');
  const [adminStatus, setAdminStatus] = useState<'given' | 'missed' | 'refused'>('given');
  const [adminNotes, setAdminNotes] = useState('');

  // 1. Save Progress Note
  const handleSaveProgressNote = (newNoteData: Omit<ProgressNote, 'id'>) => {
    const newNote: ProgressNote = {
      id: 'pn-' + Date.now(),
      ...newNoteData
    };
    const updatedPatient: Patient = {
      ...patient,
      progressNotes: [newNote, ...patient.progressNotes]
    };
    onUpdatePatient(updatedPatient);
    setShowNoteForm(false);
  };

  // Delete Progress Note
  const handleDeleteProgressNote = (noteId: string) => {
    if (!window.confirm('هل أنت متأكد من حذف ورقة التطور السريري هذه نهائياً؟')) return;
    const updatedPatient: Patient = {
      ...patient,
      progressNotes: patient.progressNotes.filter(n => n.id !== noteId)
    };
    onUpdatePatient(updatedPatient);
  };

  // 2. Save Lab Result
  const handleSaveLabResult = (newLabData: Omit<LabResult, 'id'>) => {
    const newLab: LabResult = {
      id: 'lr-' + Date.now(),
      ...newLabData
    };
    const updatedPatient: Patient = {
      ...patient,
      labResults: [newLab, ...patient.labResults]
    };
    onUpdatePatient(updatedPatient);
    setShowLabForm(false);
  };

  // Delete Lab Result
  const handleDeleteLabResult = (labId: string) => {
    if (!window.confirm('هل أنت متأكد من حذف نتيجة التحليل هذه؟')) return;
    const updatedPatient: Patient = {
      ...patient,
      labResults: patient.labResults.filter(l => l.id !== labId)
    };
    onUpdatePatient(updatedPatient);
  };

  // 3. Save Medication
  const handleSaveMedication = (newMedData: Omit<Medication, 'id' | 'administrationLog'>) => {
    const newMed: Medication = {
      id: 'med-' + Date.now(),
      ...newMedData,
      administrationLog: []
    };
    const updatedPatient: Patient = {
      ...patient,
      medications: [newMed, ...patient.medications]
    };
    onUpdatePatient(updatedPatient);
    setShowMedForm(false);
  };

  // Change Medication Status
  const handleChangeMedStatus = (medId: string, status: Medication['status']) => {
    const updatedPatient: Patient = {
      ...patient,
      medications: patient.medications.map(m => m.id === medId ? { ...m, status } : m)
    };
    onUpdatePatient(updatedPatient);
  };

  // Delete Medication
  const handleDeleteMedication = (medId: string) => {
    if (!window.confirm('هل أنت متأكد من إلغاء وحذف هذا الدواء كلياً من السجل؟')) return;
    const updatedPatient: Patient = {
      ...patient,
      medications: patient.medications.filter(m => m.id !== medId)
    };
    onUpdatePatient(updatedPatient);
  };

  // 4. Log Medication Administration
  const handleLogAdministration = (medId: string) => {
    if (!nurseName.trim()) {
      alert('الرجاء إدخال اسم الممرض(ة) المعطي مسبقاً.');
      return;
    }

    const logEntry: AdministrationLogEntry = {
      id: 'al-' + Date.now(),
      givenAt: new Date().toISOString(),
      givenBy: nurseName,
      status: adminStatus,
      notes: adminNotes.trim() || undefined
    };

    const updatedPatient: Patient = {
      ...patient,
      medications: patient.medications.map(m => {
        if (m.id === medId) {
          return {
            ...m,
            administrationLog: [logEntry, ...m.administrationLog]
          };
        }
        return m;
      })
    };

    onUpdatePatient(updatedPatient);
    setAdministeringMedId(null);
    setAdminNotes('');
  };

  // Delete Admin log entry
  const handleDeleteAdminLog = (medId: string, logId: string) => {
    if (!window.confirm('هل تريد مسح سجل إعطاء هذه الجرعة؟')) return;
    const updatedPatient: Patient = {
      ...patient,
      medications: patient.medications.map(m => {
        if (m.id === medId) {
          return {
            ...m,
            administrationLog: m.administrationLog.filter(log => log.id !== logId)
          };
        }
        return m;
      })
    };
    onUpdatePatient(updatedPatient);
  };

  // Status helper
  const getStatusBadge = (status: Patient['status']) => {
    switch (status) {
      case 'critical':
        return <span className="px-3 py-1 text-xs bg-red-100 text-red-700 font-semibold border border-red-200 rounded-full flex items-center gap-1">● حرج للغاية</span>;
      case 'guarded':
        return <span className="px-3 py-1 text-xs bg-amber-100 text-amber-700 font-semibold border border-amber-200 rounded-full flex items-center gap-1">● مستقر بحذر</span>;
      default:
        return <span className="px-3 py-1 text-xs bg-emerald-100 text-emerald-700 font-semibold border border-emerald-200 rounded-full flex items-center gap-1">● مستقر</span>;
    }
  };

  // System rating helper
  const getSystemRatingTag = (rating?: 'met' | 'borderline' | 'failing') => {
    switch (rating) {
      case 'failing':
        return <span className="text-[10px] bg-red-50 text-red-600 border border-red-100 px-2 py-0.5 rounded-md font-medium">متدهور / خطِر</span>;
      case 'borderline':
        return <span className="text-[10px] bg-amber-50 text-amber-600 border border-amber-100 px-2 py-0.5 rounded-md font-medium">حذر / مراقبة</span>;
      default:
        return <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded-md font-medium">مستقر تماماً</span>;
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Patient Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div id="patient-banner-glow" className="absolute -left-16 -top-16 w-32 h-32 bg-teal-500/5 rounded-full blur-2xl"></div>
        
        {/* Info Grid */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 z-10">
          <div className="h-14 w-14 rounded-2xl bg-teal-500/10 text-teal-700 flex items-center justify-center font-bold text-xl font-sans border border-teal-500/20">
            {patient.bedNumber}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-xl font-bold text-slate-800 font-sans">{patient.name}</h1>
              {getStatusBadge(patient.status)}
            </div>
            
            <div className="flex flex-wrap items-center text-slate-500 gap-y-1 gap-x-4 text-xs font-sans">
              <span className="flex items-center gap-1"><User className="h-3.5 w-3.5 text-slate-400" /> {patient.gender} • {patient.age} سنة</span>
              <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-slate-400" /> تاريخ الدخول: {patient.admissionDate}</span>
            </div>
          </div>
        </div>

        {/* Buttons / Actions */}
        <div className="flex flex-wrap items-center gap-3 z-10 self-start md:self-auto">
          <button
            onClick={onEditPatient}
            className="px-4 py-2 text-xs bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-xl transition-all flex items-center gap-1.5 font-medium"
            id="edit-patient-details-btn"
          >
            <Edit className="h-3.5 w-3.5" />
            تعديل البيانات السريرية
          </button>
          <button
            onClick={onBack}
            className="px-4 py-2 text-xs bg-teal-600 hover:bg-teal-700 hover:scale-101 text-white shadow shadow-teal-600/10 rounded-xl transition-all font-medium"
            id="back-to-list-btn"
          >
            العودة لغرف العناية
          </button>
        </div>
      </div>

      {/* Main Grid: Diagnosis Flag */}
      <div className="bg-slate-50 border border-slate-150/50 rounded-2xl p-4 flex gap-3.5 items-start">
        <div className="p-1.5 bg-amber-500/10 text-amber-600 border border-amber-200 rounded-lg shrink-0">
          <Stethoscope className="h-5 w-5" />
        </div>
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-sans">التشخيص الرئيسي للقبول بالعناية المركزة:</span>
          <p className="text-sm font-semibold text-slate-800 mt-0.5">{patient.primaryDiagnosis}</p>
        </div>
      </div>

      {/* Navigation tabs */}
      <div className="flex border-b border-slate-200 overflow-x-auto pb-1 gap-2 font-sans">
        <button
          onClick={() => { setActiveTab('overview'); }}
          className={`px-5 py-3 text-xs font-semibold rounded-t-xl transition-all shrink-0 border-b-2 -mb-0.5 ${
            activeTab === 'overview' 
              ? 'border-teal-600 text-teal-700 bg-teal-500/5' 
              : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
          }`}
        >
          نظرة عامة والقصة السريرية
        </button>
        <button
          onClick={() => { setActiveTab('vitals'); }}
          className={`px-5 py-3 text-xs font-semibold rounded-t-xl transition-all shrink-0 border-b-2 -mb-0.5 ${
            activeTab === 'vitals' 
              ? 'border-teal-600 text-teal-700 bg-teal-500/5' 
              : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
          }`}
        >
          مراقبة العلامات الحيوية الساعية ({patient.vitalSigns?.length || 0})
        </button>
        <button
          onClick={() => { setActiveTab('progress'); }}
          className={`px-5 py-3 text-xs font-semibold rounded-t-xl transition-all shrink-0 border-b-2 -mb-0.5 ${
            activeTab === 'progress' 
              ? 'border-teal-600 text-teal-700 bg-teal-500/5' 
              : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
          }`}
        >
          أوراق التطور والتقييمات اليومية ({patient.progressNotes.length})
        </button>
        <button
          onClick={() => { setActiveTab('labs'); }}
          className={`px-5 py-3 text-xs font-semibold rounded-t-xl transition-all shrink-0 border-b-2 -mb-0.5 ${
            activeTab === 'labs' 
              ? 'border-teal-600 text-teal-700 bg-teal-500/5' 
              : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
          }`}
        >
          النتائج والتحاليل المخبرية ({patient.labResults.length})
        </button>
        <button
          onClick={() => { setActiveTab('meds'); }}
          className={`px-5 py-3 text-xs font-semibold rounded-t-xl transition-all shrink-0 border-b-2 -mb-0.5 ${
            activeTab === 'meds' 
              ? 'border-teal-600 text-teal-700 bg-teal-500/5' 
              : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
          }`}
        >
          سجل وجدولة الأدوية الوريدية ({patient.medications.length})
        </button>
      </div>

      {/* Tabs Content */}
      <div className="z-10 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm min-h-[400px]">
        {/* Tab 1: Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            {/* Present History Block */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-800 border-r-4 border-teal-500 pr-2">أ. تفاصيل القصة المرضية والشكوى الحالية (HPI)</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <span className="text-[11px] font-bold text-slate-400">الشكوى الرئيسية للقبول (Chief Complaint):</span>
                  <p className="text-xs text-slate-700 mt-2 font-medium bg-white p-2.5 rounded-lg border border-slate-200/50">
                    {patient.presentHistory.chiefComplaint || 'لم تسجل شكوى مخصصة'}
                  </p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <span className="text-[11px] font-bold text-orange-500 flex items-center gap-1 font-sans">
                    <ShieldAlert className="h-3.5 w-3.5" /> الحساسية المعروفة للغذاء والدواء:
                  </span>
                  <p className={`text-xs mt-2 font-bold p-2.5 rounded-lg border ${
                    patient.presentHistory.allergies && !patient.presentHistory.allergies.includes('لا توجد')
                      ? 'bg-red-50 text-red-700 border-red-200'
                      : 'bg-white text-slate-600 border-slate-200/50'
                  }`}>
                    {patient.presentHistory.allergies || 'لا توجد حساسية معروفة NKDA'}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50/50 rounded-xl p-5 border border-slate-100 space-y-3">
                <div>
                  <span className="text-[11px] font-semibold text-slate-500 block">سير وتطور القصة الحالية بالفصيل:</span>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed bg-white/70 p-3 rounded-xl border border-slate-150/50">
                    {patient.presentHistory.historyOfPresentIllness}
                  </p>
                </div>

                {patient.presentHistory.erCourse && (
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 block">مجريات الطوارئ والتدخل الإسعافي العاجل (ER Course):</span>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed bg-white/70 p-3 rounded-xl border border-slate-150/50">
                      {patient.presentHistory.erCourse}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Past Medical History Timeline */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-sm font-semibold text-slate-800 border-r-4 border-teal-500 pr-2">ب. السوابق الطبية والجراحية (Past Medical History)</h3>
              
              {patient.pastHistory.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {patient.pastHistory.map((item) => (
                    <div key={item.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex justify-between gap-4 items-start">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-800">{item.condition}</span>
                          {item.year && <span className="text-[10px] bg-slate-200/80 px-2 py-0.5 text-slate-600 rounded font-mono font-bold">{item.year}</span>}
                        </div>
                        {item.notes && <p className="text-xs text-slate-500 font-sans">{item.notes}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-6 border border-dashed border-slate-200 rounded-xl text-xs text-slate-450 font-sans">
                  لا توجد سجلات سابقة للمريض مضافة.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab Vital Signs */}
        {activeTab === 'vitals' && (
          <div className="animate-fade-in text-right" dir="rtl">
            <VitalSignsTab 
              patient={patient}
              onUpdatePatient={onUpdatePatient}
            />
          </div>
        )}

        {/* Tab 2: Progress Notes */}
        {activeTab === 'progress' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header / Trigger */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">ملاحظات التطور وأنظمة الأعضاء الحيوية</h3>
                <p className="text-xs text-slate-400 mt-0.5 font-sans">تحديث دوري لكل ساعة ويوم حسب تغير حالة المريض</p>
              </div>
              {!showNoteForm && (
                <button
                  onClick={() => setShowNoteForm(true)}
                  className="px-3.5 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors flex items-center gap-1 shadow-sm font-semibold"
                >
                  <Plus className="h-4 w-4" />
                  أضف ورقة تقييم حيوية
                </button>
              )}
            </div>

            {/* Note form overlay */}
            {showNoteForm && (
              <div className="my-2 p-1.5 bg-slate-50 rounded-2xl border border-slate-200">
                <ProgressNoteForm 
                  onSave={handleSaveProgressNote}
                  onCancel={() => setShowNoteForm(false)}
                />
              </div>
            )}

            {/* List of Notes */}
            <div className="space-y-6">
              {patient.progressNotes.length > 0 ? (
                patient.progressNotes.map((note) => (
                  <div key={note.id} className="border border-slate-150 rounded-2xl overflow-hidden shadow-sm hover:shadow transition-shadow">
                    
                    {/* Header info bar */}
                    <div className="bg-slate-50 p-4 border-b border-slate-150 flex flex-wrap justify-between items-center gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 bg-white text-slate-700 rounded-lg shadow-sm">
                          <FileText className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-slate-700 font-sans">{note.writtenBy}</span>
                          <span className="mx-1.5 text-slate-300">|</span>
                          <span className="text-xs text-slate-500 font-mono font-bold">{note.date}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteProgressNote(note.id)}
                        className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded transition-all"
                        title="حذف هذه الورقة"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Systems details Grid */}
                    <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Respiratory */}
                      <div className="bg-sky-50/25 p-3 rounded-xl border border-sky-100/50 space-y-1.5">
                        <div className="flex justify-between items-center border-b border-sky-100 pb-1">
                          <span className="text-xs font-bold text-sky-800 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                            الجهاز التنفسي:
                          </span>
                          {getSystemRatingTag(note.respiratoryRating)}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">{note.respiratoryNotes}</p>
                      </div>

                      {/* Cardiovascular */}
                      <div className="bg-rose-50/20 p-3 rounded-xl border border-rose-100/50 space-y-1.5">
                        <div className="flex justify-between items-center border-b border-rose-100 pb-1">
                          <span className="text-xs font-bold text-rose-800 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                            القلب والأوعية:
                          </span>
                          {getSystemRatingTag(note.cardiovascularRating)}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">{note.cardiovascularNotes}</p>
                      </div>

                      {/* Neurological */}
                      <div className="bg-indigo-50/20 p-3 rounded-xl border border-indigo-100/45 space-y-1.5">
                        <div className="flex justify-between items-center border-b border-indigo-150 pb-1">
                          <span className="text-xs font-bold text-indigo-800 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                            الجهاز العصبي والتهدئة:
                          </span>
                          {getSystemRatingTag(note.neurologicalRating)}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">{note.neurologicalNotes || 'مستقر بوعي كافٍ دون تهدئة تخصصية'}</p>
                      </div>

                      {/* Renal */}
                      <div className="bg-amber-50/20 p-3 rounded-xl border border-amber-100/50 space-y-1.5">
                        <div className="flex justify-between items-center border-b border-amber-100 pb-1">
                          <span className="text-xs font-bold text-amber-800 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                            الكلى وتوازن البول:
                          </span>
                          {getSystemRatingTag(note.renalRating)}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">{note.renalNotes || 'غير كافٍ أو مفقود سجل البول'}</p>
                      </div>

                      {/* Gastrointestinal */}
                      <div className="bg-emerald-50/15 p-3 rounded-xl border border-emerald-100 space-y-1.5 md:col-span-2">
                        <div className="flex justify-between items-center border-b border-emerald-100 pb-1">
                          <span className="text-xs font-bold text-emerald-800 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            الجهاز الهضمي والتغذية:
                          </span>
                          {getSystemRatingTag(note.gastrointestinalRating)}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">{note.gastrointestinalNotes || 'لم تسجل تفاصيل تغذية في هذه الصفحة'}</p>
                      </div>

                      {/* Other notes */}
                      {note.otherNotes && (
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 md:col-span-2">
                          <span className="text-[10px] font-bold text-slate-400 block mb-1 font-sans">توصيات وملاحظات متنوعة:</span>
                          <p className="text-xs text-slate-600 leading-relaxed font-sans">{note.otherNotes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center p-12 border border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-sans">
                  لم يتم إضافة أوراق تطور سريري يومي بعد للمريض. يمكنك استخدام زر الإضافة لتأسيس الخطة.
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Lab Results */}
        {activeTab === 'labs' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">نتائج الفحوصات والتحاليل المخبرية</h3>
                <p className="text-xs text-slate-400 mt-0.5 font-sans">تظليل المؤشرات الخارجية باللون الأحمر لمراقبة السلامة</p>
              </div>
              {!showLabForm && (
                <button
                  onClick={() => setShowLabForm(true)}
                  className="px-3.5 py-1.5 text-xs bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors flex items-center gap-1 shadow-sm font-semibold"
                >
                  <Plus className="h-4 w-4" />
                  تسجيل نتيجة تحليل
                </button>
              )}
            </div>

            {/* Lab Form Overlay */}
            {showLabForm && (
              <div className="my-2 p-1.5 bg-slate-50 rounded-2xl border border-slate-200">
                <LabResultForm 
                  onSave={handleSaveLabResult}
                  onCancel={() => setShowLabForm(false)}
                />
              </div>
            )}

            {/* Results grouped by Category */}
            {patient.labResults.length > 0 ? (
              <div className="space-y-6">
                {(['ABG', 'CBC', 'BMP', 'LFT', 'Coagulation', 'Other'] as LabResult['category'][]).map(cat => {
                  const testsInCat = patient.labResults.filter(l => l.category === cat);
                  if (testsInCat.length === 0) return null;

                  const categoryLabel = {
                    ABG: 'غازات الدم الشرياني (ABG)',
                    CBC: 'تعداد الدم الشامل (CBC)',
                    BMP: 'قراءات الكيمياء والشوارد (Chemistries)',
                    LFT: 'اختبارات وظائف الكبد (LFT)',
                    Coagulation: 'أزمنة التخثر والسيولة (Coagulation)',
                    Other: 'تحاليل مخبرية كيميائية أخرى'
                  }[cat];

                  return (
                    <div key={cat} className="space-y-2.5">
                      <h4 className="text-xs font-bold text-slate-500 bg-slate-100 px-3.5 py-1.5 rounded-lg border border-slate-150 inline-block font-sans">{categoryLabel}</h4>
                      
                      <div className="bg-white rounded-xl border border-slate-150 overflow-hidden shadow-sm">
                        <table className="w-full text-right text-xs">
                          <thead className="bg-slate-50 text-slate-450 uppercase text-[10px] tracking-wider border-b border-slate-150">
                            <tr>
                              <th className="px-4 py-2.5 font-bold">اسم الفحص المخبري</th>
                              <th className="px-4 py-2.5 font-bold">التاريخ والوقت</th>
                              <th className="px-4 py-2.5 font-bold text-center">القيم المحصلة</th>
                              <th className="px-4 py-2.5 font-bold">المعدل الطبيعي الآمن</th>
                              <th className="px-4 py-2.5 font-bold">ملاحظات الفحص والتقييم</th>
                              <th className="px-4 py-2.5 text-center">حذف</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {testsInCat.map(test => {
                              // check if abnormal
                              const hasMin = test.normalMin !== undefined;
                              const hasMax = test.normalMax !== undefined;
                              const isLow = hasMin && test.value < (test.normalMin as number);
                              const isHigh = hasMax && test.value > (test.normalMax as number);
                              const isAbnormal = isLow || isHigh;

                              return (
                                <tr key={test.id} className={`hover:bg-slate-50/50 ${isAbnormal ? 'bg-red-50/20' : ''}`}>
                                  <td className="px-4 py-3 font-semibold text-slate-800">{test.testName}</td>
                                  <td className="px-4 py-3 text-slate-500 font-mono font-medium">{test.date}</td>
                                  <td className="px-4 py-3 text-center">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold font-mono ${
                                      isAbnormal 
                                        ? 'bg-red-100 text-red-700 border border-red-200' 
                                        : 'bg-teal-50 text-teal-800'
                                    }`}>
                                      {test.value} <span className="text-[10px] font-sans font-normal opacity-80">{test.unit}</span>
                                      {isHigh && <span className="mr-1 text-[9px] font-sans font-bold">▲ مرتفع</span>}
                                      {isLow && <span className="mr-1 text-[9px] font-sans font-bold">▼ منخفض</span>}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3 text-slate-500 font-mono">
                                    {hasMin && hasMax ? `${test.normalMin} - ${test.normalMax}` : (hasMin ? `> ${test.normalMin}` : (hasMax ? `< ${test.normalMax}` : 'غير محدد'))}
                                  </td>
                                  <td className="px-4 py-3 text-slate-500 font-sans italic">{test.notes || '-'}</td>
                                  <td className="px-4 py-3 text-center">
                                    <button
                                      onClick={() => handleDeleteLabResult(test.id)}
                                      className="p-1 hover:bg-slate-100 text-slate-400 hover:text-red-500 rounded transition-all"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center p-12 border border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-sans">
                لم تسجل أي تحاليل مخبرية مسبقاً لهذا المريض. استعمل زر التسجيل لإدخال النتائج.
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Medications & Admin Log */}
        {activeTab === 'meds' && (
          <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">سجل وحوكمة حقن وجدولة الأدوية</h3>
                <p className="text-xs text-slate-400 mt-0.5 font-sans">جدولة الأدوية الحيوية وتتبع إثبات إعطاء الجرعات للمريض</p>
              </div>
              {!showMedForm && (
                <button
                  onClick={() => setShowMedForm(true)}
                  className="px-3.5 py-1.5 text-xs bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors flex items-center gap-1 shadow-sm font-semibold"
                >
                  <Plus className="h-4 w-4" />
                  أضف دواءً للخطة
                </button>
              )}
            </div>

            {/* Medication Form */}
            {showMedForm && (
              <div className="my-2 p-1.5 bg-slate-50 rounded-2xl border border-slate-200">
                <MedicationForm 
                  onSave={handleSaveMedication}
                  onCancel={() => setShowMedForm(false)}
                />
              </div>
            )}

            {/* List Medications */}
            <div className="space-y-6">
              {patient.medications.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {patient.medications.map((med) => (
                    <div key={med.id} className="border border-slate-150 rounded-2xl p-5 shadow-sm space-y-4 hover:border-slate-200 transition-colors">
                      
                      {/* Top Bar inside Card */}
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-xl text-white ${
                            med.status === 'active' 
                              ? 'bg-gradient-to-r from-emerald-500 to-teal-600' 
                              : (med.status === 'suspended' ? 'bg-amber-500' : 'bg-slate-400')
                          }`}>
                            <Pill className="h-4.5 w-4.5" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-800 leading-snug">{med.name}</h4>
                            <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] text-slate-500 mt-0.5 font-sans">
                              <span className="font-bold bg-slate-100 px-2 py-0.5 text-slate-600 rounded">الجرعة: {med.dose}</span>
                              <span>•</span>
                              <span>طريقة الإعطاء: {med.route}</span>
                              <span>•</span>
                              <span>تاريخ البدء: {med.startDate}</span>
                            </div>
                          </div>
                        </div>

                        {/* Status Switcher & Delete */}
                        <div className="flex items-center gap-2">
                          <select
                            value={med.status}
                            onChange={(e) => handleChangeMedStatus(med.id, e.target.value as any)}
                            className="bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1 text-[11px] font-semibold text-slate-700 focus:outline-none"
                          >
                            <option value="active">مفعل (Active)</option>
                            <option value="suspended">معلق (Suspended)</option>
                            <option value="discontinued">ملغى (Discontinued)</option>
                          </select>

                          <button
                            onClick={() => handleDeleteMedication(med.id)}
                            className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded transition-all"
                            title="إلغاء الدواء كلياً"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      {med.notes && (
                        <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100.5 font-sans">
                          <span className="font-semibold text-slate-600">إرشادات الطبيب: </span>{med.notes}
                        </p>
                      )}

                      {/* Nurse Administration section */}
                      <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-150/40 space-y-4">
                        <div className="flex justify-between items-center flex-wrap gap-2">
                          <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1 font-sans">
                            <Clock className="h-3.5 w-3.5 text-slate-400" /> سجل تواريخ إعطاء الدواء السريري:
                          </span>
                          
                          {administeringMedId !== med.id ? (
                            <button
                              onClick={() => {
                                setAdministeringMedId(med.id);
                                setAdminStatus('given');
                              }}
                              className="px-3 py-1 bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-700 rounded-lg text-[10.5px] font-bold transition-all flex items-center gap-1"
                            >
                              <Plus className="h-3 w-3" />
                              إثبات وتوثيق إعطاء جرعة
                            </button>
                          ) : (
                            <span className="text-[10px] text-teal-600 font-semibold font-sans">الرجاء إدخال البيانات المعتمدة لإثبات الجرعة:</span>
                          )}
                        </div>

                        {/* Log Admin Panel Inline */}
                        {administeringMedId === med.id && (
                          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-3 shadow-inner animate-fade-in">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div>
                                <label className="block text-[10px] font-semibold text-slate-400 mb-0.5">الموقع من الطاقم التمريضي <span className="text-red-500">*</span></label>
                                <input 
                                  type="text"
                                  value={nurseName}
                                  onChange={(e) => setNurseName(e.target.value)}
                                  className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-slate-50"
                                  placeholder="مثلاً: ممرضة سارة السديري"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold text-slate-400 mb-0.5">الحالة السريرية للإعطاء</label>
                                <select
                                  value={adminStatus}
                                  onChange={(e) => setAdminStatus(e.target.value as any)}
                                  className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-slate-50 text-slate-700"
                                >
                                  <option value="given">تم الإعطاء بنجاح (Given)</option>
                                  <option value="missed">فاتت الجرعة (Missed)</option>
                                  <option value="refused">رفضها المريض / مانع (Refused)</option>
                                </select>
                              </div>

                              <div>
                                <label className="block text-[10px] font-semibold text-slate-400 mb-0.5">ملاحظات التمريض</label>
                                <input 
                                  type="text"
                                  value={adminNotes}
                                  onChange={(e) => setAdminNotes(e.target.value)}
                                  className="w-full border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs bg-slate-50"
                                  placeholder="معدل التدفق أو تغير الاستجابة"
                                />
                              </div>
                            </div>

                            <div className="flex justify-end gap-2 text-xs">
                              <button
                                onClick={() => setAdministeringMedId(null)}
                                className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded font-medium"
                              >
                                إلغاء
                              </button>
                              <button
                                onClick={() => handleLogAdministration(med.id)}
                                className="px-3.5 py-1 bg-teal-600 hover:bg-teal-700 text-white rounded font-semibold flex items-center gap-1 shadow"
                              >
                                <Check className="h-3 w-3" />
                                تأكيد التمريض
                              </button>
                            </div>
                          </div>
                        )}

                        {/* List of past administrations */}
                        {med.administrationLog.length > 0 ? (
                          <div className="divide-y divide-slate-150 bg-white rounded-xl border border-slate-150 overflow-hidden text-xs">
                            {med.administrationLog.map((log) => {
                              const statusIcons = {
                                given: <span className="text-emerald-600 font-bold flex items-center gap-1 shrink-0"><CheckCircle className="h-3.5 w-3.5 text-emerald-500" /> تم الإعطاء</span>,
                                missed: <span className="text-amber-500 font-bold flex items-center gap-1 shrink-0"><AlertCircle className="h-3.5 w-3.5 text-amber-500" /> لم تقدم</span>,
                                refused: <span className="text-red-500 font-bold flex items-center gap-1 shrink-0"><XCircleIcon className="h-3.5 w-3.5 text-red-500" /> رفضت</span>
                              }[log.status];

                              // small custom function for XCircle avoid missing import
                              function XCircleIcon({ className }: { className?: string }) {
                                return (
                                  <span className={`text-[11px] font-bold text-red-600 ${className}`}>🅇</span>
                                );
                              }

                              return (
                                <div key={log.id} className="p-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2.5 hover:bg-slate-50/50">
                                  <div className="flex flex-wrap items-center gap-2">
                                    {statusIcons}
                                    <span className="text-slate-300">|</span>
                                    <span className="font-bold text-slate-700 font-sans">{log.givenBy}</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="text-slate-450 font-mono text-[10px]">{new Date(log.givenAt).toLocaleString('ar-SA')}</span>
                                    {log.notes && (
                                      <>
                                        <span className="text-slate-300">•</span>
                                        <span className="text-slate-500 italic bg-slate-50 px-2 py-0.5 rounded border border-slate-100">{log.notes}</span>
                                      </>
                                    )}
                                  </div>

                                  <button
                                    onClick={() => handleDeleteAdminLog(med.id, log.id)}
                                    className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded transition-all self-end sm:self-auto"
                                    title="حذف هذا الدخول"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="text-center p-4 bg-white/50 border border-slate-100 rounded-xl text-[10.5px] text-slate-400 font-sans">
                            لا يوجد أي جرعات تمريضية مسجلة بعد لهذا الدواء.
                          </div>
                        )}
                      </div>

                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-12 border border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-sans">
                  لم يتم وصف أو جدولة أي أدوية للمريض بعد. اضغط على الزر لإدارة الأدوية.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
