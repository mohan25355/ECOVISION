import Link from 'next/link';
import {
  Leaf,
  Sprout,
  LayoutDashboard,
  Users,
  Globe,
  BrainCircuit,
} from 'lucide-react';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/', icon: <LayoutDashboard />, label: 'Dashboard' },
  { href: '/identify', icon: <Sprout />, label: 'Identify Leaf' },
  { href: '/community', icon: <Users />, label: 'Community' },
  { href: '/map', icon: <Globe />, label: 'Biodiversity Map' },
  { href: '/insights', icon: <BrainCircuit />, label: 'Eco Insights' },
];

export function SidebarNav({ pathname }: { pathname: string }) {
  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 text-primary hover:bg-primary/10"
            asChild
          >
            <Link href="/">
              <Leaf className="h-6 w-6" />
            </Link>
          </Button>
          <h1 className="font-headline text-xl font-bold text-foreground">
            EcoVision
          </h1>
          <div className="flex-1" />
          <SidebarTrigger className="hidden lg:flex" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>{/* User profile could go here */}</SidebarFooter>
    </>
  );
}
