import React from 'react';
import type { User, Book } from '../types';

const calculateFine = (dueDate: string): { fine: number, daysOverdue: number } => {
  const due = new Date(dueDate);
  const today = new Date();
  const diffTime = today.getTime() - due.getTime();
  const daysOverdue = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));

  if (daysOverdue <= 0) {
    return { fine: 0, daysOverdue: 0 };
  }

  if (daysOverdue <= 10) {
    // Rule: ₹5/day for the first 10 days.
    return { fine: daysOverdue * 5, daysOverdue };
  }
  
  // Rule: After 10 days, the rate is ₹10/day for the days *beyond* the 10th.
  const fineForFirstTenDays = 10 * 5; // 10 days at ₹5/day
  const remainingOverdueDays = daysOverdue - 10;
  const fineForRemainingDays = remainingOverdueDays * 10; // Remaining days at ₹10/day

  const totalFine = fineForFirstTenDays + fineForRemainingDays;

  return { fine: totalFine, daysOverdue };
};

const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

const BookCard: React.FC<{ book: Book }> = ({ book }) => {
    const { fine, daysOverdue } = calculateFine(book.dueDate);
    
    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="md:col-span-2">
                <p className="font-bold text-white">{book.title}</p>
                <p className="text-xs text-gray-400">ID: {book.bookId}</p>
            </div>
            <div>
                <p className="text-sm text-gray-400">Due Date</p>
                <p className="font-medium text-white">{formatDate(book.dueDate)}</p>
            </div>
            <div className="text-right">
                <p className="text-sm text-gray-400">Fine</p>
                <p className={`font-bold text-2xl ${fine > 0 ? 'text-red-400' : 'text-green-400'}`}>
                    ₹{fine.toFixed(2)}
                </p>
                 {daysOverdue > 0 && <p className="text-xs text-red-400">{daysOverdue} days overdue</p>}
            </div>
        </div>
    )
}

const LibraryPage: React.FC<{ user: User }> = ({ user }) => {
  const totalFine = user.borrowedBooks.reduce((sum, book) => sum + calculateFine(book.dueDate).fine, 0);

  return (
    <div className="container mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-white">Library Details</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xl font-semibold text-white mb-2">Borrowed Books ({user.borrowedBooks.length}/3)</h3>
            {user.borrowedBooks.length > 0 ? (
                user.borrowedBooks.map(book => <BookCard key={book.bookId} book={book} />)
            ) : (
                <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700 text-center text-gray-400">
                    You have not borrowed any books.
                </div>
            )}
        </div>
        <div className="space-y-6">
            <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-2">Total Dues</h3>
                <p className={`text-5xl font-bold ${totalFine > 0 ? 'text-red-500' : 'text-green-500'}`}>
                    ₹{totalFine.toFixed(2)}
                </p>
                <button 
                  disabled={totalFine === 0}
                  className="w-full mt-4 px-4 py-2 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-200"
                >
                    Pay Dues
                </button>
            </div>
            <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-700">
                <h3 className="text-lg font-semibold text-white mb-2">Fine Rules</h3>
                <ul className="list-disc list-inside text-gray-400 text-sm space-y-1">
                    <li>Max 3 books can be issued.</li>
                    <li>Fine of ₹5/day for the first 10 days after the due date.</li>
                    <li>Fine of ₹10/day after 10 days.</li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LibraryPage;