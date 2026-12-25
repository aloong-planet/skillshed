# Divided test jobs

> Related: `/github-ops` ([SKILL.md](../../github-ops/SKILL.md), [checks-gate.md](../../github-ops/checks-gate.md), [divided-test-job.yml](../../github-ops/assets/divided-test-job.yml)) · `/electron-scaffold` ([electron-testing.md](../../electron-scaffold/electron-testing.md))

## Problem Statement

Some tests have to run one at a time: several browsers or desktop apps open at once compete for the same machine. A project with many of them has one CI job that takes longer than all the others, and every pull request waits for it. Divided by hand between several machines, such a job can leave a part of the tests out, and the CI passes all the same.

## Solution

The agent works out from a finished run how many machines to use, and divides the job by a template that hands each machine its share of the tests. To the rest of the CI the job stays what it was, and the pull request that divides it merges only once its own run has shown that every test still runs.

## Functional Requirements

### divided-test-jobs::REQ-001 How many machines a test job runs on

Applies to the jobs that run tests in a project's checking workflow, once a new gate has gone live and whenever the time the CI takes is to be cut.

- divided-test-jobs::REQ-001/AC-01: The agent chooses the number of machines, one included, for which the minutes of the whole run plus the number of machines is smallest, and the larger number where two sums are equal. At one machine the job stays as it is.
- divided-test-jobs::REQ-001/AC-02: The minutes for each number are worked out from the latest run that was not run again and in which every product job ran and passed. Where its log does not give the durations of the tests, the agent first has the test command print them, and takes a run after that change. For a framework that hands out whole files, the durations of the files are enough.
- divided-test-jobs::REQ-001/AC-03: Where several jobs run tests, their numbers are chosen together, and the sum counts the machines of all of them.
- divided-test-jobs::REQ-001/AC-04: Where the job is to run on two machines or more and the repository's CI minutes are billed, the agent tells the user how many more minutes each run would be billed, every machine rounded up to a whole minute, and changes the job only after the user agrees.
- divided-test-jobs::REQ-001/AC-05: Where the job is to run on two machines or more and it waited more than a minute for a machine in two or more of the latest five runs that ran it, the agent tells the user how long it waited and whether another kind of machine would do, and changes the job only after the user agrees.
- divided-test-jobs::REQ-001/AC-06: How many tests one machine runs at a time does not change.
- divided-test-jobs::REQ-001/AC-07: Where the tests get a job of their own (divided-test-jobs::REQ-003/AC-05), the job they leave counts as one of the machines. At two machines the tests then run undivided in their own job.
- divided-test-jobs::REQ-001/AC-08: The minutes of a run last from the start of its first job to the end of its last, in the order that their `needs` give, without any wait for a machine. A job that runs tests takes the time of its slowest machine, a job that the tests were taken out of (divided-test-jobs::REQ-003/AC-05) the time of the steps it keeps, and every other job the time it took in the run of divided-test-jobs::REQ-001/AC-02.
- divided-test-jobs::REQ-001/AC-09: A machine takes the job's time outside its tests plus the durations of the tests that the test framework's own rule gives to it, these durations added up and divided by the number of tests it runs at a time. Once the tests have a job of their own, the steps that they do not need are no part of the time outside the tests.

### divided-test-jobs::REQ-002 Every test still runs

- divided-test-jobs::REQ-002/AC-01: However entries are added to the list of machines or taken from it, each test runs on one machine and on no other. A test that prepares others or cleans up after them, such as one of a setup project of Playwright, runs on every machine that has any of those others in its share.
- divided-test-jobs::REQ-002/AC-02: Where the matrix has a second key beside the machine, the job fails before it runs any test.
- divided-test-jobs::REQ-002/AC-03: A machine that is run again without the others has the share it had.
- divided-test-jobs::REQ-002/AC-04: A pull request that divides a job, or changes how a divided job's tests are handed out, adds and removes no test. It merges only when the numbers of tests its machines report add up to the number of these tests on the default branch, a test that prepares others or cleans up after them counted once, and the user is told both numbers.

### divided-test-jobs::REQ-003 To the rest of the CI, a divided job is one job

- divided-test-jobs::REQ-003/AC-01: The job's id, the changes that select it, the gate and the required check stay as they were. The gate fails when one of the machines fails.
- divided-test-jobs::REQ-003/AC-02: When one machine fails, the others finish.
- divided-test-jobs::REQ-003/AC-03: Each machine uploads its report under a name that no other machine of the run uses, those of another divided job included.
- divided-test-jobs::REQ-003/AC-04: The command that runs the tests stays the one the workflow had. Where no share is given, it runs every test.
- divided-test-jobs::REQ-003/AC-05: Where a job also does work that its tests do not need, such as type-checking, the tests first get a job of their own, and that job is the one divided.

## Failure modes and boundaries

1. **A test fails, and only the machines that failed are run again.** The run passes only once that test has passed (divided-test-jobs::REQ-002/AC-03).
2. **An entry is taken out of the middle of the list of machines, or added with any other number** (divided-test-jobs::REQ-002/AC-01).
3. **The tests are to run in two environments, such as two operating systems or two versions of Node.** Each environment has a divided job of its own (divided-test-jobs::REQ-002/AC-02).
4. **The job runs on Windows, or a developer runs its command there.** The project turns on pnpm's shell emulator, and divided-test-jobs::REQ-002/AC-01 and divided-test-jobs::REQ-003/AC-04 hold there too.

## Out of Scope

- Evening out the machines by the time their tests take. The test frameworks divide by the number of tests or of files, and dividing by time needs the durations of earlier runs to be kept from one run to the next.
- Merging the machines' reports into one. A failure is read in the report of the machine it happened on.
- Tests whose framework cannot run one share of them. A list of tests kept by hand for each machine leaves out every test that nobody adds to it.
