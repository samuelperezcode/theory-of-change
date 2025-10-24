interface SaveButtonProps {
  isDirty: boolean
  onSave: () => void
}

export default function SaveButton({ isDirty, onSave }: SaveButtonProps) {
  return (
    <div className="flex w-full items-center justify-end">
      <button
        onClick={onSave}
        disabled={!isDirty}
        className="px-6 py-3 bg-brand text-white rounded-lg shadow-lg hover:bg-brand/90 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 transition-all"
      >
        Save
      </button>
    </div>
  )
}
