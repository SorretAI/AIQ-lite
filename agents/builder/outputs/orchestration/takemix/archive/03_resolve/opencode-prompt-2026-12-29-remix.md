# MyTake · Prompts for OpenCode

## For Luisfe

- **Where.** Open OpenCode at the root of your AIQ-Lite clone. Paste the step prompt. It is the same text every time.
- **Permissions.** Use it interactively. Approve commands one at a time. Never use `--auto`. OpenCode V1 and V2 use different permission formats, so use the format of the version you run.
- **Optional permission example, OpenCode V1 only, check first.** Put it in your own OpenCode config, not in this repository. It asks before every command and denies the ones only you run. Check OpenCode's current documentation that the patterns still work this way.

```json
{
  "$schema": "https://opencode.ai/config.json",
  "permission": {
    "bash": {
      "*": "ask",
      "*wrangler login*": "deny",
      "*wrangler*deploy*": "deny",
      "*wrangler*secret*": "deny",
      "*wrangler*delete*": "deny",
      "*wrangler*rollback*": "deny",
      "*--remote*": "deny"
    }
  }
}
```

- **Before step 02.** The status page needs your `approve` for `02_contract`, `03_resolve` and step 01.
- **What you get.** One branch with one step, a receipt and an updated [status page](../../STATUS.md). OpenCode opens no pull request and merges nothing.
- **Your part.** Ask Claude to open the pull request. Claude [reviews the step](../../04_execute/steps/reference.md#approval-of-a-step). Check the branch, then merge it if it is good.
- **Check a branch.** `git fetch origin`, `git switch opencode/mytake-step-NN`, then in the app folder `npm ci`, `npm run migrate`, `npm run dev`. Follow the step's "Check by hand". Data you already have in `.wrangler` stays.
- **Zed.** Open the app folder `agents/builder/outputs/orchestration/takemix/04_execute/mytake` to read the code.
- **Stop.** Say "stop" or close OpenCode. `master` is not changed.
- **Computer.** Linux or macOS with Node 24 or 26 LTS.

## Step prompt

----- PASTE FROM HERE -----

You are the only writer for MyTake, a tool inside this AIQ-Lite repository. Build exactly one step. This prompt repeats a few rules of the contract and build reference so that it works alone. If they differ, the contract wins: follow it and tell me. This repository is public.

Paths:
- `D` = `agents/builder/outputs/orchestration/takemix`
- `APP` = `D/04_execute/mytake`

Gate. Run these from the repository root. Stop at the first failure and tell me what you saw.

1. `git --no-optional-locks status --short` (the whole repository) must print nothing. If it prints anything, STOP. Do not stash, reset or delete.
2. If a `.jj` folder exists, run `jj --ignore-working-copy status` and report it. Run no other `jj` command.
3. `git fetch origin master`
4. `git show origin/master:D/STATUS.md`. Under "Decisions" there must be an `approve` line whose "Stage or step" starts with `02_contract`, one that starts with `03_resolve` and one that starts with `04_execute, step 01`, each with no later `revise` or `hold` line for the same thing. If any of the three is missing, STOP. A merge is not an approve line. Your step NN is the first row of the table "Steps" that is not `built` and not `skipped`. If `D/04_execute/steps/NN-*.md` does not exist, STOP and say the sheet is not written yet. If NN is 08 or higher, it is milestone 2: there must be an `approve` line for "Milestone 2: its code may be public", with no later `revise` or `hold` line for it, else STOP. If every row is done, STOP. Never build milestone 3 here.
5. `git branch --list opencode/mytake-step-NN` and `git ls-remote --heads origin opencode/mytake-step-NN` must both print nothing, else STOP and say the branch already exists.
6. `git switch -c opencode/mytake-step-NN origin/master`

Load. Read `APP/AGENTS.md`, `D/02_contract/mytake-contract.md`, `D/04_execute/steps/reference.md` and only the sheet `D/04_execute/steps/NN-*.md` for your step. Read the files under "Reads" and "Code goes here", and files they import. Read no other sheet. Do not read secrets, `.env` files or `.dev.vars`.

Before you write. Repeat back in five lines: the goal, the files you may change, what you must not do, what Luisfe must do, and when you stop. Then continue.

Work. `cd` into `APP`. Every `npm`, `node` and short path in the sheet is relative to `APP`. Run `npm ci` first if `node_modules/` is missing. Do the numbered steps in order. A line marked LUISFE is for the person: print the exact command or clicks, then wait for the answer. Never run it yourself. Never run `wrangler login`, `deploy`, `secret`, `delete`, `rollback` or anything with `--remote`. If you need the server, start and stop it only with these commands in `APP`: `mkdir -p out`, then `WRANGLER_SEND_METRICS=false CLOUDFLARE_CF_FETCH_ENABLED=false WRANGLER_HIDE_BANNER=true node_modules/.bin/wrangler dev --port 8787 --ip 127.0.0.1 > out/dev.log 2>&1 & echo $! > out/dev.pid`, then `kill "$(cat out/dev.pid)"` and `rm out/dev.pid`. If you need the fixtures server in the background, start it with `node`, not with `npm`: `mkdir -p out`, then `node scripts/fixtures-server.mjs > out/fixtures.log 2>&1 & echo $! > out/fixtures.pid`, then `kill "$(cat out/fixtures.pid)"` and `rm out/fixtures.pid`. Write the tests of each part before its code. You may commit after any part whose tests pass, with the message `MyTake step NN: part K`.

Check. In `APP` run `npm test` and `npm run check`. Then run `git status --short --ignored -- .`. Show the real output of all three. A line starting `!!` is an ignored file. Expected there: `node_modules/`, `.wrangler/`, `out/`, `worker-configuration.d.ts`, `.dev.vars`, and computer or editor files. If a file the step needs is under `!!`, run `git check-ignore -v <path>` and STOP. Do not use `git add -f` and do not change a `.gitignore`. After three honest failed tries at the same problem, STOP and report. Never edit a test to make it pass. Never call a check passed if you did not run it.

Finish.

1. Write `D/04_execute/receipts/step-NN.md` with the receipt format in `D/04_execute/steps/reference.md` plus the extra lines under "Writes" in the sheet. Replace local folder paths with `<app folder>`. Write no host, device or account names.
2. Update `D/STATUS.md`: your step's row (status `built`, branch, today's date, the model name OpenCode shows, a short note) and the Now table (stage, step, whose turn: Luisfe, next action). Never add or change a line under Decisions, and do not touch the "Stages" table.
3. From the repository root run `git status --short --untracked-files=all` for the whole repository. It must list only files of your step: those under "Code goes here", `package-lock.json` when the step installs, `D/STATUS.md` and your receipt. If it lists anything else, STOP and report it. Every new file must appear. Then `git add -A -- D`.
4. Commit with the message under "Commit message".
5. `git push -u origin opencode/mytake-step-NN`
6. STOP. Do not open a pull request, merge, deploy or start another step.

