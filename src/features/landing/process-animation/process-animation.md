# Process animation (Process animation)

Home page "how I work" section. The whole band (about 30% of the screen height) is one short illustrated film: a first meeting, a sketch, fabric and fittings, then the finished bridal gown. The current step sits beside it and changes with the film. It plays by itself.

## Pieces

| File | Role |
|---|---|
| `ProcessAnimation.tsx` | The band: scene, current step, play button and four progress segments that jump to a step. |
| `useProcessTimeline.ts` | Clock: 4.5 s per step, pause, replay, jump to step. |
| `draw-frame.ts` | Turns a time position into styles on elements marked with `data-part`. |
| `*Scene.tsx` | Static SVG. |
| `public/process/*.webp` | Pre-rendered gown, so phones do not redraw hundreds of shapes. |

## Behaviour

- Runs only while at least 75% of the stage is on screen.
- With reduced motion it starts paused on a composed frame.
- Frames are written straight to the DOM; React re-renders only when the step changes.
- The SVG uses fixed ids, so only one instance can exist per page.

## Tradeoffs

- The gown is an illustration, not a photo of Lorena's work.
- Step texts live in `Process.tsx`, not in the tenant's editable content, matching the previous section.

## Done when

The section plays on a real phone without stutter, all four progress segments respond to touch, and `typecheck`, `lint` and `build` pass.
