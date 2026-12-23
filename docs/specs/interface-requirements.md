# Shared interface requirements

> Related: `/ui-design` ([SKILL.md](../../ui-design/SKILL.md)) · `/prototype` ([UI.md](../../prototype/UI.md))

## Problem Statement

An interface change could pass every check and still be wrong for its user. A size written out by hand stayed behind when the theme changed, and an animation went on playing for someone whose system asks for less motion.

## Solution

Every interface change on every project follows the same requirements, which `/ui-design` puts before whoever makes the change.

## Functional Requirements

### interface-requirements::REQ-001 Fonts, font sizes and corner radii

Applies to each of the three for which the project has theme variables or a scale, in styles that are written or changed.

- interface-requirements::REQ-001/AC-01: The value refers to a variable or a step of the scale. It is not written out as a number, even where the components around it do so. `0`, an inherited value, and `50%` for a circle do not count as written out.
- interface-requirements::REQ-001/AC-02: A prototype page, which does not load the project's theme, refers to tokens of its own instead, as it does for colours.

### interface-requirements::REQ-002 Reduced motion

Applies to an animation that is added or changed. The pulse of a loading placeholder, the sweep of a progress ring and the transition of a changing number are animations.

- interface-requirements::REQ-002/AC-01: While the system asks for reduced motion, the animation does not play.
- interface-requirements::REQ-002/AC-02: A number that changes in that state shows its new final value at once.

## Out of Scope

- What else counts as an animation, and how the system setting is detected. The project decides these.
- The other requirements of `/ui-design`. This spec does not describe them.
