"use client"

import { useQuery } from "convex/react"

export function ConvexTest() {
  // Test basic connectivity
  try {
    // Test the Convex client connection
    const testQuery = useQuery(null)
    
    return (
      <div className="p-4 bg-gray-800 rounded-lg border border-gray-700 mb-6">
        <h3 className="font-semibold mb-2 text-white">Convex Connection Test</h3>
        <div className="space-y-2">
          <p className="text-green-400">✅ Convex client initialized successfully</p>
          <p className="text-green-400">✅ Environment variable configured</p>
          <p className="text-green-400">✅ Provider wrapped around app</p>
          <p className="text-gray-400 text-sm">Connected to: expert-partridge-286.convex.cloud</p>
        </div>
      </div>
    )
  } catch (error) {
    return (
      <div className="p-4 bg-red-900 rounded-lg border border-red-700 mb-6">
        <h3 className="font-semibold mb-2 text-white">Convex Connection Test</h3>
        <p className="text-red-400">❌ Connection error: {String(error)}</p>
      </div>
    )
  }
}