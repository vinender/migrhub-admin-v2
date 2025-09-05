'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  FileText,
  DollarSign,
  Activity,
  UserPlus,
  ClipboardList,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';
import { HoverEffect } from '@/components/ui/card-hover-effect';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await fetch('http://localhost:5555/api/v1/admin/dashboard', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const navigationCards = [
    {
      title: "Applications",
      description: "View and manage all visa applications",
      link: "/applications",
      icon: <FileText className="h-6 w-6 text-blue-600" />,
    },
    {
      title: "Case Managers",
      description: "Create and manage case managers",
      link: "/case-managers",
      icon: <Users className="h-6 w-6 text-purple-600" />,
    },
    {
      title: "Risk Questions",
      description: "Configure risk assessment questions",
      link: "/risk-questions",
      icon: <ClipboardList className="h-6 w-6 text-green-600" />,
    },
    {
      title: "Activity Logs",
      description: "View all system activity logs",
      link: "/activity-logs",
      icon: <Activity className="h-6 w-6 text-orange-600" />,
    },
    {
      title: "Users",
      description: "Manage all platform users",
      link: "/users",
      icon: <UserPlus className="h-6 w-6 text-red-600" />,
    },
    {
      title: "Analytics",
      description: "View detailed analytics and reports",
      link: "/analytics",
      icon: <TrendingUp className="h-6 w-6 text-indigo-600" />,
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft':
        return <Clock className="h-5 w-5" />;
      case 'submitted':
        return <AlertCircle className="h-5 w-5" />;
      case 'approved':
        return <CheckCircle className="h-5 w-5" />;
      case 'rejected':
        return <XCircle className="h-5 w-5" />;
      default:
        return <Clock className="h-5 w-5" />;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Welcome to MigraHub Admin Panel
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <StatsCard
            title="Total Users"
            value={stats?.overview?.totalUsers || 0}
            icon={<Users className="h-6 w-6" />}
            trend="+12%"
            trendUp={true}
          />
          <StatsCard
            title="Applications"
            value={stats?.overview?.totalApplications || 0}
            icon={<FileText className="h-6 w-6" />}
            trend="+8%"
            trendUp={true}
          />
          <StatsCard
            title="Total Revenue"
            value={`$${stats?.overview?.totalRevenue || 0}`}
            icon={<DollarSign className="h-6 w-6" />}
            trend="+23%"
            trendUp={true}
          />
          <StatsCard
            title="Active Cases"
            value={
              stats?.overview?.applicationsByStatus?.find(
                (s: any) => s._id === 'under_review'
              )?.count || 0
            }
            icon={<Activity className="h-6 w-6" />}
            trend="-5%"
            trendUp={false}
          />
        </motion.div>

        {/* Navigation Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <HoverEffect items={navigationCards} />
        </motion.div>

        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8"
        >
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activities
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            {stats?.recentActivities?.length > 0 ? (
              <div className="space-y-4">
                {stats.recentActivities.map((activity: any, index: number) => (
                  <div
                    key={activity._id}
                    className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                        <Activity className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {activity.action?.replace(/_/g, ' ').toUpperCase()}
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          by {activity.user?.firstName} {activity.user?.lastName}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {new Date(activity.createdAt).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No recent activities</p>
            )}
          </div>
        </motion.div>

        {/* Application Status Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8"
        >
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Application Status Distribution
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats?.overview?.applicationsByStatus?.map((status: any) => (
              <div
                key={status._id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
              >
                <div className="flex items-center justify-between mb-2">
                  {getStatusIcon(status._id)}
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">
                    {status.count}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                  {status._id.replace(/_/g, ' ')}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function StatsCard({
  title,
  value,
  icon,
  trend,
  trendUp,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend: string;
  trendUp: boolean;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white mt-2">
            {value}
          </p>
        </div>
        <div
          className={cn(
            "p-3 rounded-lg",
            trendUp
              ? "bg-green-100 dark:bg-green-900"
              : "bg-red-100 dark:bg-red-900"
          )}
        >
          {icon}
        </div>
      </div>
      <div className="mt-4 flex items-center">
        <span
          className={cn(
            "text-sm font-medium",
            trendUp ? "text-green-600" : "text-red-600"
          )}
        >
          {trend}
        </span>
        <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
          from last month
        </span>
      </div>
    </div>
  );
}