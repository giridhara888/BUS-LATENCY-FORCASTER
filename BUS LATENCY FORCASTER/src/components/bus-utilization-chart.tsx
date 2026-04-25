'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import type { UtilizationDataPoint } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

interface BusUtilizationChartProps {
  data: UtilizationDataPoint[];
}

const chartConfig = {
  utilization: {
    label: 'Bus Utilization',
    color: 'hsl(var(--chart-2))',
  },
};

export function BusUtilizationChart({ data }: BusUtilizationChartProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Bus Utilization</CardTitle>
        <CardDescription>
          Memory bus utilization percentage over time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[200px] w-full">
          <ResponsiveContainer>
            <AreaChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <defs>
                    <linearGradient id="colorUtilization" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-utilization)" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="var(--color-utilization)" stopOpacity={0}/>
                    </linearGradient>
                </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} tickFormatter={value => value.slice(-4)} />
              <YAxis domain={[0, 100]} unit="%" />
              <Tooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
              <Area type="monotone" dataKey="utilization" stroke="var(--color-utilization)" fillOpacity={1} fill="url(#colorUtilization)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export function BusUtilizationChartSkeleton() {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Bus Utilization</CardTitle>
                <CardDescription>Memory bus utilization percentage over time.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[200px] w-full">
                    <Skeleton className="h-full w-full" />
                </div>
            </CardContent>
        </Card>
    )
}
