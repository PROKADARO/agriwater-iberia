import React from 'react';
import { Bell, Globe, User, ChevronDown, Search, LogOut, LogIn, UserPlus } from 'lucide-react';
import { cn } from '../lib/utils';
import { useTranslation } from 'react-i18next';

export function TopNav() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
  };

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
    { code: 'es', label: 'Español' },
    { code: 'pt', label: 'Português' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-bottom border-slate-200 z-50 px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-sm rotate-45" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            AgriWater<span className="text-emerald-600">Iberia</span>
          </span>
        </div>
        
        <div className="hidden lg:flex items-center bg-slate-100 rounded-full px-4 py-1.5 gap-2 w-80">
          <Search className="w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={t('topNav.searchPlaceholder')}
            className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <div className="relative group">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-slate-100 cursor-pointer transition-colors">
            <Globe className="w-4 h-4 text-slate-600" />
            <span className="text-sm font-medium text-slate-700 uppercase">{i18n.language.split('-')[0]}</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </div>
          
          <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div className="p-2">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={cn(
                    "w-full text-left px-4 py-2 rounded-lg text-sm transition-colors",
                    i18n.language.startsWith(lang.code)
                      ? "bg-emerald-50 text-emerald-700 font-semibold"
                      : "text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 border-2 border-white rounded-full" />
        </button>

        <div className="h-8 w-px bg-slate-200 hidden sm:block" />

        <div className="relative group">
          <div className="flex items-center gap-3 pl-2 cursor-pointer hover:bg-slate-50 py-1.5 rounded-xl transition-colors">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900">Alaaiedin</p>
              <p className="text-xs text-slate-500">{t('topNav.role')}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-100 border-2 border-emerald-500/20 flex items-center justify-center overflow-hidden">
              <User className="w-6 h-6 text-emerald-600" />
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
          </div>

          <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            <div className="p-2 space-y-1">
              <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                <LogIn className="w-4 h-4" />
                <span>{t('topNav.login')}</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
                <UserPlus className="w-4 h-4" />
                <span>{t('topNav.register')}</span>
              </button>
              <div className="h-px bg-slate-100 my-1" />
              <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-colors">
                <LogOut className="w-4 h-4" />
                <span>{t('topNav.logout')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
