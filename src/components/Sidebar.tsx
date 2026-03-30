import React from 'react';
import { 
  LayoutDashboard, 
  Binary, 
  BrainCircuit, 
  Sun, 
  Euro, 
  LifeBuoy,
  Globe
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { t, i18n } = useTranslation();

  const menuItems = [
    { id: 'dashboard', label: t('sidebar.dashboard'), icon: LayoutDashboard },
    { id: 'digital-twin', label: t('sidebar.digitalTwin'), icon: Binary },
    { id: 'ai-insights', label: 'AI Insights', icon: BrainCircuit },
    { id: 'solar', label: t('sidebar.solar'), icon: Sun },
    { id: 'financial', label: 'Financial ROI', icon: Euro },
    { id: 'support', label: t('sidebar.alerts'), icon: LifeBuoy },
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
  };

  return (
    <aside className={cn(
      "fixed top-16 bottom-0 w-64 bg-white border-r border-slate-200 z-40 hidden md:block transition-all duration-300",
      i18n.language === 'ar' ? "right-0 border-l border-r-0" : "left-0"
    )}>
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-emerald-50 text-emerald-700 shadow-sm" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
                i18n.language === 'ar' && "flex-row-reverse"
              )}
            >
              <Icon className={cn(
                "w-5 h-5 transition-colors",
                isActive ? "text-emerald-600" : "text-slate-400 group-hover:text-slate-600"
              )} />
              <span className="font-medium">{item.label}</span>
              {isActive && (
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full bg-emerald-600",
                  i18n.language === 'ar' ? "mr-auto ml-0" : "ml-auto"
                )} />
              )}
            </button>
          );
        })}
      </nav>

      <div className="px-4 py-2 mt-4 border-t border-slate-100">
        <div className="flex items-center gap-2 mb-2 px-4 text-slate-400">
          <Globe className="w-4 h-4" />
          <span className="text-xs font-semibold uppercase tracking-wider">Language</span>
        </div>
        <div className="grid grid-cols-2 gap-1 px-2">
          {[
            { code: 'en', label: 'EN' },
            { code: 'ar', label: 'AR' },
            { code: 'es', label: 'ES' },
            { code: 'pt', label: 'PT' },
          ].map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={cn(
                "px-2 py-1.5 rounded-lg text-xs font-bold transition-all",
                i18n.language.startsWith(lang.code)
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-50"
              )}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
      
      <div className="absolute bottom-8 left-4 right-4 p-4 rounded-2xl bg-emerald-900 text-white overflow-hidden">
        <div className="relative z-10">
          <p className="text-xs font-medium text-emerald-300 uppercase tracking-wider mb-1">Current Status</p>
          <p className="text-sm font-semibold">System Optimized</p>
          <div className="mt-3 h-1.5 w-full bg-emerald-800 rounded-full overflow-hidden">
            <div className="h-full w-4/5 bg-emerald-400 rounded-full" />
          </div>
        </div>
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-emerald-800/50 rounded-full blur-2xl" />
      </div>
    </aside>
  );
}
