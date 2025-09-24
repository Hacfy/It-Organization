"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LayoutDashboard, UserPlus, Users, Settings, LogOut, Building2, ChevronUp, User } from "lucide-react"
import { CreateSuperAdminDialog } from "./create-super-admin-dialog"

const navigationItems = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Super Admins",
    url: "/dashboard?tab=super-admins",
    icon: Users,
  },
  {
    title: "Settings",
    url: "/dashboard?tab=settings",
    icon: Settings,
  },
]

interface OrganizationSidebarProps {
  onSuperAdminCreated?: () => void
}

export function OrganizationSidebar({ onSuperAdminCreated }: OrganizationSidebarProps) {
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [userProfile, setUserProfile] = useState({
    name: "Admin User",
    email: "admin@techcorp.com",
  })
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const userName = localStorage.getItem("userName")
    const userEmail = localStorage.getItem("userEmail")
    if (userName && userEmail) {
      setUserProfile({ name: userName, email: userEmail })
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    localStorage.removeItem("organizationId")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userName")
    document.cookie = "authToken=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT"
    router.push("/auth/login")
  }

  const handleSuperAdminCreated = () => {
    console.log("[v0] Super admin created, refreshing list...")
    if (onSuperAdminCreated) {
      onSuperAdminCreated()
    }
    // Also trigger a custom event for components that can't use props
    window.dispatchEvent(new CustomEvent("superAdminCreated"))
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <>
      <Sidebar variant="inset" className="border-r border-sidebar-border">
        <SidebarHeader className="border-b border-sidebar-border">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Building2 className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <h2 className="font-semibold text-sidebar-foreground">TechCorp</h2>
              <p className="text-xs text-sidebar-foreground/60">Organization Panel</p>
            </div>
          </div>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Navigation</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={
                        pathname === item.url ||
                        (item.url.includes("?tab=") &&
                          typeof window !== "undefined" &&
                          window.location.search.includes(item.url.split("?tab=")[1]))
                      }
                    >
                      <a href={item.url}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          <SidebarGroup>
            <SidebarGroupLabel>Actions</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <Button
                    variant="ghost"
                    className="w-full justify-start h-8 px-2"
                    onClick={() => setShowCreateDialog(true)}
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Create Super Admin
                  </Button>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="border-t border-sidebar-border">
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    size="lg"
                    className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
                  >
                    <Avatar className="h-8 w-8 rounded-lg">
                      <AvatarImage src="/admin-avatar.png" alt={userProfile.name} />
                      <AvatarFallback className="rounded-lg bg-primary text-primary-foreground">
                        {getInitials(userProfile.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="grid flex-1 text-left text-sm leading-tight">
                      <span className="truncate font-semibold">{userProfile.name}</span>
                      <span className="truncate text-xs text-sidebar-foreground/60">{userProfile.email}</span>
                    </div>
                    <ChevronUp className="ml-auto size-4" />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
                  side="bottom"
                  align="end"
                  sideOffset={4}
                >
                  <DropdownMenuItem className="cursor-pointer">
                    <Avatar className="h-6 w-6 rounded-md mr-2">
                      <AvatarImage src="/admin-avatar.png" alt={userProfile.name} />
                      <AvatarFallback className="rounded-md bg-primary text-primary-foreground text-xs">
                        {getInitials(userProfile.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{userProfile.name}</span>
                      <span className="text-xs text-muted-foreground">{userProfile.email}</span>
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer">
                    <User className="w-4 h-4 mr-2" />
                    Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <CreateSuperAdminDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        onSuperAdminCreated={handleSuperAdminCreated}
      />
    </>
  )
}
