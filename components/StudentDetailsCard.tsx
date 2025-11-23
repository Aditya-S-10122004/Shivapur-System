import React from 'react';
import type { User } from '../types';

interface StatusPillProps {
  label: string;
  active?: boolean;
}

const StatusPill: React.FC<StatusPillProps> = ({ label, active }) => (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    }`}>
        <svg className={`-ml-0.5 mr-1.5 h-2 w-2 ${active ? 'text-green-400' : 'text-red-400'}`} fill="currentColor" viewBox="0 0 8 8">
            <circle cx="4" cy="4" r="3" />
        </svg>
        {label}
    </span>
);

const calculateFine = (user: User) => {
    if (!user.borrowedBooks) return 0;
    return user.borrowedBooks.reduce((sum, book) => {
        const due = new Date(book.dueDate);
        const today = new Date();
        const diffTime = today.getTime() - due.getTime();
        const daysOverdue = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));

        if (daysOverdue <= 0) return sum;
        if (daysOverdue <= 10) return sum + (daysOverdue * 5);
        return sum + (10 * 5) + ((daysOverdue - 10) * 10);
    }, 0);
};

interface StudentDetailsCardProps {
    user: User;
    onViewDetails: (user: User) => void;
}

const StudentDetailsCard: React.FC<StudentDetailsCardProps> = ({ user, onViewDetails }) => {
    const totalFine = calculateFine(user);

    return (
        <div className="bg-gray-800 rounded-lg border border-gray-700 shadow-lg p-5 flex flex-col justify-between">
            <div className="flex-grow">
                <div className="mb-3">
                    <h3 className="text-lg font-bold text-white">{user.fullname}</h3>
                    <p className="text-sm text-gray-400">{user.studentId}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                
                <div className="space-y-2 text-sm mb-4">
                    <div className="flex justify-between items-center">
                        <span className="text-gray-300">Gym Access:</span>
                        <StatusPill label="Gym" active={user.gymActive} />
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-gray-300">Sports Access:</span>
                        <StatusPill label="Sports" active={user.indoorSportsActive} />
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-3 space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-300">Mess Type:</span>
                        <span className="font-medium text-white">{user.hostelite ? 'Hostelite (Pre-paid)' : 'Day Scholar'}</span>
                    </div>
                    {!user.hostelite && (
                        <div className="flex justify-between">
                            <span className="text-gray-300">Mess Balance:</span>
                            <span className="font-semibold text-green-400">₹{user.messBalance?.toFixed(2) ?? '0.00'}</span>
                        </div>
                    )}
                    <div className="flex justify-between">
                        <span className="text-gray-300">Books Borrowed:</span>
                        <span className="font-medium text-white">{user.borrowedBooks?.length ?? 0}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-300">Library Dues:</span>
                        <span className={`font-semibold ${totalFine > 0 ? 'text-red-400' : 'text-green-400'}`}>
                            ₹{totalFine.toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>
            <div className="mt-4">
                <button
                    onClick={() => onViewDetails(user)}
                    className="w-full text-center py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md shadow-md text-sm transition-colors duration-200"
                >
                    View Details
                </button>
            </div>
        </div>
    );
};

export default StudentDetailsCard;