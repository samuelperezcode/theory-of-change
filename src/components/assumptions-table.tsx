import type React from "react"

import { useState } from "react"
import type { Assumption, CertaintyLevel } from "../types"

interface AssumptionsTableProps {
  assumptions: Assumption[]
  onChange: (assumptions: Assumption[]) => void
}

const certaintyColors: Record<CertaintyLevel, string> = {
  "Very certain": "bg-green-100 text-green-800",
  "Moderately certain": "bg-yellow-100 text-yellow-800",
  Uncertain: "bg-red-100 text-red-800",
}

export default function AssumptionsTable({ assumptions, onChange }: AssumptionsTableProps) {
  const [newDescription, setNewDescription] = useState("")
  const [newCertainty, setNewCertainty] = useState<CertaintyLevel>("Moderately certain")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [currentPage, setCurrentPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(5)

  const handleAdd = () => {
    if (newDescription.trim()) {
      const newAssumption: Assumption = {
        id: Date.now().toString(),
        description: newDescription.trim(),
        certainty: newCertainty,
      }
      onChange([...assumptions, newAssumption])
      setNewDescription("")
      setNewCertainty("Moderately certain")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleAdd()
    }
  }

  const startEdit = (assumption: Assumption) => {
    setEditingId(assumption.id)
    setEditValue(assumption.description)
  }

  const saveEdit = () => {
    if (editingId && editValue.trim()) {
      onChange(assumptions.map((a) => (a.id === editingId ? { ...a, description: editValue.trim() } : a)))
    }
    setEditingId(null)
    setEditValue("")
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditValue("")
  }

  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      saveEdit()
    } else if (e.key === "Escape") {
      e.preventDefault()
      cancelEdit()
    }
  }

  const deleteAssumption = (id: string) => {
    onChange(assumptions.filter((a) => a.id !== id))
  }

  const updateCertainty = (id: string, certainty: CertaintyLevel) => {
    onChange(assumptions.map((a) => (a.id === id ? { ...a, certainty } : a)))
  }

  const totalPages = Math.ceil(assumptions.length / rowsPerPage)
  const startIndex = currentPage * rowsPerPage
  const paginatedAssumptions = assumptions.slice(startIndex, startIndex + rowsPerPage)

  return (
    <div className="bg-white rounded-xl shadow-sm border border-border p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">What we believe to be true</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Description</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 w-48">Certainty</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 w-24">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedAssumptions.map((assumption) => (
              <tr key={assumption.id} className="border-b border-border">
                <td className="py-3 px-4">
                  {editingId === assumption.id ? (
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={handleEditKeyDown}
                      autoFocus
                      className="w-full px-2 py-1 border border-brand rounded focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  ) : (
                    <span className="text-sm text-gray-900">{assumption.description}</span>
                  )}
                </td>
                <td className="py-3 px-4">
                  <select
                    value={assumption.certainty}
                    onChange={(e) => updateCertainty(assumption.id, e.target.value as CertaintyLevel)}
                    className="text-sm px-3 py-1 rounded-full focus:outline-none focus:ring-2 focus:ring-brand"
                    style={{
                      backgroundColor: certaintyColors[assumption.certainty].split(" ")[0].replace("bg-", ""),
                    }}
                  >
                    <option value="Very certain">Very certain</option>
                    <option value="Moderately certain">Moderately certain</option>
                    <option value="Uncertain">Uncertain</option>
                  </select>
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(assumption)}
                      className="text-gray-600 hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand rounded p-1"
                      aria-label="Edit assumption"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => deleteAssumption(assumption.id)}
                      className="text-gray-600 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-brand rounded p-1"
                      aria-label="Delete assumption"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            <tr>
              <td className="py-3 px-4">
                <input
                  type="text"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Add new assumption..."
                  className="w-full px-2 py-1 border border-border rounded focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </td>
              <td className="py-3 px-4">
                <select
                  value={newCertainty}
                  onChange={(e) => setNewCertainty(e.target.value as CertaintyLevel)}
                  className={`text-sm px-3 py-1 rounded-full ${certaintyColors[newCertainty]} focus:outline-none focus:ring-2 focus:ring-brand`}
                >
                  <option value="Very certain">Very certain</option>
                  <option value="Moderately certain">Moderately certain</option>
                  <option value="Uncertain">Uncertain</option>
                </select>
              </td>
              <td className="py-3 px-4">
                <button
                  onClick={handleAdd}
                  disabled={!newDescription.trim()}
                  className="text-sm px-3 py-1 bg-brand text-white rounded hover:bg-brand/90 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand"
                >
                  Add
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {assumptions.length > 0 && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
          <div className="flex items-center gap-4">
            <p className="text-sm text-gray-600">
              Showing {startIndex + 1}-{Math.min(startIndex + rowsPerPage, assumptions.length)} of {assumptions.length}
            </p>
            <div className="flex items-center gap-2">
              <label htmlFor="rows-per-page" className="text-sm text-gray-600">
                Rows per page:
              </label>
              <select
                id="rows-per-page"
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value))
                  setCurrentPage(0)
                }}
                className="text-sm px-2 py-1 border border-border rounded focus:outline-none focus:ring-2 focus:ring-brand"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-4">

            <div className="flex gap-2 items-center">
              <button
                onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                disabled={currentPage === 0}
                className="px-3 py-1 text-sm border border-border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand"
              >
                {"<"}
              </button>
              <p className="text-sm text-gray-600">
                Page {currentPage + 1} of {totalPages}
              </p>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                disabled={currentPage === totalPages - 1}
                className="px-3 py-1 text-sm border border-border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand"
              >
               {">"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
