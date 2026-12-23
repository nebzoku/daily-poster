#!/usr/bin/env bash
# Start the workflows that follow the daily brief (handwriting scans, illustration references, illustration machine)
# when today's brief exists but their files for today don't, and they aren't already running.
#
# Why (29 Nov 2026): they were chained to the brief with `workflow_run`, but when the brief is started by another
# workflow using the built-in GITHUB_TOKEN (the hourly Instagram run does this when GitHub's own schedule misses),
# GitHub deliberately doesn't let that run trigger other workflows, so none of them started. A workflow_dispatch IS
# allowed from GITHUB_TOKEN, so the brief (at its end) and the hourly Instagram run (as a back-up) call this instead.
# Needs GH_TOKEN with actions: write. Safe to call any number of times.
set -u
d=$(node -p "require('./site/data/latest.json').date")
today=$(TZ=Europe/London date +%F)
[ "$d" = "$today" ] || { echo "Follow-ups: today's brief isn't here yet ($d)."; exit 0; }
# mornings only, so a step that keeps failing (no image key, say) isn't retried all day
[ "$(TZ=Europe/London date +%-H)" -lt 12 ] || { echo "Follow-ups: past noon, leaving them."; exit 0; }
start() {   # start <workflow file> <file that means today's is done>
  if [ -e "$2" ]; then echo "Follow-ups: $1 done."; return; fi
  busy=$(gh run list --workflow "$1" --json status -q '[.[] | select(.status != "completed")] | length' 2>/dev/null || echo 0)
  if [ "$busy" != "0" ]; then echo "Follow-ups: $1 already running."; return; fi
  gh workflow run "$1" --ref main && echo "Follow-ups: started $1." || echo "::warning::Couldn't start $1."
}
start handwriting.yml "site/media/$d/hand.json"
start illo-refs.yml "experiments/claude-posters/refs/$d/refs.json"
# the illustration machine only on the days whose style uses scamps (Ben, 23 Dec 2026, to cut the API spend; STYLE.md
# Round 69: style = ORDER[(issue - 68) % 8], 2 illustrated, 5 combined, 7 mix)
s=$(node -p "((require('./site/data/latest.json').issue - 68) % 8 + 8) % 8")
case "$s" in 2|5|7) start illo-gen.yml "experiments/claude-posters/scamps/$d/scamps.json" ;; *) echo "Follow-ups: no scamps needed today (style $s)." ;; esac
# described posters: retired (STYLE.md Round 105, 21 Dec 2026: moodboard days replaced described days), no longer started
