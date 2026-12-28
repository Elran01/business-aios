#!/usr/bin/env bash
# Checks that the workspace is complete, small and consistent. Changes nothing.
set -u
cd "$(dirname "$0")/../.." || exit 1
n=0
say() { n=$((n+1)); echo "- $1"; }

# 1. The brain exists, is written and stays small
for f in business owner now map; do
  p="brain/$f.md"
  if [ ! -f "$p" ]; then say "$p is missing."
  else
    [ -f brain/setup.md ] || ! grep -q '(Written during setup.)' "$p" || say "$p was never filled in."
    lines=$(wc -l < "$p"); [ "$lines" -le 60 ] || say "$p is $lines lines. Move detail to an area (limit 60)."
  fi
done
for p in brain/*.md; do
  case "$p" in brain/business.md|brain/owner.md|brain/now.md|brain/map.md|brain/setup.md) continue ;; esac
  [ -f "$p" ] || continue
  lines=$(wc -l < "$p"); [ "$lines" -le 150 ] || say "$p is $lines lines. Trim it or move old parts to brain/archive/ (limit 150)."
done
[ "$(wc -l < CLAUDE.md)" -le 120 ] || say "CLAUDE.md is over 120 lines. Trim it."

# 2. Areas in the map match the folders
if [ -f brain/map.md ]; then
  while IFS= read -r a; do
    [ -f "areas/$a/README.md" ] || say "The map says areas/$a/ is live, but areas/$a/README.md doesn't exist."
  done < <(grep -E '^\|[^|]*\| *live' brain/map.md | grep -oE 'areas/[^/`| ]+' | sed 's#areas/##' | sort -u)
  while IFS= read -r row; do say "This area is live but its row names no folder: $row"
  done < <(grep -E '^\|[^|]*\| *live' brain/map.md | grep -v 'areas/')
  while IFS= read -r row; do say "This area is 'later' with no wake-up sign: $row"
  done < <(grep -E '^\|[^|]*\| *later *\|' brain/map.md | grep -E '\| *\|[[:space:]]*$')
  for d in areas/*/; do
    [ -d "$d" ] || continue; a=$(basename "$d"); [ "$a" = _archive ] && continue
    grep -qF "areas/$a/" brain/map.md || say "areas/$a/ isn't in the map."
    c=$(find "$d" -type f | wc -l); [ "$c" -gt 0 ] || say "areas/$a/ is empty. Remove it or fill it."
    if [ -f "$d/README.md" ]; then lines=$(wc -l < "$d/README.md"); [ "$lines" -le 50 ] || say "areas/$a/README.md is $lines lines. Move detail to its own file or merge old lessons (limit 50)."; fi
    c=$(find "$d" -maxdepth 1 -type f | wc -l); [ "$c" -le 10 ] || say "areas/$a/ has $c files. Merge some, or split the area (limit 10)."
    [ -z "$(find "$d" -mindepth 2 -type d)" ] || say "areas/$a/ has folders inside folders. Keep it to one level."
  done
  c=$(grep -cE '^\|[^|]*\| *live' brain/map.md); [ "$c" -le 8 ] || say "$c live areas is a lot. Merge the ones one person does together."
fi

# 3. Dashboard numbers are readable
if [ -f metrics/numbers.js ]; then
  json=$(sed '1s/^[^{]*//' metrics/numbers.js)
  if command -v python3 >/dev/null 2>&1 && python3 -c '' >/dev/null 2>&1; then printf '%s' "$json" | python3 -I -c 'import json,sys;json.load(sys.stdin)' >/dev/null 2>&1; r=$?
  elif command -v node >/dev/null 2>&1; then printf '%s' "$json" | node -e 'JSON.parse(require("fs").readFileSync(0,"utf8"))' >/dev/null 2>&1; r=$?
  elif command -v powershell.exe >/dev/null 2>&1; then printf '%s' "$json" | powershell.exe -NoProfile -Command '$ErrorActionPreference="Stop"; try { [Console]::In.ReadToEnd() | ConvertFrom-Json | Out-Null } catch { exit 1 }' >/dev/null 2>&1; r=$?
  elif command -v osascript >/dev/null 2>&1; then osascript -l JavaScript -e 'function run(a){JSON.parse(a[0])}' "$json" >/dev/null 2>&1; r=$?
  else r=0; echo "(Couldn't check metrics/numbers.js on this computer. Read it through by eye.)"; fi
  [ "$r" -eq 0 ] || say "metrics/numbers.js has a mistake in it, so the dashboard will be blank."
else say "metrics/numbers.js is missing."; fi

# 4. Documents are listed, so they can be found
if [ -f docs/index.md ]; then
  while IFS= read -r f; do b=$(basename "$f"); grep -qF "$b" docs/index.md || say "docs/ has \"$b\", but docs/index.md doesn't list it."
  done < <(find docs -type f ! -name index.md ! -name .gitkeep ! -path 'docs/_old/*')
  while IFS= read -r f; do [ -f "docs/$f" ] || say "docs/index.md lists \"$f\", but it isn't in docs/."
  done < <(grep -oE '`[^`]+\.[A-Za-z0-9]+`' docs/index.md | tr -d '`')
else say "docs/index.md is missing."; fi

# 5. Loose ends
c=$(find work -maxdepth 1 -type f ! -name .gitkeep 2>/dev/null | wc -l); [ "$c" -eq 0 ] || say "$((c)) file(s) loose in work/. Put them in a month folder, like work/2027-01/."
c=$(find inbox -type f ! -name .gitkeep 2>/dev/null | wc -l); [ "$c" -eq 0 ] || say "$((c)) file(s) in inbox/ waiting to be filed."
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  t=$(git ls-files -- .env private inbox | grep -v '\.gitkeep$'); [ -z "$t" ] || say "Private files are being saved in git: $(printf '%s' "$t" | tr '\n' ' ')"
fi
for s in .claude/skills/*/; do
  if [ ! -f "$s/SKILL.md" ]; then say "$s has no SKILL.md."
  else grep -q '^description: .' "$s/SKILL.md" || say "$s/SKILL.md has no description, so it will never be used."; fi
done

[ ! -f brain/setup.md ] || echo "Setup isn't finished: $(grep -c '^- \[x\]' brain/setup.md) of $(grep -c '^- \[[ x]\]' brain/setup.md) steps done."
if [ "$n" -eq 0 ]; then echo "All good."; else echo "$n thing(s) to fix."; exit 1; fi
