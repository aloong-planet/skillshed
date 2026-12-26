# Planning: from a request to tickets

> Related: [project-documents](project-documents.md) · [risk-tiers](risk-tiers.md) · [closeout-path](closeout-path.md) · [delivery-flow](delivery-flow.md) · `/planning` ([SKILL.md](../../planning/SKILL.md), [tickets.md](../../planning/tickets.md))

## Problem Statement

What the user agrees to in a conversation passes through a spec and tickets before anyone builds it. Each step can drop a requirement or add one that nobody agreed to, and the session that builds a ticket has not seen the conversation, so it cannot notice.

## Solution

One skill takes a request to the point where work can start: it settles the requirements with the user, writes them into a spec, and cuts work too large for one session into tickets. After each step, what came out is compared with what went in, in both directions, and the result stands in the documents themselves.

## Functional Requirements

### planning::REQ-001 From the conversation to the spec

- planning::REQ-001/AC-01: Once the spec is written, every requirement and boundary the user settled is in it with its conditions and exceptions, and the alignment record says where: the entry's identifier, or its section where it has none.
- planning::REQ-001/AC-02: Each entry the spec gained can be traced to something the user settled. One that cannot is removed, or put to the user.

### planning::REQ-002 From the spec to the tickets

- planning::REQ-002/AC-01: Before the tickets are shown to the user, each entry of the spec that this work must meet is listed from the spec: the ACs, the entries marked direct acceptance, and what the other sections lay down, such as the failure modes and the implementation decisions. That takes in the entries the work adds or changes and the older ones it affects or must also keep to. Each is in a ticket. One that several tickets must each meet is in every one of them, and one that holds only once several tickets are in is in the closeout ticket.
- planning::REQ-002/AC-02: Each acceptance item of a ticket names the spec entry it comes from. What must exist before such an entry can be met or verified is a technical prerequisite. A new requirement is settled with the user and written into the spec first.
- planning::REQ-002/AC-03: The places the work touches, such as call sites, files and types, are listed by a command, not from memory, and each is in a ticket.
- planning::REQ-002/AC-04: No other record is kept of which source became which entry or which ticket delivers which entry.
- planning::REQ-002/AC-05: Where the user changes how the work is cut, planning::REQ-002/AC-01, planning::REQ-002/AC-02 and planning::REQ-002/AC-03 are checked again for what the change affects, before the tickets are published.
- planning::REQ-002/AC-06: A requirement in that listing with no identifier, or with neither an AC nor the direct acceptance mark, is given what it lacks before the tickets are shown to the user.

### planning::REQ-003 How work is cut (direct acceptance)

Each ticket can be shown or verified by itself once it is done, and one session is enough to implement and verify it. A closeout ticket and the tickets that replace an implementation without changing what the user sees have rules of their own; for the rest, the agent decides how to cut.

## Implementation Decisions

- The steps from a request to a written spec stand in the skill's `SKILL.md`, not in a reference file: after a session is compacted, a tool may give back only the opening part of `SKILL.md`, and no reference file. How a spec, an ADR and the glossary are written, and how tickets are cut, stand in one reference file each, read when that is what is being done.
