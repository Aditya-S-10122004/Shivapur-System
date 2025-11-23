import React from 'react';
import type { User } from '../types';

interface StudentDashboardProps {
  user: User;
}

const StatusCard: React.FC<{ title: string; status: string; color: string; }> = ({ title, status, color }) => (
    <div className={`p-4 rounded-xl text-white shadow-md ${color}`}>
        <p className="text-sm opacity-90">{title}</p>
        <p className="text-2xl font-bold">{status}</p>
    </div>
);


const StudentDashboard: React.FC<StudentDashboardProps> = ({ user }) => {
    
    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-center text-xl font-bold text-red-800">Shri Dharmasthala Manjunatheshwara College of Engineering & Technology, Dharwad</h1>

            {/* User Info Card */}
            <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200 flex justify-between items-center">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                        {user.fullname.charAt(0)}
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">{user.fullname}</h2>
                        <p className="text-sm text-gray-500">USN: {user.studentId}</p>
                        {user.hostelite && <span className="mt-1 inline-block text-xs font-semibold bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Hostelite</span>}
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-semibold text-gray-800">{user.email}</p>
                </div>
            </div>

            {/* Status Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatusCard title="Mess Access" status="Active" color="bg-green-500" />
                <StatusCard title="Gym Access" status={user.gymActive ? 'Active' : 'Inactive'} color={user.gymActive ? 'bg-green-500' : 'bg-gray-500'} />
                <StatusCard title="Indoor Sports" status={user.indoorSportsActive ? 'Active' : 'Inactive'} color={user.indoorSportsActive ? 'bg-green-500' : 'bg-gray-500'} />
                <StatusCard title="Library" status={user.librarySubscribed ? 'Subscribed' : 'Not Subscribed'} color={user.librarySubscribed ? 'bg-green-500' : 'bg-blue-500'} />
            </div>
        </div>
    );
};

export default StudentDashboard;