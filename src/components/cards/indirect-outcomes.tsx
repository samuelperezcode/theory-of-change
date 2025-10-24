"use client"

import type React from "react"

import { useState } from "react"
import type { EditableItem } from "../../types"

interface IndirectOutcomesCardProps {
  outcomes: EditableItem[]
  onChange: (outcomes: EditableItem[]) => void
}

export default function IndirectOutcomesCard({ outcomes, onChange }: IndirectOutcomesCardProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [isAdding, setIsAdding] = useState(false)
  const [newValue, setNewValue] = useState("")
  const [showAll, setShowAll] = useState(false)

  const startEdit = (item: EditableItem) => {
    setEditingId(item.id)
    setEditValue(item.text)
  }

  const saveEdit = () => {
    if (editingId && editValue.trim()) {
      onChange(outcomes.map((o) => (o.id === editingId ? { ...o, text: editValue.trim() } : o)))
    }
    setEditingId(null)
    setEditValue("")
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditValue("")
  }

  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      saveEdit()
    } else if (e.key === "Escape") {
      e.preventDefault()
      cancelEdit()
    }
  }

  const deleteItem = (id: string) => {
    onChange(outcomes.filter((o) => o.id !== id))
  }

  const addItem = () => {
    if (newValue.trim()) {
      onChange([...outcomes, { id: Date.now().toString(), text: newValue.trim() }])
      setNewValue("")
      setIsAdding(false)
    }
  }

  const handleAddKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addItem()
    } else if (e.key === "Escape") {
      e.preventDefault()
      setIsAdding(false)
      setNewValue("")
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden flex flex-col">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-gray-900">Indirect outcomes</h3>
        <span className="inline-block mt-2 px-3 py-1 bg-orange-100 text-orange-800 text-xs rounded-full">
          Zone of indirect influence
        </span>
      </div>
      <div className="h-64 overflow-auto scrollbar-hide p-4">
        <ul className="space-y-3">
          {outcomes.slice(0, showAll ? outcomes.length : 3).map((item) => (
            <li key={item.id} className="flex items-start justify-between gap-2 group">
              {editingId === item.id ? (
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={handleEditKeyDown}
                  autoFocus
                  className="flex-1 px-2 py-1 border border-brand rounded text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                />
              ) : (
                <>
                  <span className="text-sm text-gray-700 flex-1">• {item.text}</span>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startEdit(item)}
                      className="text-gray-600 hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand rounded p-1"
                      aria-label="Edit outcome"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-gray-600 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-brand rounded p-1"
                      aria-label="Delete outcome"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}

          {isAdding && (
            <li>
              <input
                type="text"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                onKeyDown={handleAddKeyDown}
                placeholder="New indirect outcome..."
                autoFocus
                className="w-full px-2 py-1 border border-brand rounded text-sm focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </li>
          )}
        </ul>

        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="mt-3 w-full py-2 border-2 border-dashed border-border rounded-lg text-sm text-gray-600 hover:border-brand hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand"
          >
            + Add outcome
          </button>
        )}
      </div>

      {outcomes.length > 3 && (
        <div className="p-3 border-t border-border">
          <button
            onClick={() => setShowAll(!showAll)}
            className="w-full text-sm text-brand hover:text-brand/80 focus:outline-none focus:ring-2 focus:ring-brand rounded"
          >
            {showAll ? "Show less" : "Show more"}
          </button>
        </div>
      )}
    </div>
  )
}
