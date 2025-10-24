export type CertaintyLevel = "Very certain" | "Moderately certain" | "Uncertain"

export interface Assumption {
  id: string
  description: string
  certainty: CertaintyLevel
}

export interface SubOutcome {
  id: string
  text: string
}

export interface DirectOutcome {
  id: string
  title: string
  subOutcomes: SubOutcome[]
  isExpanded: boolean
}

export interface EditableItem {
  id: string
  text: string
}

export interface TheoryOfChangeData {
  reason: string
  people: string[]
  assumptions: Assumption[]
  programmes: string[]
  directOutcomes: DirectOutcome[]
  indirectOutcomes: EditableItem[]
  ultimateImpact: EditableItem[]
}
