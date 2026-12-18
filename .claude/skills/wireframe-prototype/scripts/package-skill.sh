#!/usr/bin/env bash
# Zip the skill with the kit bundled inside, for uploading to claude.ai.
# Run from a checkout of the design system repository.
# Usage: package-skill.sh [output.zip]
set -euo pipefail

skill_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
root="$(cd "$skill_dir/../../.." && pwd)"
out="${1:-$PWD/wireframe-prototype.zip}"
case "$out" in /*) ;; *) out="$PWD/$out" ;; esac
if [ -e "$out" ]; then
  echo "Error: $out already exists." >&2
  exit 1
fi

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/wireframe-prototype/kit"
cp -R "$skill_dir/SKILL.md" "$skill_dir/scripts" "$tmp/wireframe-prototype/"
for item in css js fonts preview templates index.html LICENSE; do
  cp -R "$root/$item" "$tmp/wireframe-prototype/kit/"
done
(cd "$tmp" && zip -qr "$out" wireframe-prototype -x '*.DS_Store')
echo "Created $out"
