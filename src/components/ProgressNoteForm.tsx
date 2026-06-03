import React, { useState } from 'react';
import { ProgressNote } from '../types';
import { X, ClipboardCheck, Sparkles } from 'lucide-react';

interface ProgressNoteFormProps {
  onSave: (note: Omit<ProgressNote, 'id'>) => void;
  onCancel: () => void;
  currentDoctorName?: string;
}

export default function ProgressNoteForm({ onSave, onCancel, currentDoctorName = 'د. محمد مناوب' }: ProgressNoteFormProps) {
  const [writtenBy, setWrittenBy] = useState(currentDoctorName);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  
  // System ratings and notes
  const [respiratoryRating, setRespiratoryRating] = useState<ProgressNote['respiratoryRating']>('met');
  const [respiratoryNotes, setRespiratoryNotes] = useState('');

  const [cardiovascularRating, setCardiovascularRating] = useState<ProgressNote['cardiovascularRating']>('met');
  const [cardiovascularNotes, setCardiovascularNotes] = useState('');

  const [neurologicalRating, setNeurologicalRating] = useState<ProgressNote['neurologicalRating']>('met');
  const [neurologicalNotes, setNeurologicalNotes] = useState('');

  const [renalRating, setRenalRating] = useState<ProgressNote['renalRating']>('met');
  const [renalNotes, setRenalNotes] = useState('');

  const [gastrointestinalRating, setGastrointestinalRating] = useState<ProgressNote['gastrointestinalRating']>('met');
  const [gastrointestinalNotes, setGastrointestinalNotes] = useState('');

  const [otherNotes, setOtherNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!writtenBy.trim() || !respiratoryNotes.trim() || !cardiovascularNotes.trim()) {
      alert('يرجى كتابة اسم الموقع وتفاصيل الأنظمة على الأقل للجهازين التنفسي والقلبي لتوطيد تقييم العناية.');
      return;
    }

    onSave({
      date,
      writtenBy,
      respiratoryRating,
      respiratoryNotes,
      cardiovascularRating,
      cardiovascularNotes,
      neurologicalRating,
      neurologicalNotes,
      renalRating,
      renalNotes,
      gastrointestinalRating,
      gastrointestinalNotes,
      otherNotes
    });
  };

  const systemStatusOptions = [
    { value: 'met', label: 'مستقر / طبيعي (Met Goals)', color: 'border-emerald-200 bg-emerald-50 text-emerald-700' },
    { value: 'borderline', label: 'حذر / مراقبة (Borderline)', color: 'border-amber-200 bg-amber-50 text-amber-700' },
    { value: 'failing', label: 'فشل / تدهور (Failing / Crit)', color: 'border-red-200 bg-red-50 text-red-700' }
  ];

  return (
    <div id="progress-note-form" className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden max-w-3xl mx-auto my-4 animate-fade-in" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-5 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-white/10 rounded-lg">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">إضافة ورقة تطور سريري يومي (System Progress Note)</h3>
            <p className="text-indigo-100 text-xs mt-0.5">تقييم الأنظمة الحيوية الشامل للمريض في الرعاية الفائقة</p>
          </div>
        </div>
        <button 
          type="button" 
          onClick={onCancel}
          className="text-white/80 hover:text-white p-1 hover:bg-white/12 rounded-lg transition-all"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Core details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">اسم الطبيب / الأخصائي المعالج <span className="text-red-500">*</span></label>
            <input 
              type="text"
              value={writtenBy}
              onChange={(e) => setWrittenBy(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              placeholder="مثال: د. فيصل الحربي"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">التاريخ والوقت <span className="text-red-500">*</span></label>
            <input 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none font-mono"
              required
            />
          </div>
        </div>

        {/* System 1: Respiratory */}
        <div className="border border-slate-100 rounded-xl p-4 space-y-3.5 hover:border-slate-200 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500"></span>
              الجهاز التنفسي (Respiratory System) <span className="text-red-500">*</span>
            </h4>
            
            <div className="flex gap-1.5">
              {systemStatusOptions.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setRespiratoryRating(opt.value as any)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-all ${
                    respiratoryRating === opt.value ? opt.color + ' ring-2 ring-indigo-500/20' : 'border-slate-200 text-slate-400 bg-white hover:bg-slate-50'
                  }`}
                >
                  {opt.label.split('(')[0]}
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={respiratoryNotes}
            onChange={(e) => setRespiratoryNotes(e.target.value)}
            className="w-full border border-slate-150 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none h-16"
            placeholder="أدخل نمط التهوية، معايير الأكسجين، أصوات الرئة، الغازات الشريانية المرتبطة للتنفس..."
            required
          />
        </div>

        {/* System 2: Cardiovascular */}
        <div className="border border-slate-100 rounded-xl p-4 space-y-3.5 hover:border-slate-200 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
              القلب والأوعية الدموية (Cardiovascular) <span className="text-red-500">*</span>
            </h4>
            
            <div className="flex gap-1.5">
              {systemStatusOptions.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setCardiovascularRating(opt.value as any)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-all ${
                    cardiovascularRating === opt.value ? opt.color + " ring-2 ring-indigo-500/20" : "border-slate-200 text-slate-400 bg-white hover:bg-slate-50"
                  }`}
                >
                  {opt.label.split('(')[0]}
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={cardiovascularNotes}
            onChange={(e) => setCardiovascularNotes(e.target.value)}
            className="w-full border border-slate-150 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none h-16"
            placeholder="ضغط الدم، النبض، النظم على تخطيط القلب، استخدام المقبض الوعائي أو المدعمات..."
            required
          />
        </div>

        {/* System 3: Neurological */}
        <div className="border border-slate-100 rounded-xl p-4 space-y-3.5 hover:border-slate-200 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
              الجهاز العصبي والدرية (Neurological / Sedation)
            </h4>
            
            <div className="flex gap-1.5">
              {systemStatusOptions.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setNeurologicalRating(opt.value as any)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-all ${
                    neurologicalRating === opt.value ? opt.color + " ring-2 ring-indigo-500/20" : "border-slate-200 text-slate-400 bg-white hover:bg-slate-50"
                  }`}
                >
                  {opt.label.split('(')[0]}
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={neurologicalNotes}
            onChange={(e) => setNeurologicalNotes(e.target.value)}
            className="w-full border border-slate-150 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none h-16"
            placeholder="درجة الوعي (GCS)، استجابة الحدقات، مقياس RASS، الأدوية المهدئة..."
          />
        </div>

        {/* System 4: Renal */}
        <div className="border border-slate-100 rounded-xl p-4 space-y-3.5 hover:border-slate-200 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
              الكلى والبول والشواهد (Renal / Electrolytes)
            </h4>
            
            <div className="flex gap-1.5">
              {systemStatusOptions.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setRenalRating(opt.value as any)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-all ${
                    renalRating === opt.value ? opt.color + " ring-2 ring-indigo-500/20" : "border-slate-200 text-slate-400 bg-white hover:bg-slate-50"
                  }`}
                >
                  {opt.label.split('(')[0]}
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={renalNotes}
            onChange={(e) => setRenalNotes(e.target.value)}
            className="w-full border border-slate-150 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none h-16"
            placeholder="الوارد والصادر (I/O Balance)، صبيب البول لكل ساعة، الفحوصات الكلوية كاليوريا والكرياتينين..."
          />
        </div>

        {/* System 5: Gastrointestinal */}
        <div className="border border-slate-100 rounded-xl p-4 space-y-3.5 hover:border-slate-200 transition-colors">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2">
            <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              الجهاز الهضمي والتغذية (GI / Nutrition)
            </h4>
            
            <div className="flex gap-1.5">
              {systemStatusOptions.map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setGastrointestinalRating(opt.value as any)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-all ${
                    gastrointestinalRating === opt.value ? opt.color + " ring-2 ring-indigo-500/20" : "border-slate-200 text-slate-400 bg-white hover:bg-slate-50"
                  }`}
                >
                  {opt.label.split('(')[0]}
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={gastrointestinalNotes}
            onChange={(e) => setGastrointestinalNotes(e.target.value)}
            className="w-full border border-slate-150 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none h-16"
            placeholder="وضعية التغذية (أنبوب NGT، فموي، وريدي)، أصوات الأمعاء، تقبل الطعام، الإمساك أو الإسهال..."
          />
        </div>

        {/* Other / General Notes */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">ملاحظات عامة أخرى (التوصيات، الفحوصات المرجوة، مراجعات الاستشارات)</label>
          <textarea
            value={otherNotes}
            onChange={(e) => setOtherNotes(e.target.value)}
            className="w-full border border-slate-200 rounded-lg p-2.5 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none h-20"
            placeholder="أضف أي تفاصيل غير مصنفة مثل المزارع الحيوية المعلقة، الاستشارات الطبية من الأقسام الأخرى..."
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3.5 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
          >
            إلغاء الأمر
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors shadow flex items-center gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5" />
            حفظ الورقة اليومية
          </button>
        </div>
      </form>
    </div>
  );
}
