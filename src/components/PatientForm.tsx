import React, { useState } from 'react';
import { Patient, PastHistoryItem } from '../types';
import { X, Plus, HeartPulse, Sparkles, PlusCircle } from 'lucide-react';

interface PatientFormProps {
  patient?: Patient; // if editing
  onSave: (patientData: Omit<Patient, 'id' | 'progressNotes' | 'labResults' | 'medications'> & { id?: string }) => void;
  onCancel: () => void;
}

export default function PatientForm({ patient, onSave, onCancel }: PatientFormProps) {
  const [name, setName] = useState(patient?.name || '');
  const [age, setAge] = useState<number | ''>(patient?.age || '');
  const [gender, setGender] = useState(patient?.gender || 'ذكر');
  const [bedNumber, setBedNumber] = useState(patient?.bedNumber || '');
  const [admissionDate, setAdmissionDate] = useState(patient?.admissionDate || new Date().toISOString().split('T')[0]);
  const [primaryDiagnosis, setPrimaryDiagnosis] = useState(patient?.primaryDiagnosis || '');
  const [status, setStatus] = useState<Patient['status']>(patient?.status || 'stable');
  
  // Present History items
  const [chiefComplaint, setChiefComplaint] = useState(patient?.presentHistory.chiefComplaint || '');
  const [historyOfPresentIllness, setHistoryOfPresentIllness] = useState(patient?.presentHistory.historyOfPresentIllness || '');
  const [erCourse, setErCourse] = useState(patient?.presentHistory.erCourse || '');
  const [allergies, setAllergies] = useState(patient?.presentHistory.allergies || '');

  // Past History list
  const [pastHistory, setPastHistory] = useState<PastHistoryItem[]>(patient?.pastHistory || []);
  const [newCondition, setNewCondition] = useState('');
  const [newYear, setNewYear] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const handleAddPastCondition = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCondition.trim()) return;
    const item: PastHistoryItem = {
      id: 'ph-' + Date.now(),
      condition: newCondition,
      year: newYear,
      notes: newNotes
    };
    setPastHistory([...pastHistory, item]);
    setNewCondition('');
    setNewYear('');
    setNewNotes('');
  };

  const handleRemovePastCondition = (id: string) => {
    setPastHistory(pastHistory.filter(item => item.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !bedNumber.trim() || !primaryDiagnosis.trim()) {
      alert('يرجى ملء الحقول الإلزامية: الاسم، رقم السرير، والتشخيص الرئيسي.');
      return;
    }

    onSave({
      id: patient?.id,
      name,
      age: Number(age) || 0,
      gender,
      bedNumber,
      admissionDate,
      primaryDiagnosis,
      status,
      pastHistory,
      presentHistory: {
        chiefComplaint,
        historyOfPresentIllness,
        erCourse,
        allergies
      }
    });
  };

  return (
    <div id="patient-form-container" className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden max-w-4xl mx-auto my-4 animate-fade-in" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/10 rounded-lg">
            <HeartPulse className="h-6 w-6" id="header-icon" />
          </div>
          <div>
            <h2 className="text-xl font-semibold font-sans">{patient ? 'تعديل بيانات مريض العناية' : 'تسجيل مريض جديد في الرعاية المركزة'}</h2>
            <p className="text-emerald-100 text-xs mt-0.5">أدخل التفاصيل الطبية والسريرية بدقة فائقة</p>
          </div>
        </div>
        <button 
          onClick={onCancel}
          className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/80 hover:text-white"
          title="إلغاء وإغلاق"
          id="close-button"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-8">
        {/* Section 1: Basic Info */}
        <div>
          <h3 className="text-md font-semibold text-slate-800 border-r-4 border-teal-500 pr-2 mb-4">1. معلومات الهوية والقبول (Basic Particulars)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">الاسم الكامل للمريض <span className="text-red-500">*</span></label>
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50"
                placeholder="مثال: أحمد عبد الله الشمري"
                id="patient-name-input"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">العمر <span className="text-red-500">*</span></label>
                <input 
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50"
                  placeholder="مثال: 45"
                  id="patient-age-input"
                  min="0"
                  max="130"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">الجنس <span className="text-red-500">*</span></label>
                <select 
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50"
                  id="patient-gender-select"
                >
                  <option value="ذكر">ذكر</option>
                  <option value="أنثى">أنثى</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">رقم السرير بالعناية <span className="text-red-500">*</span></label>
              <input 
                type="text"
                value={bedNumber}
                onChange={(e) => setBedNumber(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50"
                placeholder="مثال: ICU-B4"
                id="patient-bed-input"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">تاريخ الدخول لوحدة ICU <span className="text-red-500">*</span></label>
              <input 
                type="date"
                value={admissionDate}
                onChange={(e) => setAdmissionDate(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50"
                id="patient-admission-date"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">حالة المريض الحالية <span className="text-red-500">*</span></label>
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value as Patient['status'])}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50 font-medium"
                id="patient-status-select"
              >
                <option value="stable" className="text-emerald-600 font-semibold">مستقر (Stable)</option>
                <option value="guarded" className="text-amber-600 font-semibold">حذر / تحت المراقبة (Guarded)</option>
                <option value="critical" className="text-red-600 font-semibold">حرج للغاية (Critical)</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-medium text-slate-500 mb-1.5">التشخيص الطبي الرئيسي للقبول <span className="text-red-500">*</span></label>
              <input 
                type="text"
                value={primaryDiagnosis}
                onChange={(e) => setPrimaryDiagnosis(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50"
                placeholder="أدخل التشخيص المرضي الكامل (مثال: صدمة إنتانية ناتجة عن ذات الرئة الحادة)"
                id="patient-diagnosis-input"
                required
              />
            </div>
          </div>
        </div>

        {/* Section 2: Present History */}
        <div>
          <h3 className="text-md font-semibold text-slate-800 border-r-4 border-teal-500 pr-2 mb-4">2. القصة السريرية الحالية (History of Present Illness)</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">الشكوى الرئيسية للقبول (Chief Complaint)</label>
              <input 
                type="text"
                value={chiefComplaint}
                onChange={(e) => setChiefComplaint(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50"
                placeholder="الشكوى والسبب العاجل للمجيء للمستشفى"
                id="patient-complaint-input"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">قصة المرض الحالي (History of Present Illness)</label>
                <textarea 
                  value={historyOfPresentIllness}
                  onChange={(e) => setHistoryOfPresentIllness(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50 h-28"
                  placeholder="سرد تسلسلي لتطور الأعراض والحالة السريرية المرافقة..."
                  id="patient-hpi-input"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1.5">أحداث الطوارئ أو التدخلات الأولية (ER/Intervention Course)</label>
                <textarea 
                  value={erCourse}
                  onChange={(e) => setErCourse(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50 h-28"
                  placeholder="التنبيب، الصدمات الكهربائية، المزارع الحيوية، سوائل سريعة..."
                  id="patient-er-course-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">الحساسية المعروفة (Allergies)</label>
              <input 
                type="text"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50/50"
                placeholder="حساسية للمضادات الحيوية (مثلاً البنسلين الباقي) أو الأطعمة، أو اكتب 'لا توجد حساسية معروفة NKDA'"
                id="patient-allergies-input"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Past Medical History */}
        <div>
          <h3 className="text-md font-semibold text-slate-800 border-r-4 border-teal-500 pr-2 mb-2">3. التاريخ الطبي والجراحي السابق (Past Medical History)</h3>
          <p className="text-xs text-slate-400 mb-4 font-sans">الأمراض المزمنة، العمليات الجراحية السابقة، حوادث طبية كبرى</p>
          
          {/* Current list */}
          {pastHistory.length > 0 ? (
            <div className="mb-4 bg-slate-50 rounded-xl border border-slate-100 divide-y divide-slate-200/60" id="past-history-list">
              {pastHistory.map((item) => (
                <div key={item.id} className="p-3.5 flex justify-between items-start gap-4 text-sm">
                  <div className="flex-1">
                    <div className="flex gap-2 items-center">
                      <span className="font-semibold text-slate-700">{item.condition}</span>
                      {item.year && <span className="text-xs text-slate-400 bg-slate-200/50 px-2 py-0.5 rounded-full font-mono">{item.year}</span>}
                    </div>
                    {item.notes && <p className="text-xs text-slate-500 mt-1">{item.notes}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemovePastCondition(item.id)}
                    className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded-lg transition-colors"
                    title="حذف هذا البند"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-slate-200 rounded-xl p-6 text-center text-slate-400 text-xs mb-4 font-sans">
              لا توجد أمراض أو سوابق مسجلة بعد. استخدم النموذج أدناه لإضافة سوابق مرضية.
            </div>
          )}

          {/* Inline Form to add past condition */}
          <div className="bg-slate-50/50 rounded-xl p-4 border border-slate-150/50">
            <h4 className="text-xs font-semibold text-slate-600 mb-3 flex items-center gap-1.5">
              <PlusCircle className="h-4 w-4 text-teal-600" /> إضافة سابقة مرضية جديدة:
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-3">
              <input 
                type="text"
                value={newCondition}
                onChange={(e) => setNewCondition(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                placeholder="المرض أو العملية (مثال: قصور القلب الاحتقاني)"
                id="past-condition-input"
              />
              <input 
                type="text"
                value={newYear}
                onChange={(e) => setNewYear(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 font-mono"
                placeholder="السنة التقريبية (مثال: 2018)"
                id="past-year-input"
              />
              <input 
                type="text"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                placeholder="ملاحظات تفصيلية أو الأدوية الخاصة بالحالة"
                id="past-notes-input"
              />
            </div>
            <button
              type="button"
              onClick={handleAddPastCondition}
              disabled={!newCondition.trim()}
              className="bg-teal-50 text-teal-700 hover:bg-teal-100 disabled:opacity-50 disabled:pointer-events-none px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors"
              id="add-condition-button"
            >
              <Plus className="h-3.5 w-3.5" />
              أضف للقائمة
            </button>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4 items-center justify-end border-t border-slate-100 pt-6">
          <button 
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 text-sm font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100/80 rounded-xl transition-all"
            id="cancel-form-button"
          >
            إلغاء التعديل
          </button>
          <button 
            type="submit"
            className="px-6 py-2.5 text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 shadow-md hover:shadow-lg rounded-xl transition-all flex items-center gap-2"
            id="submit-form-button"
          >
            <Sparkles className="h-4 w-4" />
            {patient ? 'حفظ التحديثات' : 'تسجيل المريض كلياً في العناية'}
          </button>
        </div>
      </form>
    </div>
  );
}
