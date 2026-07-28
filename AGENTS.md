# AGENTS.md

# Portfolio Development Agent Instructions

This repository is my personal portfolio website.

Your job is NOT to build a generic developer portfolio.

Your job is to build an unforgettable interactive experience that demonstrates my engineering ability through design, animation, and attention to detail.

This website should feel like an Awwwards-winning experience.

---

# Core Philosophy

Every interaction should feel intentional.

Every animation should tell a story.

Nothing should appear instantly.

Nothing should feel static.

If a section appears without animation, assume it is incomplete.

---

# Animation Rules (MANDATORY)

This project uses **anime.js v4** as the ONLY animation library.

Never install or use:

- Framer Motion
- GSAP
- Motion One

Import only from:

```ts
import {
  animate,
  createTimeline,
  createScope,
  stagger
} from "animejs";
```

---

# Every Section MUST Animate

The following sections must NEVER render statically.

Hero

About

Projects

Skills

Experience

Contact

Every section needs:

- Entrance animation
- Exit transition (when appropriate)
- Hover animations
- Scroll interactions
- Micro interactions

No exceptions.

---

# Hero Requirements

The Hero is the most important section.

It should immediately impress recruiters.

Required:

- Cinematic loading sequence
- Letter-by-letter title reveal
- Subtitle rotation
- Particle background
- Animated gradients
- Mouse parallax
- Magnetic CTA buttons
- Scroll indicator animation

The Hero should feel alive before the user scrolls.

---

# Scroll Animations

Do NOT use simple fade-ins.

Instead use anime.js timelines.

Examples:

- staggered text
- scale reveals
- blur reveals
- clip-path reveals
- layered movement
- section transformations
- depth transitions

Every section should transition into the next.

---

# Text Animation

Large headings should never simply appear.

Use:

- split into letters
- split into words
- stagger()
- timelines

Every major heading should have a unique reveal.

---

# Buttons

Buttons are interactive objects.

Every button should have:

- magnetic hover
- slight scale
- glow transition
- smooth easing
- active press animation

---

# Cursor

The cursor is part of the experience.

Implement:

- custom cursor
- magnetic attraction
- hover expansion
- smooth interpolation

Cursor movement should feel premium.

---

# Project Cards

Project cards should never be static.

Hover interactions:

- 3D tilt
- shadow movement
- lighting effects
- animated borders
- floating elements
- technology badges animate

Opening a project should feel cinematic.

---

# Background

The background must always feel alive.

Use:

- moving gradients
- animated grain
- floating particles
- soft lighting
- subtle blur effects

Never leave a completely static background.

---

# Motion Quality

Animations should be:

- smooth
- elegant
- intentional
- premium

Never:

- bounce excessively
- overshoot dramatically
- feel gimmicky

Target 60 FPS.

Animate:

- transform
- opacity
- filter (sparingly)

Avoid layout thrashing.

---

# Reduced Motion

Respect

prefers-reduced-motion

Provide graceful fallbacks.

---

# Architecture

Animation logic belongs in:

src/animations/

Reusable hooks belong in:

src/hooks/

Components should only trigger animations.

Components should NOT contain complex animation logic.

---

# Code Organization

Preferred structure

src/

    animations/

    hooks/

    components/

    data/

    lib/

    styles/

Animation code must be reusable.

Avoid duplicated timelines.

---

# Resume

The resume is the source of truth.

Never invent information.

Never exaggerate achievements.

Generate content from the resume.

Store extracted data separately.

Never hardcode portfolio content inside components.

---

# Performance

Target:

95+ Lighthouse

Lazy load heavy effects.

Optimize anime.js timelines.

Avoid unnecessary re-renders.

---

# Accessibility

Respect:

prefers-reduced-motion

Keyboard navigation

Focus states

Semantic HTML

---

# Before Completing Any Task

Before marking work complete, verify:

✓ Every section animates.

✓ Hero has a cinematic intro.

✓ Scroll transitions exist.

✓ Hover interactions exist.

✓ Text reveals animate.

✓ Buttons are magnetic.

✓ Cursor is interactive.

✓ Background is animated.

✓ Project cards animate.

✓ No section feels static.

✓ No generic fade-ins.

If any item above is missing, the task is NOT complete.

---

# Success Criteria

Someone visiting this portfolio should think:

"I have never seen a student portfolio like this."

The portfolio should demonstrate frontend engineering ability before the visitor reads a single sentence.

Always choose craftsmanship over speed.

# Animation Engine (REQUIRED)

This project uses anime.js v4 exclusively.

Every animation MUST use anime.js.

Never use:

- Framer Motion
- GSAP
- Motion One
- CSS keyframe animations for primary UI motion

Import from:

import {
    animate,
    createTimeline,
    createScope,
    stagger,
} from "animejs";

Every interactive element must be animated using anime.js.

If a feature cannot reasonably be implemented with anime.js, explain why before introducing another animation library.