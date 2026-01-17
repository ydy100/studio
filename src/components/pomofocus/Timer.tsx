'use client';

import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause } from 'lucide-react';
import type { TimerMode } from '@/app/lib/types';

const RADIUS = 120;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type TimerProps = {
  durationMinutes: number;
  onComplete: () => void;
  isActive: boolean;
  setIsActive: (active: boolean) => void;
  mode: TimerMode;
};

export default function Timer({ durationMinutes, onComplete, isActive, setIsActive, mode }: TimerProps) {
  const totalSeconds = durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);

  useEffect(() => {
    if (!isActive) return;

    if (secondsLeft <= 0) {
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setSecondsLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, secondsLeft, onComplete]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const progress = (totalSeconds - secondsLeft) / totalSeconds;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);

  const modeColors: Record<TimerMode, string> = {
    work: 'hsl(var(--primary))',
    shortBreak: 'hsl(var(--accent))',
    longBreak: 'hsl(var(--accent))',
  };

  const timerColor = useMemo(() => modeColors[mode], [mode]);

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative h-72 w-72">
        <svg className="absolute top-0 left-0 h-full w-full" viewBox="0 0 260 260">
          <circle
            stroke="hsl(var(--border))"
            fill="transparent"
            strokeWidth="10"
            r={RADIUS}
            cx="130"
            cy="130"
          />
          <circle
            stroke={timerColor}
            fill="transparent"
            strokeWidth="10"
            strokeLinecap="round"
            r={RADIUS}
            cx="130"
            cy="130"
            className="-rotate-90 origin-center transition-all duration-1000 ease-linear"
            style={{
              strokeDasharray: CIRCUMFERENCE,
              strokeDashoffset,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-6xl md:text-7xl font-bold tabular-nums font-headline text-foreground" style={{ color: timerColor }}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
        </div>
      </div>
      <Button 
        onClick={toggleTimer} 
        size="lg"
        className="mt-8 w-48 h-14 text-2xl font-bold rounded-full shadow-lg transform hover:scale-105 transition-transform"
        style={{ backgroundColor: isActive ? '' : timerColor }}
        variant={isActive ? 'secondary' : 'default'}
      >
        {isActive ? <Pause className="mr-2"/> : <Play className="mr-2"/>}
        {isActive ? 'Pause' : 'Start'}
      </Button>
    </div>
  );
}
