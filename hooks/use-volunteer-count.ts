"use client"

import { useQuery } from "convex/react"
import { api } from "@bitravage/isho-types"

export function useVolunteerCount() {
  try {
    // Try to query volunteers - adjust API call based on actual available functions
    const volunteers = useQuery(api.volunteers?.list || api.volunteers?.getAll || null)
    
    if (volunteers === undefined) {
      return {
        count: 0,
        isLoading: true,
        error: null,
        data: undefined
      }
    }
    
    if (volunteers === null) {
      return {
        count: 0,
        isLoading: false,
        error: "Volunteers query not available",
        data: null
      }
    }
    
    // Calculate available volunteers count
    const count = Array.isArray(volunteers) 
      ? volunteers.filter(volunteer => volunteer.isAvailable).length 
      : 0
    
    return {
      count,
      isLoading: false,
      error: null,
      data: volunteers
    }
  } catch (error) {
    return {
      count: 0,
      isLoading: false,
      error: error instanceof Error ? error.message : "Failed to fetch volunteers",
      data: null
    }
  }
}