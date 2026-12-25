# Writing rules for skills

> Related: `/skill-policy` ([SKILL.md](../../skill-policy/SKILL.md))

## Problem Statement

Rules for agents accumulate. Each incident adds one, and a rule nobody needs any more costs every later reader and hides the rules that matter.

## Solution

Whoever adds a rule first shows what goes wrong without it, looks at the rules that already cover the same matter, and removes those no longer needed.

## Functional Requirements

### skill-writing::REQ-001 Whether a rule is added

Applies whenever a rule is about to be added to a skill, a file it refers to or the explanatory text of an asset, and to an `AGENTS.md` reviewed against `/skill-policy`.

- skill-writing::REQ-001/AC-01: Before a rule is added, the writer states the specific case in which a reader without it does the wrong thing, and why the code, the configuration, the project's documents and the rules already loaded do not prevent that. The case has happened, and the writer can say when. An imagined case counts only where the damage could not be undone, such as lost data, a leak or something published. Where the writer cannot state a case, the rule is not added.
- skill-writing::REQ-001/AC-02: A rule the user asked for by name is added. Where the writer cannot state a case for it, the writer tells the user, unless the rule records a choice of the user's that a reader has no other way to learn, such as which tool to use.
- skill-writing::REQ-001/AC-03: Where changing an existing rule on the same matter prevents the case, that rule is changed and none is added.
- skill-writing::REQ-001/AC-04: Where an existing rule already states what is needed and was not followed, it is not stated again. The writer tells the user why it was not followed.

### skill-writing::REQ-002 Rules no longer needed

- skill-writing::REQ-002/AC-01: When a rule is added or changed, each other rule on the same matter is asked what goes wrong without it. One for which there is no answer is deleted. The self-check asks the same of every rule under review.
- skill-writing::REQ-002/AC-02: A rule that the commit history, the working records or the conversation shows the user settled is not deleted under skill-writing::REQ-002/AC-01. It is listed for the user to decide.
- skill-writing::REQ-002/AC-03: The delivery note, or the report to the user where there is none, gives the case for each rule added, or says that the user asked for it or chose it, the rules deleted, and the number of characters before and after.
