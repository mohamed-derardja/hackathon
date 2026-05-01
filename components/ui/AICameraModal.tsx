'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, Scan, Brain, CheckCircle2, AlertTriangle, Activity } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

interface AICameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAnalysisComplete: (result: any) => void;
}

export function AICameraModal({ isOpen, onClose, onAnalysisComplete }: AICameraModalProps) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'starting' | 'active' | 'scanning' | 'analyzing' | 'complete'>('idle');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const currentStream = videoRef.current.srcObject as MediaStream;
      currentStream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setStream(null);
  };

  useEffect(() => {
    let localStream: MediaStream | null = null;
    
    if (isOpen) {
      setStatus('starting');
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        .then((s) => {
          localStream = s;
          setStream(s);
          setStatus('active');
        })
        .catch((err) => {
          console.error("Camera error:", err);
          setError("Could not access camera.");
          setStatus('idle');
        });
    } else {
      stopCamera();
      setStatus('idle');
      setError(null);
    }
    
    return () => {
      if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (stream && videoRef.current && !videoRef.current.srcObject) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const captureAndAnalyze = () => {
    if (!videoRef.current || !canvasRef.current) return;
    setStatus('scanning');
    
    // Draw current frame to canvas
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    }

    // Simulate scanning and analysis delays
    setTimeout(() => {
      setStatus('analyzing');
      setTimeout(() => {
        setStatus('complete');
        // Generate a mock result
        const mockResult = {
          id: `diag-${Date.now()}`,
          patientId: 'PT-SCAN',
          patientName: 'Unknown (Scanned)',
          condition: 'Atrial Fibrillation (Detected from ECG)',
          confidence: 96,
          findings: [
            { label: 'R-R Interval', value: 'Irregular', severity: 'warning' as const },
            { label: 'P-Wave', value: 'Absent', severity: 'critical' as const },
            { label: 'Heart Rate', value: '115 BPM', severity: 'warning' as const },
          ],
          recommendation: 'Immediate rhythm control or rate control evaluation required. Consider anticoagulation therapy based on CHA2DS2-VASc score.',
          analyzedAt: new Date().toISOString(),
          aiModel: 'Vision-ECG v3.1',
        };
        setTimeout(() => {
          onAnalysisComplete(mockResult);
          onClose();
        }, 2000);
      }, 2500);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#051014]/60 backdrop-blur-md p-4 md:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-full flex flex-col rounded-3xl overflow-hidden shadow-2xl bg-white border border-[var(--border-light)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[var(--border-light)] bg-[#F9FBFD]">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[var(--primary-teal)]/10 text-[var(--primary-teal)] border border-[var(--primary-teal)]/20 shadow-sm">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-[var(--text-main)]">AI Camera Diagnostic</h2>
                <p className="text-xs font-semibold text-[var(--text-muted)]">Position the ECG or medical image within the frame</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-black/5 transition-colors text-[var(--text-muted)] hover:text-red-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Camera View */}
          <div className="relative flex-1 bg-[#1A252E] min-h-[400px] md:min-h-[500px] overflow-hidden flex items-center justify-center">
            {error ? (
              <div className="text-center p-6 text-white max-w-md">
                <AlertTriangle className="w-12 h-12 text-[#0ae16b] mx-auto mb-4" />
                <p className="text-lg font-semibold mb-2">Camera Access Error</p>
                <p className="text-sm text-white/60 mb-6">{error}</p>
                <button
                  onClick={() => { setStatus('active'); setError(null); }}
                  className="px-6 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                >
                  Try Simulated Mode
                </button>
              </div>
            ) : status === 'starting' ? (
              <div className="flex flex-col items-center gap-4 text-white">
                <div className="w-10 h-10 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
                <p className="text-sm font-medium animate-pulse">Accessing camera...</p>
              </div>
            ) : (
              <>
                <div className={`absolute inset-0 transition-opacity duration-500 ${status === 'active' || status === 'scanning' ? 'opacity-100' : 'opacity-40'}`}>
                  {stream ? (
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      playsInline
                      muted
                      autoPlay
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#1A252E] relative overflow-hidden">
                      {/* Simulated grid background */}
                      <div className="absolute inset-0" style={{
                        backgroundImage: 'linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                      }}></div>
                      
                      {/* Simulated ECG Line */}
                      <svg className="absolute w-full h-32 text-cyan-500/50" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <path d="M0,50 L20,50 L25,20 L30,80 L35,50 L100,50" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke">
                          <animate attributeName="stroke-dashoffset" from="1000" to="0" dur="2s" repeatCount="indefinite" />
                          <animate attributeName="stroke-dasharray" values="1000, 1000" />
                        </path>
                      </svg>
                      
                      <div className="z-10 flex flex-col items-center text-cyan-500/50">
                        <Activity className="w-16 h-16 mb-4 animate-pulse" />
                        <p className="font-mono text-sm uppercase tracking-[0.2em]">Simulated Sensor Feed</p>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Captured Frame (hidden until analyzing) */}
                <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${status === 'analyzing' || status === 'complete' ? 'opacity-100' : 'opacity-0'}`} />

                {/* Overlays */}
                {status === 'active' && (
                  <div className="absolute inset-0 border-8 border-cyan-500/30 m-8 rounded-3xl pointer-events-none flex flex-col justify-between p-4">
                    <div className="flex justify-between">
                      <div className="w-12 h-12 border-t-4 border-l-4 border-cyan-500 rounded-tl-xl" />
                      <div className="w-12 h-12 border-t-4 border-r-4 border-cyan-500 rounded-tr-xl" />
                    </div>
                    <div className="flex justify-center">
                      <motion.div
                        animate={{ y: [-10, 10, -10] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="px-4 py-2 rounded-full bg-black/50 backdrop-blur border border-white/10 text-white/80 text-xs font-semibold tracking-wider flex items-center gap-2"
                      >
                        <Scan className="w-4 h-4 text-cyan-400" /> ALIGN ECG TRACING HERE
                      </motion.div>
                    </div>
                    <div className="flex justify-between">
                      <div className="w-12 h-12 border-b-4 border-l-4 border-cyan-500 rounded-bl-xl" />
                      <div className="w-12 h-12 border-b-4 border-r-4 border-cyan-500 rounded-br-xl" />
                    </div>
                  </div>
                )}

                {status === 'scanning' && (
                  <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                      initial={{ top: '0%' }}
                      animate={{ top: '100%' }}
                      transition={{ duration: 1.5, ease: 'linear' }}
                      className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_20px_5px_rgba(0,212,255,0.5)]"
                    />
                    <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay" />
                  </div>
                )}

                {status === 'analyzing' && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white z-10">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                      className="relative w-24 h-24 mb-6"
                    >
                      <svg className="w-full h-full text-cyan-500" viewBox="0 0 100 100" fill="none">
                        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" strokeDasharray="60 40" />
                        <circle cx="50" cy="50" r="35" stroke="#8b5cf6" strokeWidth="2" strokeDasharray="30 20" opacity="0.6" />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Brain className="w-8 h-8 text-white" />
                      </div>
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2">Analyzing Data</h3>
                    <p className="text-sm text-cyan-300 animate-pulse">Running Neural Networks...</p>
                  </div>
                )}

                {status === 'complete' && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center text-white z-10"
                  >
                    <div className="w-20 h-20 rounded-full bg-green-500 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(16,185,129,0.5)]">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Analysis Complete</h3>
                    <p className="text-sm text-white/70">Generating diagnostic report...</p>
                  </motion.div>
                )}
              </>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-[var(--border-light)] flex justify-between items-center bg-[#F9FBFD]">
            <p className="text-xs font-bold text-[var(--text-muted)] flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--primary-teal)]" />
              Vision-ECG v3.1 Ready
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => { setStatus('active'); setError(null); }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white border border-[var(--border-light)] text-[var(--text-muted)] hover:bg-[#F9FBFD] transition-colors shadow-sm"
                title="Bypass camera if it fails to load"
              >
                Force Active Mode
              </button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={captureAndAnalyze}
                disabled={status !== 'active'}
                className={`px-8 py-3.5 rounded-xl font-bold text-sm text-white shadow-md flex items-center gap-2 transition-all ${
                  status === 'active'
                    ? 'bg-[var(--primary-teal)] hover:shadow-lg'
                    : 'bg-[#94a3b8] cursor-not-allowed shadow-none'
                }`}
              >
                <Scan className="w-4 h-4" />
                {status === 'active' ? 'Capture & Analyze' : 'Analyzing...'}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
