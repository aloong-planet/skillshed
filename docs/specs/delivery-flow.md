# Delivery flow

> Related: [risk-tiers](risk-tiers.md) · [post-implementation-check](post-implementation-check.md) · [project-documents](project-documents.md) · [closeout-path](closeout-path.md) · [ci-watch](ci-watch.md) · `/implement` ([SKILL.md](../../implement/SKILL.md)) · `/to-tickets` ([SKILL.md](../../to-tickets/SKILL.md), [ticket-templates.md](../../to-tickets/ticket-templates.md)) · `/github-ops` ([SKILL.md](../../github-ops/SKILL.md), [delivery.md](../../github-ops/delivery.md))

## Problem Statement

Once a change works, delivering it can cost more than making it did. The same tests run again on code that has not changed, and once more in the pull request's CI. Records are kept that nobody reads after the merge. And the screenshots, the push and the wait for the CI happen in the main session, at the point where its context is largest and every step costs the most.

## Solution

The agent runs locally what the change affects and leaves the rest to the pull request's CI. Whether a test command the CI does not carry runs locally depends on what the project declares and, where that gives no decision, on what a mistake in the change would cost. Gathering evidence that takes several steps, and making the delivery, go to sub-agents on smaller models. One record is kept, the delivery note, and nothing is written after the merge.

## Functional Requirements

### delivery-flow::REQ-001 The runs follow the change

Applies to the runs that verify a change made through `/implement`.

- delivery-flow::REQ-001/AC-01: Before the delivery, the type check, the lint and the tests the change affects pass locally. Whenever the lint or the end-to-end tests run, they run with the commands the project's capability declaration gives for them, where it gives any.
- delivery-flow::REQ-001/AC-03: The whole test suite, the end-to-end tests and the smoke tests are left to the pull request's CI. For a test command that no CI run of the delivery carries, delivery-flow::REQ-007 decides.
- delivery-flow::REQ-001/AC-09: Where a CI run on the pull request's head fails, the failure is fixed and the change is handed over for delivery again.

### delivery-flow::REQ-002 From the finished change to the merge

- delivery-flow::REQ-002/AC-01: Before the delivery the main agent writes down what the change decided or altered: behaviour in the spec, an architectural decision in an ADR, a new term in the glossary. It corrects each statement it knows the change made untrue, and adds each it knows to be missing.
- delivery-flow::REQ-002/AC-02: Where [project-documents::REQ-005](project-documents.md) has the document check handed over, that happens once the findings of the review are dealt with.
- delivery-flow::REQ-002/AC-03: The delivery of a change made through `/implement` goes to a sub-agent that loads `/github-ops` itself. It is given the path of the checkout, the branch, the commit, the title of the pull request, the address of the pull request the branch already has, whether to wait for the CI and the arguments of that wait, and the path of the delivery note. It pushes the branch, opens the pull request with the delivery note as its description or updates the one the branch already has, waits for the CI, and hands back the pull request's address, the commit at its head and the conclusion of each CI run, with the failing output of a run that did not succeed. It changes no file and makes no commit.
- delivery-flow::REQ-002/AC-04: Where the tool lets the delivery sub-agent's model be chosen, it is the smallest tier of the latest generation, named the way [project-documents::REQ-005/AC-02](project-documents.md) names a tier.
- delivery-flow::REQ-002/AC-05: The delivery is complete only when the head and the CI conclusions handed back are those of the commit that was handed over and every run succeeded.
- delivery-flow::REQ-002/AC-06: The merge waits for the user's approval, except where [risk-tiers::REQ-006](risk-tiers.md) has the agent merge.
- delivery-flow::REQ-002/AC-08: The delivery sub-agent of delivery-flow::REQ-002/AC-03 runs each command that takes the repository or the branch from the current directory inside the checkout it was handed, entering it in the same call as the command.
- delivery-flow::REQ-002/AC-09: Beside what delivery-flow::REQ-002/AC-03 lists, the delivery handback carries the first line of the output of the wait for the CI. The main agent takes the CI conclusions as those of the commit it handed over only where that line passes [ci-watch::REQ-001/AC-02](ci-watch.md) for that commit.
- delivery-flow::REQ-002/AC-10: A pull request whose delivery note leaves something about the change itself for the user to decide is not merged, with the user's approval or under [risk-tiers::REQ-006](risk-tiers.md), until the user has decided it.
- delivery-flow::REQ-002/AC-11: A change made after the delivery is complete is a new delivery.

### delivery-flow::REQ-003 What is written down

