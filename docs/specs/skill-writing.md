# Writing rules for skills

> Related: `/skill-policy` ([SKILL.md](../../skill-policy/SKILL.md))

## Problem Statement

Rules for agents accumulate. Each incident invites another, and a rule nobody needs any more costs every later reader and hides the rules that matter.

## Solution

Whoever adds a rule first shows what goes wrong without it, looks at the rules that already cover the same matter, and removes those no longer needed.

## Functional Requirements

### skill-writing::REQ-001 Whether a rule is added

Applies whenever a rule is about to be added to a skill, a file it refers to or the explanatory text of an asset, and to an `AGENTS.md` reviewed against `/skill-policy`.

- skill-writing::REQ-001/AC-01: Before a rule is added, the writer states the specific case in which a reader without it does the wrong thing, and why the code, the configuration, the project's documents and the rules already loaded do not prevent that. The case has happened, and the writer can point to the occasion. An imagined case counts only where the damage could not be undone, such as lost data, a leak or something published. Where the writer cannot state a case, the rule is not added.
- skill-writing::REQ-001/AC-02: As an exception to skill-writing::REQ-001/AC-01, a rule the user asked for by name is written. Where the writer cannot state a case for it, the writer tells the user, unless skill-writing::REQ-001/AC-05 covers the rule.
- skill-writing::REQ-001/AC-03: Where changing an existing rule on the same matter prevents the case, that rule is changed and none is added.
- skill-writing::REQ-001/AC-04: Where an existing rule already states what is needed and was not followed, it is not stated again, even where the user asked for it by name, as an exception to skill-writing::REQ-001/AC-02. The writer tells the user why it was not followed.
- skill-writing::REQ-001/AC-05: As an exception to skill-writing::REQ-001/AC-01, a rule is written without a case where it records something a reader has no other way to learn, such as the tool the user chose or the quota of an outside service.
- skill-writing::REQ-001/AC-06: Where the self-check finds two rules of one skill in conflict, one of them is changed, or the condition under which both hold is written into one of them. No rule is added to reconcile them.

### skill-writing::REQ-002 Rules no longer needed

- skill-writing::REQ-002/AC-01: When a rule is added or changed, each other rule on the same matter is asked what goes wrong without it. One for which there is no answer is deleted. The self-check asks the same of every rule under review.
- skill-writing::REQ-002/AC-02: A rule that the commit history, the working records or the conversation shows the user settled is not deleted under skill-writing::REQ-002/AC-01. It is listed for the user to decide, and once listed it does not keep the self-check from ending.
- skill-writing::REQ-002/AC-03: The delivery note, or the report to the user where there is none, gives the case for each rule added, or says which of skill-writing::REQ-001/AC-02 and skill-writing::REQ-001/AC-05 lets it stand without one, the rules deleted, and the number of characters before and after.
