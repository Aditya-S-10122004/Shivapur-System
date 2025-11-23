import React, { useState } from 'react';
import type { User } from '../types';
import FaceLoginModal from './FaceLoginModal';
import BarcodeLoginModal from './BarcodeLoginModal';
import ForgotPasswordModal from './ForgotPasswordModal';


const BarcodeIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5m-7.5-13.5v13.5m19.5-13.5v13.5M5.25 7.5h13.5" />
  </svg>
);

const FaceIdIcon: React.FC<{ className?: string }> = ({ className = "w-8 h-8" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 12h9m-9 3.75h9M9 12a5.25 5.25 0 0 1 5.25-5.25h0a5.25 5.25 0 0 1 5.25 5.25v3.75a5.25 5.25 0 0 1-5.25 5.25h0a5.25 5.25 0 0 1-5.25-5.25V12Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9.75v4.5a3 3 0 0 0 3 3h.75" />
  </svg>
);


interface LoginPageProps {
  onLogin: (email: string, password: string) => boolean;
  onBiometricLogin: (userId: number) => boolean;
  users: User[];
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onBiometricLogin, users }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isScanningFace, setIsScanningFace] = useState(false);
  const [isScanningBarcode, setIsScanningBarcode] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [biometricError, setBiometricError] = useState('');


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBiometricError('');
    if (!onLogin(email, password)) {
      setError('Invalid email or password.');
    }
  };
  
  const setCredentials = (e: string, p: string) => {
    setEmail(e);
    setPassword(p);
  }

  const handleFaceLoginSuccess = () => {
    // This is a simulation. In a real app, you would send a
    // captured image to a backend for face recognition.
    // Here, we find the first user with a registered face and log them in.
    const userWithFace = users.find(u => !!u.faceImage);
    if (userWithFace) {
      onBiometricLogin(userWithFace.id);
    } else {
      setBiometricError("No users have Face ID registered.");
      setIsScanningFace(false);
      setTimeout(() => setBiometricError(''), 4000);
    }
  };

  const handleBarcodeScanned = (studentId: string): boolean => {
    const user = users.find(u => u.studentId === studentId);
    if (user) {
      onBiometricLogin(user.id);
      return true;
    } 
    return false;
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 bg-grid-white/[0.1]">
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-gray-900 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className="w-full max-w-md p-8 space-y-6 bg-gray-800 rounded-2xl shadow-2xl z-10 border border-gray-700">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white tracking-tight">Smart Campus ID</h1>
          <p className="mt-2 text-gray-400">Your digital identity for campus life.</p>
        </div>
        
        {biometricError && <p className="text-sm text-yellow-400 text-center">{biometricError}</p>}
        
        <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setIsScanningFace(true)}
              className="flex flex-col items-center justify-center p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800"
            >
                <FaceIdIcon className="w-10 h-10 text-indigo-400 mb-2"/>
                <span className="text-sm font-medium text-white">Scan Face</span>
            </button>
            <button 
              onClick={() => setIsScanningBarcode(true)}
              className="flex flex-col items-center justify-center p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800"
            >
                <BarcodeIcon className="w-10 h-10 text-indigo-400 mb-2"/>
                <span className="text-sm font-medium text-white">Scan Barcode</span>
            </button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-600"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-gray-800 text-gray-400">Or continue with</span>
          </div>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm rounded-md"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password-input" className="sr-only">Password</label>
              <input
                id="password-input"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="appearance-none relative block w-full px-3 py-3 border border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm rounded-md"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex items-center justify-end">
            <div className="text-sm">
              <a href="#" onClick={(e) => { e.preventDefault(); setIsForgotPasswordOpen(true); }} className="font-medium text-indigo-400 hover:text-indigo-300">
                Forgot Password?
              </a>
            </div>
          </div>


          {error && <p className="text-sm text-red-400 text-center -my-3">{error}</p>}

          <div>
            <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-800 transition-colors duration-200">
              Sign in
            </button>
          </div>
        </form>
         <div className="text-xs text-gray-500 text-center space-y-1">
            <p className="font-bold text-gray-400">Quick Logins:</p>
            <p>Student: <button onClick={() => setCredentials('aditya@example.com', 'akash123')} className="underline">aditya@example.com</button> / akash123</p>
            <p>Admin: <button onClick={() => setCredentials('admin@campus.com', 'admin123')} className="underline">admin@campus.com</button> / admin123</p>
            <p>Reception: <button onClick={() => setCredentials('reception@campus.com', 'reception123')} className="underline">reception@campus.com</button> / reception123</p>
         </div>
      </div>
      
      {isScanningFace && (
        <FaceLoginModal 
          onSuccess={handleFaceLoginSuccess}
          onClose={() => setIsScanningFace(false)}
        />
      )}
      
      {isScanningBarcode && (
        <BarcodeLoginModal
          onScan={handleBarcodeScanned}
          onClose={() => setIsScanningBarcode(false)}
        />
      )}
      
      {isForgotPasswordOpen && (
        <ForgotPasswordModal
          onClose={() => setIsForgotPasswordOpen(false)}
        />
      )}


    </div>
  );
};

export default LoginPage;