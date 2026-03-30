import React from 'react';
import { 
  Search, 
  MessageSquare, 
  Settings, 
  Cpu, 
  HelpCircle,
  ChevronRight,
  PhoneCall
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

export function Support() {
  const { t } = useTranslation();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold text-slate-900">{t('support.title')}</h1>
        <p className="text-slate-500">{t('support.subtitle')}</p>
        
        <div className="relative max-w-lg mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder={t('support.searchPlaceholder')}
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: t('support.sensors'), icon: Cpu, count: `12 ${t('support.guides')}` },
          { title: t('support.software'), icon: Settings, count: `8 ${t('support.guides')}` },
          { title: t('support.hardware'), icon: HelpCircle, count: `15 ${t('support.guides')}` },
        ].map((item, i) => (
          <button key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all text-left group">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-emerald-50 transition-colors">
              <item.icon className="w-6 h-6 text-slate-600 group-hover:text-emerald-600 transition-colors" />
            </div>
            <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
            <p className="text-sm text-slate-500">{item.count}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-bold text-slate-900 mb-6">{t('support.requestSupport')}</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">{t('support.fullName')}</label>
                <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="Alaaiedin" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase">{t('support.farmId')}</label>
                <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="ES-AND-042" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">{t('support.issueCategory')}</label>
              <select className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none">
                <option>{t('support.sensorMalfunction')}</option>
                <option>{t('support.irrigationValveIssue')}</option>
                <option>{t('support.softwareBug')}</option>
                <option>{t('support.other')}</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase">{t('support.description')}</label>
              <textarea className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none h-32" placeholder={t('support.descriptionPlaceholder')}></textarea>
            </div>
            <button className="w-full py-4 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">
              {t('support.submitTicket')}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-2">{t('support.technicalLine')}</h3>
              <p className="text-slate-400 text-sm mb-6">{t('support.technicalDescription')}</p>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                  <PhoneCall className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-black">+34 900 123 456</p>
                  <p className="text-xs font-bold text-emerald-400 uppercase">{t('support.prioritySupport')}</p>
                </div>
              </div>
              <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold transition-colors">
                {t('support.startChat')}
              </button>
            </div>
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl" />
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-4">{t('support.faq')}</h3>
            <div className="space-y-2">
              {[
                t('support.q1'),
                t('support.q2'),
                t('support.q3'),
              ].map((q, i) => (
                <button key={i} className="w-full flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors text-left group">
                  <span className="text-sm font-medium text-slate-600">{q}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
