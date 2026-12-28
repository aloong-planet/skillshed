# Closeout of a feature cut into tickets

> Related: [risk-tiers](risk-tiers.md) · [delivery-flow](delivery-flow.md) · [post-merge-cleanup](post-merge-cleanup.md) · [planning](planning.md) · `/implement` ([SKILL.md](../../implement/SKILL.md)) · `/features-catalog` ([SKILL.md](../../features-catalog/SKILL.md)) · `/planning` ([tickets.md](../../planning/tickets.md))

## Problem Statement

Each ticket of a feature is checked by itself. A requirement that no ticket carried out, two tickets that do not fit together, and a document that one ticket left true and the next one made false show only when the feature is looked at as a whole, and no ticket looks at that.

## Solution

A feature cut into several tickets ends with a closeout ticket. Once the other tickets have merged, it checks every requirement of the feature, and the documents over the whole of it, and reports what is unmet or unverified. What it has to change is delivered like any other change.

## Functional Requirements

### closeout-path::REQ-001 When a closeout runs (direct acceptance)

A ticket that states it is a closeout ticket runs the full-feature closeout of `/features-catalog`, once every ticket it is blocked by has merged.

### closeout-path::REQ-002 What the closeout changes

- closeout-path::REQ-002/AC-02: A change the closeout makes is judged as [risk-tiers::REQ-001](risk-tiers.md) says and delivered as [delivery-flow](delivery-flow.md) says. The closeout judges again whatever the change affects before it states its conclusion.
- closeout-path::REQ-002/AC-03: Where the closeout changed nothing, no pull request is opened and its conclusion goes to the user.
- closeout-path::REQ-002/AC-04: Where the closeout changed nothing, left no unit unmet or unverified and finished judging the documents, the agent closes the ticket on the tracker, without a comment. Where a unit is unmet or unverified, or the documents are not all judged, the ticket stays open.

### closeout-path::REQ-004 The closeout ticket

- closeout-path::REQ-004/AC-02: The ticket does not name the project's full verification command as an acceptance item.

### closeout-path::REQ-007 What the closeout checks and reports

- closeout-path::REQ-007/AC-01: The closeout checks every coverage unit of the feature against the integrated code and its tests, and judges the documents over the range of the whole feature. The coverage units are the entries of its spec that say what the product does: the acceptance criteria, the entries marked for direct acceptance, the requirements with neither, and what the other sections lay down, such as the failure modes and the implementation decisions. It reads the tests or the evidence themselves: neither a closed ticket nor a passing run stands for them.
- closeout-path::REQ-007/AC-02: It writes no record of its own. Its conclusion names the units it found unmet or unverified and the statements it corrected; with none, it says how many units it checked.

## Failure modes and boundaries

1. **A blocking ticket is not merged.** The closeout does not start (closeout-path::REQ-001).
2. **The closeout finds a defect in the product.** The fix is a change of the closeout's own (closeout-path::REQ-002/AC-02).
3. **A gap needs a new decision.** It goes to the user to decide.
