import React, { useState } from 'react';
import { ACCOUNTS } from '../types';
import { Lock, User } from 'lucide-react';

interface LoginProps {
  onLogin: (user: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const account = ACCOUNTS.find(
      (acc) => acc.username === username.toLowerCase() && acc.password === password
    );

    if (account) {
      onLogin({
        username: account.username,
        role: account.role as 'admin' | 'user',
        teamId: account.teamId,
        name: account.name
      });
    } else {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 animate-in fade-in zoom-in duration-500">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 p-6 text-center border-b border-slate-100">
           <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-wider">Авторизация</h2>
           <p className="text-slate-500 text-xs mt-1 uppercase tracking-wide">Школа Института Прокуратуры</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200 text-center">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Логин</label>
            <div className="relative group">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-white transition-colors z-10" size={18} />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-slate-600 focus:border-transparent outline-none transition-all shadow-inner relative z-0"
                placeholder="Например: team1"
                style={{ color: 'white' }} 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Пароль</label>
            <div className="relative group">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-white transition-colors z-10" size={18} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-400 focus:ring-2 focus:ring-slate-600 focus:border-transparent outline-none transition-all shadow-inner relative z-0"
                placeholder="••••••••"
                style={{ color: 'white' }}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-slate-900 hover:bg-black text-white font-bold py-3 rounded-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            Войти в систему
          </button>
        </form>
      </div>
      
      <div className="mt-8 text-center text-slate-400 text-sm">
        <p>Доступ только для авторизованных участников ШИП.</p>
      </div>
    </div>
  );
};

export default Login;