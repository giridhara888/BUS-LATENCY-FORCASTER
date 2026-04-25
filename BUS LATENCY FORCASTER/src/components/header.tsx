import { BrainCircuit } from 'lucide-react';

interface HeaderProps {
  isRunning: boolean;
}

export function Header({ isRunning }: HeaderProps) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <BrainCircuit className="h-8 w-8 text-primary" />
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Latency Forecaster
        </h1>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative flex h-3 w-3">
          {isRunning && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
          )}
          <span
            className={`relative inline-flex rounded-full h-3 w-3 ${
              isRunning ? 'bg-accent' : 'bg-muted'
            }`}
          ></span>
        </div>
        <span className="text-sm font-medium text-muted-foreground">
          {isRunning ? 'Live' : 'Paused'}
        </span>
      </div>
    </header>
  );
}
