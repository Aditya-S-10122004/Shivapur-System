import React from 'react';
import type { User } from '../types';

const SportsPage: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-900">Sports Page</h2>
      <p className="text-gray-700">Welcome, {user.fullname}. This page is under construction.</p>
    </div>
  );
};

export default SportsPage;
