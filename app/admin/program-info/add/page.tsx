"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useRouter } from "next/navigation"

export default function AddNewProgramPage() {
  const [programName, setProgramName] = useState("")
  const [description, setDescription] = useState("")
  const [duration, setDuration] = useState("")
  const [cost, setCost] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to a database
    console.log({
      programName,
      description,
      duration,
      cost,
    })
    // Redirect back to program info
    router.push("/admin/program-info")
  }

  return (
    <div className="max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Add New Program</h1>
      </div>

      {/* Add Program Form */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Program Name */}
          <div>
            <label htmlFor="programName" className="block text-sm font-medium text-gray-300 mb-2">
              Program Name
            </label>
            <Input
              id="programName"
              type="text"
              placeholder="Enter program name"
              value={programName}
              onChange={(e) => setProgramName(e.target.value)}
              className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              required
            />
          </div>

          {/* Program Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
              Program Description
            </label>
            <Textarea
              id="description"
              placeholder="Enter program description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full h-40 bg-gray-700 border-gray-600 text-white placeholder-gray-400 resize-none"
              required
            />
          </div>

          {/* Duration */}
          <div>
            <label htmlFor="duration" className="block text-sm font-medium text-gray-300 mb-2">
              Duration (in weeks)
            </label>
            <Input
              id="duration"
              type="text"
              placeholder="Enter duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              required
            />
          </div>

          {/* Cost */}
          <div>
            <label htmlFor="cost" className="block text-sm font-medium text-gray-300 mb-2">
              Cost (CAD)
            </label>
            <Input
              id="cost"
              type="text"
              placeholder="Enter cost"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
              Save Program
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
