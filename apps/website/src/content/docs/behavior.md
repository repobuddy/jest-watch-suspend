---
title: What suspend does
description: What happens to runs, the screen, coverage and failed tests while watch mode is suspended.
---

Suspending does not stop Jest from watching. Jest still starts a run when you save, and the plugin answers "no" for every test file. The run finishes with no tests.

## A save still clears the screen

Pressing the key leaves your last results on screen. The next save clears them, as any run does. In their place, `jest --watch` prints something like this:

```text
No tests found related to files changed since last commit.
Press `a` to run all tests, or run Jest with `--watchAll`.
Test is suspended.
```

The message can differ, for example `No tests found, exiting with code 0` under `--watchAll`. Watch mode does not exit.

The maintainer found no way for a plugin to prevent this: see [the request to keep the results](https://github.com/repobuddy/jest-watch-suspend/issues/56).

## Resuming

Resuming starts a run right away, with the mode and filters in effect at that moment. Changes you made while suspended apply to it.

Under `jest --watch`, with no filter set and without having pressed `a`, that run covers files changed since the last commit. It is not limited to what you saved while suspended.

## During a run

If tests are running when you press the key, Jest interrupts the run and prints `Test run was interrupted.` Runs stay on. Press the key again to suspend.

## The failed test list is lost

A run while suspended has no results, and it replaces the record of which tests failed.

If you then turn on "only failed tests" mode (`f`), Jest prints `No failed test found.` even when a test failed before you suspended. Resuming in that mode runs nothing. Press `f` again to leave the mode.

## Coverage

With coverage on, each run while suspended still prints a coverage table. No test ran, so it can show 0 for files that your tests cover.

## Starting suspended

With `suspend-on-start: true`, `jest --watch` opens with the menu and no test results. Press the key to run the tests.

The option only applies to watch mode. Plain `jest`, for example in CI, runs your tests as usual.
