"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface ContentItem {
  id: number
  title: string
  type: string
  status: "Published" | "Draft"
}

export default function WebsiteContentPage() {
  const [contentItems, setContentItems] = useState<ContentItem[]>([
    { id: 1, title: "Homepage", type: "Page", status: "Published" },
    { id: 2, title: "About Us", type: "Page", status: "Published" },
    { id: 3, title: "Latest News", type: "Article", status: "Published" },
    { id: 4, title: "Contact Us", type: "Page", status: "Published" },
    { id: 5, title: "Blog Post 1", type: "Article", status: "Draft" },
  ])

  const handleDelete = (id: number) => {
    setContentItems(contentItems.filter((item) => item.id !== id))
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Manage Website Content</h1>
          <p className="text-gray-400">View and manage your website pages and articles.</p>
        </div>
        <Link href="/admin/website-content/create">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">Create New Content</Button>
        </Link>
      </div>

      {/* Content Table */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="text-left py-4 px-6 text-gray-300 font-medium">Title</th>
              <th className="text-left py-4 px-6 text-gray-300 font-medium">Type</th>
              <th className="text-left py-4 px-6 text-gray-300 font-medium">Status</th>
              <th className="text-left py-4 px-6 text-gray-300 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {contentItems.map((item, index) => (
              <tr
                key={item.id}
                className={`border-t border-gray-700 ${index % 2 === 0 ? "bg-gray-800" : "bg-gray-750"}`}
              >
                <td className="py-4 px-6 text-white">{item.title}</td>
                <td className="py-4 px-6 text-gray-300">{item.type}</td>
                <td className="py-4 px-6">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.status === "Published" ? "bg-green-900 text-green-300" : "bg-orange-900 text-orange-300"
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full mr-1.5 ${
                        item.status === "Published" ? "bg-green-400" : "bg-orange-400"
                      }`}
                    />
                    {item.status}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300 hover:bg-gray-700">
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-400 hover:text-red-300 hover:bg-gray-700"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
