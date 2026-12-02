#!/usr/bin/env bash
# The server tests (node:test, nothing to install): tests/run.sh
# With the coverage, as on GitHub (npm run test:coverage): lines, branches and functions of memoria/rootfs/app and of the
# files of the screen the tests load (frontend/src), at least 95% each: tests/run.sh --cobertura
set -u
cd "$(dirname "$0")/.."
export TZ=America/Sao_Paulo
if [ "${1:-}" = "--cobertura" ]; then
  exec node --test --experimental-test-coverage --test-coverage-include='memoria/rootfs/app/**' --test-coverage-include='frontend/src/**' \
    --test-coverage-lines=95 --test-coverage-branches=95 --test-coverage-functions=95 'tests/*.test.mjs'
fi
exec node --test 'tests/*.test.mjs'
