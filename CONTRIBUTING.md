# Contributing to Code Arena

Fork the repository and create a topic branch from `main`. Collaborators can use a branch in this repository. For a substantial change, [open an issue](https://github.com/ahmedsamirahmedsamir/Code-Arena/issues/new/choose) to agree on the scope and the expected result first.

## Help a reviewer reproduce the change

Which problem, Go package or learning page are you using? Give the reviewer a concrete example.

- Problem name, minimal input, expected answer and whether you used Go or the web app.
- Explain the result before and after the change. Add a regression test for a bug fix when practical.
- Use fictional records. Remove secrets, private URLs and identifying details from examples and screenshots.

## Local verification

Run `make test` and `make vet` for Go changes. For the study site, use `make install-web`, `make lint-web` and `make build-web`, then open the affected lesson locally.

## Review and merge

Open a focused pull request against `main`. Use a title that will make sense in the commit history. Link the issue, explain the trade-offs and include the checks you ran, their results and any gaps.

- A [code owner](.github/CODEOWNERS) reviews the change. A new change to the diff dismisses stale approvals.
- Resolve review conversations before merging. If an administrator is the only eligible reviewer and wrote the change, they can use the review exception on the pull request and record the reason there.
- Squash the pull request into one commit. GitHub removes the merged branch in this repository. Direct pushes, force pushes and deletion of the default branch are blocked.
- Treat `v*` and `release/*` tags as permanent. Publish a new version to correct a release.

See [Support](SUPPORT.md) for questions, the [code of conduct](CODE_OF_CONDUCT.md) for participation standards and the [security policy](SECURITY.md) for confidential reports.
