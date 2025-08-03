import type { DashboardData } from '@/types/dashboard';

const names = [
  'Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Eva Brown',
  'Frank Miller', 'Grace Lee', 'Henry Taylor', 'Ivy Chen', 'Jack Anderson',
  'Kate Thompson', 'Liam Garcia', 'Maya Patel', 'Noah Williams', 'Olivia Martinez',
  'Paul Rodriguez', 'Quinn Johnson', 'Rachel Kim', 'Sam Wilson', 'Tara Singh'
];

const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'company.com', 'business.org'];
const statuses = ['active', 'inactive', 'pending'] as const;

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function getRandomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generateRevenueData() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months.map(month => ({
    month,
    revenue: getRandomInt(45000, 85000)
  }));
}

function generateConversionData() {
  return [
    { name: 'Organic Search', value: getRandomInt(35, 45) },
    { name: 'Social Media', value: getRandomInt(20, 30) },
    { name: 'Email Marketing', value: getRandomInt(15, 25) },
    { name: 'Paid Ads', value: getRandomInt(10, 20) },
  ];
}

function generateUserAcquisitionData() {
  return [
    { source: 'Google', users: getRandomInt(1200, 1800) },
    { source: 'Facebook', users: getRandomInt(800, 1200) },
    { source: 'Twitter', users: getRandomInt(400, 800) },
    { source: 'LinkedIn', users: getRandomInt(300, 600) },
    { source: 'Direct', users: getRandomInt(600, 1000) },
    { source: 'Referral', users: getRandomInt(200, 500) },
  ];
}

function generateTableData() {
  return Array.from({ length: 50 }, (_, i) => {
    const name = names[i % names.length];
    const email = `${name.toLowerCase().replace(' ', '.')}@${domains[getRandomInt(0, domains.length - 1)]}`;
    const status = statuses[getRandomInt(0, statuses.length - 1)];
    const revenue = `$${getRandomInt(1000, 15000).toLocaleString()}`;
    const signupDate = getRandomDate(new Date(2023, 0, 1), new Date()).toLocaleDateString();

    return {
      id: `user-${i + 1}`,
      name,
      email,
      status,
      revenue,
      signupDate,
    };
  });
}

export function generateMockData(): DashboardData {
  return {
    metrics: {
      revenue: getRandomInt(750000, 850000),
      users: getRandomInt(12000, 15000),
      conversions: getRandomInt(2800, 3200),
      growth: getRandomFloat(15.2, 18.8),
    },
    revenueData: generateRevenueData(),
    conversionData: generateConversionData(),
    userAcquisitionData: generateUserAcquisitionData(),
    tableData: generateTableData(),
  };
}