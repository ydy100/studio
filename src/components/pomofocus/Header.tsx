'use client';

import { BrainCircuit, History, Settings, ShieldOff } from "lucide-react";
import { Button } from "@/components/ui/button";

type HeaderProps = {
  onOpenSettings: () => void;
  onOpenLog: () => void;
  onOpenBlocker: () => void;
};

export default function Header({ onOpenSettings, onOpenLog, onOpenBlocker }: HeaderProps) {
  return (
    <header className="w-full max-w-2xl flex items-center justify-between mb-8">
      <div className="flex items-center gap-3">
        <BrainCircuit className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold font-headline text-foreground">
          PomoFocus
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={onOpenBlocker} aria-label="Open Distraction Blocker">
          <ShieldOff className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onOpenLog} aria-label="Open Session Log">
          <History className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onOpenSettings} aria-label="Open Settings">
          <Settings className="h-5 w-5" />
        </Button>
      </div>
    </header>
  );
}
