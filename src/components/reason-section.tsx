import { useState } from "react"

interface ReasonSectionProps {
  value: string
  onChange: (value: string) => void
}

export default function ReasonSection({ value, onChange }: ReasonSectionProps) {
  const maxLength = 250
  const [isFocused, setIsFocused] = useState(false)

  return (
    <div className="bg-white rounded-xl shadow-sm w-full border border-border p-6">
      <label htmlFor="reason" className="block text-lg font-semibold text-gray-900 mb-2">
        The reason we exist
      </label>
      <textarea
        id="reason"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="e.g. Strengthening local neighborhoods through the power of food"
        className={`w-full h-32 px-4 py-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all ${
          isFocused ? "border-brand" : "border-border"
        }`}
        maxLength={maxLength}
      />
      <div className="flex justify-between items-center mt-2">
        <p className="text-sm text-gray-500">Main challenge your organization addresses</p>
        <p className="text-sm text-gray-500">
          {value.length}/{maxLength}
        </p>
      </div>
    </div>
  )
}
