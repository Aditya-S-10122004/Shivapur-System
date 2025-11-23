import React, { useRef, useEffect, useState } from 'react';
import CameraIcon from './icons/CameraIcon';

interface CameraCaptureModalProps {
  onCapture: (imageDataUrl: string) => void;
  onClose: () => void;
}

const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let streamInstance: MediaStream | null = null;
    
    const startCamera = async () => {
      try {
        streamInstance = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
        setStream(streamInstance);
        if (videoRef.current) {
          videoRef.current.srcObject = streamInstance;
        }
      } catch (err) {
        console.error("Error accessing camera: ", err);
        setError("Could not access the camera. Please ensure you have granted permission.");
      }
    };

    startCamera();

    return () => {
      if (streamInstance) {
        streamInstance.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/png');
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
      <div className="bg-gray-800 rounded-lg border border-gray-700 shadow-xl w-full max-w-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Camera Capture</h3>
        {error ? (
          <div className="text-red-400 p-4 bg-red-900/50 rounded-md">{error}</div>
        ) : (
          <div className="relative aspect-video bg-gray-900 rounded-md overflow-hidden">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
            <canvas ref={canvasRef} className="hidden"></canvas>
          </div>
        )}
        <div className="mt-6 flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-gray-800 transition-colors duration-200"
          >
            Cancel
          </button>
          <button
            onClick={handleCapture}
            disabled={!stream}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-800 transition-colors duration-200 disabled:bg-gray-500"
          >
            <CameraIcon className="w-5 h-5"/>
            Capture
          </button>
        </div>
      </div>
    </div>
  );
};

export default CameraCaptureModal;