"use client"

import { useDashboardCounts } from "../hooks/use-dashboard-counts"

export function DashboardCountsTest() {
  const { organizations, volunteers, isLoading, hasError } = useDashboardCounts()
  
  return (
    <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 mb-6">
      <h3 className="font-semibold mb-4 text-white">Dashboard Counts Test</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-700 p-3 rounded">
          <h4 className="text-sm font-medium text-gray-300 mb-1">Organizations</h4>
          {organizations.isLoading ? (
            <p className="text-blue-400">Loading...</p>
          ) : organizations.error ? (
            <p className="text-red-400">Error: {organizations.error}</p>
          ) : (
            <p className="text-green-400">{organizations.count} Active</p>
          )}
        </div>
        
        <div className="bg-gray-700 p-3 rounded">
          <h4 className="text-sm font-medium text-gray-300 mb-1">Volunteers</h4>
          {volunteers.isLoading ? (
            <p className="text-blue-400">Loading...</p>
          ) : volunteers.error ? (
            <p className="text-red-400">Error: {volunteers.error}</p>
          ) : (
            <p className="text-green-400">{volunteers.count} Available</p>
          )}
        </div>
      </div>
      
      <div className="mt-4 text-sm">
        <p className="text-gray-400">
          Status: {isLoading ? "Loading..." : hasError ? "Has Errors" : "Ready"}
        </p>
      </div>
    </div>
  )
}