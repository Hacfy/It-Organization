"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { SidebarProvider } from "@/components/ui/sidebar"
import { OrganizationSidebar } from "@/components/organization-sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SuperAdminCard } from "@/components/super-admin-card"
import { ComponentList } from "@/components/component-list"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getSuperAdmins, mockComponents, type SuperAdmin } from "@/lib/mock-data"
import { Users, Component, Activity, TrendingUp, SettingsIcon, Save } from "lucide-react"

export default function DashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [superAdmins, setSuperAdmins] = useState<SuperAdmin[]>([])
  const router = useRouter()
  const searchParams = useSearchParams()

  const refreshSuperAdmins = () => {
    const updatedSuperAdmins = getSuperAdmins()
    setSuperAdmins(updatedSuperAdmins)
    console.log("[v0] Super admin list refreshed:", updatedSuperAdmins)
  }

  useEffect(() => {
    const checkAuth = () => {
      const cookieToken = document.cookie.split(";").find((row) => row.trim().startsWith("authToken="))
      const token = cookieToken ? cookieToken.split("=")[1] : null

      console.log("[v0] Dashboard auth check - cookie token:", !!token)

      if (!token) {
        console.log("[v0] No auth token in cookies, redirecting to login")
        router.replace("/auth/login")
        return
      }

      console.log("[v0] Authentication successful, loading dashboard")
      setIsAuthenticated(true)

      const tab = searchParams.get("tab")
      if (tab) {
        setActiveTab(tab)
      }

      setSuperAdmins(getSuperAdmins())
    }

    checkAuth()

    const handleSuperAdminCreated = () => {
      refreshSuperAdmins()
    }

    window.addEventListener("superAdminCreated", handleSuperAdminCreated)

    return () => {
      window.removeEventListener("superAdminCreated", handleSuperAdminCreated)
    }
  }, [router, searchParams])

  useEffect(() => {
    if (activeTab === "super-admins") {
      refreshSuperAdmins()
    }
  }, [activeTab])

  if (!isAuthenticated) {
    return null
  }

  const renderDashboardContent = () => {
    switch (activeTab) {
      case "super-admins":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-balance">Super Admins</h2>
              <p className="text-muted-foreground">Manage your organization's super administrators</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {superAdmins.map((superAdmin) => (
                <SuperAdminCard key={superAdmin.id} superAdmin={superAdmin} />
              ))}
            </div>
          </div>
        )

      case "components":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-balance">Components</h2>
              <p className="text-muted-foreground">All components in your organization</p>
            </div>

            <ComponentList components={mockComponents} showAssignedTo />
          </div>
        )

      case "settings":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-balance">Settings</h2>
              <p className="text-muted-foreground">Manage your organization settings</p>
            </div>

            <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <SettingsIcon className="w-5 h-5" />
                  Organization Settings
                </CardTitle>
                <CardDescription>Update your organization information and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="orgName">Organization Name</Label>
                    <Input id="orgName" defaultValue="TechCorp Solutions" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="orgId">Organization ID</Label>
                    <Input id="orgId" defaultValue="org-001" disabled />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="orgEmail">Contact Email</Label>
                    <Input id="orgEmail" type="email" defaultValue="admin@techcorp.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="orgPhone">Phone Number</Label>
                    <Input id="orgPhone" type="tel" placeholder="+1 (555) 123-4567" />
                  </div>
                </div>
                <div className="pt-4">
                  <Button className="flex items-center gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      default:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-balance">Dashboard Overview</h2>
              <p className="text-muted-foreground">Welcome to your organization admin panel</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Super Admins</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{superAdmins.length}</div>
                  <p className="text-xs text-muted-foreground">+2 from last month</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Components</CardTitle>
                  <Component className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {mockComponents.length + superAdmins.reduce((acc, sa) => acc + sa.components.length, 0)}
                  </div>
                  <p className="text-xs text-muted-foreground">+4 from last week</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Components</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {mockComponents.filter((c) => c.status === "Active").length +
                      superAdmins.reduce(
                        (acc, sa) => acc + sa.components.filter((c) => c.status === "Active").length,
                        0,
                      )}
                  </div>
                  <p className="text-xs text-muted-foreground">85% uptime</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Growth Rate</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">+12%</div>
                  <p className="text-xs text-muted-foreground">+2.1% from last month</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle>Recent Super Admins</CardTitle>
                  <CardDescription>Latest super administrators added to your organization</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {superAdmins.slice(0, 3).map((superAdmin) => (
                      <div key={superAdmin.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                          <Users className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{superAdmin.superAdminId}</p>
                          <p className="text-sm text-muted-foreground">{superAdmin.email}</p>
                        </div>
                        <div className="text-sm text-muted-foreground">{superAdmin.createdAt.toLocaleDateString()}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader>
                  <CardTitle>Component Status</CardTitle>
                  <CardDescription>Overview of component statuses across your organization</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-950/20">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="font-medium">Active</span>
                      </div>
                      <span className="text-green-700 dark:text-green-300 font-semibold">
                        {mockComponents.filter((c) => c.status === "Active").length +
                          superAdmins.reduce(
                            (acc, sa) => acc + sa.components.filter((c) => c.status === "Active").length,
                            0,
                          )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="font-medium">Maintenance</span>
                      </div>
                      <span className="text-yellow-700 dark:text-yellow-300 font-semibold">
                        {mockComponents.filter((c) => c.status === "Maintenance").length +
                          superAdmins.reduce(
                            (acc, sa) => acc + sa.components.filter((c) => c.status === "Maintenance").length,
                            0,
                          )}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-950/20">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                        <span className="font-medium">Inactive</span>
                      </div>
                      <span className="text-gray-700 dark:text-gray-300 font-semibold">
                        {mockComponents.filter((c) => c.status === "Inactive").length +
                          superAdmins.reduce(
                            (acc, sa) => acc + sa.components.filter((c) => c.status === "Inactive").length,
                            0,
                          )}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )
    }
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <OrganizationSidebar onSuperAdminCreated={refreshSuperAdmins} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            title={
              activeTab === "dashboard"
                ? "Dashboard"
                : activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace("-", " ")
            }
            breadcrumbs={[{ label: "Organization" }]}
          />
          <main className="flex-1 overflow-auto p-6 bg-gradient-to-br from-background to-muted/20">
            {renderDashboardContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
