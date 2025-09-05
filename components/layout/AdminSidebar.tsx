'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  FileText,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  BarChart3,
  MessageSquare,
  FileCheck,
  UserCheck,
  AlertCircle,
  Globe,
  HelpCircle,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard',
    badge: null
  },
  {
    title: 'Applications',
    icon: FileText,
    href: '/applications',
    badge: '12'
  },
  {
    title: 'Users',
    icon: Users,
    href: '/users',
    badge: null
  },
  {
    title: 'Documents',
    icon: FileCheck,
    href: '/documents',
    badge: '5'
  },
  {
    title: 'Payments',
    icon: CreditCard,
    href: '/payments',
    badge: null
  },
  {
    title: 'Risk Assessment',
    icon: AlertCircle,
    href: '/risk-assessment',
    badge: null
  },
  {
    title: 'Analytics',
    icon: BarChart3,
    href: '/analytics',
    badge: null
  },
  {
    title: 'Messages',
    icon: MessageSquare,
    href: '/messages',
    badge: '3'
  },
  {
    title: 'Notifications',
    icon: Bell,
    href: '/notifications',
    badge: '8'
  },
  {
    title: 'Countries',
    icon: Globe,
    href: '/countries',
    badge: null
  },
  {
    title: 'Agents',
    icon: UserCheck,
    href: '/agents',
    badge: null
  },
  {
    title: 'Support',
    icon: HelpCircle,
    href: '/support',
    badge: '2'
  },
  {
    title: 'Settings',
    icon: Settings,
    href: '/settings',
    badge: null
  }
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Filter menu items based on user role
  const getMenuItems = () => {
    if (user?.role === 'case_manager') {
      // Case manager specific menu
      return [
        {
          title: 'Dashboard',
          icon: LayoutDashboard,
          href: '/case-manager/dashboard',
          badge: null
        },
        {
          title: 'My Applications',
          icon: FileText,
          href: '/case-manager/dashboard',
          badge: null
        },
        {
          title: 'Documents',
          icon: FileCheck,
          href: '/documents',
          badge: null
        },
        {
          title: 'Messages',
          icon: MessageSquare,
          href: '/messages',
          badge: '3'
        },
        {
          title: 'Notifications',
          icon: Bell,
          href: '/notifications',
          badge: '8'
        },
        {
          title: 'Settings',
          icon: Settings,
          href: '/settings',
          badge: null
        }
      ];
    }
    
    // Admin menu items
    return menuItems;
  };

  const handleLogout = async () => {
    await logout();
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gray-800 rounded-lg text-white"
      >
        {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-gray-900 border-r border-gray-800 z-40
          transition-all duration-300 ease-in-out
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-800">
            <div className="flex items-center space-x-3">
              <div className="bg-white/10 p-2 rounded-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              {!isCollapsed && (
                <div>
                  <h2 className="text-white font-bold text-lg">MigraHub</h2>
                  <p className="text-gray-400 text-xs">Admin Portal</p>
                </div>
              )}
            </div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:block p-1 hover:bg-gray-800 rounded-lg transition-colors"
            >
              {isCollapsed ? (
                <ChevronRight className="h-5 w-5 text-gray-400" />
              ) : (
                <ChevronLeft className="h-5 w-5 text-gray-400" />
              )}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 px-3">
              {getMenuItems().map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`
                        flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200
                        ${isActive 
                          ? 'bg-white/10 text-white' 
                          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                        }
                      `}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`h-5 w-5 ${isCollapsed ? 'mx-auto' : ''}`} />
                        {!isCollapsed && (
                          <span className="text-sm font-medium">{item.title}</span>
                        )}
                      </div>
                      {!isCollapsed && item.badge && (
                        <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* User Section */}
          <div className="border-t border-gray-800 p-4">
            <div className={`flex ${isCollapsed ? 'justify-center' : 'items-center justify-between'} mb-3`}>
              {!isCollapsed && user && (
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {user.firstName?.[0]?.toUpperCase()}{user.lastName?.[0]?.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">
                      {user.firstName} {user.lastName}
                    </p>
                    <p className="text-gray-400 text-xs">{user.email}</p>
                  </div>
                </div>
              )}
            </div>
            <button
              onClick={handleLogout}
              className={`
                w-full flex items-center justify-center space-x-2 px-3 py-2 
                bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors
              `}
            >
              <LogOut className="h-5 w-5" />
              {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}