"use client"

import { useState, useEffect } from "react"

// Mock organization data
const mockOrganizations = [
  { id: "1", name: "Calgary Food Bank", isActive: true, approved: true },
  { id: "2", name: "United Way Calgary", isActive: true, approved: true },
  { id: "3", name: "Calgary Humane Society", isActive: true, approved: true },
  { id: "4", name: "Boys and Girls Club", isActive: true, approved: true },
  { id: "5", name: "Salvation Army Calgary", isActive: true, approved: true },
  { id: "6", name: "YWCA Calgary", isActive: true, approved: true },
  { id: "7", name: "Calgary Drop-In Centre", isActive: true, approved: true },
  { id: "8", name: "Habitat for Humanity", isActive: false, approved: true }, // inactive
  { id: "9", name: "Local Community Center", isActive: true, approved: false }, // not approved
]

export function useOrganizationCount() {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return {
      count: 0,
      isLoading: true,
      error: null,
      data: undefined
    }
  }

  if (error) {
    return {
      count: 0,
      isLoading: false,
      error,
      data: null
    }
  }

  // Filter for active and approved organizations (matching requirements)
  const activeOrganizations = mockOrganizations.filter(org => org.isActive && org.approved)

  return {
    count: activeOrganizations.length,
    isLoading: false,
    error: null,
    data: activeOrganizations
  }
}