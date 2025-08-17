"use client"

import { useState, useEffect } from "react"

// Mock volunteer data
const mockVolunteers = [
  { id: "1", name: "Sarah Johnson", status: "ACTIVE", isAvailable: true },
  { id: "2", name: "Mike Chen", status: "ACTIVE", isAvailable: true },
  { id: "3", name: "Emily Rodriguez", status: "ACTIVE", isAvailable: true },
  { id: "4", name: "David Thompson", status: "ACTIVE", isAvailable: true },
  { id: "5", name: "Lisa Wang", status: "ACTIVE", isAvailable: true },
  { id: "6", name: "James Wilson", status: "ACTIVE", isAvailable: true },
  { id: "7", name: "Maria Garcia", status: "ACTIVE", isAvailable: true },
  { id: "8", name: "Robert Brown", status: "ACTIVE", isAvailable: true },
  { id: "9", name: "Jennifer Lee", status: "ACTIVE", isAvailable: true },
  { id: "10", name: "Michael Davis", status: "ACTIVE", isAvailable: true },
  { id: "11", name: "Amanda Miller", status: "ACTIVE", isAvailable: true },
  { id: "12", name: "Chris Anderson", status: "ACTIVE", isAvailable: true },
  { id: "13", name: "Jessica Taylor", status: "INACTIVE", isAvailable: false }, // inactive
  { id: "14", name: "Kevin Martinez", status: "PENDING", isAvailable: false }, // pending
]

export function useVolunteerCount() {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)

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

  // Filter for active volunteers (matching requirements)
  const activeVolunteers = mockVolunteers.filter(volunteer => volunteer.status === "ACTIVE")
  
  return {
    count: activeVolunteers.length,
    isLoading: false,
    error: null,
    data: activeVolunteers
  }
}