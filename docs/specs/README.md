# Specs

Persistent specs of confirmed requirements for these skills; one-off working records live in `docs/.workings/`, not here.

## Index

| Spec | In one line |
|---|---|
| [Post-implementation review: one independent pass](post-implementation-check.md) | What the independent review covers, what it hands back, and what the main agent does with its findings |
| [Closeout path](closeout-path.md) | How a closeout ticket runs, and the check of the statements it writes into the repository |
| [Project documents](project-documents.md) | What a project's specs and ADRs hold, how large a spec may grow and when it is split, how an ADR changes, when a prototype is required, what tests a change needs, and how the closing document check is handed to a sub-agent |
| [Delivery flow](delivery-flow.md) | Which runs happen for a change, what goes to sub-agents once the review is handled, and what is written down |
| [CI watch](ci-watch.md) | How a wait for the CI is tied to the checkout it is meant for, and when its exit code counts as the verdict for a commit |
| [Divided test jobs](divided-test-jobs.md) | When the tests of one CI job are divided between several machines, how many machines there are, and what keeps every test running |
| [Cleanup after a merge](post-merge-cleanup.md) | What the agent deletes and brings up to date after a pull request merges, without asking, and when it leaves a step undone |
| [Settled choices for feature logic](feature-decisions.md) | Which recurring decisions about a feature's behaviour the user has settled, when an agent reads them, and what goes before them |
| [Pointers to the latest version](latest-version-pointers.md) | When a release may change the update feeds and the latest version a website shows |
| [Shared interface requirements](interface-requirements.md) | What an interface change does with fonts, sizes and radii, and with animations when the system asks for less motion |
| [Risk tiers](risk-tiers.md) | Which of three tiers a change takes and who sets it, what the light and the core tier do differently, and when a pull request merges without approval |
| [Writing rules for skills](skill-writing.md) | When a rule is added to a skill, and when one is removed |

## Invariants

- One spec per feature, kept as a current description and rewritten in place; history lives in git.
- A spec names no ticket, branch or working-record path; behaviour not yet built is marked with a `Pending:` note that can be judged against the implementation.
