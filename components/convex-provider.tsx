"use client"

import { ConvexProvider, ConvexReactClient } from "convex/react"
import { ReactNode } from "react"

// Handle missing environment variable gracefully during build
const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL
let convex: ConvexReactClient | null = null

if (convexUrl) {
  convex = new ConvexReactClient(convexUrl)
}

export function ConvexClientProvider({ children }: { children: ReactNode }) {
  // If no Convex URL is available, just return children without provider
  if (!convex) {
    return <>{children}</>
  }
  
  return <ConvexProvider client={convex}>{children}</ConvexProvider>
}