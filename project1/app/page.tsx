import { DashboardLayout } from '@/components/dashboard/dashboard-layout';
import { MetricsCards } from '@/components/dashboard/metrics-cards';
import { ChartsSection } from '@/components/dashboard/charts-section';
import { DataTableSection } from '@/components/dashboard/data-table-section';
import { DashboardProvider } from '@/components/dashboard/dashboard-provider';

export default function Dashboard() {
  return (
    <DashboardProvider>
      <DashboardLayout>
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
            <p className="text-muted-foreground mt-2">
              Track your marketing performance and key metrics in real-time
            </p>
          </div>
          
          <MetricsCards />
          <ChartsSection />
          <DataTableSection />
        </div>
      </DashboardLayout>
    </DashboardProvider>
  );
}