import React from 'react';
import { Scale, LogOut, User as UserIcon } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-[#1e293b] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-4 overflow-hidden">
          <div className="bg-white/10 p-1.5 sm:p-2 rounded-lg shrink-0">
            <Scale size={20} className="sm:w-6 sm:h-6 text-blue-300" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-xl font-bold tracking-wide uppercase truncate">ШИП</h1>
            <p className="text-[10px] text-blue-200 uppercase tracking-wider hidden sm:block">Школа Института Прокуратуры</p>
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-2 sm:gap-4 pl-2">
            <div className="flex items-center gap-2 text-right">
                <div className="bg-blue-500/20 p-1.5 rounded-full hidden md:block">
                    <UserIcon size={16} className="text-blue-200" />
                </div>
                <div className="flex flex-col min-w-0 max-w-[100px] sm:max-w-none">
                    <span className="text-xs sm:text-sm font-medium text-white truncate">{user.name}</span>
                    <span className="text-[10px] text-blue-300 uppercase truncate">{user.role === 'admin' ? 'Админ' : 'Участник'}</span>
                </div>
            </div>
            
            <div className="h-6 sm:h-8 w-px bg-slate-600 mx-1 shrink-0"></div>

            <button 
              onClick={onLogout}
              className="flex items-center gap-2 text-xs sm:text-sm text-red-300 hover:text-white transition-colors px-2 sm:px-3 py-2 rounded hover:bg-white/5 shrink-0"
              title="Выйти"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Выход</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
