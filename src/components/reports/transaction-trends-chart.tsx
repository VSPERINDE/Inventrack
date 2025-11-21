'use client';

import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import type { Transaction } from '@/lib/types';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { useMemo } from 'react';

const chartConfig = {
  Delivery: {
    label: 'Deliveries',
    color: 'hsl(var(--chart-1))',
  },
  Usage: {
    label: 'Usages',
    color: 'hsl(var(--chart-2))',
  },
  Waste: {
    label: 'Wastes',
    color: 'hsl(var(--destructive))',
  },
} satisfies ChartConfig;

export default function TransactionTrendsChart({ data }: { data: Transaction[] }) {
  const chartData = useMemo(() => {
    const dailyData: { [key: string]: { date: string; Delivery: number; Usage: number; Waste: number } } = {};

    data.forEach(transaction => {
      const date = transaction.timestamp.toISOString().split('T')[0];
      if (!dailyData[date]) {
        dailyData[date] = { date, Delivery: 0, Usage: 0, Waste: 0 };
      }
      dailyData[date][transaction.type] += transaction.quantity;
    });

    return Object.values(dailyData).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [data]);

  return (
    <div className="h-[300px] w-full">
      <ChartContainer config={chartConfig}>
        <LineChart data={chartData} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          />
          <YAxis 
            tickLine={false}
            axisLine={false}
            label={{ value: 'Total Quantity', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip cursor={false} content={<ChartTooltipContent />} />
          <Line dataKey="Delivery" type="monotone" stroke="var(--color-Delivery)" strokeWidth={2} dot={false} />
          <Line dataKey="Usage" type="monotone" stroke="var(--color-Usage)" strokeWidth={2} dot={false} />
          <Line dataKey="Waste" type="monotone" stroke="var(--color-Waste)" strokeWidth={2} dot={false} />
        </LineChart>
      </ChartContainer>
    </div>
  );
}
