export type Task = {
  id: string;
  text: string;
  completed: boolean;
};

export type Session = {
  id: string;
  date: Date;
  duration: number; // in minutes
  taskText: string;
};

export type TimerSettings = {
  workMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
  longBreakInterval: number; // pomodoros until long break
};

export type TimerMode = 'work' | 'shortBreak' | 'longBreak';
