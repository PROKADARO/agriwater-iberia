import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Droplets, 
  MapPin, 
  Award,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

const data = [
  { name: 'Mon', water: 400, savings: 240 },
  { name: 'Tue', water: 300, savings: 139 },
  { name: 'Wed', water: 200, savings: 980 },
  { name: 'Thu', water: 278, savings: 390 },
  { name: 'Fri', water: 189, savings: 480 },
  { name: 'Sat', water: 239, savings: 380 },
  { name: 'Sun', water: 349, savings: 430 },
];

type FarmStatus = 'Optimal' | 'Irrigation Active' | 'Alert';

interface Farm {
  id: string;
  name: string;
  top: string;
  left: string;
  status: FarmStatus;
}

const initialFarms: Farm[] = [
  { id: 'farm-a', name: 'Farm A', top: '50%', left: '33%', status: 'Optimal' },
  { id: 'farm-b', name: 'Farm B', top: '66%', left: '50%', status: 'Irrigation Active' },
  { id: 'farm-c', name: 'Farm C', top: '40%', left: '60%', status: 'Optimal' },
  { id: 'farm-d', name: 'Farm D', top: '25%', left: '45%', status: 'Optimal' },
];

const getStatusColor = (status: FarmStatus) => {
  switch (status) {
    case 'Optimal': return 'bg-emerald-600';
    case 'Irrigation Active': return 'bg-sky-600';
    case 'Alert': return 'bg-red-600';
    default: return 'bg-slate-600';
  }
};

const getStatusIcon = (status: FarmStatus) => {
  switch (status) {
    case 'Optimal': return <CheckCircle2 className="w-3 h-3 text-white" />;
    case 'Irrigation Active': return <Droplets className="w-3 h-3 text-white" />;
    case 'Alert': return <AlertCircle className="w-3 h-3 text-white" />;
    default: return null;
  }
};

const FarmMarker: React.FC<{ farm: Farm }> = ({ farm }) => {
  const { t } = useTranslation();
  
  return (
    <div 
      className="absolute group cursor-pointer" 
      style={{ top: farm.top, left: farm.left }}
    >
      <motion.div 
        layout
        initial={false}
        animate={{ 
          scale: [1, 1.2, 1],
          boxShadow: farm.status === 'Alert' ? '0 0 20px rgba(220, 38, 38, 0.5)' : '0 0 0px rgba(0,0,0,0)'
        }}
        transition={{ 
          duration: 0.5,
          boxShadow: { repeat: Infinity, duration: 1.5 }
        }}
        className={cn(
          "w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-colors duration-500",
          getStatusColor(farm.status)
        )}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={farm.status}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
          >
            {getStatusIcon(farm.status)}
          </motion.div>
        </AnimatePresence>
      </motion.div>
      
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-40 glass p-2 rounded-lg text-xs font-bold border border-white/40 z-50 shadow-xl">
        <div className="flex items-center justify-between mb-1">
          <span>{farm.name}</span>
          <span className={cn(
            "px-1.5 py-0.5 rounded text-[10px] uppercase",
            farm.status === 'Optimal' ? "bg-emerald-100 text-emerald-700" :
            farm.status === 'Irrigation Active' ? "bg-sky-100 text-sky-700" :
            "bg-red-100 text-red-700"
          )}>
            {t(`common.${farm.status === 'Optimal' ? 'optimal' : farm.status === 'Irrigation Active' ? 'irrigationActive' : 'alert'}`)}
          </span>
        </div>
        <p className="text-[10px] text-slate-500 font-medium">{t('common.lastUpdate')}</p>
      </div>
    </div>
  );
}

