'use client';

import { useState, useEffect } from 'react';
import type { TimerSettings } from '@/app/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type SettingsDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  currentSettings: TimerSettings;
  onSave: (newSettings: TimerSettings) => void;
};

export default function SettingsDialog({ isOpen, onClose, currentSettings, onSave }: SettingsDialogProps) {
  const [settings, setSettings] = useState(currentSettings);

  useEffect(() => {
    setSettings(currentSettings);
  }, [currentSettings]);

  const handleSave = () => {
    onSave(settings);
    onClose();
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({...prev, [name]: Number(value) }));
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>타이머 설정</DialogTitle>
          <DialogDescription>
            뽀모도로 타이머 간격을 사용자 정의하세요. 모든 값은 분 단위입니다.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="workMinutes" className="text-right">
              작업
            </Label>
            <Input
              id="workMinutes"
              name="workMinutes"
              type="number"
              value={settings.workMinutes}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="shortBreakMinutes" className="text-right">
              짧은 휴식
            </Label>
            <Input
              id="shortBreakMinutes"
              name="shortBreakMinutes"
              type="number"
              value={settings.shortBreakMinutes}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="longBreakMinutes" className="text-right">
              긴 휴식
            </Label>
            <Input
              id="longBreakMinutes"
              name="longBreakMinutes"
              type="number"
              value={settings.longBreakMinutes}
              onChange={handleChange}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="longBreakInterval" className="text-right">
              긴 휴식 간격
            </Label>
            <Input
              id="longBreakInterval"
              name="longBreakInterval"
              type="number"
              value={settings.longBreakInterval}
              onChange={handleChange}
              className="col-span-3"
              />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>변경 내용 저장</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