- delivery-flow::REQ-003/AC-01: A delivery has one record, its delivery note: what changed and why; whether the change is costly ([risk-tiers::REQ-001/AC-03](risk-tiers.md)); each finding of the review and what came of it; what was changed after the review, and what the main agent verified of the fixes no reviewer read; what ran and its result; what was not verified; what waits for the user's decision; and the evidence of delivery-flow::REQ-006.
- delivery-flow::REQ-003/AC-02: The note is drafted in a file among the change's working records and is the description of the pull request.
- delivery-flow::REQ-003/AC-03: No skill writes or requires another record of the delivery, such as one of the review, of the planned test cases, of a run or of what has been verified.
- delivery-flow::REQ-003/AC-05: The working records that remain hold plans, not status: the alignment record, the feature checklist's parts on sources and on which ticket delivers what, and local ticket files. Implementing, delivering or merging a ticket changes none of them.

### delivery-flow::REQ-005 Tickets hold no status

- delivery-flow::REQ-005/AC-01: A ticket states its acceptance items as a plain list without checkboxes. Each item still names what guarantees it.
- delivery-flow::REQ-005/AC-02: A ticket has no process-acceptance items and names no record paths.
- delivery-flow::REQ-005/AC-03: On a tracker that closes a ticket from a pull request, the pull request's description names the ticket so that the merge closes it. Nobody edits a ticket or comments on it after the merge, on any tracker. A ticket is done when the change that names it is in the default branch.
- delivery-flow::REQ-005/AC-04: A feature delivered as one ticket, or with none, has no table of which ticket delivers what. A feature cut into several keeps it. The feature checklist has no part for current verification.

### delivery-flow::REQ-006 Evidence is gathered before the delivery

Evidence is a screenshot, a command's output or a measurement that the delivery note must attach.

- delivery-flow::REQ-006/AC-01: The main agent first estimates, from what it already knows, what the evidence it still lacks would take: the commands to run, the files to read, the operations on an interface and the screenshots.
- delivery-flow::REQ-006/AC-02: Where these number fewer than three, the main agent gathers the evidence itself.
- delivery-flow::REQ-006/AC-03: Where they number three or more, or cannot be estimated, a sub-agent gathers it.
- delivery-flow::REQ-006/AC-04: Where the tool lets that sub-agent's model be chosen, it is the tier one below the main session's, named the way [project-documents::REQ-005/AC-02](project-documents.md) names a tier.
- delivery-flow::REQ-006/AC-06: The sub-agent is told what each piece must prove and what each screenshot must show.
- delivery-flow::REQ-006/AC-11: The main agent looks at every piece handed back before it attaches it.

### delivery-flow::REQ-007 Which local test commands run

Applies to a full test command that no CI run of the delivery carries. With CI path routing, apply delivery-flow::REQ-007/AC-01 through delivery-flow::REQ-007/AC-07. Without CI path routing, apply delivery-flow::REQ-007/AC-05, delivery-flow::REQ-007/AC-06 and delivery-flow::REQ-007/AC-08 through delivery-flow::REQ-007/AC-10. delivery-flow::REQ-007/AC-11 applies to both.

