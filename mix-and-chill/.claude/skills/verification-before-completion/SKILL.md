---
name: verification-before-completion
description: >-
  Verifies changes with fresh, relevant evidence before reporting status,
  completion, or success. Separates functional, visual, responsive,
  accessibility, and technical verification.
---

# Verification Before Completion

## Overview

**Core principle: evidence before claims, always.**

Use this skill before reporting a change as complete, fixed, passing, or
otherwise verified. Follow `AGENTS.md`, especially its workflow and
Definition of Done in §16. This skill coordinates verification and
reporting; it does not replace the implementation, testing, design, CSS,
UX, or browser-QA workflows.

## The Iron Law

```text
NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE
```

Do not claim a check passed unless its relevant command or inspection was
actually performed and its result inspected for the current work. Previous
runs, assumptions, code changes, or another agent's unverified report are
not evidence.

## When To Apply

Perform the applicable verification:

- Before any statement that a change succeeded, was fixed, or is complete.
- Before creating a Git commit.
- Before pushing to a Git remote.
- Before creating a pull request.
- Before declaring a task complete.
- Before moving to the next task or development phase.
- Before delegating work to another agent when changes or success claims
  will be handed off.

These triggers apply to exact wording, paraphrases, implications, and
expressions of satisfaction about the work. Confidence, urgency, fatigue,
or “just this once” are not exceptions; if evidence is incomplete, report
the actual status instead of implying success.

## 1. Separate verification categories

Identify and report applicable categories independently. A result in one
category never proves a result in another.

### Functional Verification

- Verify the approved behavior and user-facing acceptance criteria.
- Run relevant tests and functional browser checks where required.
- Report the exact commands or actions, results, and failures.
- A passing test suite does not prove visual correctness.

### Visual Verification

- For an approved visual reference, compare the actual browser rendering
  with that reference and `design/DESIGN_SYSTEM.md`.
- Require documented, measurable reference-versus-implementation values
  and deviations for relevant components.
- Require successful Visual QA. If it was not performed or did not pass,
  visual verification remains open or failed.
- Without an approved reference, verify against the applicable design
  system, tokens, acceptance criteria, and approved requirements.
- A successful test, lint, or build is never evidence of visual quality.

### Responsive Verification

- Verify all project-required viewports, critical intermediate widths,
  and the native reference viewport where applicable.
- For MIX & CHILL, the required widths are 320, 390, 768, 1024, 1440, and
  1920 CSS px, plus any additional project QA targets.
- Verify actual browser zoom at 200 percent and record the viewport and
  result. CSS `zoom`, `transform: scale()`, or a resized screenshot do not
  substitute for browser zoom.
- Report untested widths, zoom states, overflow, overlap, clipping, or
  reflow issues explicitly.

### Accessibility Verification

- Report only checks actually performed, such as keyboard operation,
  visible focus, labels, semantic status announcements, and relevant
  contrast checks.
- Do not infer accessibility from a screenshot or claim full WCAG
  conformance without appropriate evidence.
- Keep accessibility results distinct from visual and functional results.

### Technical Verification

- Run relevant tests, lint, and build commands that exist in the project.
- Check the Git status and review the diff for unintended changes.
- Confirm each command's exit status and inspect its output; one passing
  command does not imply another passed.
- Select checks appropriate to the change, following project instructions.
  Documentation-only changes do not require unrelated application tests.

## 2. Reference-First acceptance

When an approved visual reference exists:

- Treat it as the binding visual comparison source, not as inspiration.
- Verify the actual browser rendering against the reference at matching
  native CSS viewport dimensions and against `design/DESIGN_SYSTEM.md`.
- Require documented measurements and deviations, including relevant
  positions, dimensions, spacing, and proportions in CSS pixels.
- Require all applicable project viewports and an actual 200-percent
  browser-zoom check.
- Require Visual QA to be reported as passed before reporting visual
  verification as passed.
- If a relevant tolerance or acceptance threshold is not defined, do not
  invent one; report the decision as unresolved and ask for guidance where
  needed.

If no approved visual reference exists, verify against `DESIGN_SYSTEM.md`,
design tokens, acceptance criteria, and responsive requirements. Do not
claim a reference comparison. Fundamental design decisions still require
approval.

If browser or screenshot verification is unavailable, state that it was
not performed. A UI task without successful applicable Visual QA must not
be reported as fully complete.

## 3. Fresh verification procedure

Before making a completion or pass claim:

1. **Identify** the exact claim and the acceptance criterion it concerns.
2. **Select** the command or inspection that can provide evidence for that
   criterion.
