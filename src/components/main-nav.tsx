'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import {
  Home,
  Users,
  Settings,
  LineChart,
  Target,
  Bot,
  FileText,
  Facebook,
  Instagram,
  Linkedin,
  ChevronRight,
} from 'lucide-react';
import { TikTokIcon, XIcon } from '@/components/icons';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home, tooltip: 'Dashboard' },
  { href: '/dashboard/engagement', label: 'Engagement', icon: LineChart, tooltip: 'Engagement' },
  { href: '/dashboard/competitors', label: 'Competitors', icon: Target, tooltip: 'Competitors' },
  { href: '/dashboard/ai-insights', label: 'AI Insights', icon: Bot, tooltip: 'AI Insights' },
  { href: '/dashboard/reports', label: 'Reports', icon: FileText, tooltip: 'Reports' },
  { href: '/dashboard/team', label: 'Team', icon: Users, tooltip: 'Team' },
];

const platformItems = [
    { href: '/dashboard/overview/facebook', label: 'Facebook', icon: Facebook, tooltip: 'Facebook' },
    { href: '/dashboard/overview/instagram', label: 'Instagram', icon: Instagram, tooltip: 'Instagram' },
    { href: '/dashboard/overview/x', label: 'X / Twitter', icon: XIcon, tooltip: 'X / Twitter' },
    { href: '/dashboard/overview/linkedin', label: 'LinkedIn', icon: Linkedin, tooltip: 'LinkedIn' },
    { href: '/dashboard/overview/tiktok', label: 'TikTok', icon: TikTokIcon, tooltip: 'TikTok' },
];

const settingsItem = { href: '/dashboard/settings', label: 'Settings', icon: Settings, tooltip: 'Settings' };

export function MainNav() {
  const pathname = usePathname();
  const isPlatformsPath = pathname.startsWith('/dashboard/overview');
  const [isPlatformsOpen, setPlatformsOpen] = React.useState(isPlatformsPath);

  React.useEffect(() => {
    setPlatformsOpen(isPlatformsPath);
  }, [isPlatformsPath]);

  return (
    <SidebarMenu>
        {menuItems.map(({ href, label, icon: Icon, tooltip }) => (
            <SidebarMenuItem key={href}>
                <Link href={href} passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={pathname === href} tooltip={tooltip}>
                        <a>
                            <Icon />
                            <span>{label}</span>
                        </a>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
        ))}

        <Collapsible open={isPlatformsOpen} onOpenChange={setPlatformsOpen} className="w-full">
            <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                        <LineChart />
                        <span>Platforms</span>
                        <ChevronRight className={cn('ml-auto h-4 w-4 transition-transform', isPlatformsOpen && 'rotate-90')} />
                    </SidebarMenuButton>
                </CollapsibleTrigger>
            </SidebarMenuItem>
            <CollapsibleContent>
                <SidebarMenuSub>
                    {platformItems.map(({ href, label, icon: Icon, tooltip }) => (
                        <SidebarMenuSubItem key={href}>
                            <Link href={href} passHref legacyBehavior>
                                <SidebarMenuSubButton asChild isActive={pathname === href}>
                                    <a>
                                        <Icon />
                                        <span>{label}</span>
                                    </a>
                                </SidebarMenuSubButton>
                            </Link>
                        </SidebarMenuSubItem>
                    ))}
                </SidebarMenuSub>
            </CollapsibleContent>
        </Collapsible>
        <div className="flex-1" />
        <SidebarMenuItem>
            <Link href={settingsItem.href} passHref legacyBehavior>
                <SidebarMenuButton asChild isActive={pathname === settingsItem.href} tooltip={settingsItem.tooltip}>
                    <a>
                        <Settings />
                        <span>{settingsItem.label}</span>
                    </a>
                </SidebarMenuButton>
            </Link>
        </SidebarMenuItem>
    </SidebarMenu>
  );
}
