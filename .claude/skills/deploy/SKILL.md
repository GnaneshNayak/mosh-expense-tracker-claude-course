---
name: deploy
description: Deploy the app by running tests, building the production bundle, and pushing to the staging branch. Use when the user says "/deploy" or asks to deploy / ship / release the project to staging.
---

# Deploy

Run a full deploy of this project: tests → production build → push to staging.

## Steps

Run these in order. **Stop immediately if any step fails** and report which step failed and why — do not skip ahead.

### 1. Run all tests

```bash
npm test
```

If `npm test` is not configured (no `test` script in `package.json`), tell the user, ask whether to skip or abort, and wait for confirmation. Do not silently skip.

### 2. Build the production bundle

```bash
npm run build
```

Confirm `dist/` was produced and the build exited 0. Surface any warnings about chunk size or missing assets but do not treat warnings as failures.

### 3. Push to the staging area

Push the current branch's built state to the `staging` branch on `origin`:

```bash
git push origin HEAD:staging
```

Notes:
- Confirm with the user before this step if the local branch has uncommitted changes (`git status` is not clean) or if the push would be a force-push / non-fast-forward.
- If the user has a different staging target (a different remote, branch name, or a deploy command like `vercel deploy --target=staging`), ask before assuming.

## Reporting

After all three steps succeed, report:
- Test result summary (pass count, duration if available)
- Build output size from the `dist/` summary
- The commit SHA that was pushed to `staging`
