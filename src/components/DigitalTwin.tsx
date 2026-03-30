import React from 'react';
import { 
  Wind, 
  Thermometer, 
  Droplets, 
  FlaskConical, 
  Leaf,
  AlertTriangle,
  Activity,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Tooltip } from './Tooltip';
import { useTranslation } from 'react-i18next';

export function DigitalTwin() {
  const { t } = useTranslation();
  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('digitalTwin.title')}</h1>
          <p className="text-slate-500">{t('digitalTwin.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            {t('digitalTwin.liveFeed')}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Monitoring Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <MonitoringCard 
            title={t('digitalTwin.windSpeed')} 
            value="12.4" 
            unit="km/h" 
            icon={Wind} 
            color="text-sky-600" 
            bg="bg-sky-50"
            trend="+2.1"
            tooltip="Wind speed affects evapotranspiration rates. High winds can lead to rapid soil drying and physical crop stress."
          />
          <MonitoringCard 
            title={t('digitalTwin.ambientTemp')} 
            value="24.8" 
            unit="°C" 
            icon={Thermometer} 
            color="text-orange-600" 
            bg="bg-orange-50"
            trend="-0.5"
            tooltip="Ambient temperature influences plant metabolic rates and water demand. Monitoring helps prevent heat stress."
          />
          <MonitoringCard 
            title={t('digitalTwin.soilPh')} 
            value="6.8" 
            unit="pH" 
            icon={FlaskConical} 
            color="text-purple-600" 
            bg="bg-purple-50"
            trend="Stable"
            tooltip="Soil pH determines nutrient availability. A range of 6.0-7.0 is generally optimal for most Iberian crops."
          />
          <MonitoringCard 
            title={t('digitalTwin.npkLevels')} 
            value="Optimal" 
            unit="Status" 
            icon={Leaf} 
            color="text-emerald-600" 
            bg="bg-emerald-50"
            trend="Balanced"
            tooltip="Nitrogen, Phosphorus, and Potassium are essential macronutrients. Optimal levels ensure vigorous growth and high yields."
          />
          
          <div className="sm:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <Droplets className="w-5 h-5 text-sky-600" />
                {t('digitalTwin.soilMoistureDepths')}
              </h3>
              <span className="text-xs font-bold text-slate-400 uppercase">{t('digitalTwin.lastUpdated')}</span>
            </div>
            <div className="space-y-6">
              <DepthGauge 
                label={t('digitalTwin.surface')} 
                percentage={65} 
                color="bg-sky-500" 
                tooltip="Surface moisture reflects recent irrigation or rainfall. It's critical for seed germination and shallow-rooted crops."
              />
              <DepthGauge 
                label={t('digitalTwin.rootZone')} 
                percentage={78} 
                color="bg-emerald-500" 
                tooltip="The root zone is where most nutrient and water uptake occurs. Maintaining optimal levels here is vital for plant health."
              />
              <DepthGauge 
                label={t('digitalTwin.deepSoil')} 
                percentage={42} 
                color="bg-blue-600" 
                tooltip="Deep soil moisture acts as a reservoir. Tracking this helps in long-term drought management and deep-root development."
              />
            </div>
          </div>
        </div>

        {/* Sidebar Alerts & Heatmap */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <Tooltip content="Heatmap analysis uses multi-spectral satellite data to identify areas at risk of pests or diseases.">
                <h3 className="font-bold text-slate-900 flex items-center gap-2 cursor-help">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  {t('digitalTwin.pestRisk')}
                </h3>
              </Tooltip>
              <button className="text-xs font-bold text-emerald-600 hover:underline">{t('digitalTwin.viewMap')}</button>
            </div>
            <div className="p-6">
              <div className="aspect-square bg-slate-50 rounded-2xl relative overflow-hidden border border-slate-100">
                {/* Heatmap Simulation */}
                <div className="absolute inset-0 opacity-40">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-red-400 rounded-full blur-3xl animate-pulse" />
                  <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-orange-400 rounded-full blur-3xl" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Activity className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-400">{t('digitalTwin.heatmapAnalysis')}</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                <Tooltip content="Mildew thrives in high humidity. Immediate preventative measures are recommended in the red zone.">
                  <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100 cursor-help">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-500" />
                      <span className="text-sm font-bold text-red-900">{t('digitalTwin.mildewRisk')}</span>
                    </div>
                    <span className="text-xs font-bold text-red-600">{t('digitalTwin.high')}</span>
                  </div>
                </Tooltip>
                <Tooltip content="Aphid activity is currently moderate. Monitoring is advised to prevent population spikes.">
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-xl border border-orange-100 cursor-help">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      <span className="text-sm font-bold text-orange-900">{t('digitalTwin.aphidActivity')}</span>
                    </div>
                    <span className="text-xs font-bold text-orange-600">{t('digitalTwin.moderate')}</span>
                  </div>
                </Tooltip>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-6 text-white">
            <h3 className="font-bold mb-4">{t('digitalTwin.controlActions')}</h3>
            <div className="space-y-3">
              <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
                <Droplets className="w-4 h-4" />
                {t('digitalTwin.manualIrrigation')}
              </button>
              <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold transition-colors">
                {t('digitalTwin.calibrateSensors')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MonitoringCard({ title, value, unit, icon: Icon, color, bg, trend, tooltip }: any) {
  return (
    <Tooltip content={tooltip}>
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-help h-full">
        <div className="flex items-center justify-between mb-4">
          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", bg)}>
            <Icon className={cn("w-5 h-5", color)} />
          </div>
          <span className="text-xs font-bold text-slate-400">{trend}</span>
        </div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-slate-900">{value}</span>
          <span className="text-sm font-medium text-slate-400">{unit}</span>
        </div>
      </div>
    </Tooltip>
  );
}

function DepthGauge({ label, percentage, color, tooltip }: any) {
  return (
    <Tooltip content={tooltip}>
      <div className="space-y-2 cursor-help">
        <div className="flex justify-between text-sm">
          <span className="font-semibold text-slate-700">{label}</span>
          <span className="font-bold text-slate-900">{percentage}%</span>
        </div>
        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={cn("h-full rounded-full transition-all duration-1000", color)} 
            style={{ width: `${percentage}%` }} 
          />
        </div>
      </div>
    </Tooltip>
  );
}
