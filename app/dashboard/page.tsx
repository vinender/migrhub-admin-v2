'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDashboardStats, useRecentActivities } from '@/hooks/api/useDashboard';
import { useAuth } from '@/contexts/auth-context';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import {
  Users,
  FileText,
  DollarSign,
  Activity,
  BarChart,
  Globe,
  MessageSquare,
  ClipboardList,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  TrendingUp,
  CreditCard,
  FileCheck,
  UserCheck,
  Bell,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';

export default function AdminDashboard() {
  const router = useRouter();
  const { user } = useAuth();
  
  // Fetch dashboard data using React Query
  const { data: statsResponse, isLoading: statsLoading } = useDashboardStats();
  const { data: activitiesResponse, isLoading: activitiesLoading } = useRecentActivities(5);
  
  const stats = statsResponse?.data || {};
  const activities = activitiesResponse?.data || [];
  const loading = statsLoading;
  
  // Redirect case managers to their specific dashboard
  useEffect(() => {
    if (user && user.role === 'case_manager') {
      router.push('/case-manager/dashboard');
    }
  }, [user, router]);

  // Calculate application status counts
  const applicationsByStatus = [
    { _id: 'submitted', count: stats.pendingApplications || 0 },
    { _id: 'approved', count: stats.approvedApplications || 0 },
    { _id: 'rejected', count: stats.rejectedApplications || 0 },
    { _id: 'total', count: stats.totalApplications || 0 }
  ];

  const statsData = [
    {
      title: 'Total Users',
      value: stats.totalUsers?.toLocaleString() || '0',
      change: '+12%',
      changeType: 'positive',
      icon: Users,
      bgColor: 'bg-blue-500',
      subtext: `${stats.activeUsers || 0} active`
    },
    {
      title: 'Applications',
      value: stats.totalApplications?.toLocaleString() || '0',
      change: '+8%',
      changeType: 'positive',
      icon: FileText,
      bgColor: 'bg-green-500',
      subtext: `${stats.pendingApplications || 0} pending`
    },
    {
      title: 'Revenue',
      value: `$${stats.totalRevenue?.toLocaleString() || '0'}`,
      change: '+23%',
      changeType: 'positive',
      icon: DollarSign,
      bgColor: 'bg-purple-500',
      subtext: `$${stats.monthlyRevenue?.toLocaleString() || '0'} this month`
    },
    {
      title: 'Success Rate',
      value: stats.totalApplications > 0 
        ? `${Math.round((stats.approvedApplications / stats.totalApplications) * 100)}%`
        : '0%',
      change: '+5%',
      changeType: 'positive',
      icon: Activity,
      bgColor: 'bg-orange-500',
      subtext: `${stats.approvedApplications || 0} approved`
    },
  ];

  const quickActions = [
    {
      title: 'Applications',
      description: 'Manage visa applications',
      href: '/applications',
      icon: FileText,
      color: 'text-blue-600',
      count: `${stats.pendingApplications || 0} pending`
    },
    {
      title: 'Users',
      description: 'Manage platform users',
      href: '/users',
      icon: Users,
      color: 'text-green-600',
      count: `${stats.totalUsers || 0} total`
    },
    {
      title: 'Documents',
      description: 'Review documents',
      href: '/documents',
      icon: FileCheck,
      color: 'text-purple-600',
      count: '5 to review'
    },
    {
      title: 'Payments',
      description: 'Track payments',
      href: '/payments',
      icon: CreditCard,
      color: 'text-orange-600',
      count: `$${(stats.totalRevenue / 1000).toFixed(1)}k`
    },
    {
      title: 'Analytics',
      description: 'View reports',
      href: '/analytics',
      icon: BarChart,
      color: 'text-red-600',
      count: 'Updated'
    },
    {
      title: 'Messages',
      description: 'User communications',
      href: '/messages',
      icon: MessageSquare,
      color: 'text-indigo-600',
      count: '3 new'
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      case 'under_review':
        return <AlertCircle className="h-5 w-5 text-blue-500" />;
      case 'approved':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <DashboardLayout>
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-800"></div>
          </div>
        </DashboardLayout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here\'s what\'s happening with your platform.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-semibold text-gray-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg bg-opacity-10`}>
                    <Icon className={`h-6 w-6 ${stat.bgColor.replace('bg-', 'text-')}`} />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center text-sm">
                    {stat.changeType === 'positive' ? (
                      <ArrowUp className="h-4 w-4 text-green-600 mr-1" />
                    ) : (
                      <ArrowDown className="h-4 w-4 text-red-600 mr-1" />
                    )}
                    <span className={stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}>
                      {stat.change}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">{stat.subtext}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <Link
                  key={action.title}
                  href={action.href}
                  className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-all hover:border-gray-300 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg ${action.color} bg-opacity-10`}>
                        <Icon className={`h-6 w-6 ${action.color}`} />
                      </div>
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 group-hover:text-black">{action.title}</h3>
                        <p className="text-sm text-gray-500">{action.description}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-gray-600">{action.count}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activities & Application Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activities</h2>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              {!activitiesLoading && activities?.length > 0 ? (
                <div className="space-y-4">
                  {activities.map((activity: any) => {
                    const getActionIcon = () => {
                      if (activity.action.includes('payment')) return <DollarSign className="h-5 w-5 text-green-600" />;
                      if (activity.action.includes('application')) return <FileText className="h-5 w-5 text-blue-600" />;
                      if (activity.action.includes('user')) return <Users className="h-5 w-5 text-purple-600" />;
                      return <Activity className="h-5 w-5 text-gray-600" />;
                    };
                    
                    return (
                      <div
                        key={activity._id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            {getActionIcon()}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {activity.details?.description || activity.action.replace(/_/g, ' ')}
                            </p>
                            <p className="text-sm text-gray-600">
                              by {activity.user?.firstName} {activity.user?.lastName}
                            </p>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">
                          {new Date(activity.createdAt).toLocaleTimeString()}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : activitiesLoading ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="bg-gray-200 h-16 rounded-lg"></div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No recent activities</p>
              )}
            </div>
          </div>

          {/* Application Status */}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Application Status</h2>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="space-y-4">
                {applicationsByStatus.map((status: any) => (
                  <div
                    key={status._id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(status._id)}
                      <span className="text-sm font-medium text-gray-900 capitalize">
                        {status._id.replace(/_/g, ' ')}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-2xl font-bold text-gray-900">
                        {status.count}
                      </span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            status._id === 'approved' ? 'bg-green-500' :
                            status._id === 'rejected' ? 'bg-red-500' :
                            status._id === 'submitted' ? 'bg-yellow-500' :
                            status._id === 'total' ? 'bg-gray-500' :
                            'bg-blue-500'
                          }`}
                          style={{ width: `${(status.count / 400) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chart Placeholder */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Application Trends</h2>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 h-64 flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">Chart visualization will be displayed here</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
    </ProtectedRoute>
  );
}