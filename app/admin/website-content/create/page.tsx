"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"

export default function CreateContentPage() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("")
  const [tags, setTags] = useState("")
  const [publicationDate, setPublicationDate] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to a database
    console.log({
      title,
      content,
      category,
      tags: tags.split(",").map((tag) => tag.trim()),
      publicationDate,
    })
    // Redirect back to content management
    router.push("/admin/website-content")
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Create New Content</h1>
      </div>

      {/* Content Creation Form */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Content Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
              Content Title
            </label>
            <Input
              id="title"
              type="text"
              placeholder="Enter content title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              required
            />
          </div>

          {/* Content Body */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-300 mb-2">
              Content Body
            </label>
            <Textarea
              id="content"
              placeholder="Enter your content here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full h-40 bg-gray-700 border-gray-600 text-white placeholder-gray-400 resize-none"
              required
            />
          </div>

          {/* Add Category */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-300 mb-2">
              Add Category
            </label>
            <Input
              id="category"
              type="text"
              placeholder="Enter category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
            />
          </div>

          {/* Add Tags */}
          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-gray-300 mb-2">
              Add Tags
            </label>
            <Input
              id="tags"
              type="text"
              placeholder="Add Tags (comma-separated)"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
            />
          </div>

          {/* Publication Date */}
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-2">
              Publication Date
            </label>
            <Input
              id="date"
              type="date"
              placeholder="Publication Date (YYYY-MM-DD)"
              value={publicationDate}
              onChange={(e) => setPublicationDate(e.target.value)}
              className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
              Save & Publish
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
