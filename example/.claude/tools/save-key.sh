#!/usr/bin/env bash
# Saves an API key from the clipboard into .env without showing it.
#   save-key.sh add NAME api.host.com   save the copied key, tied to one address
#   save-key.sh list                    show which keys exist (names only)
#   save-key.sh remove NAME             remove a key
set -u
cd "$(dirname "$0")/../.." || exit 1
ENV_FILE=.env

fail() { echo "Not saved: $1"; exit 1; }

read_clipboard() {
  if command -v pbpaste >/dev/null 2>&1; then pbpaste
  elif command -v powershell.exe >/dev/null 2>&1; then powershell.exe -NoProfile -Command 'Get-Clipboard -Raw'
  elif command -v wl-paste >/dev/null 2>&1; then wl-paste --no-newline
  elif command -v xclip >/dev/null 2>&1; then xclip -selection clipboard -o
  else return 1; fi
}

clear_clipboard() {
  if command -v pbcopy >/dev/null 2>&1; then printf '' | pbcopy
  elif command -v powershell.exe >/dev/null 2>&1; then powershell.exe -NoProfile -Command 'Set-Clipboard -Value " "' >/dev/null
  elif command -v wl-copy >/dev/null 2>&1; then wl-copy --clear
  elif command -v xclip >/dev/null 2>&1; then printf '' | xclip -selection clipboard
  fi
}

without() { # print .env without NAME and NAME_HOST
  [ -f "$ENV_FILE" ] && grep -v -E "^$1(_HOST)?=" "$ENV_FILE"
  return 0
}

replace_env() { # new contents on stdin
  local tmp; tmp=$(umask 077; mktemp ".env.XXXXXX") || fail "couldn't write in this folder."
  cat > "$tmp" && mv -f "$tmp" "$ENV_FILE" && chmod 600 "$ENV_FILE" 2>/dev/null
}

valid_name() { printf '%s' "$1" | grep -qE '^[A-Z][A-Z0-9_]*$'; }

case "${1:-}" in
  add)
    name="${2:-}"; host="${3:-}"
    valid_name "$name" || fail "the name must be capitals, numbers and underscores, like STRIPE_KEY."
    case "$name" in *_HOST) fail "the name can't end in _HOST." ;; esac
    printf '%s' "$host" | grep -qE '^[a-z0-9-]+(\.[a-z0-9-]+)+$' || fail "give the API's address without https or slashes, like api.stripe.com."
    if git ls-files --error-unmatch "$ENV_FILE" >/dev/null 2>&1; then fail ".env is being saved in git. Take it out first."; fi
    key=$(read_clipboard) || fail "couldn't read the clipboard on this computer."
    key=$(printf '%s' "$key" | tr -d '\r' | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')
    [ -n "$key" ] || fail "the clipboard is empty. Copy the key again."
    case "$key" in
      *[[:space:]]*) fail "what's copied has spaces or several lines, so it isn't just the key." ;;
      http://*|https://*) fail "what's copied is a link, not a key." ;;
      *[\"\\]*) fail "what's copied has quotes or backslashes, so it isn't just the key." ;;
    esac
    [ "${#key}" -ge 12 ] || fail "what's copied is too short to be a key."
    { without "$name"; printf '%s=%s\n%s_HOST=%s\n' "$name" "$key" "$name" "$host"; } | replace_env
    unset key; clear_clipboard
    echo "Saved $name. It will only ever be sent to $host. The clipboard is cleared." ;;
  list)
    if [ -f "$ENV_FILE" ]; then
      grep -E '^[A-Z][A-Z0-9_]*_HOST=' "$ENV_FILE" | tr -d '\r' | sed -E 's/_HOST=/ -> /'
    else echo "No keys saved."; fi ;;
  remove)
    valid_name "${2:-}" || fail "say which key to remove."
    without "$2" | replace_env; echo "Removed $2." ;;
  *) sed -n '2,5p' "$0"; exit 1 ;;
esac
