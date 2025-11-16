'use client';

import { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Activity } from 'lucide-react';
import type { FullDatabaseDetails } from '@/lib/types';

const chartConfig = {
  value: {
    label: 'Value',
    color: 'hsl(var(--accent))',
  },
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-2 text-xs bg-background/80 backdrop-blur-sm border rounded-lg shadow-lg">
        <p className="label">{`Time : ${label}`}</p>
        <p className="intro" style={{ color: payload[0].color }}>{`${payload[0].name} : ${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

const HistoryChart = ({ data, dataKey, name }: { data: any[], dataKey: string, name: string }) => (
    <div>
        <h4 className="text-sm font-semibold text-muted-foreground mb-2">{name}</h4>
        <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={data}>
                <defs>
                    <linearGradient id={`color${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                <XAxis dataKey="time" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="value" name={name} stroke="hsl(var(--accent))" fill={`url(#color${dataKey})`} />
            </AreaChart>
        </ResponsiveContainer>
    </div>
);


export function PerformanceHistoryCard({ initialData, onRefresh }: { initialData: FullDatabaseDetails['performanceHistory'], onRefresh: () => FullDatabaseDetails['performanceHistory'] }) {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setData(onRefresh());
    }, 5000); // Refresh every 5 seconds

    return () => clearInterval(intervalId);
  }, [onRefresh]);


  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
            <Activity className="h-6 w-6" />
            <CardTitle className="font-headline">Performance History (Last 24 Hours)</CardTitle>
        </div>
        <CardDescription>
          Historical charts for key OS and database performance metrics.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <HistoryChart data={data.cpu} dataKey="cpu" name="CPU Usage (%)" />
        <HistoryChart data={data.memory} dataKey="memory" name="Memory Usage (%)" />
        <HistoryChart data={data.io} dataKey="io" name="I/O Throughput" />
        <HistoryChart data={data.activeSessions} dataKey="activeSessions" name="Active Sessions" />
        <HistoryChart data={data.waitEvents} dataKey="waitEvents" name="Total Wait Events" />
      </CardContent>
    </Card>
  );
}
