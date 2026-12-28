#!/usr/bin/env bash
# Turns a data file into one finished visual page that opens anywhere, offline.
#   visual.sh make DATA.json "work/YYYY-MM/<area> - <name>.html"   build the page, then remove DATA.json
#   visual.sh data PAGE.html                                       print a page's data, to change it
set -u
here="$(cd "$(dirname "$0")" && pwd)"
cd "$here/../../.." || exit 1
fail() { echo "Not made: $1"; exit 1; }

valid_json() {
  if command -v python3 >/dev/null 2>&1 && python3 -c '' >/dev/null 2>&1; then python3 -I -c 'import json,sys;json.load(open(sys.argv[1],encoding="utf-8-sig"))' "$1" 2>&1 | tail -n 1 | grep . && return 1; return 0
  elif command -v node >/dev/null 2>&1; then node -e 'JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"))' "$1" >/dev/null 2>&1
  elif command -v powershell.exe >/dev/null 2>&1; then powershell.exe -NoProfile -Command '$ErrorActionPreference="Stop"; try { [Console]::In.ReadToEnd() | ConvertFrom-Json | Out-Null } catch { exit 1 }' < "$1" >/dev/null 2>&1
  elif command -v osascript >/dev/null 2>&1; then osascript -l JavaScript -e 'function run(a){JSON.parse(a[0])}' "$(cat "$1")" >/dev/null 2>&1
  else return 0; fi
}

case "${1:-}" in
  make)
    data="${2:-}"; out="${3:-}"
    [ -f "$data" ] || fail "can't find the data file."
    case "$data" in *.json) ;; *) fail "the data file must end in .json." ;; esac
    case "$out" in *..*) fail "the page must stay in this workspace." ;; work/*.html|private/*.html) ;; *) fail "save the page in work/ (or private/), ending in .html." ;; esac
    valid_json "$data" || fail "the data has a mistake in it. Check quotes and commas."
    mkdir -p "$(dirname "$out")" || fail "couldn't make the folder."
    { cat "$here/page-start.html"; sed 's/</\\u003c/g' "$data"; cat "$here/page-end.html"; } > "$out" || fail "couldn't save the page."
    rm -f "$data"; echo "Made $out" ;;
  data) [ -f "${2:-}" ] || fail "can't find that page."
    sed -n '/ id="data">$/,/^<\/script>/p' "$2" | sed '1d;$d' ;;
  *) sed -n '2,4p' "$0"; exit 1 ;;
esac
