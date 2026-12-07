#!/usr/bin/env bash
# Start the two Monday notes workflows for the weekly moodboard (Pinterest moodboard, Instagram motion notes) when this
# week's notes aren't there yet and neither has been started today.
#
# Why (7 Dec 2026): both are on GitHub's own schedule (03:41 and 03:53 UTC on Mondays), and GitHub's schedule in this
# repo runs hours late or not at all (the daily brief's 05:13 cron has been firing between 14:00 and 17:00 UTC). On
# 7 Dec neither had run by the time the Weekly moodboard read them at 05:47 London, so the digest had no Pinterest or
# Instagram notes. The hourly Instagram run (started by cron-job.org, which is reliable) calls this as a back-up, the
# same way it backs up the brief and its follow-ups (scripts/followups.sh).
# Needs GH_TOKEN with actions: write. Safe to call any number of times: one start per workflow per Monday, so a
# workflow that fails isn't retried every hour (re-run it by hand).
set -u
[ "$(TZ=Europe/London date +%u)" = "1" ] || { echo "Moodboard notes: not Monday."; exit 0; }
hour=$(TZ=Europe/London date +%-H)
[ "$hour" -ge 4 ] || { echo "Moodboard notes: before 4am, GitHub's own slots (03:41, 03:53) still have time."; exit 0; }
[ "$hour" -lt 12 ] || { echo "Moodboard notes: past noon, leaving them."; exit 0; }
week=$(TZ=Europe/London date +%G-w%V)
since=$(TZ=Europe/London date -d 'today 00:00' -u +%FT%TZ)
dir=experiments/claude-posters/inspiration
start() {   # start <workflow file> <file that means this week's is done>
  if [ -e "$2" ]; then echo "Moodboard notes: $1 done ($2)."; return; fi
  runs=$(gh run list --workflow "$1" --limit 20 --json createdAt -q "[.[] | select(.createdAt >= \"$since\")] | length" 2>/dev/null || echo error)
  if [ "$runs" = "error" ]; then echo "::warning::Couldn't check $1's runs."; return; fi
  if [ "$runs" != "0" ]; then echo "Moodboard notes: $1 already started today."; return; fi
  gh workflow run "$1" --ref main && echo "Moodboard notes: started $1." || echo "::warning::Couldn't start $1."
}
start inspiration-pinterest.yml "$dir/pinterest/$week.md"
start inspiration-ig.yml "$dir/instagram/$week.md"
