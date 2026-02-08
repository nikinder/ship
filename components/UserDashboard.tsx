import React from 'react';
import { Team, SCORING_CRITERIA } from '../types';
import { Users, Trophy, Star, History } from 'lucide-react';

interface UserDashboardProps {
  team: Team;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ team }) => {
  // Helper to sum arrays
  const getSum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);

  const totalScore = team.scores.reduce((acc, curr) => acc + getSum(curr), 0);
  
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 w-full">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-xl overflow-hidden border border-slate-200">
        {/* Banner */}
        <div className="bg-[#1e293b] p-6 sm:p-10 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-400 via-slate-900 to-black pointer-events-none"></div>
            <h2 className="text-2xl sm:text-4xl font-bold relative z-10 mb-2 break-words">{team.name}</h2>
            <div className="flex items-center justify-center gap-2 text-blue-200 relative z-10 text-xs sm:text-sm">
                <Users size={14} className="sm:w-4 sm:h-4" />
                <span className="font-medium">{team.memberCount} Участников</span>
            </div>
            
            <div className="mt-6 sm:mt-8 flex justify-center relative z-10">
                <div className="bg-white/10 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-white/10 min-w-[180px] sm:min-w-[240px] shadow-2xl">
                    <p className="text-blue-300 text-[10px] sm:text-xs uppercase font-bold tracking-widest mb-2">Общий результат</p>
                    <div className="text-5xl sm:text-6xl font-black text-white flex items-center justify-center gap-3 drop-shadow-lg">
                        <Trophy size={32} className="sm:w-10 sm:h-10 text-yellow-400" />
                        {totalScore}
                    </div>
                </div>
            </div>
        </div>

        {/* Stats List */}
        <div className="p-4 sm:p-8 bg-slate-50">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
                 <History className="text-slate-400" size={20} />
                 <h3 className="text-slate-600 text-xs sm:text-sm font-bold uppercase tracking-widest">Детализация по критериям</h3>
            </div>
           
            <div className="grid gap-3 sm:gap-4">
                {SCORING_CRITERIA.map((criterion, index) => {
                    const scores = team.scores[index] || [];
                    const sum = getSum(scores);
                    
                    return (
                        <div key={criterion.id} className="bg-white p-4 sm:p-5 rounded-lg sm:rounded-xl border border-slate-200 shadow-sm">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4">
                                <div className="flex-1 w-full">
                                    <div className="flex justify-between sm:justify-start items-center gap-2 mb-2">
                                        <span className="font-bold text-slate-800 text-sm sm:text-base">Критерий {criterion.id}</span>
                                        {/* Mobile-only sum display for better scanning */}
                                        <div className="sm:hidden flex items-center gap-1">
                                            <span className={`text-xl font-black ${sum > 0 ? 'text-slate-800' : 'text-slate-300'}`}>{sum}</span>
                                            <Star size={14} className={`${sum > 0 ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`} />
                                        </div>
                                    </div>
                                    
                                    {/* History of scores */}
                                    <div className="flex flex-wrap gap-1.5 items-center">
                                        {scores.length === 0 ? (
                                            <span className="text-xs text-slate-300 italic">Нет баллов</span>
                                        ) : (
                                            scores.map((s, i) => (
                                                <div key={i} className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded border border-blue-100 min-w-[24px] text-center">
                                                    {s}
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                                
                                <div className="hidden sm:flex flex-col items-end min-w-[80px]">
                                    <span className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Баллы</span>
                                    <div className={`text-3xl font-black flex items-center gap-1 ${sum > 0 ? 'text-slate-800' : 'text-slate-300'}`}>
                                        {sum}
                                        <Star size={16} className={`${sum > 0 ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            <div className="mt-8 text-center">
                <p className="text-[10px] sm:text-xs text-slate-400">
                    Данные обновляются в реальном времени администрацией ШИП.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
