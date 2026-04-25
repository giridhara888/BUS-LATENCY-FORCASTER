'use client';

import { useState, useEffect, useReducer, useCallback } from 'react';

import type {
  MemoryAccessLog,
  ChartDataPoint,
  UtilizationDataPoint,
  AccessType,
} from '@/lib/types';

import { Header } from './header';
import { SimulationControls } from './simulation-controls';
import { LatencyChart, LatencyChartSkeleton } from './latency-chart';
import {
  BusUtilizationChart,
  BusUtilizationChartSkeleton,
} from './bus-utilization-chart';
import { PerformanceDetails, PerformanceDetailsSkeleton } from './performance-details';

const CHART_HISTORY_LENGTH = 50;
const BASE_LATENCY = 40; // in nanoseconds
const CONTENTION_PENALTY = 150; // max extra latency from contention

// --- State and Reducer ---
interface SimulationState {
  accessLogs: MemoryAccessLog[];
  busUtilization: UtilizationDataPoint[];
}

const initialState: SimulationState = {
  accessLogs: [{
    id: 0,
    accessType: 'Read',
    spatialLocality: 512,
    temporalLocality: 50,
    actualLatency: BASE_LATENCY,
  }],
  busUtilization: [{
    name: 't-0',
    utilization: 10,
  }],
};

type Action = 
  | { type: 'SIMULATION_STEP'; payload: { newLog: MemoryAccessLog; newBusData: UtilizationDataPoint } };

function simulationReducer(state: SimulationState, action: Action): SimulationState {
  switch (action.type) {
    case 'SIMULATION_STEP': {
      const { newLog, newBusData } = action.payload;
      return {
        ...state,
        accessLogs: [...state.accessLogs, newLog].slice(-CHART_HISTORY_LENGTH),
        busUtilization: [...state.busUtilization, newBusData].slice(-CHART_HISTORY_LENGTH),
      };
    }
    default:
      return state;
  }
}

export function Dashboard() {
  const [isMounted, setIsMounted] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [contention, setContention] = useState(0.3);
  const [speed, setSpeed] = useState(1); // ticks per second
  
  const [state, dispatch] = useReducer(simulationReducer, initialState);
  const { accessLogs, busUtilization } = state;

  const runSimulationStep = useCallback(() => {
    dispatch({ type: 'SIMULATION_STEP', payload: {
        newLog: (prevLogs => {
            const lastLog = prevLogs[prevLogs.length - 1];
            const currentTick = (lastLog?.id ?? -1) + 1;
            const accessType: AccessType = Math.random() > 0.6 ? 'Write' : 'Read';
            const spatialLocality = Math.floor(Math.random() * 1024);
            const temporalLocality = Math.floor(Math.random() * 100);
            const isContended = Math.random() < contention;
            const currentBusUtilization = Math.min(95, Math.random() * 50 + contention * 50);
            const actualLatency = BASE_LATENCY + (isContended ? Math.random() * CONTENTION_PENALTY : 0) + currentBusUtilization / 10;
        
            return {
              id: currentTick,
              accessType,
              spatialLocality,
              temporalLocality,
              actualLatency: Math.round(actualLatency),
            };
        })(accessLogs),
        newBusData: (prevBusData => {
            const lastLog = accessLogs[accessLogs.length - 1];
            const currentTick = (lastLog?.id ?? -1) + 1;
            const currentBusUtilization = Math.min(95, Math.random() * 50 + contention * 50);
            return {
                name: `t-${currentTick}`,
                utilization: currentBusUtilization
            };
        })(busUtilization)
    }});
  }, [contention, accessLogs, busUtilization]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      runSimulationStep();
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [isRunning, speed, runSimulationStep]);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const chartData: ChartDataPoint[] = accessLogs.map(log => {
    return {
      name: `t-${log.id}`,
      actual: log.actualLatency,
    };
  });
  
  const latestLog = accessLogs[accessLogs.length - 1];

  const toggleSimulation = () => {
    setIsRunning(prev => !prev);
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <Header isRunning={isRunning} />
      <div className="mt-8 grid gap-6 grid-cols-1 lg:grid-cols-4">
        <div className="lg:col-span-4">
           {isMounted ? <LatencyChart data={chartData} /> : <LatencyChartSkeleton />}
        </div>

        <div className="lg:col-span-2">
            {isMounted ? <BusUtilizationChart data={busUtilization} /> : <BusUtilizationChartSkeleton />}
        </div>

        <div className="lg:col-span-2">
          <SimulationControls
            isRunning={isRunning}
            onToggle={toggleSimulation}
            contention={contention}
            onContentionChange={setContention}
            speed={speed}
            onSpeedChange={setSpeed}
          />
        </div>
        
        <div className="lg:col-span-4">
          {isMounted ? <PerformanceDetails log={latestLog} /> : <PerformanceDetailsSkeleton />}
        </div>

      </div>
    </div>
  );
}
