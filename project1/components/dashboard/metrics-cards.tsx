'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useDashboard } from './dashboard-provider';
import { 
  DollarSign, 
  Users, 
  Target, 
  TrendingUp,
  ArrowUpIcon,
  ArrowDownIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';

const MetricCard = ({ 
  title, 
  value, 
  change, 
  icon: Icon, 
  isLoading 
}: {
  title: string;
  value: string;
  change: { value: number; label: string };
  icon: React.ElementType;
  isLoading: boolean;
}) => {
  if (isLoading) {
    return (
      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-4" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-7 w-24 mb-2" />
          <Skeleton className="h-4 w-16" />
        </CardContent>
      </Card>
    );
  }

  const isPositive = change.value >= 0;

  return (
    <Card className="hover:shadow-lg transition-all duration-200 hover:scale-[1.02] bg-gradient-to-br from-card to-card/50 backdrop-blur-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold overflow-hidden">{value}</div>
        <div className="flex items-center text-xs text-muted-foreground">
          {isPositive ? (
            <ArrowUpIcon className="mr-1 h-3 w-3 text-green-500" />
          ) : (
            <ArrowDownIcon className="mr-1 h-3 w-3 text-red-500" />
          )}
          <span className={cn(
            isPositive ? "text-green-500" : "text-red-500"
          )}>
            {Math.abs(change.value)}%
          </span>
          <span className="ml-1">{change.label}</span>
        </div>
      </CardContent>
    </Card>
  );
};

export function MetricsCards() {
  const { data, isLoading } = useDashboard();

  const metrics = [
    {
      title: 'Total Revenue',
      value: `$${data.metrics.revenue.toLocaleString()}`,
      change: { value: 12.5, label: 'from last month' },
      icon: DollarSign,
    },
    {
      title: 'Active Users',
      value: data.metrics.users.toLocaleString(),
      change: { value: 8.2, label: 'from last month' },
      icon: Users,
    },
    {
      title: 'Conversions',
      value: data.metrics.conversions.toLocaleString(),
      change: { value: -2.1, label: 'from last month' },
      icon: Target,
    },
    {
      title: 'Growth Rate',
      value: `${data.metrics.growth}%`,
      change: { value: 5.4, label: 'from last month' },
      icon: TrendingUp,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <MetricCard
          key={metric.title}
          title={metric.title}
          value={metric.value}
          change={metric.change}
          icon={metric.icon}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}