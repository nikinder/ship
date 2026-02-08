import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Login from './components/Login';
import UserDashboard from './components/UserDashboard';
import AdminPanel from './components/AdminPanel';
import { Team, INITIAL_TEAMS, User } from './types';
import { loadTeams, saveTeams } from './utils/storage';

export default function App() {
  // --- STATE ---
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [loading, setLoading] = useState(true);

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('shaip_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // --- PERSISTENCE & SYNC ---
  
  // Initial load
  useEffect(() => {
    const fetchData = async () => {
        const data = await loadTeams();
        setTeams(data);
        setLoading(false);
    };
    fetchData();
  }, []);

  // Polling for updates (every 5 seconds) to keep everyone in sync
  useEffect(() => {
    const interval = setInterval(async () => {
        // Only poll if we are not currently dragging/editing ideally, 
        // but for now simple polling is fine. 
        // We optimize by checking if we are admin? 
        // Actually, everyone needs latest data.
        const data = await loadTeams();
        
        // Simple JSON comparison to avoid unnecessary re-renders loop if deep equal needed,
        // but React SetState handles identity checks. 
        // We'll just set it. 
        // Note: In a real app with concurrent editing, this needs merging. 
        // Here, last write wins.
        if (JSON.stringify(data) !== JSON.stringify(teams)) {
            setTeams(data);
        }
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, [teams]); // Depend on teams to compare? No, simpler to just fetch.

  // Save changes
  const handleUpdateTeam = async (updatedTeam: Team) => {
    // Optimistic update
    const newTeams = teams.map(t => t.id === updatedTeam.id ? updatedTeam : t);
    setTeams(newTeams);
    await saveTeams(newTeams);
  };

  const handleResetAll = async () => {
    setTeams(INITIAL_TEAMS);
    await saveTeams(INITIAL_TEAMS);
    window.location.reload();
  };

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('shaip_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('shaip_current_user');
    }
  }, [currentUser]);

  // --- HANDLERS ---
  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // --- RENDER ---
  if (loading) {
      return (
          <div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-500">
              Загрузка данных...
          </div>
      )
  }

  const currentUserTeam = currentUser?.teamId 
    ? teams.find(t => t.id === currentUser.teamId) 
    : null;

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col">
      <Header 
        user={currentUser}
        onLogout={handleLogout}
      />

      <main className="flex-1 p-4 md:p-8 flex flex-col">
        {!currentUser && (
          <Login onLogin={handleLogin} />
        )}

        {currentUser?.role === 'user' && currentUserTeam && (
          <div className="flex-1 flex flex-col justify-center">
            <UserDashboard team={currentUserTeam} />
          </div>
        )}

        {currentUser?.role === 'admin' && (
           <AdminPanel 
             teams={teams}
             onUpdateTeam={handleUpdateTeam}
             onResetAll={handleResetAll}
           />
        )}
      </main>
      
      <footer className="bg-slate-200 py-6 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} ШИП. Все права защищены.</p>
      </footer>
    </div>
  );
}
