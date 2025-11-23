import React from 'react';
import type { User } from '../types';

const GymPage: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-gray-900">Gym Page</h2>
      <p className="text-gray-700">Welcome, {user.fullname}. This page is under construction.</p>
    </div>
  );
};

export default GymPage;
