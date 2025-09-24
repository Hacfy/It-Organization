export interface SuperAdmin {
  id: string
  organizationId: string
  superAdminId: string
  email: string
  password: string
  createdAt: Date
  components: Component[]
}

export interface Component {
  id: string
  name: string
  type: "Keyboard" | "Mouse" | "Monitor" | "Headset" | "Webcam" | "Speaker"
  status: "Active" | "Inactive" | "Maintenance"
  assignedTo?: string
  createdAt: Date
}

export interface Organization {
  id: string
  name: string
  email: string
  password: string
}

// Mock data storage
export const mockOrganizations: Organization[] = [
  {
    id: "org-001",
    name: "TechCorp Solutions",
    email: "admin@techcorp.com",
    password: "admin123",
  },
]

export const mockSuperAdmins: SuperAdmin[] = [
  {
    id: "sa-001",
    organizationId: "org-001",
    superAdminId: "SA001",
    email: "john.doe@techcorp.com",
    password: "superadmin123",
    createdAt: new Date("2024-01-15"),
    components: [
      {
        id: "comp-001",
        name: "Mechanical Keyboard Pro",
        type: "Keyboard",
        status: "Active",
        assignedTo: "sa-001",
        createdAt: new Date("2024-01-16"),
      },
      {
        id: "comp-002",
        name: "Gaming Mouse Elite",
        type: "Mouse",
        status: "Active",
        assignedTo: "sa-001",
        createdAt: new Date("2024-01-17"),
      },
    ],
  },
  {
    id: "sa-002",
    organizationId: "org-001",
    superAdminId: "SA002",
    email: "jane.smith@techcorp.com",
    password: "superadmin456",
    createdAt: new Date("2024-01-20"),
    components: [
      {
        id: "comp-003",
        name: "4K Ultra Monitor",
        type: "Monitor",
        status: "Active",
        assignedTo: "sa-002",
        createdAt: new Date("2024-01-21"),
      },
      {
        id: "comp-004",
        name: "Noise Cancelling Headset",
        type: "Headset",
        status: "Maintenance",
        assignedTo: "sa-002",
        createdAt: new Date("2024-01-22"),
      },
    ],
  },
]

export const mockComponents: Component[] = [
  {
    id: "comp-005",
    name: "HD Webcam Pro",
    type: "Webcam",
    status: "Active",
    createdAt: new Date("2024-01-25"),
  },
  {
    id: "comp-006",
    name: "Bluetooth Speaker",
    type: "Speaker",
    status: "Inactive",
    createdAt: new Date("2024-01-26"),
  },
  {
    id: "comp-007",
    name: "Wireless Keyboard",
    type: "Keyboard",
    status: "Active",
    createdAt: new Date("2024-01-27"),
  },
  {
    id: "comp-008",
    name: "Optical Mouse",
    type: "Mouse",
    status: "Active",
    createdAt: new Date("2024-01-28"),
  },
  {
    id: "comp-009",
    name: "Gaming Mouse RGB",
    type: "Mouse",
    status: "Active",
    createdAt: new Date("2024-01-29"),
  },
  {
    id: "comp-010",
    name: "Wireless Mouse",
    type: "Mouse",
    status: "Maintenance",
    createdAt: new Date("2024-01-30"),
  },
  {
    id: "comp-011",
    name: "Mechanical Keyboard RGB",
    type: "Keyboard",
    status: "Active",
    createdAt: new Date("2024-02-01"),
  },
  {
    id: "comp-012",
    name: "Ergonomic Keyboard",
    type: "Keyboard",
    status: "Active",
    createdAt: new Date("2024-02-02"),
  },
  {
    id: "comp-013",
    name: "4K Gaming Monitor",
    type: "Monitor",
    status: "Active",
    createdAt: new Date("2024-02-03"),
  },
  {
    id: "comp-014",
    name: "Ultrawide Monitor",
    type: "Monitor",
    status: "Active",
    createdAt: new Date("2024-02-04"),
  },
]

// Helper functions
export const addSuperAdmin = (superAdmin: Omit<SuperAdmin, "id" | "createdAt" | "components">) => {
  const newSuperAdmin: SuperAdmin = {
    ...superAdmin,
    id: `sa-${Date.now()}`,
    createdAt: new Date(),
    components: [],
  }

  // Get existing super admins from localStorage
  const existingSuperAdmins = getSuperAdmins()
  const updatedSuperAdmins = [...existingSuperAdmins, newSuperAdmin]

  // Store in localStorage
  localStorage.setItem("superAdmins", JSON.stringify(updatedSuperAdmins))

  console.log("[v0] Super admin added to localStorage:", newSuperAdmin)
  return newSuperAdmin
}

export const getSuperAdmins = (): SuperAdmin[] => {
  if (typeof window === "undefined") return mockSuperAdmins

  const stored = localStorage.getItem("superAdmins")
  if (stored) {
    try {
      const parsed = JSON.parse(stored)
      // Convert date strings back to Date objects
      return parsed.map((sa: any) => ({
        ...sa,
        createdAt: new Date(sa.createdAt),
        components: sa.components.map((comp: any) => ({
          ...comp,
          createdAt: new Date(comp.createdAt),
        })),
      }))
    } catch (error) {
      console.error("[v0] Error parsing stored super admins:", error)
      return mockSuperAdmins
    }
  }

  // Initialize localStorage with mock data if empty
  localStorage.setItem("superAdmins", JSON.stringify(mockSuperAdmins))
  return mockSuperAdmins
}

export const getSuperAdminById = (id: string) => {
  const superAdmins = getSuperAdmins()
  return superAdmins.find((sa) => sa.id === id)
}

export const deleteSuperAdmin = (id: string) => {
  const superAdmins = getSuperAdmins()
  const filteredSuperAdmins = superAdmins.filter((sa) => sa.id !== id)

  if (filteredSuperAdmins.length < superAdmins.length) {
    localStorage.setItem("superAdmins", JSON.stringify(filteredSuperAdmins))
    return true
  }
  return false
}

export const removeComponentFromSuperAdmin = (superAdminId: string, componentId: string) => {
  const superAdmins = getSuperAdmins()
  const superAdmin = superAdmins.find((sa) => sa.id === superAdminId)

  if (superAdmin) {
    const componentIndex = superAdmin.components.findIndex((c) => c.id === componentId)
    if (componentIndex > -1) {
      superAdmin.components.splice(componentIndex, 1)
      localStorage.setItem("superAdmins", JSON.stringify(superAdmins))
      return true
    }
  }
  return false
}

export const getComponentsByType = (type: Component["type"]) => {
  const superAdmins = getSuperAdmins()
  return [...mockComponents, ...superAdmins.flatMap((sa) => sa.components)].filter((comp) => comp.type === type)
}

export const getAllAvailableComponents = () => {
  return mockComponents
}
