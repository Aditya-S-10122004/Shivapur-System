import React, { useState, useMemo } from 'react';
import type { User } from '../types';
import StudentDetailsCard from './StudentDetailsCard';
import StudentDetailModal from './StudentDetailModal';

interface ReceptionistDashboardProps {
  users: User[];
}

const ReceptionistDashboard: React.FC<ReceptionistDashboardProps> = ({ users }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = useMemo(() => {
    if (!searchTerm) {
      return users;
    }
    const lowercasedTerm = searchTerm.toLowerCase();
    return users.filter(user =>
      user.fullname.toLowerCase().includes(lowercasedTerm) ||
      user.studentId.toLowerCase().includes(lowercasedTerm) ||
      user.email.toLowerCase().includes(lowercasedTerm)
    );
  }, [searchTerm, users]);

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
  };

  const handleCloseModal = () => {
    setSelectedUser(null);
  }

  return (
    <div className="container mx-auto">
      <div className="mb-6">
        <label htmlFor="search-student" className="sr-only">Search Students</label>
        <input
          id="search-student"
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search by name, student ID, or email..."
          className="w-full max-w-2xl mx-auto block bg-gray-700 border-gray-600 rounded-md shadow-sm text-white px-4 py-3 placeholder-gray-400 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      {filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map(user => (
            <StudentDetailsCard key={user.id} user={user} onViewDetails={handleViewDetails} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-white">No Students Found</h3>
            <p className="text-gray-400 mt-2">Your search for "{searchTerm}" did not match any students.</p>
        </div>
      )}

      {selectedUser && (
        <StudentDetailModal user={selectedUser} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default ReceptionistDashboard;