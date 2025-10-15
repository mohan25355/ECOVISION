
'use client';

import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { usePathname } from 'next/navigation';
import React, { useState, useEffect } from 'react';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [defaultOpen, setDefaultOpen] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const cookieValue = document.cookie
      .split('; ')
      .find((row) => row.startsWith('sidebar_state='));
    if (cookieValue) {
      setDefaultOpen(cookieValue.split('=')[1] === 'true');
    }
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="flex min-h-svh w-full">
        <div className="hidden md:block w-[16rem] bg-muted/10 h-screen"></div>
        <div className="flex-1 bg-background"></div>
      </div>
    );
  }

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <Sidebar>
        <SidebarNav pathname={pathname} />
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
