"use client"

import { useOrganizationCount } from "./use-organization-count"
import { useVolunteerCount } from "./use-volunteer-count"

export function useDashboardCounts() {
  const organizationData = useOrganizationCount()
  const volunteerData = useVolunteerCount()
  
  return {
    organizations: {
      count: organizationData.count,
      isLoading: organizationData.isLoading,
      error: organizationData.error
    },
    volunteers: {
      count: volunteerData.count,
      isLoading: volunteerData.isLoading,
      error: volunteerData.error
    },
    isLoading: organizationData.isLoading || volunteerData.isLoading,
    hasError: !!organizationData.error || !!volunteerData.error
  }
}