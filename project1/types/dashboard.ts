export interface MetricData {
  revenue: number;
  users: number;
  conversions: number;
  growth: number;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
}

export interface ConversionDataPoint {
  name: string;
  value: number;
}

export interface UserAcquisitionDataPoint {
  source: string;
  users: number;
}

export interface TableDataPoint {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
  revenue: string;
  signupDate: string;
}

export interface DashboardData {
  metrics: MetricData;
  revenueData: RevenueDataPoint[];
  conversionData: ConversionDataPoint[];
  userAcquisitionData: UserAcquisitionDataPoint[];
  tableData: TableDataPoint[];
}