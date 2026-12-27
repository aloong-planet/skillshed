# Specs

Persistent specs of confirmed requirements for these skills; one-off working records live in `docs/.workings/`, not here.

## Index

| Spec | In one line |
|---|---|
| [Independent review of a costly change](post-implementation-check.md) | Which changes an independent reviewer reads, what it checks and hands back, and what the main agent does with its findings |
| [Closeout of a feature cut into tickets](closeout-path.md) | When the closeout ticket starts, what it checks over the whole feature, and how what it changes is delivered |
| [Planning: from a request to tickets](planning.md) | How what the user agreed to is carried into the spec and the tickets without loss, and how work is cut |
| [Project documents](project-documents.md) | What a project's specs and ADRs hold, how large a spec may grow and when it is split, how an ADR changes, when a prototype is required, what tests a change needs, and who checks the documents at the end of a change |
| [Delivery flow](delivery-flow.md) | Which runs happen for a change, which local test commands are left out, what goes to sub-agents, and what is written down |
| [CI watch](ci-watch.md) | How a wait for the CI is tied to the checkout it is meant for, and when its exit code counts as the verdict for a commit |
| [Divided test jobs](divided-test-jobs.md) | When the tests of one CI job are divided between several machines, how many machines there are, and what keeps every test running |
| [Cleanup after a merge](post-merge-cleanup.md) | What the agent deletes and brings up to date after a pull request merges, without asking, and when it leaves a step undone |
| [Settled choices for feature logic](feature-decisions.md) | Which recurring decisions about a feature's behaviour the user has settled, when an agent reads them, and what goes before them |
| [Pointers to the latest version](latest-version-pointers.md) | When a release may change the update feeds and the latest version a website shows |
| [Shared interface requirements](interface-requirements.md) | What an interface change does with fonts, sizes and radii, and with animations when the system asks for less motion |
| [Small, ordinary and costly changes](risk-tiers.md) | How the cost of a mistake sets what a change goes through, who judges it, and when a pull request merges without approval |
| [Writing rules for skills](skill-writing.md) | When a rule is added to a skill, and when one is removed |

## Invariants

- One spec per feature, kept as a current description and rewritten in place; history lives in git.
- A spec names no ticket, branch or working-record path; behaviour not yet built is marked with a `Pending:` note that can be judged against the implementation.