3. **Run** the complete, relevant check against the current worktree.
4. **Read** the complete available output and exit status; count failures
   and identify skipped or blocked checks.
5. **Compare** the evidence with the criterion. If the check does not prove
   it, report the actual status rather than inferring success.
6. **Review** Git status and the relevant diff for unintended changes.
7. **Report** each category as passed, failed, open, or not applicable,
   with its evidence and limitations.

Do not rerun unrelated checks merely to create activity. Do rerun affected
checks when the implementation changes after a previous verification.

## 4. Completion status

Use an explicit status in the final report:

- **Vollständig abgeschlossen:** all applicable acceptance criteria and
  required functional, visual, responsive, accessibility, and technical
  checks are satisfied; required evidence is current; no known critical
  failures remain; and the diff is reviewed.
- **Funktional geprüft, visuell noch offen:** functional checks have
  evidence, but required Visual QA or visual acceptance is outstanding.
  This is not a completed UI task.
- **Teilweise verifiziert:** some applicable checks passed, while others
  remain open, were blocked, or were not performed. List each open item.
  Do not use this status when a required check failed.
- **Nicht bestanden:** a required criterion or check failed, or evidence
  shows the approved requirements are not met.

Only report a task as fully complete when all applicable acceptance
criteria are met. Follow `AGENTS.md` §16: tests, lint, build, functional
checks, visual checks, diff review, and remaining limitations are separate
evidence items. Do not conceal a failed or unavailable check behind a
success-shaped overall status.

## 5. Common verification failures

| Claim | Required evidence | Not sufficient |
|---|---|---|
| Tests pass | Fresh relevant test command, inspected output, zero failures | Previous run or assumption |
| Linter is clean | Current lint output with no errors | Tests or build passing |
| Build succeeds | Current build command with successful exit status | Lint passing or logs that merely look correct |
| Bug is fixed | Verification of the original failing behavior | Code changed or a different test passing |
| Regression test is valid | Required TDD red-green evidence from `tdd-react` | Test passes once |
| Visual fidelity passes | Successful reference-based Visual QA and documented comparison | Tests, lint, build, or general impression |
| Responsive behavior passes | Required viewport and actual 200-percent zoom checks | Desktop-only screenshot |
| Requirements are met | Acceptance criteria checked individually against evidence | Tests passing alone |
| Work is complete | Applicable checks, current diff review, and limitations reported | VCS diff alone or agent report |

### Red flags — stop and verify

- Saying “should,” “probably,” or “seems to” as though it proves success.
- Reporting satisfaction or completion before reviewing current evidence.
- Trusting an earlier run, partial output, or another agent's claim.
- Treating lint as a build, tests as visual QA, or a screenshot as complete
  accessibility verification.
- Reporting UI work complete while required browser checks are open.
- Omitting failed, skipped, blocked, or unavailable checks.

## 6. Skill responsibilities

Use the relevant specialist workflow and report its evidence; do not
duplicate its full process here:

- `frontend-design`: approved design fidelity and open visual design
  decisions.
- `css-design-system-review`: CSS, design-token, and layout analysis.
- `visual-qa`: actual browser screenshots, reference comparison, responsive
  checks, and visual regressions.
- `ux-interaction-design`: user journeys, interaction behavior, and
  user-facing acceptance criteria.
- `systematic-debugging`: reproducing and identifying root causes across
  functional, visual, and technical failures, including React, CSS, layout,
  and asynchronous issues.
- `tdd-react`: test planning and test-driven implementation evidence.

The final report must distinguish evidence produced by these workflows from
checks independently run for the current change.

## 7. Reporting format

For completed work, report:

1. Overall status: one of the four statuses above.
2. Functional Verification: checks run, results, and failures.
3. Visual Verification: reference or other source, comparison evidence,
   and result; mark open if Visual QA was not successful.
4. Responsive Verification: required CSS viewports, intermediate widths,
   actual 200-percent zoom, and results.
5. Accessibility Verification: checks actually performed and limitations.
6. Technical Verification: tests, lint, build, Git status/diff, and
   results.
7. Open issues, failed or unperformed checks, and remaining limitations.

For documentation-only or other scoped changes, mark inapplicable checks
as not applicable and still report the checks relevant to that change.

## Boundaries

- Never invent commands, test results, screenshots, measurements, or
  successful outcomes.
- Do not claim a verification passed without current evidence.
- Do not mark an unperformed or failed required check as passed.
- Follow approval boundaries and do not implement unapproved changes.
- Preserve the project's scope and do not install dependencies without
  approval.
