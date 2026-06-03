import React, { useState } from 'react';
import { Patient, VitalSignRecord } from '../types';
import { 
  Activity, Thermometer, Heart, Wind, Plus, Trash2, 
  Clock, User, TrendingUp, AlertCircle, CheckCircle, Info
} from 'lucide-react';

interface VitalSignsTabProps {
  patient: Patient;
  onUpdatePatient: (updatedPatient: Patient) => void;
}

export default function VitalSignsTab({ patient, onUpdatePatient }: VitalSignsTabProps) {
  const vitals: VitalSignRecord[] = patient.vitalSigns || [];
  
  // Form State
  const [showLogForm, setShowLogForm] = useState(false);
  const [systolic, setSystolic] = useState('120');
  const [diastolic, setDiastolic] = useState('80');
  const [heartRate, setHeartRate] = useState('80');
  const [oxygenSaturation, setOxygenSaturation] = useState('98');
  const [temperature, setTemperature] = useState('37.0');
  const [loggedBy, setLoggedBy] = useState('ممرضة مناوبة: سارة الزهراني');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  // Get status color functions
  const getSpO2Status = (val: number) => {
    if (val <= 90) return { label: 'حرج / نقص أكسجة', bg: 'bg-red-50 border-red-200 text-red-700', dot: 'bg-red-500' };
    if (val <= 94) return { label: 'حذر / مراقبة', bg: 'bg-amber-50 border-amber-200 text-amber-700', dot: 'bg-amber-500' };
    return { label: 'طبيعي آمن', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700', dot: 'bg-emerald-500' };
  };

  const getHRStatus = (val: number) => {
    if (val < 50 || val > 120) return { label: 'حرج / غير طبيعي', bg: 'bg-red-50 border-red-200 text-red-700', dot: 'bg-red-500' };
    if (val < 60 || val > 100) return { label: 'حذر / مراقبة', bg: 'bg-amber-50 border-amber-200 text-amber-700', dot: 'bg-amber-500' };
    return { label: 'طبيعي آمن', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700', dot: 'bg-emerald-500' };
  };

  const getBPStatus = (bpStr: string) => {
    const parts = bpStr.split('/');
    const sys = parseInt(parts[0] || '0');
    const dia = parseInt(parts[1] || '0');
    if (sys < 90 || sys >= 160 || dia < 50 || dia >= 100) {
      return { label: 'حرج (غير مستقر)', bg: 'bg-red-50 border-red-200 text-red-700', dot: 'bg-red-500' };
    }
    if ((sys >= 140 && sys < 160) || (dia >= 90 && dia < 100) || sys < 100) {
      return { label: 'حذر / مراقبة', bg: 'bg-amber-50 border-amber-200 text-amber-700', dot: 'bg-amber-500' };
    }
    return { label: 'طبيعي آمن', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700', dot: 'bg-emerald-500' };
  };

  const getTempStatus = (val?: number) => {
    if (!val) return { label: '-', bg: 'bg-slate-50 border-slate-200 text-slate-700', dot: 'bg-slate-500' };
    if (val >= 38.0 || val < 36.0) return { label: 'حمى / حرارة حرج', bg: 'bg-red-50 border-red-200 text-red-700', dot: 'bg-red-500' };
    if (val >= 37.5 && val < 38.0) return { label: 'ارتفاع طفيف', bg: 'bg-amber-50 border-amber-200 text-amber-700', dot: 'bg-amber-500' };
    return { label: 'طبيعي آمن', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700', dot: 'bg-emerald-500' };
  };

  // Latest Vitals
  const latest = vitals[0] || null;

  // Handle Save
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const sysNum = parseInt(systolic);
    const diaNum = parseInt(diastolic);
    const hrNum = parseInt(heartRate);
    const spo2Num = parseInt(oxygenSaturation);
    const tempNum = parseFloat(temperature);

    if (isNaN(sysNum) || isNaN(diaNum) || sysNum <= 0 || diaNum <= 0) {
      setFormError('الرجاء إدخال ضغط دم صحيح، مثل 120/80');
      return;
    }
    if (isNaN(hrNum) || hrNum < 20 || hrNum > 250) {
      setFormError('الرجاء إدخال نبض قلب منطقي بين 20 و 250 نبضة/دقيقة');
      return;
    }
    if (isNaN(spo2Num) || spo2Num < 0 || spo2Num > 100) {
      setFormError('الرجاء إدخال نسبة تشبع بالأكسجين بين 0% و 100%');
      return;
    }
    if (isNaN(tempNum) || tempNum < 30 || tempNum > 45) {
      setFormError('الرجاء إدخال درجة حرارة صحيحة بالدرجات المئوية');
      return;
    }
    if (!loggedBy.trim()) {
      setFormError('الرجاء كتابة اسم المسؤول المدخل للعلامات الحيوية');
      return;
    }

    const newRecord: VitalSignRecord = {
      id: 'vs-' + Date.now(),
      timestamp: new Date().toISOString(),
      bloodPressure: `${sysNum}/${diaNum}`,
      heartRate: hrNum,
      oxygenSaturation: spo2Num,
      temperature: tempNum,
      loggedBy: loggedBy.trim(),
      notes: notes.trim() || undefined
    };

    const updatedPatient: Patient = {
      ...patient,
      vitalSigns: [newRecord, ...vitals]
    };

    onUpdatePatient(updatedPatient);
    
    // Reset form
    setNotes('');
    setShowLogForm(false);
  };

  // Delete Record
  const handleDelete = (id: string) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا السجل للعلامات الحيوية؟')) return;
    const updatedPatient: Patient = {
      ...patient,
      vitalSigns: vitals.filter(v => v.id !== id)
    };
    onUpdatePatient(updatedPatient);
  };

  // Prepare trend data (max 8 records, oldest to newest)
  const trendRecords = [...vitals].reverse().slice(-8);

  return (
    <div className="space-y-6">
      
      {/* Latest Vitals Summarized Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Blood Pressure Card */}
        <div className="bg-white rounded-xl border border-slate-150 p-4 shadow-xs hover:shadow-sm transition-all relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 block font-sans">ضغط الدم الشرياني (BP)</span>
              <span className="text-2xl font-black font-sans text-slate-800 tracking-tight">
                {latest ? latest.bloodPressure : '---/---'}
              </span>
              <span className="text-[10px] text-slate-400 block font-sans">ملم زئبقي</span>
            </div>
            <div className="p-2.5 bg-rose-50 border border-rose-100 rounded-xl text-rose-500 shrink-0">
              <Heart className="h-5 w-5" />
            </div>
          </div>
          {latest && (
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${getBPStatus(latest.bloodPressure).bg}`}>
                <span className={`w-1 h-1 rounded-full ${getBPStatus(latest.bloodPressure).dot}`}></span>
                {getBPStatus(latest.bloodPressure).label}
              </span>
              <span className="text-[9.5px] text-slate-400 font-mono">منذ {new Date(latest.timestamp).toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'})}</span>
            </div>
          )}
        </div>

        {/* Heart Rate Card */}
        <div className="bg-white rounded-xl border border-slate-150 p-4 shadow-xs hover:shadow-sm transition-all relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 block font-sans">معدل ضربات القلب (HR)</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black font-sans text-slate-800 tracking-tight">
                  {latest ? latest.heartRate : '---'}
                </span>
                <span className="text-[10px] text-slate-500 font-sans">نبضة/د</span>
              </div>
              <span className="text-[10px] text-slate-400 block font-sans">نظم جيبي طبيعي (60-100)</span>
            </div>
            <div className="p-2.5 bg-red-50 border border-red-100 rounded-xl text-red-500 shrink-0 animate-pulse">
              <Activity className="h-5 w-5" />
            </div>
          </div>
          {latest && (
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${getHRStatus(latest.heartRate).bg}`}>
                <span className={`w-1 h-1 rounded-full ${getHRStatus(latest.heartRate).dot}`}></span>
                {getHRStatus(latest.heartRate).label}
              </span>
              <span className="text-[9.5px] text-slate-400 font-mono">منذ {new Date(latest.timestamp).toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'})}</span>
            </div>
          )}
        </div>

        {/* Oxygen Saturation Card */}
        <div className="bg-white rounded-xl border border-slate-150 p-4 shadow-xs hover:shadow-sm transition-all relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 block font-sans">تشبع الأكسجين (O2 Sat / SpO2)</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black font-sans text-slate-800 tracking-tight">
                  {latest ? latest.oxygenSaturation : '---'}
                </span>
                <span className="text-[10px] text-slate-500 font-sans">%</span>
              </div>
              <span className="text-[10px] text-slate-400 block font-sans">النسبة المستهدفة (&gt;=95%)</span>
            </div>
            <div className="p-2.5 bg-sky-50 border border-sky-100 rounded-xl text-sky-500 shrink-0">
              <Wind className="h-5 w-5" />
            </div>
          </div>
          {latest && (
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${getSpO2Status(latest.oxygenSaturation).bg}`}>
                <span className={`w-1 h-1 rounded-full ${getSpO2Status(latest.oxygenSaturation).dot}`}></span>
                {getSpO2Status(latest.oxygenSaturation).label}
              </span>
              <span className="text-[9.5px] text-slate-400 font-mono">منذ {new Date(latest.timestamp).toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'})}</span>
            </div>
          )}
        </div>

        {/* Temperature Card */}
        <div className="bg-white rounded-xl border border-slate-150 p-4 shadow-xs hover:shadow-sm transition-all relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-slate-400 block font-sans">درجة حرارة الجسم (Temp)</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black font-sans text-slate-800 tracking-tight">
                  {latest && latest.temperature ? latest.temperature.toFixed(1) : '---.-'}
                </span>
                <span className="text-[10px] text-slate-500 font-sans">°م</span>
              </div>
              <span className="text-[10px] text-slate-400 block font-sans">الطبيعي (36.5 - 37.4)</span>
            </div>
            <div className="p-2.5 bg-amber-50 border border-amber-100 rounded-xl text-amber-500 shrink-0">
              <Thermometer className="h-5 w-5" />
            </div>
          </div>
          {latest && (
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${getTempStatus(latest.temperature).bg}`}>
                <span className={`w-1 h-1 rounded-full ${getTempStatus(latest.temperature).dot}`}></span>
                {getTempStatus(latest.temperature).label}
              </span>
              <span className="text-[9.5px] text-slate-400 font-mono">منذ {new Date(latest.timestamp).toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'})}</span>
            </div>
          )}
        </div>

      </div>

      {/* Quick Visual Line Graph (Native SVG) */}
      {trendRecords.length > 1 && (
        <div className="bg-slate-50 rounded-2xl border border-slate-200/60 p-5 space-y-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <div>
              <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1.5 font-sans">
                <TrendingUp className="h-4 w-4 text-emerald-600" />
                المنحنى البياني الساعي للتطور (سياق آخر 8 قراءات)
              </h4>
              <p className="text-[10px] text-slate-400 font-sans mt-0.5">معدل نبضات القلب باللون الأحمر، مع تتبع نسبة تشبع الأكسجين بالأزرق</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-bold font-sans">
              <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-rose-500 rounded-full inline-block"></span> نبضات القلب (HR)</span>
              <span className="flex items-center gap-1"><span className="w-2.5 h-0.5 bg-sky-500 rounded-full inline-block"></span> تشبع الأكسجين (SpO2)</span>
            </div>
          </div>

          <div className="relative h-28 w-full bg-white rounded-xl border border-slate-150/50 p-2 overflow-hidden">
            <svg viewBox="0 0 500 100" className="w-full h-full" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="0" y1="20" x2="500" y2="20" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="80" x2="500" y2="80" stroke="#f1f5f9" strokeWidth="1" />

              {/* Draw HR Line (Rose red) */}
              <polyline
                fill="none"
                stroke="#f43f5e"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={trendRecords.map((rec, i) => {
                  const x = 30 + (i * 440) / (trendRecords.length - 1);
                  // HR ranges 40 to 140 -> map to 85 to 15
                  const val = Math.min(Math.max(rec.heartRate, 40), 140);
                  const y = 85 - ((val - 40) * 70) / 100;
                  return `${x},${y}`;
                }).join(' ')}
              />

              {/* Draw SpO2 Line (Sky blue) */}
              <polyline
                fill="none"
                stroke="#0ea5e9"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={trendRecords.map((rec, i) => {
                  const x = 30 + (i * 440) / (trendRecords.length - 1);
                  // SpO2 ranges 80 to 100 -> map to 85 to 15
                  const val = Math.min(Math.max(rec.oxygenSaturation, 80), 100);
                  const y = 85 - ((val - 80) * 70) / 20;
                  return `${x},${y}`;
                }).join(' ')}
              />

              {/* Data points for HR */}
              {trendRecords.map((rec, i) => {
                const x = 30 + (i * 440) / (trendRecords.length - 1);
                const hrVal = Math.min(Math.max(rec.heartRate, 40), 140);
                const hrY = 85 - ((hrVal - 40) * 70) / 100;

                const spo2Val = Math.min(Math.max(rec.oxygenSaturation, 80), 100);
                const spo2Y = 85 - ((spo2Val - 80) * 70) / 20;

                return (
                  <g key={`pts-${i}`} className="cursor-pointer group">
                    <circle cx={x} cy={hrY} r="3" fill="#f43f5e" />
                    <circle cx={x} cy={spo2Y} r="3" fill="#0ea5e9" />
                    <text x={x} y={hrY - 6} fill="#ec4899" fontSize="6.5" fontWeight="bold" textAnchor="middle" className="font-mono">
                      {rec.heartRate}
                    </text>
                    <text x={x} y={spo2Y + 10} fill="#0284c7" fontSize="6.5" fontWeight="bold" textAnchor="middle" className="font-mono">
                      {rec.oxygenSaturation}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="flex justify-between px-6 text-[9.5px] text-slate-400 font-mono">
            <span>{new Date(trendRecords[0].timestamp).toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'})} (أقدم)</span>
            <span>{trendRecords.length} قراءات حيوية متسلسلة</span>
            <span>{new Date(trendRecords[trendRecords.length - 1].timestamp).toLocaleTimeString('ar-SA', {hour: '2-digit', minute:'2-digit'})} (الآن)</span>
          </div>
        </div>
      )}

      {/* Main Grid: Form on the right, history logs list on the left */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Form panel to log vital sign */}
        <div className="lg:col-span-1 space-y-4">
          
          <button
            onClick={() => setShowLogForm(!showLogForm)}
            className="w-full px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5 font-bold text-xs"
            id="toggle-vital-form-btn"
          >
            <Plus className="h-4.5 w-4.5" />
            {showLogForm ? 'إخفاء لوحة الإدخال' : 'تسجيل قراءة حيوية جديدة'}
          </button>

          {(showLogForm || vitals.length === 0) && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 animate-fade-in">
              <div className="border-b border-slate-200 pb-2.5">
                <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1.5 font-sans">
                  <Clock className="h-4 w-4 text-indigo-500" />
                  بيانات القياس الساعي المعتمد
                </h3>
                <p className="text-[10px] text-slate-400 font-sans mt-0.5">تأكد من معايرة الأجهزة السريرية قبل الضخ</p>
              </div>

              {formError && (
                <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-red-650 flex items-start gap-2 text-xs font-medium">
                  <AlertCircle className="h-4.5 w-4.5 shrink-0 text-red-550 mt-0.5" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleSave} className="space-y-4 text-xs font-sans">
                
                {/* BP input */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">ضغط الدم الانقباضي (ملم زئبقي) <span className="text-red-500">*</span></label>
                    <input
                      type="number"
                      required
                      min="40"
                      max="300"
                      value={systolic}
                      onChange={(e) => setSystolic(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 bg-white font-mono text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">ضغط الدم الانبساطي <span className="text-red-500">*</span></label>
                    <input
                      type="number"
                      required
                      min="20"
                      max="200"
                      value={diastolic}
                      onChange={(e) => setDiastolic(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 bg-white font-mono text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* HR & SpO2 */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">ضربات القلب (نبضة/د) <span className="text-red-500">*</span></label>
                    <input
                      type="number"
                      required
                      min="20"
                      max="250"
                      value={heartRate}
                      onChange={(e) => setHeartRate(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 bg-white font-mono text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">نسبة تشبع الأكسجين (%) <span className="text-red-500">*</span></label>
                    <input
                      type="number"
                      required
                      min="30"
                      max="100"
                      value={oxygenSaturation}
                      onChange={(e) => setOxygenSaturation(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 bg-white font-mono text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Temperature */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">درجة الحرارة (°مئوية)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="32"
                    max="45"
                    value={temperature}
                    onChange={(e) => setTemperature(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 bg-white font-mono text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                {/* Staff Name */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">تم إدخاله بواسطة (الممرض/الطبيب) <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={loggedBy}
                    onChange={(e) => setLoggedBy(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 bg-white text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1">ملاحظات التقييم أو الأعراض السريرية المعاينة</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="مثل: المريض نائم، على مقوية ضغط، إلخ..."
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 bg-white text-slate-800 resize-none focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-sm transition-all text-center"
                    id="submit-vital-signs-btn"
                  >
                    حفظ السجل الساعي
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowLogForm(false)}
                    className="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-650 font-bold rounded-lg transition-all"
                  >
                    إلغاء
                  </button>
                </div>

              </form>
            </div>
          )}

          {/* Guidelines info card */}
          <div className="bg-indigo-50/40 border border-indigo-100 rounded-2xl p-4 space-y-2 text-xs font-sans text-indigo-900">
            <h5 className="font-bold flex items-center gap-1.5"><Info className="h-4 w-4 shrink-0 text-indigo-500" /> ميثاق مراقبة مرضى ICU</h5>
            <p className="text-[11px] leading-relaxed opacity-90">تبق العلامات الحيوية خط الدفاع الأول لمراقبة حالات التدهور المفاجئ. تجب مراجعة وتوثيق ضغط الدم الانقباضي ونبضات القلب والتشبع الساعي للمريض بمعدل لا يقل عن قراءة كل 60 دقيقة.</p>
          </div>
        </div>

        {/* Vital Signs Timeline History */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-150 p-5 space-y-4">
            
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-xs font-black text-slate-800">سجل التتبع الزمني التفصيلي للعلامات الحيوية</h3>
                <p className="text-[10px] text-slate-400 font-sans mt-0.5">مرتبة تنازلياً حسب توقيت التسجيل السريري (الأحدث أولاً)</p>
              </div>
              <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg font-mono font-bold">
                إجمالي السجلات: {vitals.length}
              </span>
            </div>

            {vitals.length > 0 ? (
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {vitals.map((rec) => {
                  const bpInfo = getBPStatus(rec.bloodPressure);
                  const hrInfo = getHRStatus(rec.heartRate);
                  const spo2Info = getSpO2Status(rec.oxygenSaturation);
                  const tempInfo = getTempStatus(rec.temperature);

                  return (
                    <div key={rec.id} className="p-4 bg-slate-50/50 border border-slate-150 rounded-xl hover:border-slate-200 hover:bg-white transition-all space-y-3 relative group">
                      
                      {/* Top Bar with Reporter / Time */}
                      <div className="flex justify-between items-center text-[10.5px] border-b border-slate-100 pb-1.5 font-sans">
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          <span className="font-bold text-slate-600 font-mono">
                            {new Date(rec.timestamp).toLocaleString('ar-SA')}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 font-bold text-slate-600">
                            <User className="h-3.5 w-3.5 text-slate-400" />
                            {rec.loggedBy}
                          </span>
                          <button
                            onClick={() => handleDelete(rec.id)}
                            className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded transition-all"
                            title="حذف القراءة"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Vital Specs Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-sans">
                        
                        {/* BP Spec */}
                        <div className="bg-white p-2.5 rounded-lg border border-slate-150 flex flex-col justify-between">
                          <span className="text-[10px] text-slate-400 font-bold block">ضغط الدم</span>
                          <span className="text-sm font-black text-slate-800 font-mono mt-0.5">{rec.bloodPressure}</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md mt-1 self-start ${bpInfo.bg}`}>
                            {bpInfo.label}
                          </span>
                        </div>

                        {/* HR Spec */}
                        <div className="bg-white p-2.5 rounded-lg border border-slate-150 flex flex-col justify-between">
                          <span className="text-[10px] text-slate-400 font-bold block">ضربات القلب</span>
                          <span className="text-sm font-black text-slate-800 font-mono mt-0.5">{rec.heartRate} <span className="text-[10px] font-normal font-sans text-slate-500">ن/د</span></span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md mt-1 self-start ${hrInfo.bg}`}>
                            {hrInfo.label}
                          </span>
                        </div>

                        {/* SpO2 Spec */}
                        <div className="bg-white p-2.5 rounded-lg border border-slate-150 flex flex-col justify-between">
                          <span className="text-[10px] text-slate-400 font-bold block">تشبع الأكسجين</span>
                          <span className="text-sm font-black text-slate-800 font-mono mt-0.5">{rec.oxygenSaturation} <span className="text-[10px] font-normal font-sans text-slate-500">%</span></span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md mt-1 self-start ${spo2Info.bg}`}>
                            {spo2Info.label}
                          </span>
                        </div>

                        {/* Temperature Spec */}
                        <div className="bg-white p-2.5 rounded-lg border border-slate-150 flex flex-col justify-between">
                          <span className="text-[10px] text-slate-400 font-bold block">درجة الحرارة</span>
                          <span className="text-sm font-black text-slate-800 font-mono mt-0.5">{rec.temperature ? `${rec.temperature.toFixed(1)} °م` : '--.-'}</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md mt-1 self-start ${tempInfo.bg}`}>
                            {tempInfo.label}
                          </span>
                        </div>

                      </div>

                      {/* Small Clinical notes */}
                      {rec.notes && (
                        <div className="bg-white p-2.5 rounded-lg border border-slate-100 text-[11px] text-slate-500 leading-normal font-sans italic">
                          <span className="font-bold text-slate-600 not-italic">ملاحظة الكادر: </span>
                          {rec.notes}
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center p-12 border border-dashed border-slate-200 rounded-2xl text-slate-400 text-xs font-sans">
                لا توجد قياسات مسجلة بعد للمريض. يمكنك استخدام النموذج الجانبي لتسويغ الجداول الزمنية.
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
