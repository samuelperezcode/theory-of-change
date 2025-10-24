import type React from "react"

import { useState } from "react"
import type { DirectOutcome } from "../../types"

interface DirectOutcomesCardProps {
  outcomes: DirectOutcome[]
  onChange: (outcomes: DirectOutcome[]) => void
}

export default function DirectOutcomesCard({ outcomes, onChange }: DirectOutcomesCardProps) {
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState("")
  const [addingSubTo, setAddingSubTo] = useState<string | null>(null)
  const [newSubValue, setNewSubValue] = useState("")
  const [showAll, setShowAll] = useState(false)

  const toggleExpand = (id: string) => {
    onChange(outcomes.map((o) => (o.id === id ? { ...o, isExpanded: !o.isExpanded } : o)))
  }

  const startEdit = (id: string, text: string) => {
    setEditingId(id)
    setEditValue(text)
  }

  const saveEdit = () => {
    if (!editingId || !editValue.trim()) return

    onChange(
      outcomes.map((outcome) => {
        if (outcome.id === editingId) {
          return { ...outcome, title: editValue.trim() }
        }
        if (outcome.subOutcomes.some((sub) => sub.id === editingId)) {
          return {
            ...outcome,
            subOutcomes: outcome.subOutcomes.map((sub) =>
              sub.id === editingId ? { ...sub, text: editValue.trim() } : sub,
            ),
          }
        }
        return outcome
      }),
    )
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

  const deleteOutcome = (id: string) => {
    onChange(outcomes.filter((o) => o.id !== id))
  }

  const deleteSubOutcome = (outcomeId: string, subId: string) => {
    onChange(
      outcomes.map((o) =>
        o.id === outcomeId ? { ...o, subOutcomes: o.subOutcomes.filter((sub) => sub.id !== subId) } : o,
      ),
    )
  }

  const addSubOutcome = (outcomeId: string) => {
    if (!newSubValue.trim()) return

    onChange(
      outcomes.map((o) =>
        o.id === outcomeId
          ? {
              ...o,
              subOutcomes: [...o.subOutcomes, { id: `${outcomeId}-${Date.now()}`, text: newSubValue.trim() }],
            }
          : o,
      ),
    )
    setNewSubValue("")
    setAddingSubTo(null)
  }

  const handleSubKeyDown = (e: React.KeyboardEvent, outcomeId: string) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSubOutcome(outcomeId)
    } else if (e.key === "Escape") {
      e.preventDefault()
      setAddingSubTo(null)
      setNewSubValue("")
    }
  }

  const addNewOutcome = () => {
    const newOutcome: DirectOutcome = {
      id: Date.now().toString(),
      title: "New outcome",
      subOutcomes: [],
      isExpanded: true,
    }
    onChange([...outcomes, newOutcome])
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden flex flex-col">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-gray-900">Direct outcomes</h3>
        <span className="inline-block mt-2 px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
          Zone of direct influence
        </span>
      </div>
      <div className="h-64 overflow-auto scrollbar-hide p-4">
        <div className="space-y-3">
          {outcomes.slice(0, showAll ? outcomes.length : 3).map((outcome) => (
            <div key={outcome.id} className="border border-border rounded-lg">
              <div className="flex items-center justify-between p-3 bg-gray-50">
                <div className="flex items-center gap-2 flex-1">
                  <button
                    onClick={() => toggleExpand(outcome.id)}
                    className="text-gray-600 hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand rounded"
                    aria-label={outcome.isExpanded ? "Collapse" : "Expand"}
                  >
                    <svg
                      className={`w-5 h-5 transition-transform ${outcome.isExpanded ? "rotate-90" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  {editingId === outcome.id ? (
                    <input
                      type="text"
                      value={editValue}
                      onChange={(e) => setEditValue(e.target.value)}
                      onKeyDown={handleEditKeyDown}
                      autoFocus
                      className="flex-1 px-2 py-1 border border-brand rounded focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  ) : (
                    <span className="text-sm font-medium text-gray-900">{outcome.title}</span>
                  )}
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => startEdit(outcome.id, outcome.title)}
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
                    onClick={() => deleteOutcome(outcome.id)}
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
                  <button
                    onClick={() => setAddingSubTo(outcome.id)}
                    className="text-gray-600 hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand rounded p-1"
                    aria-label="Add sub-outcome"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
              </div>

              {outcome.isExpanded && (
                <div className="p-3 space-y-2">
                  {outcome.subOutcomes.map((sub) => (
                    <div key={sub.id} className="flex items-center justify-between gap-2 pl-4">
                      {editingId === sub.id ? (
                        <input
                          type="text"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onKeyDown={handleEditKeyDown}
                          autoFocus
                          className="flex-1 px-2 py-1 border border-brand rounded text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                        />
                      ) : (
                        <span className="text-sm text-gray-700 flex-1">• {sub.text}</span>
                      )}
                      <div className="flex gap-1">
                        <button
                          onClick={() => startEdit(sub.id, sub.text)}
                          className="text-gray-600 hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand rounded p-1"
                          aria-label="Edit sub-outcome"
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
                          onClick={() => deleteSubOutcome(outcome.id, sub.id)}
                          className="text-gray-600 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-brand rounded p-1"
                          aria-label="Delete sub-outcome"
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
                    </div>
                  ))}

                  {addingSubTo === outcome.id && (
                    <div className="pl-4">
                      <input
                        type="text"
                        value={newSubValue}
                        onChange={(e) => setNewSubValue(e.target.value)}
                        onKeyDown={(e) => handleSubKeyDown(e, outcome.id)}
                        placeholder="New sub-outcome..."
                        autoFocus
                        className="w-full px-2 py-1 border border-brand rounded text-sm focus:outline-none focus:ring-2 focus:ring-brand"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          <button
            onClick={addNewOutcome}
            className="w-full py-2 border-2 border-dashed border-border rounded-lg text-sm text-gray-600 hover:border-brand hover:text-brand focus:outline-none focus:ring-2 focus:ring-brand"
          >
            + Add outcome
          </button>
        </div>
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
