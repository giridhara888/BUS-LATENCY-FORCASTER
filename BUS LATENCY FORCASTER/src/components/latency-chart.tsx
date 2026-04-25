'use client';

import {
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import type { ChartDataPoint } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

interface LatencyChartProps {
  data: ChartDataPoint[];
}

const chartConfig = {
  actual: {
    label: 'Actual Latency',
    color: 'hsl(var(--chart-1))',
  },
};

export function LatencyChart({ data }: LatencyChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Memory Access Latency</CardTitle>
        <CardDescription>
          Real-time simulation of memory access latency.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <ResponsiveContainer>
            <LineChart
              data={data}
              margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(-4)}
              />
              <YAxis
                tickFormatter={(value) => `${value} ns`}
                domain={[0, 'dataMax + 50']}
              />
              <Tooltip
                cursor={{ strokeDasharray: '3 3' }}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Line
                dataKey="actual"
                type="monotone"
                stroke="var(--color-actual)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export function LatencyChartSkeleton() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Memory Access Latency</CardTitle>
                <CardDescription>Real-time simulation of memory access latency.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full">
                    <Skeleton className="h-full w-full" />
                </div>
            </CardContent>
        </Card>
    )
}
