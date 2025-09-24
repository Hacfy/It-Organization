"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useToast } from "@/hooks/use-toast"
import { addSuperAdmin } from "@/lib/mock-data"
import { Building2, User, Mail, Lock } from "lucide-react"

interface CreateSuperAdminDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuperAdminCreated?: () => void
}

export function CreateSuperAdminDialog({ open, onOpenChange, onSuperAdminCreated }: CreateSuperAdminDialogProps) {
  const [formData, setFormData] = useState({
    organizationId: "org-001",
    superAdminId: "",
    email: "",
    password: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    console.log("[v0] Creating super admin with data:", formData)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    try {
      const newSuperAdmin = addSuperAdmin(formData)
      console.log("[v0] Super admin created successfully:", newSuperAdmin)

      toast({
        title: "Super Admin created successfully",
        description: `${newSuperAdmin.email} has been added as a Super Admin`,
      })

      // Reset form
      setFormData({
        organizationId: "org-001",
        superAdminId: "",
        email: "",
        password: "",
      })

      onOpenChange(false)

      if (onSuperAdminCreated) {
        onSuperAdminCreated()
      }
    } catch (error) {
      console.log("[v0] Error creating super admin:", error)
      toast({
        title: "Error creating Super Admin",
        description: "Please try again later",
        variant: "destructive",
      })
    }

    setIsLoading(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Create Super Admin
          </DialogTitle>
          <DialogDescription>
            Add a new Super Admin to your organization. They will be able to manage components and access the admin
            dashboard.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="organizationId" className="text-sm font-medium">
                Organization ID
              </Label>
              <div className="relative">
                <Building2 className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="organizationId"
                  value={formData.organizationId}
                  onChange={(e) => handleInputChange("organizationId", e.target.value)}
                  className="pl-10"
                  disabled
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="superAdminId" className="text-sm font-medium">
                Super Admin ID
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="superAdminId"
                  placeholder="SA003"
                  value={formData.superAdminId}
                  onChange={(e) => handleInputChange("superAdminId", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="superadmin@techcorp.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Creating..." : "Create Super Admin"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
