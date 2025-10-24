import { useState, type KeyboardEvent } from "react"

interface PeopleSectionProps {
  tags: string[]
  onChange: (tags: string[]) => void
}

export default function PeopleSection({ tags, onChange }: PeopleSectionProps) {
  const [inputValue, setInputValue] = useState("")

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault()
      const newTag = inputValue.trim()
      if (!tags.some((tag) => tag.toLowerCase() === newTag.toLowerCase())) {
        onChange([...tags, newTag])
      }
      setInputValue("")
    } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      onChange(tags.slice(0, -1))
    }
  }

  const removeTag = (indexToRemove: number) => {
    onChange(tags.filter((_, index) => index !== indexToRemove))
  }

  return (
    <div className="bg-white rounded-xl w-full  min-h-full shadow-sm border border-border p-6">
      <label htmlFor="people" className="block text-lg font-semibold text-gray-900 mb-2">
        The people we serve
      </label>
      <div className="flex flex-wrap gap-2 mb-3">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1 px-3 py-1 bg-brand/10 text-brand rounded-full text-sm"
          >
            {tag}
            <button
              onClick={() => removeTag(index)}
              className="hover:bg-brand/20 rounded-full p-0.5 focus:outline-none focus:ring-2 focus:ring-brand"
              aria-label={`Remove ${tag}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </span>
        ))}
      </div>
      <input
        id="people"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a group and press Enter..."
        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
      />
      <p className="text-sm text-gray-500 mt-2">
        Add each participant type and press Enter.
      </p>
    </div>
  )
}
