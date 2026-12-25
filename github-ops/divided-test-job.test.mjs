// The template assets/divided-test-job.yml (divided-test-jobs::REQ-002, divided-test-jobs::REQ-003), run as GitHub runs a
// job: its `run` steps in order, each in a shell that has what the steps before it wrote to GITHUB_ENV, up to the first
// that fails. Stand-ins take the place of pnpm, which runs the package.json scripts the template gives in its comment (3),
// and of Playwright, which records its arguments; Node's own runner runs test files that record their names. Run:
//   node --test github-ops/divided-test-job.test.mjs
// Gap: the values of the template's expressions are written here by hand, as GitHub's documents give them. That GitHub
// evaluates them so, what it does with the rest of the template (divided-test-jobs::REQ-002/AC-03 and
// divided-test-jobs::REQ-003/AC-01 to divided-test-jobs::REQ-003/AC-03), and what becomes of the steps and the scripts on
// a Windows machine shows only in a workflow run on GitHub.
// Gap: what divided-test-jobs::REQ-002/AC-01 says of tests that prepare others or clean up after them is Playwright's own
// doing, which the stand-in does not have. In a project whose config has setup and teardown projects,
// `playwright test --list --shard=<k>/<n>` shows it.
// Gap: what the spec asks of the agent rather than of the template (divided-test-jobs::REQ-001,
// divided-test-jobs::REQ-002/AC-04, divided-test-jobs::REQ-003/AC-01 and divided-test-jobs::REQ-003/AC-05) is carried
// only by the instructions in checks-gate.md, which no test drives.
import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, dirname, join } from 'node:path'

const TEMPLATE = readFileSync(new URL('assets/divided-test-job.yml', import.meta.url), 'utf8')

/** The text of every `run` step in order, one line or a `|` block */
const STEPS = [...TEMPLATE.matchAll(/^( +)(?:- )?run: (?:\|\n((?:\1 +\S.*\n)+)|(.+)\n)/gm)].map(([, , block, line]) => block ?? line)
/** The scripts that comment (3) gives for package.json, by name */
const SCRIPTS = JSON.parse(`{${[...TEMPLATE.matchAll(/^ +# +("\w+": ".+")$/gm)].map(([, script]) => script)}}`)

const dir = mkdtempSync(join(tmpdir(), 'divided-test-job-'))
after(() => rmSync(dir, { recursive: true, force: true }))
const [ran, exported] = [join(dir, 'ran'), join(dir, 'exported')]
writeFileSync(join(dir, 'playwright'), `#!/bin/sh\necho "$@" >> '${ran}'\n`, { mode: 0o755 })
const scripts = Object.entries(SCRIPTS).map(([name, script]) => `${name}) ${script} ;;\n`).join('')
writeFileSync(join(dir, 'pnpm'), `#!/bin/sh\ncase "$*" in\n${scripts}*) exit 64 ;;\nesac\n`, { mode: 0o755 })
mkdirSync(join(dir, 'tests'))
for (const name of ['a', 'b', 'c', 'd']) {
  writeFileSync(join(dir, 'tests', `${name}.test.mjs`), `import { test } from 'node:test'
import { appendFileSync } from 'node:fs'
test('records its name', () => appendFileSync(${JSON.stringify(ran)}, '${name}\\n'))
`)
}

/** The lines of a file; an empty file has none */
const lines = (file) => readFileSync(file, 'utf8').split('\n').slice(0, -1)

/** Runs `steps` as one job and returns whether it failed, what it printed, and what ran: the arguments of each Playwright
 *  run, the name of each test file of Node's runner */
function run(steps) {
  for (const file of [ran, exported]) writeFileSync(file, '')
  const PATH = [dir, dirname(process.execPath), process.env.PATH].join(delimiter)
  // With NODE_TEST_CONTEXT, which this file has under `node --test`, Node's runner would run nothing
  const { TEST_SHARD, NODE_TEST_CONTEXT, ...env } = { ...process.env, PATH, GITHUB_ENV: exported }
  let printed = ''
  let failed = false
  for (const step of steps) {
    const variables = Object.fromEntries(lines(exported).map((l) => l.split(/=(.*)/, 2)))
    const r = spawnSync('bash', ['-e', '-c', step], { cwd: dir, encoding: 'utf8', env: { ...env, ...variables } })
    printed += r.stdout + r.stderr
    failed = r.status !== 0
    if (failed) break
  }
  return { failed, printed, ran: lines(ran) }
}

/** The job on machine `index`, counted from 0, of `total`; `command` runs its tests */
function machine(index, total, { secondKey = false, command = 'pnpm e2e' } = {}) {
  const values = {
    "contains(join(matrix.*), ',')": secondKey,
    'strategy.job-index': index,
    'strategy.job-total': total,
  }
  return run(STEPS.map((step) => (step === 'pnpm e2e' ? command : step).replace(/\$\{\{ (.+?) \}\}/g, (_, expression) => {
    assert.ok(expression in values, `no value for ${expression}`)
    return values[expression]
  })))
}

for (const [total, shares] of [
  [1, ['test --shard=1/1']],
  [3, ['test --shard=1/3', 'test --shard=2/3', 'test --shard=3/3']],
]) {
  test(`each of ${total} machine(s) runs its own share, and together they run all of them`, () => {
    const jobs = Array.from({ length: total }, (_, index) => machine(index, total))
    assert.deepEqual(jobs.map((j) => j.failed), Array(total).fill(false), jobs.map((j) => j.printed).join(''))
    assert.deepEqual(jobs.flatMap((j) => j.ran), shares)
  })
}

test('each test file of Node\'s runner runs on one of three machines and on no other', () => {
  const jobs = [0, 1, 2].map((index) => machine(index, 3, { command: 'pnpm test' }))
  assert.deepEqual(jobs.map((j) => j.failed), [false, false, false], jobs.map((j) => j.printed).join(''))
  assert.deepEqual(jobs.flatMap((j) => j.ran).sort(), ['a', 'b', 'c', 'd'])
})

test('a second matrix key ends the job before any test runs, and the log says why', () => {
  const job = machine(1, 6, { secondKey: true })
  assert.equal(job.failed, true)
  assert.deepEqual(job.ran, [])
  assert.match(job.printed, /^::error::A second matrix key would leave tests out$/m)
})

for (const [command, all] of [
  ['pnpm e2e', ['test']],
  ['pnpm test', ['a', 'b', 'c', 'd']],
]) {
  test(`without a share \`${command}\` runs every test`, () => {
    assert.deepEqual(run([command]).ran.sort(), all)
  })
}
