'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Task, Session, TimerSettings, TimerMode } from '@/app/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from './Header';
import Timer from './Timer';
import TaskList from './TaskList';
import SettingsDialog from './SettingsDialog';
import SessionLogSheet from './SessionLogSheet';
import DistractionBlockerSheet from './DistractionBlockerSheet';
import { Button } from '../ui/button';
import { RotateCcw, SkipForward } from 'lucide-react';

const DEFAULT_SETTINGS: TimerSettings = {
  workMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  longBreakInterval: 4,
};

export default function PomoFocusApp() {
  const [settings, setSettings] = useState<TimerSettings>(DEFAULT_SETTINGS);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [timerMode, setTimerMode] = useState<TimerMode>('work');
  const [pomodorosThisCycle, setPomodorosThisCycle] = useState(0);
  const [timerKey, setTimerKey] = useState(0);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isLogOpen, setIsLogOpen] = useState(false);
  const [isBlockerOpen, setIsBlockerOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // In a real app, you might load these from localStorage
  }, []);

  const getTimerDuration = useCallback(() => {
    switch (timerMode) {
      case 'work': return settings.workMinutes;
      case 'shortBreak': return settings.shortBreakMinutes;
      case 'longBreak': return settings.longBreakMinutes;
      default: return settings.workMinutes;
    }
  }, [timerMode, settings]);

  const handleTimerComplete = useCallback(() => {
    setIsTimerActive(false);

    if (timerMode === 'work') {
      const activeTask = tasks.find(t => t.id === activeTaskId);
      const newSession: Session = {
        id: `sess_${Date.now()}`,
        date: new Date(),
        duration: settings.workMinutes,
        taskText: activeTask ? activeTask.text : 'Unspecified Task',
      };
      setSessions(prev => [newSession, ...prev]);

      const newPomodoros = pomodorosThisCycle + 1;
      setPomodorosThisCycle(newPomodoros);

      if (newPomodoros % settings.longBreakInterval === 0) {
        setTimerMode('longBreak');
        toast({ title: "Long Break Time!", description: "Great work! Time for a long break." });
      } else {
        setTimerMode('shortBreak');
        toast({ title: "Short Break!", description: "Time for a quick rest." });
      }
    } else {
      setTimerMode('work');
      toast({ title: "Back to Work!", description: "Let's get focused." });
    }
    setTimerKey(prev => prev + 1); // Reset timer component
  }, [timerMode, settings, pomodorosThisCycle, activeTaskId, tasks, toast]);

  const resetTimer = useCallback(() => {
    setIsTimerActive(false);
    setTimerKey(prev => prev + 1);
  }, []);
  
  const skipToNext = useCallback(() => {
    handleTimerComplete();
  }, [handleTimerComplete])

  const handleUpdateSettings = (newSettings: TimerSettings) => {
    setSettings(newSettings);
    setTimerMode('work');
    setPomodorosThisCycle(0);
    resetTimer();
    toast({ title: 'Settings Updated', description: 'Your new timer settings have been saved.' });
  };
  
  const activeTaskText = tasks.find(t => t.id === activeTaskId)?.text || "Select a task to focus on";

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center">
      <Header 
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenLog={() => setIsLogOpen(true)}
        onOpenBlocker={() => setIsBlockerOpen(true)}
      />
      
      <Card className="w-full text-center shadow-lg border-2 border-primary/20">
        <CardContent className="p-6 md:p-8">
          <Timer
            key={timerKey}
            durationMinutes={getTimerDuration()}
            onComplete={handleTimerComplete}
            isActive={isTimerActive}
            setIsActive={setIsTimerActive}
            mode={timerMode}
          />

          <p className="mt-4 text-lg font-semibold text-muted-foreground transition-colors duration-300">
            {timerMode === 'work' ? 'Focusing on:' : 'On a break'}
          </p>
          <p className="text-xl font-bold font-headline text-foreground truncate" title={activeTaskText}>
            {timerMode === 'work' ? activeTaskText : 'Relax and recharge'}
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Button onClick={resetTimer} variant="outline" size="lg" className="w-32">
              <RotateCcw className="mr-2 h-4 w-4"/>
              Reset
            </Button>
            <Button onClick={skipToNext} variant="secondary" size="lg" className="w-32">
              <SkipForward className="mr-2 h-4 w-4"/>
              Skip
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="w-full mt-8">
        <TaskList tasks={tasks} setTasks={setTasks} activeTaskId={activeTaskId} setActiveTaskId={setActiveTaskId} />
      </div>

      <SettingsDialog
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        currentSettings={settings}
        onSave={handleUpdateSettings}
      />
      <SessionLogSheet
        isOpen={isLogOpen}
        onClose={() => setIsLogOpen(false)}
        sessions={sessions}
      />
      <DistractionBlockerSheet
        isOpen={isBlockerOpen}
        onClose={() => setIsBlockerOpen(false)}
        durationMinutes={settings.workMinutes}
      />
    </div>
  );
}
