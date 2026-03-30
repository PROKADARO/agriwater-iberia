import React from 'react';
import { 
  Sun, 
  Zap, 
  Leaf, 
  ArrowUpRight,
  Battery,
  CloudRain
} from 'lucide-react';
import { cn } from '../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { useTranslation } from 'react-i18next';

const data = [
  { time: '06:00', yield: 1.2 },
  { time: '08:00', yield: 2.8 },
  { time: '10:00', yield: 4.5 },
  { time: '12:00', yield: 5.8 },
  { time: '14:00', yield: 6.2 },
  { time: '16:00', yield: 4.8 },
  { time: '18:00', yield: 2.1 },
];

export function SolarAnalytics() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('solar.title')}</h1>
          <p className="text-slate-500">{t('solar.subtitle')}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl">
            <Battery className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-bold">{t('solar.storage')}: 88%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 flex flex-col items-center justify-center text-center">
          <h3 className="font-bold text-slate-900 mb-8">{t('solar.solarPoweredIrrigation')}</h3>
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle cx="96" cy="96" r="88" fill="none" stroke="#f1f5f9" strokeWidth="12" />
              <circle 
                cx="96" cy="96" r="88" fill="none" stroke="#0288D1" strokeWidth="12" 
                strokeDasharray={552} strokeDashoffset={552 * (1 - 0.75)}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-slate-900">75%</span>
              <span className="text-xs font-bold text-slate-400 uppercase">{t('solar.today')}</span>
            </div>
          </div>
          <p className="mt-8 text-sm text-slate-500 max-w-[200px]">
            {t('solar.solarDescription')}
          </p>
        </div>

        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              {t('solar.dailyEnergyYield')}
            </h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-sky-500" />
                <span className="text-xs font-bold text-slate-400">{t('solar.yield')}</span>
              </div>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12, fontWeight: 600, fill: '#94a3b8'}} dy={10} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="yield" radius={[6, 6, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 4 ? '#0288D1' : '#bae6fd'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-emerald-900">{t('solar.co2Saved')}</h4>
          </div>
          <p className="text-3xl font-black text-emerald-700">124.5 kg</p>
          <p className="text-sm font-medium text-emerald-600/80 mt-1">{t('solar.co2Description')}</p>
        </div>

        <div className="bg-sky-50 border border-sky-100 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-sky-600 rounded-xl flex items-center justify-center">
              <CloudRain className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-sky-900">{t('solar.waterPumped')}</h4>
          </div>
          <p className="text-3xl font-black text-sky-700">840 m³</p>
          <p className="text-sm font-medium text-sky-600/80 mt-1">{t('solar.waterDescription')}</p>
        </div>

        <div className="bg-amber-50 border border-amber-100 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center">
              <Sun className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-bold text-amber-900">{t('solar.gridSavings')}</h4>
          </div>
          <p className="text-3xl font-black text-amber-700">€412.00</p>
          <p className="text-sm font-medium text-amber-600/80 mt-1">{t('solar.gridDescription')}</p>
        </div>
      </div>
    </div>
  );
}
