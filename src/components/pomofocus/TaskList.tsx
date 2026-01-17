'use client';

import { useState } from 'react';
import type { Task } from '@/app/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

type TaskListProps = {
  tasks: Task[];
  setTasks: (tasks: Task[]) => void;
  activeTaskId: string | null;
  setActiveTaskId: (id: string | null) => void;
};

export default function TaskList({ tasks, setTasks, activeTaskId, setActiveTaskId }: TaskListProps) {
  const [newTaskText, setNewTaskText] = useState('');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      const newTask: Task = { id: `task_${Date.now()}`, text: newTaskText.trim(), completed: false };
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks);
      if (!activeTaskId) {
        setActiveTaskId(newTask.id);
      }
      setNewTaskText('');
    }
  };
  
  const handleToggleTask = (id: string) => {
    setTasks(tasks.map(task => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
    if (activeTaskId === id) {
      const nextTask = tasks.find(t => t.id !== id && !t.completed);
      setActiveTaskId(nextTask ? nextTask.id : null);
    }
  };

  return (
    <Card className="w-full shadow-md">
      <CardHeader>
        <CardTitle className="font-headline">Tasks for Today</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAddTask} className="flex gap-2 mb-4">
          <Input
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="What do you want to work on?"
          />
          <Button type="submit" size="icon" aria-label="Add Task">
            <Plus className="h-4 w-4" />
          </Button>
        </form>
        <ScrollArea className="h-48">
          <ul className="space-y-2">
            {tasks.length > 0 ? (
              tasks.map(task => (
                <li
                  key={task.id}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors group",
                    activeTaskId === task.id ? 'bg-primary/20' : 'hover:bg-secondary'
                  )}
                  onClick={() => setActiveTaskId(task.id)}
                >
                  <Checkbox
                    id={`task-check-${task.id}`}
                    checked={task.completed}
                    onCheckedChange={(e) => {
                      // Prevent click bubbling to li
                      e.preventDefault();
                      e.stopPropagation();
                      handleToggleTask(task.id);
                    }}
                    onClick={e => e.stopPropagation()}
                  />
                  <label 
                    htmlFor={`task-check-${task.id}`}
                    className={cn(
                      "flex-grow text-sm font-medium",
                      task.completed && "line-through text-muted-foreground",
                      activeTaskId === task.id && "text-primary-foreground"
                    )}
                  >
                    {task.text}
                  </label>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteTask(task.id);
                    }}
                    aria-label={`Delete task ${task.text}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </li>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-4">No tasks yet. Add one to get started!</p>
            )}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
