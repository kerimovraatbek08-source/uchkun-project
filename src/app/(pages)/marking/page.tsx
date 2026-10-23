import React from 'react'
import { LabelingCenter } from '@/widgets/marking-sections/LabelingCenter'
import { Crafting } from '@/widgets/marking-sections/Crafting'
import { FuelMarking } from '@/widgets/marking-sections/FuelMarking'

export default function MarkingPage() {
  return (
    <div>
      <LabelingCenter />
      <Crafting />
      <FuelMarking />
    </div>
  )
}
