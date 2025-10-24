interface ProgrammesCardProps {
  programmes: string[]
}

export default function ProgrammesCard({ programmes }: ProgrammesCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden flex flex-col">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-gray-900">Programmes</h3>
        <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
          Zone of control
        </span>
      </div>
      <div className="h-64 overflow-auto scrollbar-hide p-4">
        <ul className="space-y-3">
          {programmes.map((programme, index) => (
            <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
              <span className="text-brand mt-0.5">•</span>
              <span>{programme}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
