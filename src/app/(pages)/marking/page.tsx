import React from 'react'
import { LabelingCenter } from '@/widgets/marking-sections/LabelingCenter'
import { Crafting } from '@/widgets/marking-sections/Crafting'
import { FuelMarking } from '@/widgets/marking-sections/FuelMarking'
import { PageHero } from '@/shared/ui/PageHero'

export default function MarkingPage() {
  return (
    <div>
      <PageHero title="Центр маркировки товаров" 
      description='Надежный партнер в сфере промышленного производства и инновационых решений'
        bgImage="/Фон.png"
        breadcrumbs={[
          { label: "Деятельность", href: "" },
          { label: "Маркировка", href: "/marking" }
        ]} />
      <LabelingCenter />
      <Crafting />
      <FuelMarking />
    </div>
  )
}