Claude writes the independent review in the pull request description. The reviewer is never the writer. Write no review file.

----- PASTE TO HERE -----

## Bug prompt

----- PASTE FROM HERE -----

Fix one bug of MyTake: BUG ID ______. You are the only writer. This repository is public. `D` = `agents/builder/outputs/orchestration/takemix`, `APP` = `D/04_execute/mytake`.

1. `git --no-optional-locks status --short` must print nothing, else STOP.
2. `git fetch origin master`
3. `git show origin/master:D/07_debug/bugs.md` must show this id with status `open`, else STOP.
4. `git branch --list opencode/mytake-fix-<id>` and `git ls-remote --heads origin opencode/mytake-fix-<id>` must print nothing, else STOP.
5. `git switch -c opencode/mytake-fix-<id> origin/master`
6. Read `APP/AGENTS.md`, `D/02_contract/mytake-contract.md`, `D/04_execute/steps/reference.md`, the bug row and only the files the bug touches.
7. In `APP`, write one test that fails because of the bug. Run it and show the failure.
8. Fix the code with the smallest change. Do not change old tests. If you changed a file under `public/`, raise `CACHE_VERSION` in `public/sw.js` if that file exists.
9. In `APP` run `npm test`, `npm run check` and `git status --short --ignored -- .` and show the output. If a file the fix needs is listed with `!!`, STOP.
10. Set the row's status to `fixed`. From the repository root `git add -A -- D`, commit as `MyTake fix <id>: <short words>`, then `git push -u origin opencode/mytake-fix-<id>`. STOP. Claude reviews the fix in the pull request description.

----- PASTE TO HERE -----

## After an interrupted run

Nothing is lost by stopping. Look first: `git branch --show-current`, `git status --short` and `git log --oneline origin/master..HEAD`. If nothing was changed or committed, run `git switch master` and `git branch -d opencode/mytake-step-NN`, fix the reason, and paste the step prompt again. Otherwise stay on the branch and paste this.

----- PASTE FROM HERE -----

Resume an interrupted MyTake step. Do not create a branch. `git branch --show-current` must be `opencode/mytake-step-NN`, else STOP. Run `git status --short` and `git log --oneline origin/master..HEAD` and tell me what is done. A changed file that the step may not change means STOP. Then read `agents/builder/outputs/orchestration/takemix/04_execute/mytake/AGENTS.md`, the contract, `agents/builder/outputs/orchestration/takemix/04_execute/steps/reference.md` and the step sheet. In the app folder run `npm test`. Continue at the first numbered step of the sheet whose result is missing. Follow the "Work", "Check" and "Finish" rules of the step prompt in `agents/builder/outputs/orchestration/takemix/03_resolve/opencode-prompt.md`. If the branch is already pushed and complete, STOP and say so.

----- PASTE TO HERE -----
