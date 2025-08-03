'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { generateMockData } from '@/lib/mock-data';
import type { DashboardData } from '@/types/dashboard';

interface DashboardContextType {
  data: DashboardData;
  isLoading: boolean;
  refreshData: () => void;
}

const DashboardContext = createContext<DashboardContextType | null>(null);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<DashboardData>(generateMockData());
  const [isLoading, setIsLoading] = useState(true);

  const refreshData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setData(generateMockData());
      setIsLoading(false);
    }, 1000);
  };

  useEffect(() => {
    // Initial load
    setTimeout(() => setIsLoading(false), 1500);

    // Simulate real-time updates
    const interval = setInterval(() => {
      setData(generateMockData());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <DashboardContext.Provider value={{ data, isLoading, refreshData }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
}