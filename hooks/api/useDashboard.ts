import { useQuery } from '@tanstack/react-query';
import axiosClient from '@/lib/api/axiosClient';

// Dashboard stats type
export interface DashboardStats {
  totalApplications: number;
  pendingApplications: number;
  approvedApplications: number;
  rejectedApplications: number;
  totalUsers: number;
  activeUsers: number;
  totalRevenue: number;
  monthlyRevenue: number;
  recentActivities: Activity[];
}

export interface Activity {
  _id: string;
  user: {
    firstName: string;
    lastName: string;
    email: string;
  };
  action: string;
  entityType: string;
  details: any;
  createdAt: string;
}

// Fetch dashboard stats
export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: async () => {
      const response = await axiosClient.get('/admin/dashboard/stats');
      return response.data;
    },
    refetchInterval: 60000, // Refetch every minute
  });
};

// Fetch recent activities
export const useRecentActivities = (limit = 10) => {
  return useQuery({
    queryKey: ['recent-activities', limit],
    queryFn: async () => {
      const response = await axiosClient.get(`/admin/activity-logs?limit=${limit}`);
      return response.data;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  });
};

// Fetch application analytics
export const useApplicationAnalytics = (period: 'week' | 'month' | 'year' = 'week') => {
  return useQuery({
    queryKey: ['application-analytics', period],
    queryFn: async () => {
      const response = await axiosClient.get(`/admin/analytics/applications?period=${period}`);
      return response.data;
    },
  });
};

// Fetch revenue analytics
export const useRevenueAnalytics = (period: 'week' | 'month' | 'year' = 'month') => {
  return useQuery({
    queryKey: ['revenue-analytics', period],
    queryFn: async () => {
      const response = await axiosClient.get(`/admin/analytics/revenue?period=${period}`);
      return response.data;
    },
  });
};