export function Dashboard() {
  const { t, i18n } = useTranslation();
  const [farms, setFarms] = useState<Farm[]>(initialFarms);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setFarms(currentFarms => {
        return currentFarms.map(farm => {
          // 20% chance to change status
          if (Math.random() > 0.8) {
            const statuses: FarmStatus[] = ['Optimal', 'Irrigation Active', 'Alert'];
            const nextStatus = statuses[Math.floor(Math.random() * statuses.length)];
            return { ...farm, status: nextStatus };
          }
          return farm;
        });
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t('dashboard.overview')}</h1>
          <p className="text-slate-500">{t('dashboard.welcome')}</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
          <button className="px-4 py-1.5 text-sm font-medium bg-emerald-600 text-white rounded-lg shadow-sm">Real-time</button>
          <button className="px-4 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg">Historical</button>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden min-h-[400px] relative">
          <div className="absolute inset-0 bg-slate-50 flex items-center justify-center">
            {/* Simplified Iberian Map SVG */}
            <svg viewBox="0 0 800 600" className="w-full h-full opacity-20 fill-emerald-900">
              <path d="M200,100 Q300,50 400,100 T600,150 T700,300 T600,500 T400,550 T200,500 T100,300 T200,100" />
            </svg>
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="glass p-4 rounded-2xl border border-white/40 shadow-lg">
                  <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-1">{t('dashboard.activeRegions')}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-sm font-semibold">Andalusia</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                      <span className="text-sm font-semibold">Alentejo</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button className="p-2 bg-white rounded-lg shadow-sm border border-slate-200 hover:bg-slate-50">+</button>
                  <button className="p-2 bg-white rounded-lg shadow-sm border border-slate-200 hover:bg-slate-50">-</button>
                </div>
              </div>
              
              {/* Markers */}
              {farms.map(farm => (
                <FarmMarker key={farm.id} farm={farm} />
              ))}
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex gap-2">
            <div className="glass px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2">
              <MapPin className="w-3 h-3" />
              {t('dashboard.viewing')}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-700 rounded-3xl p-6 text-white relative overflow-hidden shadow-lg shadow-emerald-200">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-md">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-1">{t('dashboard.esgAchievement')}</h3>
              <p className="text-emerald-100 text-sm mb-6">{t('dashboard.esgReduction')}</p>
              
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-medium text-emerald-300 uppercase tracking-wider">{t('dashboard.status')}</p>
                  <p className="text-2xl font-bold">Platinum</p>
                </div>
                <div className="h-12 w-12 rounded-full border-4 border-emerald-400 border-t-white flex items-center justify-center text-[10px] font-bold">
                  88%
                </div>
              </div>
            </div>
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900">{t('dashboard.waterEfficiency')}</h3>
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0288D1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#0288D1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="water" stroke="#0288D1" fillOpacity={1} fill="url(#colorWater)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-slate-900">1,240 m³</p>
                <p className="text-xs text-slate-500">{t('dashboard.totalConsumption')}</p>
              </div>
              <div className="flex items-center gap-1 text-emerald-600 font-bold text-sm">
                <ArrowDownRight className="w-4 h-4" />
                12%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Farm List Section */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">{t('dashboard.farmList')}</h3>
          <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">
            {farms.length} {t('sidebar.dashboard')}
          </span>
        </div>
        <div className="divide-y divide-slate-100">
          {farms.map((farm) => (
            <div key={farm.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group">
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shadow-sm",
                  getStatusColor(farm.status)
                )}>
                  {getStatusIcon(farm.status)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{farm.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider",
                      farm.status === 'Optimal' ? "text-emerald-600" :
                      farm.status === 'Irrigation Active' ? "text-sky-600" :
                      "text-red-600"
                    )}>
                      {t(`common.${farm.status === 'Optimal' ? 'optimal' : farm.status === 'Irrigation Active' ? 'irrigationActive' : 'alert'}`)}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="text-[10px] text-slate-400 font-medium">{t('common.lastUpdate')}</span>
                  </div>
                </div>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold hover:bg-emerald-600 hover:text-white transition-all group-hover:shadow-md">
                {t('dashboard.viewDigitalTwin')}
                <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: t('dashboard.soilHealth'), value: '84%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: t('dashboard.irrigationEfficiency'), value: '92%', icon: Droplets, color: 'text-sky-600', bg: 'bg-sky-50' },
          { label: t('dashboard.solarYield'), value: '4.2 kWh', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: t('dashboard.activeAlerts'), value: '2', icon: MapPin, color: 'text-red-600', bg: 'bg-red-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bg)}>
              <stat.icon className={cn("w-6 h-6", stat.color)} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">{stat.label}</p>
              <p className="text-lg font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
