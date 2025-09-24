"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { SidebarProvider } from "@/components/ui/sidebar"
import { SuperAdminSidebar } from "@/components/super-admin-sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  getSuperAdminById,
  removeComponentFromSuperAdmin,
  getComponentsByType,
  getAllAvailableComponents,
  type Component,
} from "@/lib/mock-data"
import {
  Calendar,
  ComponentIcon,
  Activity,
  TrendingUp,
  Keyboard,
  Mouse,
  Monitor,
  Headphones,
  Camera,
  Speaker,
  Trash2,
} from "lucide-react"
import { useToast } from "@/components/ui/use-toast"

export default function SuperAdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [superAdmin, setSuperAdmin] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedComponentType, setSelectedComponentType] = useState<Component["type"] | "all">("all")
  const [showAllComponents, setShowAllComponents] = useState(false)
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (!token) {
      router.push("/auth/login")
      return
    }
    setIsAuthenticated(true)

    const superAdminData = getSuperAdminById(params.id as string)
    if (!superAdminData) {
      router.push("/dashboard?tab=super-admins")
      return
    }
    setSuperAdmin(superAdminData)

    // Handle hash navigation
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "")
      if (hash) {
        setActiveTab(hash)
      }
    }

    handleHashChange()
    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [router, params.id])

  const handleRemoveComponent = (componentId: string) => {
    const success = removeComponentFromSuperAdmin(superAdmin.id, componentId)
    if (success) {
      toast({
        title: "Component removed",
        description: "The component has been successfully removed from this super admin",
      })
      // Refresh the super admin data
      const updatedSuperAdmin = getSuperAdminById(params.id as string)
      setSuperAdmin(updatedSuperAdmin)
    } else {
      toast({
        title: "Error",
        description: "Failed to remove component",
        variant: "destructive",
      })
    }
  }

  const handleComponentTypeClick = (type: Component["type"]) => {
    setSelectedComponentType(type)
    setShowAllComponents(true)
    setActiveTab("all-components")
  }

  const getComponentIcon = (type: Component["type"]) => {
    switch (type) {
      case "Keyboard":
        return Keyboard
      case "Mouse":
        return Mouse
      case "Monitor":
        return Monitor
      case "Headset":
        return Headphones
      case "Webcam":
        return Camera
      case "Speaker":
        return Speaker
      default:
        return ComponentIcon
    }
  }

  const getStatusColor = (status: Component["status"]) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "Inactive":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
      case "Maintenance":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  const getInitials = (email: string) => {
    return email.split("@")[0].slice(0, 2).toUpperCase()
  }

  const getFilteredComponents = () => {
    if (selectedComponentType === "all") {
      return getAllAvailableComponents()
    }
    return getComponentsByType(selectedComponentType)
  }

  if (!isAuthenticated || !superAdmin) {
    return null
  }

  const renderDashboardContent = () => {
    switch (activeTab) {
      case "all-components":
        const filteredComponents = getFilteredComponents()
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-balance">
                  {selectedComponentType === "all" ? "All Components" : `${selectedComponentType} Components`}
                </h2>
                <p className="text-muted-foreground">
                  {selectedComponentType === "all"
                    ? "All available components in the system"
                    : `All ${selectedComponentType.toLowerCase()} components available`}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveTab("dashboard")
                  setShowAllComponents(false)
                }}
              >
                Back to Dashboard
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredComponents.map((component: Component) => {
                const IconComponent = getComponentIcon(component.type)

                return (
                  <Card
                    key={component.id}
                    className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm bg-card/50 backdrop-blur"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <IconComponent className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-base font-semibold">{component.name}</CardTitle>
                            <p className="text-sm text-muted-foreground">{component.type}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(component.status)}>{component.status}</Badge>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">
                          Created: {component.createdAt.toLocaleDateString()}
                        </div>
                        {component.assignedTo && (
                          <Badge variant="secondary" className="text-xs">
                            Assigned
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )

      case "components":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-balance">My Components</h2>
              <p className="text-muted-foreground">Components assigned to {superAdmin.superAdminId}</p>
            </div>

            {superAdmin.components.length === 0 ? (
              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardContent className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <ComponentIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No components assigned</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {superAdmin.components.map((component: Component) => {
                  const IconComponent = getComponentIcon(component.type)

                  return (
                    <Card
                      key={component.id}
                      className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm bg-card/50 backdrop-blur"
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <IconComponent className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-base font-semibold">{component.name}</CardTitle>
                              <p className="text-sm text-muted-foreground">{component.type}</p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(component.status)}>{component.status}</Badge>
                        </div>
                      </CardHeader>

                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-muted-foreground">
                            Created: {component.createdAt.toLocaleDateString()}
                          </div>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Remove Component</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to remove "{component.name}" from your assigned components?
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleRemoveComponent(component.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Remove
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>
        )

      default:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-balance">Super Admin Dashboard</h2>
              <p className="text-muted-foreground">Welcome, {superAdmin.superAdminId}</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Assigned Components</CardTitle>
                  <ComponentIcon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{superAdmin.components.length}</div>
                  <p className="text-xs text-muted-foreground">Total components</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Components</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {superAdmin.components.filter((c: Component) => c.status === "Active").length}
                  </div>
                  <p className="text-xs text-muted-foreground">Currently active</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {superAdmin.components.filter((c: Component) => c.status === "Maintenance").length}
                  </div>
                  <p className="text-xs text-muted-foreground">Under maintenance</p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Account Age</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {Math.floor((new Date().getTime() - superAdmin.createdAt.getTime()) / (1000 * 60 * 60 * 24))}
                  </div>
                  <p className="text-xs text-muted-foreground">Days active</p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold mb-4">Browse Components by Type</h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {(["Keyboard", "Mouse", "Monitor", "Headset", "Webcam", "Speaker"] as Component["type"][]).map(
                    (type) => {
                      const IconComponent = getComponentIcon(type)
                      const typeComponents = getComponentsByType(type)

                      return (
                        <Card
                          key={type}
                          className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm bg-card/50 backdrop-blur cursor-pointer"
                          onClick={() => handleComponentTypeClick(type)}
                        >
                          <CardHeader className="pb-3">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                <IconComponent className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <CardTitle className="text-base font-semibold">{type}</CardTitle>
                                <p className="text-sm text-muted-foreground">{typeComponents.length} available</p>
                              </div>
                            </div>
                          </CardHeader>
                        </Card>
                      )
                    },
                  )}
                </div>
              </div>

              <Card
                className="border-0 shadow-sm bg-card/50 backdrop-blur cursor-pointer"
                onClick={() => {
                  setSelectedComponentType("all")
                  setShowAllComponents(true)
                  setActiveTab("all-components")
                }}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <ComponentIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-semibold">View All Components</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Browse all {getAllAvailableComponents().length} components
                      </p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        )
    }
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <SuperAdminSidebar superAdmin={superAdmin} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            title={
              activeTab === "all-components"
                ? selectedComponentType === "all"
                  ? "All Components"
                  : `${selectedComponentType} Components`
                : activeTab === "dashboard"
                  ? "Dashboard"
                  : "My Components"
            }
            breadcrumbs={[
              { label: "Organization", href: "/dashboard" },
              { label: "Super Admins", href: "/dashboard?tab=super-admins" },
              { label: superAdmin.superAdminId },
            ]}
          />
          <main className="flex-1 overflow-auto p-6 bg-gradient-to-br from-background to-muted/20">
            {renderDashboardContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}
