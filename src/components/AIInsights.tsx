import React from 'react';
import { 
  Brain, 
  Calendar, 
  Info, 
  CheckCircle2, 
  BarChart3,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

export function AIInsights() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6 animate-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('aiInsights.title')}</h1>
          <p className="text-slate-500">{t('aiInsights.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors">
            <Calendar className="w-4 h-4" />
            {t('aiInsights.schedule')}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200">
            <Brain className="w-4 h-4" />
            {t('aiInsights.runAnalysis')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Predictive Forecast */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                {t('aiInsights.forecast48h')}
              </h3>
              <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded text-[10px] font-bold uppercase">{t('aiInsights.lstmModel')}</span>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-4 gap-4">
                {[
                  { time: 'Today, 18:00', action: t('aiInsights.irrigate'), duration: '45 min', confidence: 98 },
                  { time: 'Tomorrow, 06:00', action: t('aiInsights.skip'), duration: '0 min', confidence: 92 },
                  { time: 'Tomorrow, 18:00', action: t('aiInsights.irrigate'), duration: '30 min', confidence: 85 },
                  { time: 'Wed, 06:00', action: t('aiInsights.irrigate'), duration: '20 min', confidence: 79 },
                ].map((item, i) => (
                  <div key={i} className={cn(
                    "p-4 rounded-2xl border transition-all",
                    item.action === t('aiInsights.irrigate') ? "bg-emerald-50 border-emerald-100" : "bg-slate-50 border-slate-100"
                  )}>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">{item.time}</p>
                    <p className={cn("text-sm font-bold mb-1", item.action === t('aiInsights.irrigate') ? "text-emerald-700" : "text-slate-600")}>
                      {item.action}
                    </p>
                    <p className="text-xs font-medium text-slate-500">{item.duration}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="h-1 w-12 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${item.confidence}%` }} />
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{item.confidence}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Explainable AI (SHAP) */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-emerald-600" />
                {t('aiInsights.shapAnalysis')}
              </h3>
              <div className="flex items-center gap-1 text-xs font-bold text-slate-400">
                <Info className="w-3 h-3" />
                {t('aiInsights.decisionDrivers')}
              </div>
            </div>
            <p className="text-sm text-slate-500 mb-6">{t('aiInsights.shapDescription')}</p>
            <div className="space-y-4">
              <ShapBar label={t('aiInsights.evapotranspiration')} value={85} color="bg-emerald-500" />
              <ShapBar label={t('aiInsights.soilMoistureDeficit')} value={72} color="bg-emerald-400" />
              <ShapBar label={t('aiInsights.predictedHeatwave')} value={45} color="bg-amber-400" />
              <ShapBar label={t('aiInsights.cropGrowthStage')} value={30} color="bg-sky-400" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-900 rounded-3xl p-6 text-white">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              {t('aiInsights.actionItems')}
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                <p className="text-xs font-bold text-emerald-300 uppercase mb-1">{t('aiInsights.priorityHigh')}</p>
                <p className="text-sm font-medium">{t('aiInsights.action1')}</p>
              </div>
              <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                <p className="text-xs font-bold text-emerald-300 uppercase mb-1">{t('aiInsights.priorityMedium')}</p>
                <p className="text-sm font-medium">{t('aiInsights.action2')}</p>
              </div>
              <button className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 rounded-xl font-bold transition-colors">
                {t('aiInsights.approveAll')}
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">{t('aiInsights.modelPerformance')}</h3>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-500">{t('aiInsights.predictionAccuracy')}</span>
              <span className="text-sm font-bold text-emerald-600">94.2%</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 w-[94.2%]" />
            </div>
            <p className="mt-4 text-xs text-slate-400 leading-relaxed">
              {t('aiInsights.performanceDescription')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShapBar({ label, value, color }: any) {
  const { t } = useTranslation();
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs font-bold">
        <span className="text-slate-600">{label}</span>
        <span className="text-slate-900">{value}% {t('aiInsights.impact')}</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full", color)} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
