#!/usr/bin/env bash
# Create a self-contained prototype folder: starter page + a copy of the kit.
# Usage: new-prototype.sh <destination-folder>
set -euo pipefail

REPO="savannahmillion/prototype-wireframe-ds"

if [ $# -ne 1 ] || [ -z "$1" ]; then
  echo "Usage: $0 <destination-folder>" >&2
  exit 2
fi
dest="$1"
if [ -e "$dest" ] && { [ ! -d "$dest" ] || [ -n "$(ls -A "$dest")" ]; }; then
  echo "Error: $dest already exists and is not an empty folder." >&2
  exit 1
fi

skill_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
tmp=""
trap '[ -z "$tmp" ] || rm -rf "$tmp"' EXIT

if [ -f "$skill_dir/kit/css/wireframe.css" ]; then
  kit="$skill_dir/kit"                          # packaged skill (claude.ai)
elif [ -f "$skill_dir/../../../css/wireframe.css" ]; then
  kit="$(cd "$skill_dir/../../.." && pwd)"      # inside the kit's repository
else
  echo "Downloading the kit from github.com/$REPO" >&2
  tmp="$(mktemp -d)"
  curl -fsSL "https://codeload.github.com/$REPO/tar.gz/refs/heads/main" | tar -xz -C "$tmp" --strip-components=1
  kit="$tmp"
fi

mkdir -p "$dest/wireframe"
cp -R "$kit/css" "$kit/js" "$kit/fonts" "$kit/LICENSE" "$dest/wireframe/"
cp "$kit/index.html" "$dest/wireframe/reference.html"
cp -R "$kit/preview" "$dest/wireframe/preview"
sed -e 's#\.\./css/#wireframe/css/#' -e 's#\.\./js/#wireframe/js/#' \
  -e '/Adjust the path to wherever/d' "$kit/templates/page.html" > "$dest/index.html"

echo "Created $dest/index.html"
