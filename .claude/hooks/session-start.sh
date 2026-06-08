#!/bin/bash
# SessionStart hook — installs the Angular workspace dependencies so that
# `ng build`, `ng build @blueprint-ui/core` and `npm test` work in Claude Code
# on the web sessions.
#
# Requires the environment's Network access policy to allow the npm registry
# (registry.npmjs.org / registry.yarnpkg.com). Under the restrictive default
# ("cloud_default") policy the registry returns HTTP 403 and this install fails.
set -euo pipefail

# Only run in Claude Code on the web (remote) environments; local users manage
# their own dependencies.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "$CLAUDE_PROJECT_DIR"

# yarn.lock is the committed lockfile for this workspace. --frozen-lockfile keeps
# installs reproducible; node_modules is cached by the container after the hook
# completes, so subsequent sessions start fast. Idempotent: safe to re-run.
yarn install --frozen-lockfile
