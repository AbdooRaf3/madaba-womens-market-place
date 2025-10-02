"use client"

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getMockUser } from '@/lib/data';

// This is a client component to handle redirection based on mock user role
export default function DashboardRedirect() {
  const router = useRouter();

  useEffect(() => {
    // In a real app, you would get the user from your auth context
    const user = getMockUser('seller'); // Change 'seller' to 'admin' or 'customer' to test roles

    if (user) {
      if (user.role === 'admin') {
        router.replace('/dashboard/admin');
      } else if (user.role === 'seller') {
        router.replace('/dashboard/seller');
      } else {
        router.replace('/dashboard/customer');
      }
    } else {
        // If no user, redirect to login
        router.replace('/auth/login');
    }
  }, [router]);

  // Render a loading state or null while redirecting
  return (
    <div className="flex items-center justify-center h-full">
      <p>Loading your dashboard...</p>
    </div>
  );
}
