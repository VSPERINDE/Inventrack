'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import type { InventoryItem } from '@/lib/types';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';

const chartConfig = {
  quantity: {
    label: 'Quantity',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export default function InventoryLevelsChart({ data }: { data: InventoryItem[] }) {
  const chartData = data.map(item => ({
    name: item.name,
    quantity: item.quantity,
  }));

  return (
    <div className="h-[300px] w-full">
      <ChartContainer config={chartConfig}>
        <BarChart data={chartData} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="name"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
            interval={0}
            angle={-30}
            textAnchor="end"
            height={60}
          />
          <YAxis 
            tickLine={false}
            axisLine={false}
          />
          <Tooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar dataKey="quantity" fill="var(--color-quantity)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
