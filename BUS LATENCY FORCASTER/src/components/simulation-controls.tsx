'use client';

import { Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

interface SimulationControlsProps {
  isRunning: boolean;
  onToggle: () => void;
  contention: number;
  onContentionChange: (value: number) => void;
  speed: number;
  onSpeedChange: (value: number) => void;
}

export function SimulationControls({
  isRunning,
  onToggle,
  contention,
  onContentionChange,
  speed,
  onSpeedChange,
}: SimulationControlsProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Simulation Controls</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <Button onClick={onToggle} className="w-full">
          {isRunning ? (
            <Pause className="mr-2 h-4 w-4" />
          ) : (
            <Play className="mr-2 h-4 w-4" />
          )}
          {isRunning ? 'Pause Simulation' : 'Start Simulation'}
        </Button>
        <div className="grid gap-2">
          <Label htmlFor="contention">
            Bus Contention: {Math.round(contention * 100)}%
          </Label>
          <Slider
            id="contention"
            min={0}
            max={1}
            step={0.05}
            value={[contention]}
            onValueChange={(value) => onContentionChange(value[0])}
            disabled={isRunning}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="speed">Speed: {speed}x</Label>
          <Slider
            id="speed"
            min={0.5}
            max={5}
            step={0.5}
            value={[speed]}
            onValueChange={(value) => onSpeedChange(value[0])}
            disabled={isRunning}
          />
        </div>
      </CardContent>
    </Card>
  );
}
