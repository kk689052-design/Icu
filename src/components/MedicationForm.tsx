import React, { useState } from 'react';
import { Medication } from '../types';
import { X, Pill, FlaskConical, Sparkles } from 'lucide-react';

interface MedicationFormProps {
  onSave: (medication: Omit<Medication, 'id' | 'administrationLog'>) => void;
  onCancel: () => void;
}

const MEDICINE_PRESETS = [
  { name: 'Norepinephrine Infusion (نورأدرينالين)', dose: '0.05 - 0.2 mcg/kg/min', route: 'تسريب وريدي مستمر (CVC)', frequency: 'مستمر' },
  { name: 'Meropenem IV (ميروبينيم)', dose: '1 غرام أو 2 غرام', route: 'حقن وريدي', frequency: 'كل 8 ساعات' },
  { name: 'Regular Insulin (أنسولين مائي)', dose: '2 - 10 units/hr', route: 'مضخة وريدية كاملة', frequency: 'مستمر وفق تحليل السكر' },
  { name: 'Enoxaparin (إينوكسابارين ليفونوكس)', dose: '40 ملغ', route: 'حقن تحت الجلد', frequency: 'مرة واحدة يومياً' },
  { name: 'Fentanyl IV Infusion (فنتانيل)', dose: '25 - 100 mcg/hr', route: 'حقن وريدي مستمر وبطيء', frequency: 'مستمر' },
  { name: 'Metoprolol (ميتوبرولول)', dose: '25 ملغ', route: 'عن طريق الفم', frequency: 'مرة أو مرتين يومياً' },
  { name: 'Propofol Infusion (بروبوفول)', dose: '10 - 50 mcg/kg/min', route: 'مضخة وريدية مركزية', frequency: 'مستمر' },
  { name: 'Pantoprazole IV (بانتوبرازول لحماية المعدة)', dose: '40 ملغ', route: 'حقن وريدي مباشر', frequency: 'مرة واحدة يومياً' }
];

export default function MedicationForm({ onSave, onCancel }: MedicationFormProps) {
  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [frequency, setFrequency] = useState('كل 12 ساعة');
  const [route, setRoute] = useState('حقن وريدي');
  const [status, setStatus] = useState<Medication['status']>('active');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  const handleApplyPreset = (m: typeof MEDICINE_PRESETS[0]) => {
    setName(m.name);
    setDose(m.dose);
    setRoute(m.route);
    setFrequency(m.frequency);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dose.trim()) {
      alert('يرجى ملء الحقول الإلزامية: اسم الدواء والجرعة المقررة.');
      return;
    }

    onSave({
      name,
      dose,
      frequency,
      route,
      status,
      startDate,
      notes: notes.trim() || undefined
    });
  };

  return (
    <div id="medication-form" className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden max-w-xl mx-auto my-4 animate-fade-in" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 to-emerald-700 text-white p-5 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-white/10 rounded-lg">
            <Pill className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">إدخال دواء جديد في الخطة العلاجية</h3>
            <p className="text-teal-100 text-xs mt-0.5">جدولة دواء أو محلول تسريب وريدي للمريض الفائق</p>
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

      {/* presets */}
      <div className="p-4 bg-slate-50 border-b border-slate-100">
        <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-2 font-sans">أدوية شائعة بالعناية (Common Presets):</span>
        <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
          {MEDICINE_PRESETS.map((m) => (
            <button
              key={m.name}
              type="button"
              onClick={() => handleApplyPreset(m)}
              className="px-2 py-1 text-[10px] bg-white hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 text-slate-600 border border-slate-200 rounded-lg font-medium transition-all"
            >
              {m.name.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">اسم العلاج / المحلول الوريدي <span className="text-red-500">*</span></label>
          <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none font-medium"
            placeholder="مثال: Meropenem IV أو Norepinephrine Infusion"
            id="medication-name-input"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">الجرعة المحددة <span className="text-red-500">*</span></label>
            <input 
              type="text"
              value={dose}
              onChange={(e) => setDose(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none"
              placeholder="مثال: 1 غرام، 420 ملغ، أو 0.1 مايكروغرام/كغم/د"
              id="medication-dose-input"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">طريقة الإعطاء (Route)</label>
            <select
              value={route}
              onChange={(e) => setRoute(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none text-slate-700"
            >
              <option value="حقن وريدي مباشر (IV Push)">حقن وريدي مباشر (IV Push)</option>
              <option value="تسريب وريدي بطيء (IV Infusion)">تسريب وريدي بطيء (IV Infusion)</option>
              <option value="قسطرة وريدية مركزية مستمرة">قسطرة وريدية مركزية مستمرة</option>
              <option value="حقن تحت الجلد (SC)">حقن تحت الجلد (SC)</option>
              <option value="عن طريق الفم (Oral)">عن طريق الفم (Oral)</option>
              <option value="عن طريق أنبوب التغذية المعوي">عن طريق أنبوب التغذية المعوي</option>
              <option value="بخاخ تنفسي أو استنشاق (Inhaler)">بخاخ تنفسي أو استنشاق (Inhaler)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">التكرار / التواتر (Frequency)</label>
            <input 
              type="text"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none"
              placeholder="مثال: كل 8 ساعات، مرة ليلاً، أو مستمر ومتغير بانتظام"
              id="medication-frequency-input"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">حالة الوصفة (Status)</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none text-slate-700"
            >
              <option value="active">مفعل ونشط (Active)</option>
              <option value="suspended">معلق مؤقتاً (Suspended)</option>
              <option value="discontinued">ملغى تماماً (Discontinued)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">تاريخ البدء</label>
            <input 
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none font-mono"
              id="medication-startdate-input"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">إرشادات إضافية أو محاذير التمريض</label>
          <input 
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-slate-50/50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-teal-500 focus:outline-none"
            placeholder="مثال: المراقبة لعلامات الحساسية، حمايته من الضوء، إلخ..."
            id="medication-notes-input"
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors"
          >
            إلغاء الأمر
          </button>
          <button
            type="submit"
            className="px-5 py-2 text-xs font-medium text-white bg-teal-600 hover:bg-teal-700 rounded-lg transition-colors shadow flex items-center gap-1.5"
          >
            <Sparkles className="h-3.5 w-3.5" />
            تأكيد وجدولة الدواء
          </button>
        </div>
      </form>
    </div>
  );
}
