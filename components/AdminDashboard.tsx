import React, { useState } from 'react';
import type { User, UserRole } from '../types';
import CameraIcon from './icons/CameraIcon';
import CameraCaptureModal from './CameraCaptureModal';
import UserCircleIcon from './icons/UserCircleIcon';


interface AdminDashboardProps {
  users: User[];
  onRegister: (newUser: Omit<User, 'id'>) => void;
  onDelete: (userId: number) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ users, onRegister, onDelete }) => {
  // Form State
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [isHostelite, setIsHostelite] = useState(false);
  
  // Biometrics State
  const [faceImage, setFaceImage] = useState<string | null>(null);
  
  // Modal State
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);

  // UI State
  const [message, setMessage] = useState('');
  
  const handleFaceCaptureComplete = (imageDataUrl: string) => {
    setFaceImage(imageDataUrl);
    setIsCameraModalOpen(false);
  };

  const resetForm = () => {
    setFullname('');
    setEmail('');
    setStudentId('');
    setPassword('');
    setRole('student');
    setIsHostelite(false);
    setFaceImage(null);
  };

  const handleCancel = () => {
    resetForm();
    setMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullname || !email || !studentId || !password) {
        setMessage('All fields are required.');
        return;
    }
    if (!faceImage) {
        setMessage('Face capture is required.');
        return;
    }

    const newUser: Omit<User, 'id'> = {
        fullname,
        email,
        studentId,
        password,
        role,
        faceImage,
        ...(role === 'student' && {
            hostelite: isHostelite,
            messBalance: 0,
            gymActive: false,
            indoorSportsActive: false,
            borrowedBooks: [],
            messTransactions: [],
            libraryHistory: [],
        }),
    };
    onRegister(newUser);
    
    setMessage(`User '${fullname}' registered successfully!`);
    resetForm();
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeleteClick = (user: User) => {
    if (window.confirm(`Are you sure you want to delete the user "${user.fullname}"? This action cannot be undone.`)) {
      onDelete(user.id);
    }
  };


  const roleColors: Record<UserRole, string> = {
    admin: 'bg-red-500/20 text-red-300 border-red-500/30',
    receptionist: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    student: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  }

  const isFormValid = fullname && email && studentId && password && faceImage;

  return (
    <div className="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Registration Form */}
      <div className="lg:col-span-1 bg-gray-900/50 p-6 rounded-lg border border-gray-700 self-start">
        <h2 className="text-2xl font-bold mb-6 text-white">Register New User</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-400">Full Name</label>
                <input type="text" value={fullname} onChange={e => setFullname(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white px-3 py-2" required />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-400">Student/Staff ID</label>
                <input type="text" value={studentId} onChange={e => setStudentId(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white px-3 py-2" required />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-400">Email Address</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white px-3 py-2" required />
            </div>

            <div className="pt-2">
                <label className="block text-sm font-medium text-gray-400 mb-2">Biometric Registration</label>
                <div className="flex items-center gap-4">
                    <div className="w-24 h-24 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden border-2 border-gray-600">
                        {faceImage ? (
                            <img src={faceImage} alt="Captured face" className="w-full h-full object-cover" />
                        ) : (
                            <UserCircleIcon className="w-16 h-16 text-gray-500"/>
                        )}
                    </div>
                    <button type="button" onClick={() => setIsCameraModalOpen(true)} className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-md shadow-md">
                        <CameraIcon className="w-5 h-5" />
                        {faceImage ? 'Retake Face Photo' : 'Capture Face'}
                    </button>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-400">Password</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white px-3 py-2" required/>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-400">Role</label>
                <select value={role} onChange={e => setRole(e.target.value as UserRole)} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm text-white px-3 py-2">
                <option value="student">Student</option>
                <option value="receptionist">Receptionist</option>
                <option value="admin">Admin</option>
                </select>
            </div>
            {role === 'student' && (
                <div className="flex items-center">
                <input id="hostelite-checkbox" type="checkbox" checked={isHostelite} onChange={e => setIsHostelite(e.target.checked)} className="h-4 w-4 bg-gray-700 border-gray-600 rounded text-indigo-600 focus:ring-indigo-500" />
                <label htmlFor="hostelite-checkbox" className="ml-2 block text-sm text-gray-300">Is Hostelite?</label>
                </div>
            )}
            
            <div className="flex items-center gap-4 pt-2">
                <button 
                    type="button" 
                    onClick={handleCancel}
                    className="w-full py-2 px-4 bg-gray-600 hover:bg-gray-500 text-white font-semibold rounded-md shadow-md transition-colors"
                >
                    Cancel
                </button>
                <button 
                    type="submit" 
                    disabled={!isFormValid} 
                    className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md shadow-md disabled:bg-gray-500 disabled:cursor-not-allowed"
                >
                    Register User
                </button>
            </div>

            {message && <p className="text-sm text-green-400 text-center mt-2">{message}</p>}
        </form>
      </div>

      {/* User List */}
      <div className="lg:col-span-2 bg-gray-900/50 p-6 rounded-lg border border-gray-700">
        <h2 className="text-2xl font-bold mb-6 text-white">All Users ({users.length})</h2>
        <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-2">
          {users.map(user => (
            <div key={user.id} className="p-3 bg-gray-800 rounded-md border border-gray-700 flex justify-between items-center">
              <div>
                <p className="font-semibold text-white">{user.fullname}</p>
                <p className="text-sm text-gray-400">{user.email} | ID: {user.studentId}</p>
              </div>
              <div className="flex items-center gap-4">
                 <span className={`px-3 py-1 text-xs font-bold rounded-full border ${roleColors[user.role]}`}>
                    {user.role}
                 </span>
                 <button 
                    onClick={() => handleDeleteClick(user)}
                    className="text-gray-500 hover:text-red-400 transition-colors"
                    aria-label={`Delete user ${user.fullname}`}
                 >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                    </svg>
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isCameraModalOpen && (
        <CameraCaptureModal 
          onCapture={handleFaceCaptureComplete}
          onClose={() => setIsCameraModalOpen(false)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;