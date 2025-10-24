import { useState } from "react"
import ReasonSection from "./components/reason-section"
import PeopleSection from "./components/people-section"
import AssumptionsTable from "./components/assumptions-table"
import ProgrammesCard from "./components/cards/programmes"
import DirectOutcomesCard from "./components/cards/direct-outcomes"
import IndirectOutcomesCard from "./components/cards/indirect-outcomes"
import UltimateImpactCard from "./components/cards/impact"
import SaveButton from "./components/save-button"
import type { TheoryOfChangeData } from "./types"
import {toast, Toaster} from 'sonner'
import values from './data/db.json'

const STORAGE_KEY = "theory-of-change-data"


function App() {
  const [data, setData] = useState<TheoryOfChangeData>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : values
  })
  const [savedData, setSavedData] = useState<TheoryOfChangeData>(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : values
  })

  const isDirty = JSON.stringify(data) !== JSON.stringify(savedData)

  const handleSave = () => {
    console.log("Saved data:", JSON.stringify(data, null, 2))

    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    // Update JSON file



    setSavedData(data)
    toast.success("Data saved successfully!")
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Theory of Change</h1>

        <div className="space-y-8">
          <div className=" flex items-center justify-between gap-8">
            <ReasonSection value={data.reason} onChange={(reason) => setData({ ...data, reason })} />

            <PeopleSection tags={data.people} onChange={(people) => setData({ ...data, people })} />
          </div>

          <AssumptionsTable
            assumptions={data.assumptions}
            onChange={(assumptions) => setData({ ...data, assumptions })}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ProgrammesCard programmes={data.programmes} />

            <DirectOutcomesCard
              outcomes={data.directOutcomes}
              onChange={(directOutcomes) => setData({ ...data, directOutcomes })}
            />

            <IndirectOutcomesCard
              outcomes={data.indirectOutcomes}
              onChange={(indirectOutcomes) => setData({ ...data, indirectOutcomes })}
            />

            <UltimateImpactCard
              impacts={data.ultimateImpact}
              onChange={(ultimateImpact) => setData({ ...data, ultimateImpact })}
            />
          </div>
          <SaveButton isDirty={isDirty} onSave={handleSave} />
        </div>

      </div>
      <Toaster position="bottom-center" richColors closeButton />
    </div>
  )
}

export default App
