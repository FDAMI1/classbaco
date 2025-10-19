"use client"

export type UserRole = "admin" | "manager" | "sales" | "viewer"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
}

export interface Permission {
  canViewDashboard: boolean
  canManageLeads: boolean
  canManageUsers: boolean
  canViewReports: boolean
  canEditSettings: boolean
}

export const rolePermissions: Record<UserRole, Permission> = {
  admin: {
    canViewDashboard: true,
    canManageLeads: true,
    canManageUsers: true,
    canViewReports: true,
    canEditSettings: true,
  },
  manager: {
    canViewDashboard: true,
    canManageLeads: true,
    canManageUsers: false,
    canViewReports: true,
    canEditSettings: false,
  },
  sales: {
    canViewDashboard: true,
    canManageLeads: true,
    canManageUsers: false,
    canViewReports: false,
    canEditSettings: false,
  },
  viewer: {
    canViewDashboard: true,
    canManageLeads: false,
    canManageUsers: false,
    canViewReports: false,
    canEditSettings: false,
  },
}

export function getPermissions(role: UserRole): Permission {
  return rolePermissions[role]
}

// Mock users for demo
export const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@crm.com",
    name: "Admin User",
    role: "admin",
  },
  {
    id: "2",
    email: "manager@crm.com",
    name: "Manager User",
    role: "manager",
  },
  {
    id: "3",
    email: "sales@crm.com",
    name: "Sales User",
    role: "sales",
  },
]
