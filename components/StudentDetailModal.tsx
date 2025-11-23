import React, { useState } from 'react';
import type { User, MessTransaction, LibraryTransaction } from '../types';
import UserCircleIcon from './icons/UserCircleIcon';

interface StudentDetailModalProps {
  user: User;
  onClose: () => void;
}

type Tab = 'profile' | 'mess' | 'library';


// Helper components defined within the modal file for co-location
const CreditIcon = () => (
    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
        <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
    </div>
);

const DebitIcon = () => (
     <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
        <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 12H6" /></svg>
    </div>
);

const IssuedIcon = () => (
    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
        <svg className="w-5 h-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H9" />
        </svg>
    </div>
);

const ReturnedIcon = () => (
    <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
        <svg className="w-5 h-5 text-green-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
           <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
           <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l-4-4m0 0l4-4m-4 4h8" />
        </svg>
    </div>
);

const FinePaidIcon = () => (
    <div className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
        <svg className="w-5 h-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 8.25H9m6 3H9m3 6l-3-3h1.5a3 3 0 100-6M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    </div>
);

const EmptyState: React.FC<{message: string}> = ({ message }) => (
    <div className="text-center py-10 bg-gray-900/20 rounded-lg">
        <svg className="mx-auto h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-white">No History Found</h3>
        <p className="mt-1 text-sm text-gray-400">{message}</p>
    </div>
);


const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
};

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => {
    const activeClasses = 'border-indigo-500 text-indigo-400';
    const inactiveClasses = 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500';
    return (
        <button
            onClick={onClick}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${active ? activeClasses : inactiveClasses}`}
        >
            {children}
        </button>
    );
};

const StudentDetailModal: React.FC<StudentDetailModalProps> = ({ user, onClose }) => {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  
  const messHistory = user.messTransactions?.slice().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) ?? [];
  const libraryHistory = user.libraryHistory?.slice().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) ?? [];

  const getLibraryIcon = (type: LibraryTransaction['type']) => {
    switch(type) {
        case 'issued': return <IssuedIcon />;
        case 'returned': return <ReturnedIcon />;
        case 'fine_paid': return <FinePaidIcon />;
        default: return null;
    }
  }

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50"
        onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-lg border border-gray-700 shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6 border-b border-gray-700 flex justify-between items-start">
            <div className="flex items-center gap-4">
                {user.faceImage ? (
                    <img src={user.faceImage} alt={user.fullname} className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500" />
                ) : (
                    <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center border-2 border-gray-600">
                        <UserCircleIcon className="w-10 h-10 text-gray-500" />
                    </div>
                )}
                <div>
                    <h2 className="text-2xl font-bold text-white">{user.fullname}</h2>
                    <p className="text-sm text-gray-400">{user.studentId} | {user.email}</p>
                </div>
            </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors text-3xl font-light">&times;</button>
        </div>

        <div className="px-6 border-b border-gray-700">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <TabButton active={activeTab === 'profile'} onClick={() => setActiveTab('profile')}>Profile Summary</TabButton>
            <TabButton active={activeTab === 'mess'} onClick={() => setActiveTab('mess')}>Mess History</TabButton>
            <TabButton active={activeTab === 'library'} onClick={() => setActiveTab('library')}>Library History</TabButton>
          </nav>
        </div>

        <div className="p-6 overflow-y-auto">
          {activeTab === 'profile' && (
             <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">Access & Status</h3>
                <div className="grid grid-cols-2 gap-4 text-sm bg-gray-900/50 p-4 rounded-md border border-gray-700">
                    <div className="font-medium text-gray-400">Gym Access:</div>
                    <div className={`font-semibold ${user.gymActive ? 'text-green-400' : 'text-red-400'}`}>{user.gymActive ? 'Active' : 'Inactive'}</div>
                    
                    <div className="font-medium text-gray-400">Sports Access:</div>
                    <div className={`font-semibold ${user.indoorSportsActive ? 'text-green-400' : 'text-red-400'}`}>{user.indoorSportsActive ? 'Active' : 'Inactive'}</div>
                </div>

                <h3 className="text-lg font-semibold text-white">Financials</h3>
                <div className="grid grid-cols-2 gap-4 text-sm bg-gray-900/50 p-4 rounded-md border border-gray-700">
                    <div className="font-medium text-gray-400">Mess Type:</div>
                    <div className="font-semibold text-white">{user.hostelite ? 'Hostelite (Pre-paid)' : 'Day Scholar'}</div>
                    
                    {!user.hostelite && <>
                        <div className="font-medium text-gray-400">Mess Balance:</div>
                        <div className="font-bold text-green-400">₹{user.messBalance?.toFixed(2)}</div>
                    </>}
                </div>
                
                <h3 className="text-lg font-semibold text-white">Library</h3>
                <div className="grid grid-cols-2 gap-4 text-sm bg-gray-900/50 p-4 rounded-md border border-gray-700">
                    <div className="font-medium text-gray-400">Books Borrowed:</div>
                    <div className="font-semibold text-white">{user.borrowedBooks?.length ?? 0}</div>
                </div>
            </div>
          )}

          {activeTab === 'mess' && (
            <div className="space-y-3">
              {messHistory.length > 0 ? messHistory.map((tx: MessTransaction) => (
                <div key={tx.id} className="flex items-center gap-4 p-3 bg-gray-900/50 rounded-md border border-gray-700">
                  {tx.type === 'credit' ? <CreditIcon /> : <DebitIcon />}
                  <div className="flex-grow">
                    <p className="font-medium text-white">{tx.description}</p>
                    <p className="text-xs text-gray-400">{formatDate(tx.date)}</p>
                  </div>
                  <p className={`font-bold text-lg ${tx.type === 'credit' ? 'text-green-400' : 'text-red-400'}`}>
                    {tx.type === 'credit' ? '+' : '-'} ₹{tx.amount.toFixed(2)}
                  </p>
                </div>
              )) : <EmptyState message="This student has no mess transactions." />}
            </div>
          )}

          {activeTab === 'library' && (
             <div className="space-y-3">
              {libraryHistory.length > 0 ? libraryHistory.map((tx: LibraryTransaction, index) => (
                <div key={`${tx.bookId}-${index}`} className="flex items-center gap-4 p-3 bg-gray-900/50 rounded-md border border-gray-700">
                  {getLibraryIcon(tx.type)}
                  <div className="flex-grow">
                    <p className="font-medium text-white">{tx.title}</p>
                    <p className="text-xs text-gray-400">{formatDate(tx.date)}</p>
                  </div>
                  <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                      tx.type === 'issued' ? 'bg-blue-500/20 text-blue-300' : 
                      tx.type === 'returned' ? 'bg-green-500/20 text-green-300' : 
                      'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {tx.type.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              )) : <EmptyState message="This student has no library history." />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDetailModal;
