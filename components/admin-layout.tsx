"use client"

import type React from "react"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

interface AdminLayoutProps {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const pathname = usePathname()
  const router = useRouter()

  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(path)
  }

  const handleBack = () => {
    router.back()
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <button onClick={handleBack} className="text-white font-medium hover:text-gray-300">
              Back
            </button>
            <nav className="flex space-x-6">
              <Link
                href="/admin/dashboard"
                className={`${isActive("/admin/dashboard") && pathname === "/admin/dashboard" ? "text-white" : "text-gray-300 hover:text-white"}`}
              >
                Dashboard
              </Link>
              <Link
                href="/admin/program-info"
                className={`${isActive("/admin/program-info") ? "text-white" : "text-gray-300 hover:text-white"}`}
              >
                Programs
              </Link>
              <Link
                href="/admin/users"
                className={`${isActive("/admin/users") ? "text-white" : "text-gray-300 hover:text-white"}`}
              >
                Users
              </Link>
              <Link
                href="/admin/reports"
                className={`${isActive("/admin/reports") ? "text-white" : "text-gray-300 hover:text-white"}`}
              >
                Reports
              </Link>
              <Link
                href="/admin/website-content"
                className={`${isActive("/admin/website-content") ? "text-white" : "text-gray-300 hover:text-white"}`}
              >
                Content
              </Link>
              <Link
                href="/admin/analytics"
                className={`${isActive("/admin/analytics") ? "text-white" : "text-gray-300 hover:text-white"}`}
              >
                Analytics
              </Link>
              <Link
                href="/admin/settings"
                className={`${isActive("/admin/settings") ? "text-white" : "text-gray-300 hover:text-white"}`}
              >
                Settings
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-gray-300">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </Button>
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">A</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-8">{children}</main>
    </div>
  )
}
