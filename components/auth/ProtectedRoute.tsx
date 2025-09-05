'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'case_manager' | 'applicant';
}

export default function ProtectedRoute({ children, requiredRole = 'admin' }: ProtectedRouteProps) {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    // Wait for auth to be checked
    if (!isLoading) {
      // Check if user is logged in
      if (!user) {
        router.push('/login');
        return;
      }

      // Check if user has required role
      if (requiredRole && user.role !== requiredRole && user.role !== 'admin') {
        // Allow case managers to access certain pages
        if (!(user.role === 'case_manager' && requiredRole === 'admin')) {
          router.push('/unauthorized');
          return;
        }
      }

      // For admin panel, only allow admin and case_manager roles
      if (user.role === 'applicant') {
        router.push('/unauthorized');
        return;
      }
    }
  }, [user, isLoading, router, requiredRole]);

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render children until we know user is authenticated
  if (!user || (requiredRole && user.role !== requiredRole && user.role !== 'admin')) {
    return null;
  }

  // User is authenticated and authorized
  return <>{children}</>;
}