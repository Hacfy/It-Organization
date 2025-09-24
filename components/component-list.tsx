"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Component } from "@/lib/mock-data"
import { Keyboard, Mouse, Monitor, Headphones, Camera, Speaker, ComponentIcon } from "lucide-react"

interface ComponentListProps {
  components: Component[]
  showAssignedTo?: boolean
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

export function ComponentList({ components, showAssignedTo = false }: ComponentListProps) {
  if (components.length === 0) {
    return (
      <Card className="border-0 shadow-sm bg-card/50 backdrop-blur">
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center">
            <ComponentIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No components found</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {components.map((component) => {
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
              <div className="space-y-2 text-sm text-muted-foreground">
                <div>Created: {component.createdAt.toLocaleDateString()}</div>
                {showAssignedTo && component.assignedTo && <div>Assigned to: {component.assignedTo}</div>}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
