# Small, ordinary and costly changes

> Related: [delivery-flow](delivery-flow.md) · [post-implementation-check](post-implementation-check.md) · [project-documents](project-documents.md) · [closeout-path](closeout-path.md) · [feature-decisions](feature-decisions.md) · `/implement` ([SKILL.md](../../implement/SKILL.md)) · `/planning` ([SKILL.md](../../planning/SKILL.md), [tickets.md](../../planning/tickets.md)) · `/feature-decisions` ([SKILL.md](../../feature-decisions/SKILL.md)) · `/github-ops` ([SKILL.md](../../github-ops/SKILL.md)) · `/repo-scaffold` ([capabilities-registry.md](../../repo-scaffold/capabilities-registry.md))

## Problem Statement

Steps that guard against a costly mistake take time and money on every change that goes through them, and most changes hold no such mistake. When one line of wording is planned, tested, reviewed and checked like a change to how data is written to disk, the steps cost more than the change, and the tests they add have to be kept up afterwards. When a change to how data is written to disk gets no more than the wording does, the mistake reaches the user. And a finished pull request that waits for its owner's approval waits for nothing when nothing in it is left for the owner to decide.

## Solution

What a change goes through is set by what a mistake in it would cost. A small change is made directly. An ordinary change is tested to its acceptance criteria and read by the agent that made it. A costly change gets more: a test for each costly failure, an independent review and, where the user would see a difference, a check of the documents. The agent judges which of them a change is, and the user's word goes before the agent's. A delivered pull request can merge without waiting for its owner once its checks pass.

## Functional Requirements

### risk-tiers::REQ-001 What a mistake would cost sets what a change goes through

Applies to every change an agent makes for the user, a change made during a closeout included.

- risk-tiers::REQ-001/AC-01: A change is small, ordinary or costly by what a mistake in it would cost. The number of lines it changes does not decide it, and neither does how the change arrived: from a request, a ticket or a spec, with or without requirements aligned beforehand.
- risk-tiers::REQ-001/AC-02: A change is small where a mistake in it would be seen at a glance and reverting the change would undo it: a change to one component the interface already has, to the way one thing is displayed, to one message or to a sentence of a document.
- risk-tiers::REQ-001/AC-03: A change is costly where a mistake in it could lose or damage the user's data, give a wrong figure that a payment or a decision rests on and nobody would notice, open a security hole, or make the program do what cannot be taken back: send something to someone who should not get it, do something the user did not ask for, or make a wrong payment with the user's money. The agent can name the data, the figure, what would be let through, or what would be sent or done; where it cannot, the change is not costly. Neither is one whose worst mistake is a wrong statistic that is only looked at, or a notice sent once too often or not at all. Where only a part of a change is costly, what is asked of a costly change is asked of that part.
- risk-tiers::REQ-001/AC-04: Every other change is ordinary.

### risk-tiers::REQ-002 Who judges the cost

- risk-tiers::REQ-002/AC-01: Before it starts a change that is not small, the agent says whether the change is ordinary or costly, and why.
- risk-tiers::REQ-002/AC-02: When tickets are cut, the agent cutting them judges each ticket except the closeout ticket, shows the judgement and its reason with the breakdown the user approves, and writes both into the ticket.
- risk-tiers::REQ-002/AC-03: What the user has declared decides, over the agent's judgement and over what a ticket says.
- risk-tiers::REQ-002/AC-04: A ticket that says costly is implemented as a costly change, and so is a ticket of the earlier form that gives its risk tier as core. For any other ticket the agent that implements it judges.
- risk-tiers::REQ-002/AC-08: A change that turns out to be costly while it is being made is treated as a costly change from then on. The agent tells the user at once, and what a costly change gets and this one still lacks is made up before the delivery.
- risk-tiers::REQ-002/AC-09: Where the agent would judge a change more costly than the user has declared it, the declaration holds and the agent says how it would judge.

### risk-tiers::REQ-003 Alignment is decided apart from the cost

- risk-tiers::REQ-003/AC-01: Whether anything is aligned with the user before a change is made depends on whether there is a requirement to settle or a trade-off for the user to choose. It does not depend on what a mistake would cost.
- risk-tiers::REQ-003/AC-02: Requirements aligned with the user are written up through `/planning`, and what a change decides without such requirements reaches the documents as [delivery-flow::REQ-002/AC-01](delivery-flow.md) says. What a small change decides, aligned with the user or not, reaches them as risk-tiers::REQ-004/AC-04 says instead.
- risk-tiers::REQ-003/AC-03: When a requirement to settle or a trade-off for the user turns up while a change is being made, the agent asks before it goes on with what depends on the answer. A finding of the review that needs the user's decision is handled as [post-implementation-check::REQ-008/AC-02](post-implementation-check.md) says instead.
- risk-tiers::REQ-003/AC-04: Whether a change is cut into tickets depends on whether its work spans more than one session, not on what a mistake would cost.
- risk-tiers::REQ-003/AC-05: A choice that `/feature-decisions` has settled is not put to the user again. The change follows [feature-decisions::REQ-001/AC-03](feature-decisions.md).

