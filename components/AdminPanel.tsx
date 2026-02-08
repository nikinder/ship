import React, { useState } from 'react';
import { Team, SCORING_CRITERIA } from '../types';
import { Shield, RefreshCw, X, Plus, CheckCircle2 } from 'lucide-react';

interface AdminPanelProps {
  teams: Team[];
  onUpdateTeam: (updatedTeam: Team) => void;
  onResetAll: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ teams, onUpdateTeam, onResetAll }) => {
  const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null);

  const selectedTeam = teams.find(t => t.id === selectedTeamId);

  // --- LOGIC FOR MODAL ---
  const handleAddScore = (criterionIndex: number, valStr: string) => {
    if (!selectedTeam) return;
    
    let val = parseInt(valStr);
    const max = SCORING_CRITERIA[criterionIndex].max;

    if (isNaN(val) || val < 0) return;
    if (val > max) {
        alert(`Максимальный балл за одно оценивание в этом критерии: ${max}`);
        return;
    }

    const newScores = [...selectedTeam.scores];
    newScores[criterionIndex] = [...newScores[criterionIndex], val];
    
    onUpdateTeam({ ...selectedTeam, scores: newScores });
  };

  const handleRemoveScore = (criterionIndex: number, scoreIndex: number) => {
    if (!selectedTeam) return;

    const newScores = [...selectedTeam.scores];
    const criterionScores = [...newScores[criterionIndex]];
    criterionScores.splice(scoreIndex, 1);
    newScores[criterionIndex] = criterionScores;

    onUpdateTeam({ ...selectedTeam, scores: newScores });
  };

  // --- TOTALS CALCULATOR ---
  const calculateTotal = (scores: number[][]) => {
      return scores.flat().reduce((a, b) => a + b, 0);
  };
  
  const calculateCriterionTotal = (scores: number[]) => {
      return scores.reduce((a, b) => a + b, 0);
  };

  return (
    <div className="max-w-[1600px] mx-auto pb-10 w-full">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center mb-6 gap-4 bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-slate-200">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Shield className="text-blue-600 shrink-0" />
            <span>Панель Админа</span>
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">Выберите команду для оценки.</p>
        </div>
        
        <button 
            onClick={() => {
                if(window.confirm("ВНИМАНИЕ: Это удалит ВСЕ баллы. Продолжить?")) {
                    onResetAll();
                }
            }}
            className="flex items-center justify-center gap-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white px-4 py-3 sm:py-2 rounded-lg text-sm transition-all border border-red-200 font-medium"
        >
            <RefreshCw size={16} />
            Сброс системы
        </button>
      </div>

      {/* MATRIX TABLE VIEW - Horizontal Scroll for Mobile */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                    <tr>
                        <th className="px-4 sm:px-6 py-4 font-bold text-slate-700 sticky left-0 bg-slate-50 z-20 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)] min-w-[140px]">Команда</th>
                        {SCORING_CRITERIA.map(c => (
                            <th key={c.id} className="px-3 py-4 text-center min-w-[80px]">
                                <div>Критерий {c.id}</div>
                                <div className="text-[9px] text-slate-400 normal-case mt-1">max {c.max}</div>
                            </th>
                        ))}
                        <th className="px-4 sm:px-6 py-4 text-right font-bold text-slate-900 bg-slate-50 border-l border-slate-200 min-w-[100px]">ИТОГО</th>
                    </tr>
                </thead>
                <tbody>
                    {teams.map((team, idx) => {
                        const total = calculateTotal(team.scores);
                        return (
                            <tr key={team.id} className="border-b border-slate-100 hover:bg-blue-50/50 transition-colors">
                                <td className="px-4 sm:px-6 py-4 font-medium text-slate-900 sticky left-0 bg-white z-10 border-r border-slate-200 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                                    <button 
                                        onClick={() => setSelectedTeamId(team.id)}
                                        className="text-blue-600 hover:text-blue-800 hover:underline text-left font-bold text-sm sm:text-base whitespace-nowrap"
                                    >
                                        {team.name}
                                    </button>
                                    <div className="text-[10px] sm:text-xs text-slate-400 mt-1">{team.memberCount} уч.</div>
                                </td>
                                {team.scores.map((criterionScores, cIdx) => {
                                    const cTotal = calculateCriterionTotal(criterionScores);
                                    return (
                                        <td key={cIdx} className="px-3 py-4 text-center">
                                            <div className={`font-semibold ${cTotal > 0 ? 'text-slate-800' : 'text-slate-300'}`}>
                                                {cTotal}
                                            </div>
                                            {criterionScores.length > 0 && (
                                                <div className="text-[10px] text-slate-400 mt-1 truncate max-w-[80px] mx-auto">
                                                    ({criterionScores.length} шт.)
                                                </div>
                                            )}
                                        </td>
                                    );
                                })}
                                <td className="px-4 sm:px-6 py-4 text-right font-black text-lg text-slate-800 border-l border-slate-200 bg-slate-50/30">
                                    {total}
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
      </div>


      {/* MODAL FOR EDITING SCORES */}
      {selectedTeam && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center sm:p-4">
            <div className="bg-white w-full sm:max-w-4xl max-h-[90vh] sm:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300">
                {/* Modal Header */}
                <div className="bg-[#1e293b] p-4 sm:p-6 flex justify-between items-center shrink-0">
                    <div>
                        <h3 className="text-lg sm:text-2xl font-bold text-white">{selectedTeam.name}</h3>
                        <p className="text-blue-200 text-xs sm:text-sm">Редактирование баллов</p>
                    </div>
                    <button 
                        onClick={() => setSelectedTeamId(null)}
                        className="text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Modal Body */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        {SCORING_CRITERIA.map((criterion, idx) => {
                            const currentScores = selectedTeam.scores[idx];
                            const currentSum = calculateCriterionTotal(currentScores);

                            return (
                                <div key={criterion.id} className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm">
                                    <div className="flex justify-between items-start mb-4 border-b border-slate-100 pb-2">
                                        <div>
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Критерий {criterion.id}</span>
                                            <div className="text-xs sm:text-sm text-slate-500">Лимит: <span className="font-bold text-slate-700">{criterion.max}</span></div>
                                        </div>
                                        <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-lg text-lg font-bold">
                                            Σ {currentSum}
                                        </div>
                                    </div>

                                    {/* Existing Scores List */}
                                    <div className="flex flex-wrap gap-3 mb-4 min-h-[30px]">
                                        {currentScores.length === 0 && (
                                            <span className="text-slate-300 text-sm italic py-1">Нет баллов</span>
                                        )}
                                        {currentScores.map((score, sIdx) => (
                                            <div key={sIdx} className="relative group">
                                                <div className="bg-slate-100 text-slate-800 font-bold px-4 py-2 rounded border border-slate-200 cursor-default text-sm">
                                                    {score}
                                                </div>
                                                {/* Delete button always visible for mobile usage */}
                                                <button 
                                                    onClick={() => handleRemoveScore(idx, sIdx)}
                                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-sm hover:bg-red-600 transition-colors"
                                                    title="Удалить"
                                                >
                                                    <X size={10} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Add Score Control */}
                                    <div className="flex gap-2">
                                        <input 
                                            id={`input-${selectedTeam.id}-${idx}`}
                                            type="number" 
                                            min="0"
                                            max={criterion.max}
                                            placeholder="0"
                                            className="w-20 px-3 py-3 sm:py-2 bg-slate-800 border border-slate-700 rounded-lg text-center font-bold text-white focus:ring-2 focus:ring-blue-500 outline-none placeholder-slate-400 text-lg"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    const target = e.currentTarget;
                                                    handleAddScore(idx, target.value);
                                                    target.value = '';
                                                }
                                            }}
                                        />
                                        <button 
                                            onClick={() => {
                                                const input = document.getElementById(`input-${selectedTeam.id}-${idx}`) as HTMLInputElement;
                                                handleAddScore(idx, input.value);
                                                input.value = '';
                                                input.focus();
                                            }}
                                            className="flex-1 bg-blue-600 active:bg-blue-700 hover:bg-blue-700 text-white text-sm font-medium rounded-lg flex items-center justify-center gap-1 transition-colors py-3 sm:py-2 shadow-sm"
                                        >
                                            <Plus size={18} />
                                            Добавить
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 border-t border-slate-200 bg-white flex justify-end pb-8 sm:pb-4">
                     <button 
                        onClick={() => setSelectedTeamId(null)}
                        className="w-full sm:w-auto bg-slate-800 text-white px-6 py-3 sm:py-2.5 rounded-lg font-medium hover:bg-slate-900 transition-colors flex items-center justify-center gap-2"
                    >
                        <CheckCircle2 size={18} />
                        Готово
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;