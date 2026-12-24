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

Applies to an animation that is added or changed. An animation is an effect that gradually moves or rotates something or changes its size or shape, such as smooth scrolling or a panel that unfolds; an effect that repeats, such as the pulse of a loading placeholder, a spinner or a scrolling banner; the sweep of a progress ring; or the transition of a changing number. Nothing else is one: not a single transition of colour or opacity, and not something the user moves directly by dragging or scrolling. An animation whose behaviour under reduced motion the project's documents set out follows those documents instead.

- interface-requirements::REQ-002/AC-01: While the system asks for reduced motion, the animation does not play.
- interface-requirements::REQ-002/AC-02: A number that changes in that state shows its new final value at once.
- interface-requirements::REQ-002/AC-03: Stopping an animation hides nothing: a spinner stands still and stays in view.

## Out of Scope

- How the system setting is detected. The project decides this.
- The other requirements of `/ui-design`. This spec does not describe them.