### risk-tiers::REQ-004 A small change is made directly

- risk-tiers::REQ-004/AC-02: A small change that alters only looks or wording gets no test. One that alters logic gets one.
- risk-tiers::REQ-004/AC-03: The agent that made the change looks at the result and at the diff before it delivers. The change gets no independent review of the kind [post-implementation-check::REQ-004/AC-01](post-implementation-check.md) asks for.
- risk-tiers::REQ-004/AC-04: In the documents, only two things are done: the statements the change made untrue are corrected, and where the feature has a spec that lacks what the change decided, the sentence is added to it.
- risk-tiers::REQ-004/AC-05: Before the delivery, which is made through a pull request, the tests that concern the change pass, and so do the type check and the lint where the project has set them up.
- risk-tiers::REQ-004/AC-06: A small change does not go through `/implement`.

### risk-tiers::REQ-005 What a costly change gets on top

- risk-tiers::REQ-005/AC-01: The agent lists the ways the change could do the damage it was judged costly for. Each of them has a test or a stated gap.
- risk-tiers::REQ-005/AC-05: Whatever else is asked of a costly change is stated where it applies: the independent review in [post-implementation-check::REQ-004](post-implementation-check.md), the check of the documents in [project-documents::REQ-005](project-documents.md), and a local test command that gets no decision in [delivery-flow::REQ-007/AC-11](delivery-flow.md). In everything else it is treated as an ordinary change.

### risk-tiers::REQ-006 Merging without approval

- risk-tiers::REQ-006/AC-01: A delivered pull request is merged without waiting for its owner, whatever it changes and whatever a mistake in it would cost, unless the project declares the capability off in its capability declaration. A project that does not declare the capability has it on, except a project whose declaration still names the capability it replaced and not this one: for that project the capability is unconfirmed, the user is asked once, and the answer is written into the declaration in place of the old name.
- risk-tiers::REQ-006/AC-02: The agent merges a pull request without asking when all of these hold: the project has the capability on; the pull request's head is the commit that was handed over for delivery; every CI run on that head succeeded, or, in a repository with no CI that pull requests trigger, every check that was to run locally for this delivery passed; nothing about the change itself is left for the user to decide, a problem found elsewhere and reported not counting; the pull request has no conflict; the user has not asked to see this change before it merges; and the pull request rewrites no existing ADR.
- risk-tiers::REQ-006/AC-03: Where any of them does not hold or has not been verified, the merge waits for the user's approval.
- risk-tiers::REQ-006/AC-04: After such a merge the agent tells the user that the pull request was merged without approval.
- risk-tiers::REQ-006/AC-05: The merge is made the way an approved merge is made.
- risk-tiers::REQ-006/AC-07: When the capability is asked about, the user is told what it reaches: every delivered pull request, those that change code and costly ones among them, once the conditions of risk-tiers::REQ-006/AC-02 hold. A user who turns it on is then asked which files or directories they want to see before a merge, and the answer is written as a standing request in the project's `AGENTS.md`, naming each file or directory.
- risk-tiers::REQ-006/AC-08: The user asks to see a change before it merges either for one change, in the conversation, or as a standing request that names files or directories, in the user's global instructions or in the project's `AGENTS.md`. A standing request holds for a pull request that changes any of them, whatever else the pull request changes.
- risk-tiers::REQ-006/AC-09: Whether the capability is on, and which standing requests the project's `AGENTS.md` holds, are read from the default branch, not from the pull request. A pull request that turns the capability on, or removes a standing request, does not merge itself by it.

## Failure modes and boundaries

1. **A check fails on a pull request delivered under risk-tiers::REQ-006.** After the fix the conditions of risk-tiers::REQ-006/AC-02 are judged again on the new head.

## Implementation Decisions

- The question of cost is asked at the head of `/implement`, and `/planning` has the agent that cuts tickets apply it from there. What a small change is and how it is made stand in the owner's global instructions, outside this repository.
- One capability ID in the registry of `/repo-scaffold` carries the merge of risk-tiers::REQ-006. Its section holds only `enabled`. The conditions of the merge and what the user is asked stand beside its definition.
- `/github-ops`'s rule that a merge needs the user's explicit authorization has the one exception of risk-tiers::REQ-006. The delivery sub-agent never merges.
- A declaration of the user's that is to outlast a conversation is written where the agent's instructions are: a project's `AGENTS.md` for that project, the owner's global instructions for every project.

## Out of Scope

- A list of core paths that a script compares with a change's diff, and any judgement of the cost that rests on file paths. A list by file counts an unrelated edit to a listed file, misses a change made to a listed file's behaviour from another file, and grows with the project.
- A second reader of the agent's judgement of the cost. The user sees it in the reply and in the ticket breakdown, and may declare another.
