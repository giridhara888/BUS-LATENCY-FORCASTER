'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import type { MemoryAccessLog } from '@/lib/types';
import { ArrowRight, Pencil, Zap, Signal, CheckCircle } from 'lucide-react';

interface PerformanceDetailsProps {
  log?: MemoryAccessLog;
}

export function PerformanceDetails({ log }: PerformanceDetailsProps) {
  if (!log) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Performance Details</CardTitle>
                <CardDescription>Waiting for simulation data...</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-48 text-muted-foreground">
                Start the simulation to see performance details.
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Details (Tick #{log.id})</CardTitle>
        <CardDescription>
          Detailed breakdown of the most recent memory access.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="font-semibold">Last Access Details</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
                {log.accessType === 'Read' ? <ArrowRight className="h-4 w-4 text-muted-foreground" /> : <Pencil className="h-4 w-4 text-muted-foreground" />}
                <span>Access Type</span>
            </div>
            <Badge variant="outline" className="justify-self-start">{log.accessType}</Badge>
            
            <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-muted-foreground" />
                <span>Actual Latency</span>
            </div>
            <span className="font-mono">{log.actualLatency} ns</span>

            <div className="flex items-center gap-2">
                <Signal className="h-4 w-4 text-muted-foreground" />
                <span>Spatial Locality</span>
            </div>
            <span className="font-mono">{log.spatialLocality}</span>

            <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
                <span>Temporal Locality</span>
            </div>
            <span className="font-mono">{log.temporalLocality}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function PerformanceDetailsSkeleton() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full mt-2" />
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <Skeleton className="h-5 w-1/2" />
                    <div className="space-y-3">
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
