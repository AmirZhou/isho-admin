"use client"

import { useQuery } from "convex/react"
import { api } from "@bitravage/isho-types"

export function useOrganizationCount() {
  try {
    // Try to query organizations - adjust API call based on actual available functions
    const organizations = useQuery(api.organizations?.list || api.organizations?.getAll || null)
    
    if (organizations === undefined) {
      return {
        count: 0,
        isLoading: true,
        error: null,
        data: undefined
      }
    }
    
    if (organizations === null) {
      return {
        count: 0,
        isLoading: false,
        error: "Organizations query not available",
        data: null
      }
    }
    
    // Calculate active organizations count
    const count = Array.isArray(organizations) 
      ? organizations.filter(org => org.isActive).length 
      : 0
    
    return {
      count,
      isLoading: false,
      error: null,
      data: organizations
    }
  } catch (error) {
    return {
      count: 0,
      isLoading: false,
      error: error instanceof Error ? error.message : "Failed to fetch organizations",
      data: null
    }
  }
}