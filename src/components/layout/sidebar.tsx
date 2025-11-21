'use client';

import Link from 'next/link';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { InvenTrackLogo } from '@/components/icons';
import { LayoutDashboard, ArrowRightLeft, BarChart2, ShieldAlert, Settings, LifeBuoy, Layers, ClipboardList } from 'lucide-react';
import { usePathname } from 'next/navigation';

const AppSidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/inventory', label: 'Manage Items', icon: ClipboardList },
    { href: '/transactions', label: 'Transactions', icon: ArrowRightLeft },
    { href: '/transactions/bulk', label: 'Bulk Update', icon: Layers },
    { href: '/reports', label: 'Reports', icon: BarChart2 },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
            <InvenTrackLogo />
            <span className="text-lg font-semibold font-headline">InvenTrack</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Settings">
              <Link href="#">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Support">
              <Link href="#">
                <LifeBuoy />
                <span>Support</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

// Next.js requires a default export for client components in app router.
// This is a workaround for components that use hooks like `usePathname`.
// We export the component and then a default export.
export { AppSidebar };
export default AppSidebar;
