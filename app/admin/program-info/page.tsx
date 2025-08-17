"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Link from "next/link"

interface Program {
  id: number
  name: string
  description: string
  duration: string
  cost: string
}

export default function ProgramInfoPage() {
  const [programs, setPrograms] = useState<Program[]>([
    {
      id: 1,
      name: "Coding Bootcamp",
      description: "Intensive coding course for beginners",
      duration: "12 weeks",
      cost: "$12,000",
    },
    {
      id: 2,
      name: "Data Science Workshop",
      description: "Advanced data analysis and machine learning",
      duration: "8 weeks",
      cost: "$8,000",
    },
    {
      id: 3,
      name: "Digital Marketing Course",
      description: "Comprehensive digital marketing strategies",
      duration: "6 weeks",
      cost: "$6,000",
    },
    {
      id: 4,
      name: "Product Management Seminar",
      description: "Product development and strategy",
      duration: "4 weeks",
      cost: "$4,000",
    },
    {
      id: 5,
      name: "UX/UI Design Workshop",
      description: "User experience and interface design",
      duration: "10 weeks",
      cost: "$10,000",
    },
  ])

  const [newProgram, setNewProgram] = useState({
    name: "",
    description: "",
    duration: "",
    cost: "",
  })

  const handleAddProgram = (e: React.FormEvent) => {
    e.preventDefault()
    if (newProgram.name && newProgram.description && newProgram.duration && newProgram.cost) {
      const program: Program = {
        id: programs.length + 1,
        name: newProgram.name,
        description: newProgram.description,
        duration: newProgram.duration,
        cost: newProgram.cost,
      }
      setPrograms([...programs, program])
      setNewProgram({ name: "", description: "", duration: "", cost: "" })
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Update Program Information</h1>
      </div>

      {/* Programs Table */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden mb-8">
        <table className="w-full">
          <thead className="bg-gray-700">
            <tr>
              <th className="text-left py-4 px-6 text-gray-300 font-medium">Program Name</th>
              <th className="text-left py-4 px-6 text-gray-300 font-medium">Description</th>
              <th className="text-left py-4 px-6 text-gray-300 font-medium">Duration</th>
              <th className="text-left py-4 px-6 text-gray-300 font-medium">Cost</th>
            </tr>
          </thead>
          <tbody>
            {programs.map((program, index) => (
              <tr
                key={program.id}
                className={`border-t border-gray-700 ${index % 2 === 0 ? "bg-gray-800" : "bg-gray-750"}`}
              >
                <td className="py-4 px-6 text-white font-medium">{program.name}</td>
                <td className="py-4 px-6 text-gray-300">{program.description}</td>
                <td className="py-4 px-6 text-gray-300">{program.duration}</td>
                <td className="py-4 px-6 text-white font-medium">{program.cost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add New Program Button */}
      <div className="mb-6">
        <Link href="/admin/program-info/add">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">Add New Program</Button>
        </Link>
      </div>

      {/* Add Program Form */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <form onSubmit={handleAddProgram} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Program Name */}
            <div>
              <label htmlFor="programName" className="block text-sm font-medium text-gray-300 mb-2">
                Program Name
              </label>
              <Input
                id="programName"
                type="text"
                value={newProgram.name}
                onChange={(e) => setNewProgram({ ...newProgram, name: e.target.value })}
                className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                placeholder="Enter program name"
              />
            </div>

            {/* Duration */}
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-300 mb-2">
                Duration
              </label>
              <Input
                id="duration"
                type="text"
                value={newProgram.duration}
                onChange={(e) => setNewProgram({ ...newProgram, duration: e.target.value })}
                className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                placeholder="e.g., 8 weeks"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <Textarea
              id="description"
              value={newProgram.description}
              onChange={(e) => setNewProgram({ ...newProgram, description: e.target.value })}
              className="w-full h-32 bg-gray-700 border-gray-600 text-white placeholder-gray-400 resize-none"
              placeholder="Enter program description"
            />
          </div>

          {/* Cost */}
          <div>
            <label htmlFor="cost" className="block text-sm font-medium text-gray-300 mb-2">
              Cost
            </label>
            <Input
              id="cost"
              type="text"
              value={newProgram.cost}
              onChange={(e) => setNewProgram({ ...newProgram, cost: e.target.value })}
              className="w-full bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              placeholder="e.g., $8,000"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-start">
            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
              Modify Program
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
