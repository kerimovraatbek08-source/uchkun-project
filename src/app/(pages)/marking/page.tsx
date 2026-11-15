"use client"

import React from 'react'
import { LabelingCenter } from '@/widgets/marking-sections/LabelingCenter/LabelingCenter'
import { Crafting } from '@/widgets/marking-sections/Crafting/Crafting'
import { FuelMarking } from '@/widgets/marking-sections/FuelMarking/FuelMarking'
import { PageHero } from '@/shared/ui/PageHero'
import { useMarking } from './model/useMarking'
import { BASE_URL } from '@/shared/constants/baseUrl'

export default function MarkingPage() {
  const { data } = useMarking();

  const bgImage = data?.hero.image
    ? data.hero.image.startsWith("http")
      ? data.hero.image
      : `${(BASE_URL || "").replace(/\/$/, "")}${data.hero.image}`
    : "/fon.svg";

  return (
    <div>
      <PageHero title={data?.hero.title}
        description={data?.hero.subtitle}
        bgImage={bgImage}
        breadcrumbs={[
          { label: `${data?.breadcrumbs[1]?.title}`, href: "" },
          { label: `${data?.breadcrumbs[2]?.title}`, href: "/marking" },
        ]} />
      <LabelingCenter />
      <Crafting />
      <FuelMarking />
    </div>
  )
}
