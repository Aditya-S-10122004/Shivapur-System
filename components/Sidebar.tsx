import React from 'react';
import { NavLink } from 'react-router-dom';
import HomeIcon from './icons/HomeIcon';
import GymIcon from './icons/GymIcon';
import MessIcon from './icons/MessIcon';
import SportsIcon from './icons/SportsIcon';
import LibraryIcon from './icons/LibraryIcon';

const navigation = [
  { name: 'Home', href: '/home', icon: HomeIcon },
  { name: 'Gym', href: '/gym', icon: GymIcon },
  { name: 'Mess', href: '/mess', icon: MessIcon },
  { name: 'Sports', href: '/sports', icon: SportsIcon },
  { name: 'Library', href: '/library', icon: LibraryIcon },
];

const Sidebar: React.FC = () => {
  return (
    <div className="hidden md:flex md:flex-shrink-0">
      <div className="flex flex-col w-64">
        <div className="flex items-center h-16 flex-shrink-0 px-4 bg-gray-900 border-r border-gray-700">
          <h1 className="text-2xl font-semibold text-white">Smart Campus</h1>
        </div>
        <div className="flex-1 flex flex-col overflow-y-auto bg-gray-900 border-r border-gray-700">
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                    isActive
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                <item.icon className="mr-3 flex-shrink-0 h-6 w-6" />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
