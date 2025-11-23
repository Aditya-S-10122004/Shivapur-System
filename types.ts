export interface Book {
  title: string;
  bookId: string;
  issueDate: string; // ISO string format
  dueDate: string;   // ISO string format
}

export interface MessTransaction {
  id: string;
  date: string; // ISO string
  type: 'credit' | 'debit';
  amount: number;
  description: string;
}

export interface LibraryTransaction {
  bookId: string;
  title:string;
  type: 'issued' | 'returned' | 'fine_paid';
  date: string; // ISO string
  fineAmount?: number;
}


export type UserRole = 'student' | 'admin' | 'receptionist';

export interface User {
  id: number;
  fullname: string;
  studentId: string; // or Staff ID
  email: string;
  password?: string; // Should not be sent to client in real app
  role: UserRole;
  
  // Biometric data
  faceImage?: string; // base64 data URL
  idBarcodeImage?: string; // base64 data URL

  // Student-specific properties
  hostelite?: boolean;
  messBalance?: number;
  gymActive?: boolean;
  indoorSportsActive?: boolean;
  librarySubscribed?: boolean;
  borrowedBooks?: Book[];
  messTransactions?: MessTransaction[];
  libraryHistory?: LibraryTransaction[];
}