"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import { getPermissions } from "@/lib/auth"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, UserCog, BarChart3, Settings, Building2, Phone, Calendar, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  permission?: keyof ReturnType<typeof getPermissions>
}

const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    permission: "canViewDashboard",
  },
  {
    title: "Leads",
    href: "/dashboard/leads",
    icon: Users,
    permission: "canManageLeads",
  },
  {
    title: "Calls",
    href: "/dashboard/calls",
    icon: Phone,
    permission: "canManageLeads",
  },
  {
    title: "Meetings",
    href: "/dashboard/meetings",
    icon: Calendar,
    permission: "canManageLeads",
  },
  {
    title: "Reports",
    href: "/dashboard/reports",
    icon: BarChart3,
    permission: "canViewReports",
  },
  {
    title: "User Management",
    href: "/dashboard/users",
    icon: UserCog,
    permission: "canManageUsers",
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    permission: "canEditSettings",
  },
]

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  isCollapsed: boolean
}

export function Sidebar({ isOpen, onClose, isCollapsed }: SidebarProps) {
  const { user } = useAuth()
  const pathname = usePathname()
  const permissions = user ? getPermissions(user.role) : null

  const filteredNavItems = navItems.filter((item) => {
    if (!item.permission || !permissions) return true
    return permissions[item.permission]
  })

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-screen border-r bg-sidebar transition-all duration-300 ease-in-out",
          // Mobile/Tablet: slide in from left
          "lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          // Desktop: collapsible width
          isCollapsed ? "lg:w-20" : "lg:w-64",
          "w-64", // Mobile width
        )}
      >
        <div className="flex h-16 items-center justify-between border-b px-6">
          <div className={cn("flex items-center gap-2", isCollapsed && "lg:justify-center lg:px-0")}>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary">
              <Building2 className="h-6 w-6 text-primary-foreground" />
            </div>
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="text-lg font-bold">CRM System</span>
                <span className="text-xs text-muted-foreground">Lead Management</span>
              </div>
            )}
          </div>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="space-y-1 p-4">
          {filteredNavItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  // Close mobile menu on navigation
                  if (window.innerWidth < 1024) {
                    onClose()
                  }
                }}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  isCollapsed && "lg:justify-center lg:px-2",
                )}
                title={isCollapsed ? item.title : undefined}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {!isCollapsed && <span>{item.title}</span>}
              </Link>
            )
          })}
        </nav>

        {!isCollapsed && (
          <div className="absolute bottom-0 left-0 right-0 border-t p-4">
            <div className="rounded-lg bg-primary/10 p-3 border border-primary/20">
              <p className="text-xs font-semibold text-primary">Need Help?</p>
              <p className="text-xs text-muted-foreground mt-1">Contact support for assistance</p>
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
