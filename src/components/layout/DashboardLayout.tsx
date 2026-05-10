import * as React from "react"
import { Menu, LayoutDashboard, Settings, Users, Activity } from "lucide-react"

import { useAppStore } from "@/store/useAppStore"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet"

const NavItems = () => (
  <nav className="flex flex-col gap-2 p-4">
    <Button variant="ghost" className="justify-start gap-3">
      <LayoutDashboard className="h-5 w-5" />
      Dashboard
    </Button>
    <Button variant="ghost" className="justify-start gap-3">
      <Activity className="h-5 w-5" />
      Analytics
    </Button>
    <Button variant="ghost" className="justify-start gap-3">
      <Users className="h-5 w-5" />
      Team
    </Button>
    <Button variant="ghost" className="justify-start gap-3 mt-auto">
      <Settings className="h-5 w-5" />
      Settings
    </Button>
  </nav>
)

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, toggleSidebar } = useAppStore()
  return (
    <div className="flex h-screen w-full bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-card lg:flex">
        <div className="flex h-16 items-center border-b px-6">
          <span className="text-xl font-bold tracking-tight">Enterprise<span className="text-primary">Dash</span></span>
        </div>
        <div className="flex-1 overflow-y-auto">
          <NavItems />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-16 items-center justify-between border-b bg-card px-6 lg:justify-end">
          {/* Mobile Sidebar Trigger */}
          <Sheet open={sidebarOpen} onOpenChange={toggleSidebar}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Sidebar</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SheetHeader className="h-16 border-b px-6 flex items-start justify-center">
                <SheetTitle className="text-xl font-bold tracking-tight mt-0">EnterpriseDash</SheetTitle>
              </SheetHeader>
              <NavItems />
            </SheetContent>
          </Sheet>

          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-primary/20" />
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
