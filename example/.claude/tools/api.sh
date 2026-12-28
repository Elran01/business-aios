#!/usr/bin/env bash
# Calls a business tool's API with a saved key, without ever showing the key.
#   api.sh METHOD KEY_NAME AUTH URL [DATA_FILE]
# AUTH: bearer | basic | basic-raw | header:Header-Name | query:param_name
# The key is only sent to the address it was saved with, and redirects aren't followed.
set -u
cd "$(dirname "$0")/../.." || exit 1

fail() { echo "Stopped: $1"; exit 1; }

method="${1:-}"; name="${2:-}"; auth="${3:-}"; url="${4:-}"; data="${5:-}"
[ $# -ge 4 ] && [ $# -le 5 ] || { sed -n '2,5p' "$0"; exit 1; }
case "$method" in GET|POST|PUT|PATCH|DELETE) ;; *) fail "the method must be GET, POST, PUT, PATCH or DELETE." ;; esac
printf '%s' "$name" | grep -qE '^[A-Z][A-Z0-9_]*$' || fail "bad key name."
[ -f .env ] || fail "no keys are saved yet."
# Only plain URL characters, so nothing can slip into curl's settings below.
[[ "$url" =~ ^https://([a-z0-9.-]+)(/[]A-Za-z0-9._~:/?#@!$\&\'()*+,\;=%[-]*)?(\?.*)?$ ]] || fail "the address must start with https:// and contain no spaces or quotes."
host="${BASH_REMATCH[1]}"
case "$url" in *[\"\\[:space:][:cntrl:]]*) fail "the address has characters that aren't allowed." ;; esac

get() { grep -E "^$1=" .env | tail -n 1 | cut -d= -f2- | tr -d '\r'; }
key=$(get "$name"); allowed=$(get "${name}_HOST")
[ -n "$key" ] || fail "no key called $name is saved."
[ -n "$allowed" ] || fail "$name has no address saved with it."
[ "$host" = "$allowed" ] || fail "$name may only be sent to $allowed, not $host."
case "$key" in *[\"\\]*) fail "the saved key has characters it shouldn't." ;; esac

case "$auth" in
  bearer)    cred="header = \"Authorization: Bearer $key\"" ;;
  basic)     cred="user = \"$key:\"" ;;
  basic-raw) cred="user = \"$key\"" ;;
  header:*)  h="${auth#header:}"; printf '%s' "$h" | grep -qE '^[A-Za-z0-9-]+$' || fail "bad header name."
             cred="header = \"$h: $key\"" ;;
  query:*)   q="${auth#query:}"; printf '%s' "$q" | grep -qE '^[A-Za-z0-9_-]+$' || fail "bad parameter name."
             case "$key" in *[!A-Za-z0-9._~-]*) fail "this key can't be sent in the address." ;; esac
             url="${url%%#*}"; case "$url" in *\?*) url="$url&$q=$key" ;; *) url="$url?$q=$key" ;; esac
             cred="" ;;
  *) fail "say how the key is sent: bearer, basic, basic-raw, header:Name or query:name." ;;
esac

# Settings go in on stdin so the key never shows in the list of running programs.
args=(-q -sS --globoff --proto '=https' --max-time 60 -X "$method" -H 'Accept: application/json' -w '\n[status %{http_code}]\n' -K -)
if [ -n "$data" ]; then
  [ "$method" != GET ] || fail "GET doesn't take a data file."
  [ -f "$data" ] || fail "can't find the data file $data."
  case "$(basename "$data")" in .env*) fail "that file can't be sent." ;; esac
  args+=(-H 'Content-Type: application/json' --data-binary "@$data")
fi
out=$(printf 'url = "%s"\n%s\n' "$url" "$cred" | curl "${args[@]}" 2>&1); code=$?
printf '%s\n' "${out//"$key"/[key hidden]}"
exit $code
