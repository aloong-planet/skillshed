# Settled choices for feature logic

> Related: [risk-tiers](risk-tiers.md) · `/feature-decisions` ([SKILL.md](../../feature-decisions/SKILL.md)) · `/implement` ([SKILL.md](../../implement/SKILL.md)) · `/grill-with-docs` ([SKILL.md](../../grill-with-docs/SKILL.md))

## Problem Statement

The same few decisions about how a feature behaves came up in project after project. Each time the agent put the decision to the user again, or made it in its own way, so that products came to differ in ways nobody had chosen.

## Solution

The choices the user has settled stand in one skill. An agent reads them before it decides how such logic behaves, follows them, and does not ask the user again.

## Functional Requirements

### feature-decisions::REQ-001 When the choices are read, and what goes before them

- feature-decisions::REQ-001/AC-01: Where a change touches logic of a kind that feature-decisions::REQ-002 to feature-decisions::REQ-006 settle, `/implement` loads `/feature-decisions` before that logic is written.
- feature-decisions::REQ-001/AC-02: For a plan that concerns code, `/grill-with-docs` loads it before it puts the first decision to the user.
- feature-decisions::REQ-001/AC-03: Logic that a settled choice applies to follows that choice, and the agent does not ask the user about it again. Where the user gives another instruction this time, the logic follows that instruction; otherwise, where the project's spec, an ADR, the ticket or `AGENTS.md` states another choice for the same decision, it follows that one. In either case the proposal or the delivery note says where it differs.

### feature-decisions::REQ-002 Who makes a judgement

Applies to logic that recognises an intent, judges relevance, classifies content, reviews a proposal, or judges in a similar way.

- feature-decisions::REQ-002/AC-01: A judgement that can be made only by understanding what the goal, the context or the evidence means is made by a large language model. The model is given every input the conclusion needs; private information in it is handled as feature-decisions::REQ-005 says.
- feature-decisions::REQ-002/AC-02: A judgement whose conclusion a program can establish for certain is made by the program: a fixed command, an exact identifier, a permission, a signature, a duplicate of the same version, a resource limit.
- feature-decisions::REQ-002/AC-03: Keywords, regular expressions, word lists, fixed sentence patterns and score thresholds do not take the place of the model in a judgement of feature-decisions::REQ-002/AC-01, do not keep from it an input it should see, and do not change its conclusion.

### feature-decisions::REQ-003 A dependency fails

Applies to what a system does when a dependency is unavailable, a call times out or an interface returns an error. A fallback is any other way of still giving a result after the failure: another model or data source, old data taken for the current result, success reported although a required check was skipped. Repeating the same operation on its original terms is not a fallback, and neither is the default of feature-decisions::REQ-004.

- feature-decisions::REQ-003/AC-01: Where no requirement of the system asks for a fallback, none is designed or used. The state stays failed, unavailable or undecided, and the proposal or the delivery note says which requirement is missing.
- feature-decisions::REQ-003/AC-02: Where a requirement asks for a fallback, it is designed only for the triggers and the scope that requirement states.
- feature-decisions::REQ-003/AC-03: A wish for availability that names no fallback, what another project does, and a fallback branch that older code already has are not requirements.

### feature-decisions::REQ-004 One stored preference is invalid

Applies to logic that reads stored preferences such as theme, display mode, language or a switch. A preference is invalid when its value is not among the options supported now, because the store is damaged or because the option has been removed. A preference that has no default is outside this requirement.

- feature-decisions::REQ-004/AC-01: Only the invalid preference takes its default. The others keep their stored values.
- feature-decisions::REQ-004/AC-02: No error is thrown, and the page renders.

### feature-decisions::REQ-005 Content holds private information (direct acceptance)

Applies to logic that collects data, writes logs or prepares model input, where content holds private information and the rest of it is still to be used. Only the private information is removed and the rest is kept; content is not left out merely because private information is in it. Outside this requirement: the user asked for the whole item to be deleted or not collected, a law or an agreement forbids processing it, or nothing usable is left without the private information.

### feature-decisions::REQ-006 A contact has several addresses (direct acceptance)

Applies to a feature that sends mail or messages or places calls on the user's behalf, where the contact has two or more addresses or numbers in the channel used and the user has not said this time which one to use. The user is asked which one, and nothing is sent or dialled before the answer; the system does not pick one itself. Looking a contact up without sending anything is outside this requirement.

## Out of Scope

- What each choice leaves open: which model is used, its prompts and its output; how a failure is shown, recorded and retried; the default of each preference, whether the user is told of it and whether the corrected value is written back; what counts as private information and how it is taken out; how the user is asked for the address. The project decides these.
- Choices about an action that another skill carries out. They stand in that skill, where whoever takes the action reads them: those about languages in `/i18n` ([SKILL.md](../../i18n/SKILL.md)), and those that [interface-requirements](interface-requirements.md) and [latest-version-pointers](latest-version-pointers.md) describe in the skills they name.
