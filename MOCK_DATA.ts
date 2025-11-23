import type { User } from './types';

const today = new Date();

export const USERS: User[] = [
  {
    id: 1,
    studentId: "2SD23IS007",
    fullname: "Aditya Sadalagi",
    email: "aditya@example.com",
    password: "akash123",
    role: "student",
    hostelite: true,
    messBalance: 4580.50,
    gymActive: false,
    indoorSportsActive: false,
    librarySubscribed: false,
    borrowedBooks: [],
    messTransactions: [
        { id: 't1', date: '2025-11-04T11:26:00Z', type: 'credit', amount: 500, description: 'Mess balance top-up' },
    ],
    libraryHistory: [
       { bookId: 'fee-1', title: 'Library late fee', type: 'fine_paid', date: '2025-10-01T09:15:00Z', fineAmount: 50 },
       { bookId: '978-0073523323', title: 'Database System Concepts', type: 'issued', date: new Date(today.getTime() - 45 * 24 * 60 * 60 * 1000).toISOString() },
    ]
  },
  {
    id: 2,
    studentId: "ADMIN01",
    fullname: "Dr. Evelyn Reed",
    email: "admin@campus.com",
    password: "admin123",
    role: "admin",
  },
  {
    id: 3,
    studentId: "RECEP01",
    fullname: "David Chen",
    email: "reception@campus.com",
    password: "reception123",
    role: "receptionist",
  },
  {
    id: 4,
    studentId: "2SD23CS045",
    fullname: "Priya Sharma",
    email: "priya@example.com",
    password: "priya123",
    role: "student",
    hostelite: true,
    messBalance: 0,
    gymActive: false,
    indoorSportsActive: true,
    librarySubscribed: true,
    borrowedBooks: [],
    messTransactions: [],
    libraryHistory: [
        { bookId: 'some-book-id', title: 'Introduction to Algorithms', type: 'issued', date: new Date(today.getTime() - 60 * 24 * 60 * 60 * 1000).toISOString() },
        { bookId: 'some-book-id', title: 'Introduction to Algorithms', type: 'returned', date: new Date(today.getTime() - 45 * 24 * 60 * 60 * 1000).toISOString() },
    ]
  },
   {
    id: 5,
    studentId: "2SD23EC101",
    fullname: "Rahul Verma",
    email: "rahul@example.com",
    password: "rahul123",
    role: "student",
    hostelite: false,
    messBalance: 1250.00,
    gymActive: true,
    indoorSportsActive: true,
    librarySubscribed: true,
    borrowedBooks: [
         {
        title: 'Operating System Concepts',
        bookId: '978-1118063330',
        issueDate: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        dueDate: new Date(today.getTime() + 10 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ],
    messTransactions: [
        { id: 't5', date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(), type: 'credit', amount: 1500, description: 'Initial wallet balance' },
        { id: 't6', date: new Date(today.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(), type: 'debit', amount: 80, description: 'Lunch' },
    ],
    libraryHistory: [
        { bookId: '978-1118063330', title: 'Operating System Concepts', type: 'issued', date: new Date(today.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString() },
    ]
  },
];
