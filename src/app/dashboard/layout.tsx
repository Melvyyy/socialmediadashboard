import { UserNav } from '@/components/user-nav';
import { MainNav } from '@/components/main-nav';
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarHeader, 
  SidebarContent, 
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Search, Bell } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ApexLogo } from '@/components/icons';
import Link from 'next/link';
import { ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="font-body">
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader className="p-2 justify-start md:justify-center">
              <Link href="/dashboard" className="flex items-center gap-2 font-semibold" aria-label="Home">
                  <ApexLogo className="h-6 w-6 text-sidebar-foreground" />
                  <span className="text-lg text-sidebar-foreground group-data-[collapsible=icon]:hidden">Apex Social</span>
              </Link>
          </SidebarHeader>

          <SidebarContent>
              <MainNav />
          </SidebarContent>

        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b bg-background px-4 sm:px-6">
              <SidebarTrigger />
              <div className="flex items-center gap-4">
                  <div className="relative flex-1 md:grow-0">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                          type="search"
                          placeholder="Search..."
                          className="w-full rounded-lg bg-muted pl-8 md:w-[200px] lg:w-[320px]"
                      />
                  </div>
                  <Button variant="outline" size="icon" className="h-9 w-9">
                      <Bell className="h-4 w-4" />
                      <span className="sr-only">Toggle notifications</span>
                  </Button>
                  <UserNav />
              </div>
          </header>
          <main className="flex-1 p-4 sm:px-6 sm:py-6 bg-background">
              {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
