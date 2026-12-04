import type { ReactNode } from 'react'
import { LaunchVisual } from './visuals/LaunchVisual'
import { OrbitVisual } from './visuals/OrbitVisual'
import { ReturnVisual } from './visuals/ReturnVisual'
import { StationVisual } from './visuals/StationVisual'
import { SCENES, type SceneId } from './scenes'

const VISUALS: Record<SceneId, ReactNode> = {
  launch: <LaunchVisual />,
  orbit: <OrbitVisual />,
  station: <StationVisual />,
  return: <ReturnVisual />,
}

type SceneProps = {
  index: number
  // Pinned scenes stack on top of each other; static scenes flow down the page.
  layout: 'stacked' | 'flow'
}

export function Scene({ index, layout }: SceneProps) {
  const scene = SCENES[index]!

  return (
    <article
      data-scene={scene.id}
      aria-labelledby={`scene-${scene.id}`}
      className={layout === 'stacked' ? 'absolute inset-0' : 'relative min-h-[85svh] overflow-hidden'}
    >
      {VISUALS[scene.id]}

      <div
        data-copy
        className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center px-6 pt-24 pb-32 md:px-12"
      >
        <p className="font-display text-6xl text-ink/25 md:text-8xl">0{index + 1}</p>
        <h2
          id={`scene-${scene.id}`}
          className="mt-4 max-w-[14ch] font-display text-balance text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.02em]"
        >
          {scene.title}
        </h2>
        <p className="mt-6 max-w-md leading-relaxed text-muted">{scene.body}</p>
      </div>
    </article>
  )
}
