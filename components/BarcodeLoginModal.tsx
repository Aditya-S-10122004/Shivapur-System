import React, { useRef, useEffect, useState } from 'react';

interface BarcodeLoginModalProps {
  onScan: (scannedId: string) => boolean; // Returns true on success, false on failure
  onClose: () => void;
}

const BarcodeLoginModal: React.FC<BarcodeLoginModalProps> = ({ onScan, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState('Initializing camera...');

  useEffect(() => {
    // @ts-ignore - BarcodeDetector may not exist on window type
    if (!('BarcodeDetector' in window) || typeof window.BarcodeDetector === 'undefined') {
      setError('Barcode Detector API is not supported by this browser.');
      return;
    }

    let streamInstance: MediaStream | null = null;
    let animationFrameId: number | null = null;
    let isScanning = true;

    const startScan = async () => {
      try {
        streamInstance = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = streamInstance;
          videoRef.current.onloadedmetadata = () => {
             videoRef.current?.play();
             setStatus('Scanning for barcode...');
             tick();
          };
        }
      } catch (err) {
        console.error("Error accessing camera: ", err);
        setError("Could not access the camera. Please ensure you have granted permission.");
      }
    };

    // @ts-ignore
    const barcodeDetector = new window.BarcodeDetector({ formats: ['code_128', 'ean_13', 'qr_code'] });

    const tick = async () => {
      if (isScanning && videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
        try {
          // @ts-ignore
          const barcodes = await barcodeDetector.detect(videoRef.current);
          if (barcodes.length > 0) {
            isScanning = false; // Stop scanning after first detection
            const scannedId = barcodes[0].rawValue;
            setStatus(`ID Scanned: ${scannedId}`);
            
            const loginSuccess = onScan(scannedId);

            if (!loginSuccess) {
                setStatus(`User ID not found. Try again.`);
                // Reset to allow another scan
                setTimeout(() => {
                    setStatus('Scanning for barcode...');
                    isScanning = true;
                }, 2500);
            } else {
                 setStatus(`Login successful!`);
            }
          }
        } catch (e) {
            console.error(e);
            setStatus('Error during scanning.');
        }
      }
      if (isScanning) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    startScan();

    return () => {
      isScanning = false;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (streamInstance) {
        streamInstance.getTracks().forEach(track => track.stop());
      }
    };
  }, [onScan]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50">
      <div className="bg-gray-800 rounded-lg border border-gray-700 shadow-xl w-full max-w-2xl p-6">
        <h3 className="text-xl font-bold text-white mb-4">Scan ID to Login</h3>
        {error ? (
          <div className="text-red-400 p-4 bg-red-900/50 rounded-md">{error}</div>
        ) : (
          <div className="relative aspect-video bg-gray-900 rounded-md overflow-hidden">
            <video ref={videoRef} playsInline className="w-full h-full object-cover"></video>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-4/5 h-2/5 border-4 border-dashed border-indigo-400/50 rounded-lg"></div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/50 text-center">
                <p className="text-white font-semibold h-6">{status}</p>
            </div>
          </div>
        )}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-gray-800 transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BarcodeLoginModal;