- delivery-flow::REQ-007/AC-01: Before the delivery, the main agent runs the project's routing once on the change from the fork point to the commit it delivers, the routing being the one at that commit. A command that the routing declares under a scope runs where the routing selects that scope and does not run where it does not.
- delivery-flow::REQ-007/AC-02: The routing is the Node script that the CI workflow's `changes` job runs. It is run from the repository's root with the argument `--local-command <command>` and the interface of a GitHub Actions run for a pull request: the event is named `pull_request`, its file gives the fork point as the base and the commit delivered as the head, and the routing writes a line `<scope>=true` or `<scope>=false` for each scope into the output file. A routing that is not a Node script, or has another interface, is wrapped by the project in a Node script that the `changes` job runs.
- delivery-flow::REQ-007/AC-03: The declaration is part of the routing. Called with `--local-command`, the routing adds a line `local-scope=<scope>` to its output for a command declared under that scope, and no line for any other command. Called without it, as the CI calls it, the routing writes nothing it would not write without a declaration.
- delivery-flow::REQ-007/AC-04: These give no decision: a command the routing declares under no scope, a checkout with uncommitted changes, a fork point that cannot be found or is not a commit, a routing script that is not a tracked file, a routing that exits with a code other than 0, is killed or does not finish within two minutes, an output with a line of another form, a scope or the declaration written twice, or no line for any scope, and a declared scope with no line or with a value other than `true` or `false`.
- delivery-flow::REQ-007/AC-05: The delivery note names each command that did not run, and why.
- delivery-flow::REQ-007/AC-06: The decision holds for the commit delivered. Another commit delivered later, as after a failed CI run, is decided again.
- delivery-flow::REQ-007/AC-07: A command is declared under a scope only where every tracked file it reads selects that scope or every scope, so a command that reads a file of another scope is not declared. The routing's tests fail on a declaration under a scope the routing does not define, and check every tracked file a declared command reads: they list those files as patterns, and fail where a pattern matches no tracked file or a file it matches does not select that scope. They state how the list of files the command reads was made complete.
- delivery-flow::REQ-007/AC-08: A repository can declare local test inputs in a regular tracked file `local-test-inputs.json` at its root. Its JSON value is an array of pairs `[command, inputs]`: a distinct, exact test command string and a nonempty array of distinct literal, repository-relative file paths. To query the declaration, pass `--local-inputs --base <fork point> --command <full test command>` to the selector. The selector uses the command only as a lookup key. The query works before the command's runtime dependencies are installed. The declaration affects neither CI jobs, repository checks nor release verification.
- delivery-flow::REQ-007/AC-09: Compare the fork point to the delivery commit, counting deletions and both names of moves. Subject to delivery-flow::REQ-007/AC-10, run each declared command with a changed input and skip the other declared commands. An input can belong to several commands. A command may be declared only when evidence covers the repository inputs that can affect it, including imports, files copied or read, dependency configuration and subprocess inputs. For a command that consumes tracked path names, the audit distinguishes changes to names from changes to file contents.
- delivery-flow::REQ-007/AC-10: An unowned changed path keeps all declared commands unless the path is `docs`, is under the root `docs/` directory, or has the extension `.md` (case-insensitive). These paths remain inert in a change that also modifies executable files. A change to the declaration or its selection machinery keeps all declared commands. An undeclared command, an absent or invalid declaration, a dirty checkout and an unavailable comparison give no decision. No fallback to a less conservative selector is made.
- delivery-flow::REQ-007/AC-11: Where the reason for no decision lies in the call or the checkout, such as a mistyped argument or uncommitted changes, the agent removes it and asks again. Where there is still no decision, or the project has neither a routing nor a declaration, the command runs once before the delivery of a costly change ([risk-tiers::REQ-001/AC-03](risk-tiers.md)) and does not run for another.

## Constraints

### delivery-flow::CON-001 Tool-independent wording (direct acceptance)

Applies to: the clauses on sub-agents and their models. They name what is handed over, what is handed back and a tier of model, not one tool's mechanism or one model's name. A tool that cannot choose a sub-agent's model runs it on what the tool gives.

## Failure modes and boundaries

1. **The repository has no CI workflow triggered by pull requests.** The delivery skips the CI wait in delivery-flow::REQ-002/AC-03, and every test command falls under delivery-flow::REQ-007.
2. **Local ticket files, or a tracker that cannot close a ticket from a pull request.** Nothing is edited; the ticket is done when its change is in the default branch (delivery-flow::REQ-005/AC-03).
3. **A later change routes a file that a declared command reads to another scope, or to none**, as when the CI's routing is tuned for a file no CI job reads (delivery-flow::REQ-007/AC-07).
4. **The delivery sub-agent's wait for the CI watched another commit** (delivery-flow::REQ-002/AC-09).
5. **One suite imports a shared fixture and another copies a sibling module before testing it** (delivery-flow::REQ-007/AC-09).
6. **A move crosses module boundaries, or a new file could affect a command but has no recorded owner** (delivery-flow::REQ-007/AC-09, delivery-flow::REQ-007/AC-10).
7. **The change alters the mechanism that would exempt its own tests** (delivery-flow::REQ-007/AC-10).

## Implementation Decisions

- A script in `/implement`'s directory makes the decision of delivery-flow::REQ-007: exit 0 where the command does not run, 1 where it runs, 2 where there is no decision. In the github-ops routing asset, the declaration is the optional `local` key of `routing.json`, an object from a command to a scope name; a command is declared only where it equals a key.
- The delivery sub-agent waits for the CI itself, with the script `/github-ops` already has for that.
- The owner's global instructions outline the flow, list the working records and ask for the line that has a pull request close its ticket (delivery-flow::REQ-005/AC-03). That file is outside this repository, and what it says of these follows this spec.

## Out of Scope

- The record `/to-spec` keeps of its check of sources against the spec.
- A check that the merge commit's tree equals the pull request's head.
- Removing or migrating the records projects already have.
- Leaving out, by the routing, a check that is not a test command. Such a check is cheap.
