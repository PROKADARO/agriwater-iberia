import React from 'react';
import { 
  Euro, 
  TrendingUp, 
  FileText, 
  Download, 
  PieChart,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  PieChart as RePieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';
import { useTranslation } from 'react-i18next';

export function FinancialROI() {
  const { t } = useTranslation();

  const costData = [
    { name: t('financial.waterSavings'), value: 45, color: '#0288D1' },
    { name: t('financial.energySavings'), value: 35, color: '#2E7D32' },
    { name: t('financial.laborEfficiency'), value: 20, color: '#5D4037' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('financial.title')}</h1>
          <p className="text-slate-500">{t('financial.subtitle')}</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
          <FileText className="w-5 h-5" />
          {t('financial.generateReport')}
          <Download className="w-4 h-4 ml-2" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              {t('financial.costOptimization')}
            </h3>
            <span className="text-xs font-bold text-slate-400 uppercase">{t('financial.q1Report')}</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                  <Pie
                    data={costData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {costData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </RePieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <p className="text-sm font-medium text-slate-500 mb-1">{t('financial.totalSavings')}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-slate-900">€12,450</span>
                  <span className="text-sm font-bold text-emerald-600">+14% {t('financial.vsLY')}</span>
                </div>
              </div>
              
              <div className="space-y-3">
                {costData.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm font-medium text-slate-600">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold text-slate-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-700 rounded-3xl p-6 text-white shadow-lg shadow-emerald-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold">{t('financial.esgCompliance')}</h3>
            </div>
            <p className="text-sm text-emerald-100 mb-6">
              {t('financial.esgDescription')}
            </p>
            <button className="w-full py-3 bg-white text-emerald-700 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-50 transition-colors">
              {t('financial.viewAudit')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">{t('financial.operationalCosts')}</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">{t('financial.traditional')}</span>
                <span className="text-sm font-bold text-slate-400 line-through">€4,200/mo</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-900">{t('financial.optimized')}</span>
                <span className="text-lg font-black text-emerald-600">€2,850/mo</span>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400 uppercase">{t('financial.netGain')}</span>
                  <span className="text-sm font-bold text-emerald-600">+€1,350</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
