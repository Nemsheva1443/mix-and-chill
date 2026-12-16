---
name: frontend-design
description: Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.
license: Complete terms in LICENSE.txt
---

# Frontend Design

## Design authority

Follow `AGENTS.md`, especially its design-priority, Visual QA, and Definition of Done rules, together with `design/DESIGN_SYSTEM.md` when it exists. This skill guides design work; it does not override approved requirements, references, tokens, technical constraints, or accessibility requirements.

If a visual reference exists but its approval status or intended scope is unclear, ask before treating it as binding or proposing a replacement direction.

### When a visual reference is approved

Treat the approved reference as the binding visual source, not as inspiration or an optional proposal. Before implementation:

1. Inspect the complete reference at its native size and identify the relevant page, state, and viewport.
2. Read the applicable design-system rules and identify any user, product, technical, or accessibility constraints.
3. Create a concise design-fidelity checklist covering composition, section order, component bounds, proportions, spacing, hierarchy, typography, color, imagery, navigation, and visible content.
4. Record measurable reference values for important elements, including position, width, height, spacing, and aspect ratio in CSS pixels. If a value cannot be measured reliably, mark it as an estimate or unresolved instead of assuming it.
5. List unresolved decisions separately. Ask the user before implementation if requirements conflict or an important design detail cannot be determined.

Do not brainstorm a replacement concept, produce alternative layouts, or independently redesign any approved area. Do not change approved colors, typography, proportions, spacing, image composition, section order, navigation, or visible content, and do not add sections or navigation items without approval. General design principles below may help interpret an unresolved detail, but do not authorize a change to an approved decision.

### When no visual reference is approved

Use the creative process in this skill. Develop design concepts and wireframes, explain the choices, and present fundamental design decisions for approval before implementation. If an existing reference has unclear approval status, resolve that ambiguity first.

For open design decisions, act as a design lead and make deliberate, distinctive choices that fit the brief rather than defaulting to generic templates. This creative direction does not authorize changes to an explicitly approved design.

## Ground your designs in the subject matter

For an open design task, identify the product, audience, and primary user goal from the brief. If any of these are unclear and materially affect the design, ask before committing to a direction. Ground open design choices in the subject matter and use real, approved content.

When a reference is approved, do not reinterpret its subject, audience, purpose, or content. Follow the reference and approved requirements; raise conflicts instead of resolving them independently.

## Design principles

Apply these principles to open design decisions. They are not reasons to alter an approved reference.

For web designs, the hero is the first thing viewers will see. Open with the most characteristic thing in the subject's world, in the form that is most appropriate: a headline, an image, an animation, a live demo, an interactive moment, or another treatment. Be deliberate with your choice; a big number with a small label, supporting stats, and a gradient accent is a default treatment, so only use it if it fits the brief.

Typography carries the personality of the page. You don't need a different typeface for display or headline text and body content: use one family or two, and if two, make them clearly distinct.

For an open design, choose typefaces deliberately and set a clear type scale with intentional weights, widths, and spacing. When type is used as a headline or visual element, use the type treatment as an active part of the design, not a neutral delivery vehicle for the content. When these choices are already approved, preserve them.

Default to line lengths of less than 80 characters. Serif typefaces can have slightly longer line lengths; give serif body text slightly more line-height than a sans-serif.

For open design choices, avoid these default typographic treatments unless the brief or approved reference calls for them:
- Accenting just a single word or phrase in a headline, like putting one word in italic/bold or a different color.
- Using all caps for labels.
- Adding unnecessary typographic labels above content.

Visual structure is information. Structural devices like outlines, borders, numbering, eyebrows, dividers, labels, etc., encode useful information about the content rather than decorate it. Many generic designs use numbered markers (01 / 02 / 03), but that's only appropriate if the content actually is a sequence — like a stepped process or a timeline. Before adding numbered markers, check the content really is a sequence.

For open design choices, use non-user-triggered motion sparingly and deliberately. Motion that answers a person's action is welcome when it shows what changed. Preserve approved motion and interaction behavior unless a change is authorized.

Consider written content carefully. For open design choices, propose copy only when the brief does not provide it and label placeholders clearly. Do not rewrite approved text or invent product claims.

## Process: plan, review against the brief, build, critique

