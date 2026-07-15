---
name: Viewport-fit layout pattern
description: How challenge screens in First Academy are structured so the Next button is always visible without page-level scroll.
---

## The pattern

Studio/Playground challenge screens (MSN-006, MSN-007) use a fixed-height shell so no page scroll is needed and the Next/footer button is always in view.

**DOM chain (each level must have a defined height):**

```
MissionPlayer (ChallengeScreen)
  div.h-dvh.flex.flex-col          ← viewport height shell
    MissionNav                      ← shrink-0
    main.flex-1.min-h-0.overflow-hidden.flex.flex-col
      div.mx-auto…h-full.flex.flex-col   ← centering wrapper
        div.flex-1.min-h-0              ← gives computed height to children
          ThinkLikeAProgrammerChallenge
            div.h-full                  ← explicit wrapper so h-full resolves
              StudioRunner.h-full.flex.flex-col
                SectionDivider          ← shrink-0
                PhasePipeline+Banner    ← shrink-0
                div.flex-1.min-h-0.overflow-hidden  ← phase content area
                  motion.div.h-full     ← exercises phase
                    ExerciseRunner.h-full.flex.flex-col
                      CornerCard        ← shrink-0 (header)
                      div.flex-1.min-h-0.overflow-y-auto  ← scrollable body
                      div.shrink-0      ← FOOTER (always visible)
                  motion.div.h-full.overflow-y-auto  ← quiz/results/review/complete
```

**Why:**
- `h-full` on a flex item resolves against the parent's *computed* height (from flex-1 or explicit h-*)
- Without `flex-1 min-h-0` on intermediate wrappers, children get 0-height and h-full = 0
- `min-h-0` is required on flex children to prevent the default `min-height: auto` from overriding flex sizing

**Non-studio missions** keep `min-h-screen` and normal page scroll — don't apply this pattern to them (detected by `isStudio = missionId === 'MSN-006' || 'MSN-007'` in MissionPlayer).

**Same pattern applied to PlaygroundRunner** (MSN-006 exercises): header shrink-0, body flex-1 min-h-0 overflow-y-auto, footer shrink-0.

**How to apply when adding new studio missions:**
1. In MissionPlayer, add new missionId to `isStudio` check
2. Challenge wrapper component: wrap StudioRunner/PlaygroundRunner in `<div className="h-full">`
3. StudioRunner/PlaygroundRunner already handle their own internal layout
