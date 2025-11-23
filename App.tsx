import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import type { User } from './types';
import LoginPage from './components/LoginPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StudentDashboard from './components/StudentDashboard';
import GymPage from './components/GymPage';
import MessPage from './components/MessPage';
import SportsPage from './components/SportsPage';
import LibraryPage from './components/LibraryPage';
import AdminDashboard from './components/AdminDashboard';
import ReceptionistDashboard from './components/ReceptionistDashboard';
import { USERS as INITIAL_USERS } from './MOCK_DATA';


const StudentLayout: React.FC<{ user: User; onLogout: () => void; }> = ({ user, onLogout }) => (
  <div className="flex h-screen bg-gray-900 text-gray-200">
    <Sidebar />
    <div className="flex-1 flex flex-col overflow-hidden">
      <Header user={user} onLogout={onLogout} />
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#F0F7F7] p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  </div>
);

const AdminLayout: React.FC<{ user: User; onLogout: () => void; children: React.ReactNode }> = ({ user, onLogout, children }) => (
  <div className="flex flex-col h-screen bg-gray-900 text-gray-200">
    <Header user={user} onLogout={onLogout} />
    <main className="flex-1 overflow-y-auto p-4 md:p-8">
      {children}
    </main>
  </div>
);

const ReceptionistLayout: React.FC<{ user: User; onLogout: () => void; children: React.ReactNode }> = ({ user, onLogout, children }) => (
  <div className="flex flex-col h-screen bg-gray-900 text-gray-200">
    <Header user={user} onLogout={onLogout} />
    <main className="flex-1 overflow-y-auto p-4 md:p-8">
      {children}
    </main>
  </div>
);


const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>(INITIAL_USERS);

  const handleLogin = (email: string, password: string): boolean => {
    const foundUser = allUsers.find(u => u.email === email && u.password === password);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const handleBiometricLogin = (userId: number): boolean => {
    const foundUser = allUsers.find(u => u.id === userId);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setUser(null);
  };
  
  const handleRegisterUser = (newUser: Omit<User, 'id'>) => {
    setAllUsers(prevUsers => [
      ...prevUsers,
      { ...newUser, id: Date.now() } 
    ]);
  };

  const handleDeleteUser = (userId: number) => {
    setAllUsers(prevUsers => prevUsers.filter(u => u.id !== userId));
  };


  const getHomeRouteForUser = (user: User | null) => {
    if (!user) return '/login';
    switch (user.role) {
      case 'admin':
        return '/admin/dashboard';
      case 'receptionist':
        return '/receptionist/dashboard';
      case 'student':
        return '/student/home';
      default:
        return '/login';
    }
  };


  return (
    <HashRouter>
      <Routes>
        {user ? (
          <>
            {user.role === 'student' && (
              <Route path="/student" element={<StudentLayout user={user} onLogout={handleLogout} />}>
                <Route index element={<Navigate to="/student/home" replace />} />
                <Route path="home" element={<StudentDashboard user={user} />} />
                <Route path="gym" element={<GymPage user={user} />} />
                <Route path="mess" element={<MessPage user={user} />} />
                <Route path="sports" element={<SportsPage user={user} />} />
                <Route path="library" element={<LibraryPage user={user} />} />
              </Route>
            )}

            {user.role === 'admin' && (
               <Route path="/admin/dashboard" element={
                 <AdminLayout user={user} onLogout={handleLogout}>
                   <AdminDashboard users={allUsers} onRegister={handleRegisterUser} onDelete={handleDeleteUser} />
                 </AdminLayout>
               } />
            )}

            {user.role === 'receptionist' && (
               <Route path="/receptionist/dashboard" element={
                 <ReceptionistLayout user={user} onLogout={handleLogout}>
                   <ReceptionistDashboard users={allUsers.filter(u => u.role === 'student')} />
                 </ReceptionistLayout>
               } />
            )}
            
            <Route path="*" element={<Navigate to={getHomeRouteForUser(user)} replace />} />
          </>
        ) : (
          <>
            <Route path="/login" element={<LoginPage onLogin={handleLogin} onBiometricLogin={handleBiometricLogin} users={allUsers} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}
      </Routes>
    </HashRouter>
  );
};

export default App;