For calibration, AI-generated design right now clusters around some traits:
1. a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 — Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell);
2. a near-black background with a single bright acid-green or vermilion accent;
3. a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns;
4. the SaaS-card kit: content chopped into identical rounded cards, one border-radius on everything regardless of hierarchy, the same soft grey shadow (rgba(0,0,0,.1)) under each, and gradient washes as decoration;
5. template chrome that appears whatever the subject: a tracked-out ALL-CAPS eyebrow label above every heading; meta strings joined with middle dots ('A · B · C'); labels built as 'WORD — fragment' with a spaced em dash; tinted near-black (#0B0B0B, #111) standing in for black; a monospace face for small data labels; a '→' appended to link and button text.

All traits are defaults rather than choices. For an open design task, avoid using them automatically; where the approved brief or reference specifies one, follow it. Do not spend a locked design decision on experimentation.

Use the following process conditionally.

#### Approved-reference process

Use the fidelity checklist from “When a visual reference is approved.” Implement the approved composition directly, using `design/DESIGN_SYSTEM.md` for tokens and technical design rules. Do not create comparison wireframes or alternative concepts for approved areas. Keep open questions and unavoidable constraints visible in the plan, and ask before proceeding where they conflict with the approved design.

#### No-approved-reference process

First, brainstorm a short design plan based on the client's design brief: create a compact token system with color, type, layout, and principles.
- Color: describe the core base palette as 4–6 named hex values.
- Type: the typefaces and their roles.
- Layout: a layout concept, using one-sentence prose descriptions and ASCII wireframes to ideate and compare. Include alignment guidance; should the content be left aligned, center aligned, justified?
- Principles: the high-level guidance for what makes this page unique.

Then review that plan against the brief before building. Revise generic choices, explain material design decisions, and present fundamental decisions for approval. Begin implementation only after the required approval.

When writing the code, be careful of structuring your CSS selector specificities. It's easy to generate CSS classes that cancel each other out (especially with a type-based selector like .section and an element-based selector like .cta). This can happen often with padding/margin between sections.

## Responsive implementation and Visual QA

Responsive adaptation must preserve the approved composition's information hierarchy and visual character. Change columns, sizing, or stacking only as needed for the viewport and within `AGENTS.md` and design-system requirements. Do not independently reorder or hide approved sections, navigation, or content. If responsive usability requires a material change to an approved decision, ask before implementing it.

After each relevant UI change, compare the actual browser rendering with the approved reference and the fidelity checklist. Use matching reference viewports, then inspect the required responsive viewports. Compare the dimensions, positions, spacing, and proportions of key components in CSS pixels; record reference values, implementation values, and deviations. Identify and correct visual deviations before completion.

Follow the browser, screenshot, 200-percent zoom, and completion requirements in `AGENTS.md` §§9 and 16 and use the `visual-qa` skill. A build or passing functional tests do not establish visual fidelity. If the required browser checks cannot be performed, report them as not performed; do not report the UI task as complete.

## Restraint and self-critique

For open design decisions, spend boldness in one place and remove decoration that does not serve the brief. Preserve approved decisions. Maintain responsive behavior, visible keyboard focus, reduced-motion support, and accessible contrast. Use screenshots as required by the Reference-First process and `AGENTS.md`; a screenshot critique does not replace the required visual comparison.

## More on writing in design

Words appear in a design to make it easier to understand and use. Treat copy as content, not decoration. For open design decisions, use clear, intentional wording that helps the user navigate the experience. Preserve approved copy and do not introduce unsupported claims.

Write from the end user's perspective. Name things by what users will understand in simple language, not by how the system is built. A user manages notifications, not webhook config. Describe what something is or does in plain terms rather than selling it. Being specific and legible to new users is always better than being clever.

Use active voice as default. A CTA says exactly what happens when it is used: "Save changes," not "Submit." An action keeps the same name through the whole flow, so the button that says "Publish" produces a toast that says "Published." The vocabulary of an interface is the signposting for someone navigating the product. Cohesion and consistency are how people learn their way around.

Treat failure and emptiness as moments for direction, not mood. Explain what went wrong and how to fix it, in the interface's voice rather than a person's. Errors don't apologize, and they are never vague about what happened. An empty screen is an invitation to act.

Keep the tone conversational: plain verbs, sentence case, no filler, with tone matched to the brand and the audience. Let each written element do exactly one job.
