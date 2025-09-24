"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { SuperAdmin } from "@/lib/mock-data"
import { User, Mail, Calendar, Component, ArrowRight } from "lucide-react"

interface SuperAdminCardProps {
  superAdmin: SuperAdmin
}

export function SuperAdminCard({ superAdmin }: SuperAdminCardProps) {
  const router = useRouter()

  const handleViewDashboard = () => {
    router.push(`/super-admin/${superAdmin.id}`)
  }

  const getInitials = (email: string) => {
    return email.split("@")[0].slice(0, 2).toUpperCase()
  }

  return (
    <Card className="hover:shadow-lg transition-all duration-200 border-0 shadow-sm bg-card/50 backdrop-blur">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={`/abstract-geometric-shapes.png?height=48&width=48&query=${superAdmin.email}+avatar`} />
              <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                {getInitials(superAdmin.email)}
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg font-semibold">{superAdmin.superAdminId}</CardTitle>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Mail className="w-3 h-3" />
                {superAdmin.email}
              </div>
            </div>
          </div>
          <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            Active
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <User className="w-4 h-4" />
            <span>ID: {superAdmin.superAdminId}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Component className="w-4 h-4" />
            <span>{superAdmin.components.length} Components</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground col-span-2">
            <Calendar className="w-4 h-4" />
            <span>Created {superAdmin.createdAt.toLocaleDateString()}</span>
          </div>
        </div>

        <div className="pt-2">
          <Button onClick={handleViewDashboard} className="w-full group" variant="default">
            View Dashboard
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
