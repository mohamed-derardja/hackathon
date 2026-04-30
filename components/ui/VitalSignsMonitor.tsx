'use client';

import { useEffect, useRef, useState } from 'react';
import { Activity, Heart } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

interface VitalSignsMonitorProps {
  heartRate: number;
  label?: string;
}

export function VitalSignsMonitor({ heartRate, label = 'ECG Monitor' }: VitalSignsMonitorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentBpm, setCurrentBpm] = useState(heartRate);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const midY = height / 2;
    let x = 0;
    let animationId: number;

    const bgColor = '#0A1A1F';

    const ecgPattern = (t: number): number => {
      const cycle = t % 200;
      if (cycle < 10) return 0;
      if (cycle < 20) return -8;
      if (cycle < 30) return 0;
      if (cycle < 40) return 5;
      if (cycle < 50) return -30;
      if (cycle < 60) return 40;
      if (cycle < 70) return -10;
      if (cycle < 80) return 0;
      if (cycle < 100) return 3;
      if (cycle < 110) return 0;
      return 0;
    };

    const speed = (heartRate / 72) * 2;

    const draw = () => {
      // Fade trail
      ctx.fillStyle = 'rgba(10, 26, 31, 0.12)';
      ctx.fillRect(0, 0, width, height);

      const amplitude = ecgPattern(x);
      const y = midY - amplitude;

      // Draw glow effect
      ctx.beginPath();
      ctx.arc(x % width, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = heartRate > 120 ? 'rgba(244, 124, 98, 0.3)' : 'rgba(22, 101, 100, 0.3)';
      ctx.fill();

      // Draw main dot
      ctx.beginPath();
      ctx.arc(x % width, y, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = heartRate > 120 ? '#F47C62' : '#2DD4BF';
      ctx.fill();

      // Sweeping clear line
      ctx.fillStyle = bgColor;
      ctx.fillRect((x + 2) % width, 0, 30, height);

      // Draw subtle grid
      ctx.strokeStyle = 'rgba(22, 101, 100, 0.08)';
      ctx.lineWidth = 0.5;
      for (let gy = 0; gy < height; gy += 20) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      x += speed;
      if (x > width * 100) x = 0;

      animationId = requestAnimationFrame(draw);
    };

    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);
    draw();

    const bpmInterval = setInterval(() => {
      setCurrentBpm(heartRate + Math.floor(Math.random() * 5 - 2));
    }, 2000);

    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(bpmInterval);
    };
  }, [heartRate, theme]);

  return (
    <div className="ecg-monitor-bg p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[var(--primary-teal)]/15 flex items-center justify-center">
            <Activity className="w-4 h-4 text-[#2DD4BF]" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#2DD4BF] uppercase tracking-wider">{label}</span>
            <p className="text-[10px] text-[#2DD4BF]/40 font-semibold">Lead II • 25mm/s</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Heart className={`w-4 h-4 ${heartRate > 120 ? 'text-[#F47C62] animate-pulse' : 'text-[#2DD4BF]'}`} />
          <div className="text-right">
            <span className={`text-3xl font-bold font-mono ${heartRate > 120 ? 'text-[#F47C62] animate-pulse' : 'text-[#2DD4BF]'}`}>
              {currentBpm}
            </span>
            <span className="text-[10px] text-[#2DD4BF]/50 font-bold ml-1">BPM</span>
          </div>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={100}
        className="w-full h-[100px] rounded-lg"
        aria-label={`ECG monitor showing heart rate of ${heartRate} BPM`}
      />
    </div>
  );
}
