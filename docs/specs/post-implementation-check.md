# Independent review of a costly change

> Related: [risk-tiers](risk-tiers.md) · [delivery-flow](delivery-flow.md) · `/implement` ([SKILL.md](../../implement/SKILL.md)) · `/review-code` ([SKILL.md](../../review-code/SKILL.md), [false-greens.md](../../review-code/false-greens.md), [mutation-testing.md](../../review-code/mutation-testing.md))

## Problem Statement

The author of a change reads it with the understanding it was written with. Where that understanding is wrong, the author takes the mistake for correct, and the test that would show it is missing for the same reason. A reader who did not see the work finds such mistakes, but takes time and money, and on most changes finds nothing that would have harmed anyone.

## Solution

A change in which a mistake would be costly is read by one reviewer that did not see the conversation. It looks at the code, the tests and each acceptance criterion, and hands back its findings and nothing else. The main agent verifies each finding, fixes what holds, and has fixes to product code read once more. Every other change is read by the agent that made it. What was found and what came of it reaches the user in the delivery note.

## Functional Requirements

### post-implementation-check::REQ-004 Who reads a change, and how often

- post-implementation-check::REQ-004/AC-01: A costly change ([risk-tiers::REQ-001/AC-03](risk-tiers.md)) is committed and then read by one reviewer that does not inherit the conversation and works by `/review-code`.
- post-implementation-check::REQ-004/AC-02: Where a fix made after that review changes product code, a reviewer reads the fixes once more, and only once. The main agent verifies its later fixes itself.
- post-implementation-check::REQ-004/AC-05: `/implement` sends no other change to a reviewer. The agent that made it reads the diff.

### post-implementation-check::REQ-005 What the reviewer checks

- post-implementation-check::REQ-005/AC-01: The code: what the change takes for granted, whether it fails when it runs, its security, and whether it breaks what worked before, in this order. Where an earlier answer is overturned, the later ones are looked at again.
- post-implementation-check::REQ-005/AC-02: The tests: for each new one, which change to the code would turn it red, a test for which there is none being a finding; and each test that the change deleted or weakened. Beyond what post-implementation-check::REQ-005/AC-03 and post-implementation-check::REQ-005/AC-05 call for, the reviewer asks for no test of another branch, another combination of values or an unlikely boundary.
- post-implementation-check::REQ-005/AC-03: Each acceptance criterion: where it is implemented and what guards it, be it a test, a gate or the evidence its ticket names. A criterion that is not implemented or is implemented in part is a finding, one with neither a guard nor a stated gap is a finding, and so is behaviour the change alters that no criterion asks for.
- post-implementation-check::REQ-005/AC-05: For a costly change, the ways it could do the damage that [risk-tiers::REQ-001/AC-03](risk-tiers.md) names, listed by the reviewer itself. One with neither a test nor a stated gap is a finding.

### post-implementation-check::REQ-006 The reviewer changes nothing

- post-implementation-check::REQ-006/AC-01: The reviewer changes no file in the checkout and makes no commit.
- post-implementation-check::REQ-006/AC-02: Files it needs to reproduce a finding are created outside the checkout. The one exception to post-implementation-check::REQ-006/AC-01 is the temporary changes of mutation testing, where the project declares it enabled. They are all restored before the handback.

### post-implementation-check::REQ-007 What the reviewer hands back

- post-implementation-check::REQ-007/AC-01: Each finding gives the file and line, the failure (which operation or data gives which wrong result, and why no test turned red) and how severe it is. Where the failure can be run, the finding gives the command that reproduces it and the output.
- post-implementation-check::REQ-007/AC-03: Where there is no finding, the handback says so.
- post-implementation-check::REQ-007/AC-05: A matter of style or naming, a suggestion to refactor, and a problem for which no failure can be named are not reported.

### post-implementation-check::REQ-008 What the main agent does with a finding

- post-implementation-check::REQ-008/AC-01: The main agent verifies each finding before it acts on it. It fixes what holds and gives its reason for every other finding.
- post-implementation-check::REQ-008/AC-02: A finding that needs the user's decision is listed for the user. Until the user decides, the current behaviour stays and [delivery-flow::REQ-002/AC-10](delivery-flow.md) holds the merge.

## Constraints

### post-implementation-check::CON-001 What the reviewer is given (direct acceptance)

Applies to: the handoff. The reviewer is given the path of the checkout, the first and last commit, the acceptance criteria and which part of the change is costly. It is given no judgement of the main agent's.

## Implementation Decisions

- `/review-code` holds what a reviewer checks and hands back, in the code and in the tests, whoever runs it: the reviewer of a costly change, or an agent the user asks for a review. What the main agent does stands in `/implement`.

## Out of Scope

- A third reading. Its findings would bring fixes of their own, and the rounds would have no end.
- A second reader for the findings the main agent leaves unfixed. The user reads them in the delivery note instead.
- A smaller model for the reviewer. It runs on the model the tool gives it.
- A package of the diff written to a file for the reviewer. The reviewer reads the range through git itself.
