import React, { useRef, useEffect, useState } from 'react';

interface BarcodeScannerModalProps {
  onScan: (scannedId: string, image: string) => void;
  onClose: () => void;
}

const BarcodeScannerModal: React.FC<BarcodeScannerModalProps> = ({ onScan, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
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
      if (videoRef.current && videoRef.current.readyState === videoRef.current.HAVE_ENOUGH_DATA) {
        try {
          // @ts-ignore
          const barcodes = await barcodeDetector.detect(videoRef.current);
          if (barcodes.length > 0) {
            setStatus(`Barcode detected: ${barcodes[0].rawValue}`);
            
            // Capture frame
            if (canvasRef.current && videoRef.current) {
                const canvas = canvasRef.current;
                const video = videoRef.current;
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                canvas.getContext('2d')?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
                const imageUrl = canvas.toDataURL('image/png');
                onScan(barcodes[0].rawValue, imageUrl);
            }

            if (animationFrameId) cancelAnimationFrame(animationFrameId);
            return;
          }
        } catch (e) {
            console.error(e);
        }
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    startScan();

    return () => {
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
        <h3 className="text-xl font-bold text-white mb-4">Scan ID Barcode</h3>
        {error ? (
          <div className="text-red-400 p-4 bg-red-900/50 rounded-md">{error}</div>
        ) : (
          <div className="relative aspect-video bg-gray-900 rounded-md overflow-hidden">
            <video ref={videoRef} playsInline className="w-full h-full object-cover"></video>
            <canvas ref={canvasRef} className="hidden"></canvas>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-4/5 h-2/5 border-4 border-dashed border-indigo-400/50 rounded-lg"></div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/50 text-center">
                <p className="text-white font-semibold">{status}</p>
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

export default BarcodeScannerModal;