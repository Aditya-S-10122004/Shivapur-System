import React from 'react';
import type { User } from '../types';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  const getGreeting = () => {
    switch (user.role) {
      case 'admin':
        return 'Admin Dashboard';
      case 'receptionist':
        return 'Reception Desk';
      case 'student':
        return `Welcome, ${user.fullname.split(' ')[0]}!`;
      default:
        return 'Welcome!';
    }
  };

  const getSubtext = () => {
    switch(user.role) {
        case 'admin':
            return 'Manage students and staff accounts.';
        case 'receptionist':
            return 'Verify student identity and access.';
        case 'student':
            return 'Manage your campus activities here.';
        default:
            return '';
    }
  }

  return (
    <header className="w-full bg-gray-900 border-b border-gray-700 p-4 flex justify-between items-center flex-shrink-0">
      <div>
        <h1 className="text-xl font-semibold text-gray-200">{getGreeting()}</h1>
        <p className="text-sm text-gray-400">{getSubtext()}</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
            <p className="font-semibold text-white">{user.fullname}</p>
            <p className="text-xs text-indigo-400 uppercase font-bold tracking-wider">{user.role}</p>
        </div>
        <button
            onClick={onLogout}
            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-colors duration-200"
        >
            Logout
        </button>
      </div>
    </header>
  );
};

export default Header;