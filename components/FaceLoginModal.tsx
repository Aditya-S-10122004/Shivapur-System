import React, { useRef, useEffect, useState } from 'react';

interface FaceLoginModalProps {
  onSuccess: () => void;
  onClose: () => void;
}

const FaceLoginModal: React.FC<FaceLoginModalProps> = ({ onSuccess, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState('Initializing camera...');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let streamInstance: MediaStream | null = null;
    // FIX: Changed NodeJS.Timeout to number for browser compatibility.
    let successTimeout: number | null = null;
    
    const startCamera = async () => {
      try {
        streamInstance = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        if (videoRef.current) {
          videoRef.current.srcObject = streamInstance;
          setStatus('Position your face in the frame');
          
          // Simulate a scan
          successTimeout = window.setTimeout(() => {
            setStatus('Face recognized. Logging in...');
            window.setTimeout(() => {
                onSuccess();
            }, 1500);
          }, 2000);
        }
      } catch (err) {
        console.error("Error accessing camera: ", err);
        setError("Could not access the camera. Please ensure you have granted permission.");
        setStatus('Camera error');
      }
    };

    startCamera();

    return () => {
      if (successTimeout) clearTimeout(successTimeout);
      if (streamInstance) {
        streamInstance.getTracks().forEach(track => track.stop());
      }
    };
  }, [onSuccess]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
      <div className="bg-gray-800 rounded-lg border border-gray-700 shadow-xl w-full max-w-md p-6">
        <h3 className="text-xl font-bold text-white mb-4 text-center">Face Scan Login</h3>
        {error ? (
          <div className="text-red-400 p-4 bg-red-900/50 rounded-md">{error}</div>
        ) : (
          <div className="relative w-64 h-64 mx-auto bg-gray-900 rounded-full overflow-hidden border-4 border-gray-600">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted
              className="w-full h-full object-cover scale-x-[-1]" // Mirror the video
            ></video>
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50"></div>
          </div>
        )}
        <div className="mt-4 text-center">
            <p className="text-lg font-semibold text-indigo-300 h-6">{status}</p>
        </div>
        <div className="mt-6 flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-2 text-sm font-medium text-gray-300 bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-gray-800 transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default FaceLoginModal;