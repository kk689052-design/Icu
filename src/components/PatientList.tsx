import React, { useState } from 'react';
import { Patient } from '../types';
import { Search, UserPlus, HeartPulse, Trash2, Calendar, Stethoscope, AlertTriangle, CheckCircle, HelpCircle } from 'lucide-react';

interface PatientListProps {
  patients: Patient[];
  onSelectPatient: (id: string) => void;
  onAddPatient: () => void;
  onDeletePatient: (id: string) => void;
}

export default function PatientList({ patients, onSelectPatient, onAddPatient, onDeletePatient }: PatientListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Compute stats
  const totalCount = patients.length;
  const criticalCount = patients.filter(p => p.status === 'critical').length;
  const guardedCount = patients.filter(p => p.status === 'guarded').length;
  const stableCount = patients.filter(p => p.status === 'stable').length;

  // Filter patients
  const filteredPatients = patients.filter(p => {
    const matchesSearch = p.name.includes(searchQuery) || 
                          p.bedNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.primaryDiagnosis.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || p.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Patient['status']) => {
    switch (status) {
      case 'critical':
        return <span className="px-2.5 py-1 text-[10.5px] bg-red-100 text-red-700 font-bold border border-red-200 rounded-full flex items-center gap-1">● حرج حاد</span>;
      case 'guarded':
        return <span className="px-2.5 py-1 text-[10.5px] bg-amber-100 text-amber-700 font-bold border border-amber-200 rounded-full flex items-center gap-1">● مستقر حذر</span>;
      default:
        return <span className="px-2.5 py-1 text-[10.5px] bg-emerald-100 text-emerald-700 font-bold border border-emerald-200 rounded-full flex items-center gap-1">● مستقر</span>;
    }
  };

  const getStatusColorCard = (status: Patient['status']) => {
    switch (status) {
      case 'critical':
        return 'border-r-4 border-r-red-500 hover:border-red-400';
      case 'guarded':
        return 'border-r-4 border-r-amber-500 hover:border-amber-400';
      default:
        return 'border-r-4 border-r-emerald-500 hover:border-emerald-400';
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      
      {/* Dynamic Bento Panel statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="stats-dashboard-grid">
        
        {/* Stat 1: Total */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4.5 space-y-1 relative overflow-hidden">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">إجمالي مرضى الرعاية الحالية</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold font-mono text-slate-800">{totalCount}</span>
            <div className="p-2 bg-slate-50 border border-slate-100 text-slate-600 rounded-lg">
              <HeartPulse className="h-4.5 w-4.5" />
            </div>
          </div>
          <p className="text-[10px] text-slate-400">أسرة العناية الفعالة قيد المتابعة</p>
        </div>

        {/* Stat 2: Critical */}
        <div className="bg-red-50/40 rounded-2xl border border-red-100/50 p-4.5 space-y-1 relative overflow-hidden">
          <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider font-sans">حالات حرجة للغاية</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold font-mono text-red-700">{criticalCount}</span>
            <div className="p-2 bg-red-100/30 text-red-600 rounded-lg animate-pulse">
              <AlertTriangle className="h-4.5 w-4.5" />
            </div>
          </div>
          <p className="text-[10px] text-red-500/80">تتطلب مراقبة لصيقة لكل دقيقة</p>
        </div>

        {/* Stat 3: Guarded */}
        <div className="bg-amber-50/40 rounded-2xl border border-amber-100/50 p-4.5 space-y-1 relative overflow-hidden">
          <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider font-sans">مستقرة بحذر</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold font-mono text-amber-700">{guardedCount}</span>
            <div className="p-2 bg-amber-100/30 text-amber-600 rounded-lg">
              <HelpCircle className="h-4.5 w-4.5" />
            </div>
          </div>
          <p className="text-[10px] text-amber-600/80">متابعة المعايير وتوافق الفحوصات</p>
        </div>

        {/* Stat 4: Stable */}
        <div className="bg-emerald-50/40 rounded-2xl border border-emerald-100/50 p-4.5 space-y-1 relative overflow-hidden">
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider font-sans">حالات مستقرة</span>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold font-mono text-emerald-700">{stableCount}</span>
            <div className="p-2 bg-emerald-100/30 text-emerald-600 rounded-lg">
              <CheckCircle className="h-4.5 w-4.5" />
            </div>
          </div>
          <p className="text-[10px] text-emerald-600/80">تحضير تدريجي للنقل للأجنحة العادية</p>
        </div>

      </div>

      {/* Control Area: Searching & Adding */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          <div className="flex-1 w-full relative">
            <Search className="absolute right-4.5 top-3 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن مريض بالاسم، رقم السرير، أو التشخيص السريري..."
              id="search-input"
              className="w-full pr-12 pl-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/15 focus:border-teal-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
              id="status-filter"
            >
              <option value="all">كل الحالات (جميعها)</option>
              <option value="critical">الحرجة فقط</option>
              <option value="guarded">المستقرة بحذر</option>
              <option value="stable">المستقرة فقط</option>
            </select>

            {/* Register Action Button */}
            <button
              onClick={onAddPatient}
              id="add-patient-button"
              className="px-4.5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow hover:shadow-md transition-all flex items-center gap-2"
            >
              <UserPlus className="h-4 w-4" />
              تسجيل مريض جديد بالعناية
            </button>
          </div>

        </div>
      </div>

      {/* Patient Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" id="patients-grid-layout">
        {filteredPatients.length > 0 ? (
          filteredPatients.map((p) => (
            <div 
              key={p.id}
              onClick={() => onSelectPatient(p.id)}
              className={`bg-white rounded-2xl border border-slate-150 p-5 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 relative group flex flex-col justify-between min-h-[220px] ${getStatusColorCard(p.status)}`}
            >
              <div className="space-y-3">
                {/* Bed No and Status */}
                <div className="flex justify-between items-center gap-3">
                  <span className="px-2.5 py-1 text-[11px] font-bold font-mono bg-slate-100 text-slate-700 border border-slate-200 rounded-lg group-hover:bg-teal-50 group-hover:text-teal-800 group-hover:border-teal-150 transition-colors">
                    السرير: {p.bedNumber}
                  </span>
                  {getStatusBadge(p.status)}
                </div>

                {/* Patient Name / Demographic details */}
                <div className="space-y-0.5">
                  <h3 className="text-sm font-extrabold text-slate-800 font-sans group-hover:text-teal-700 transition-colors leading-snug">{p.name}</h3>
                  <div className="text-[10px] text-slate-500 font-sans font-medium">
                    {p.gender} • {p.age} عاماً • دخل بتاريخ {p.admissionDate}
                  </div>
                </div>

                {/* Truncated Primary Diagnosis */}
                <div className="text-xs text-slate-600 font-sans border-t border-slate-100 pt-2.5 line-clamp-2 leading-relaxed" title={p.primaryDiagnosis}>
                  <strong className="text-slate-500 block mb-0.5 font-sans font-semibold text-[10.5px]">التشخيص الحالي:</strong>
                  {p.primaryDiagnosis}
                </div>
              </div>

              {/* Grid Statistics indices */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 mt-4 text-[10px] text-slate-450 font-sans">
                <div className="flex gap-3">
                  <span>أدوية: <strong className="text-slate-700 font-mono">{p.medications.length}</strong></span>
                  <span>التحاليل: <strong className="text-slate-700 font-mono">{p.labResults.length}</strong></span>
                  <span>أوراق اليومي: <strong className="text-slate-700 font-mono">{p.progressNotes.length}</strong></span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm(`هل أنت متأكد من حذف وإخراج المريض ${p.name} نهائياً من سجلات العناية المركزة؟`)) {
                      onDeletePatient(p.id);
                    }
                  }}
                  className="p-1 hover:bg-red-50 text-slate-400 hover:text-red-500 rounded transition-colors"
                  title="حذف وإخراج المريض"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-16 bg-white border border-slate-100 rounded-2xl shadow-sm text-slate-400 text-xs font-sans">
            لم يتم العثور على أي مرضى يطابقون شروط البحث الحالية.
          </div>
        )}
      </div>

    </div>
  );
}
