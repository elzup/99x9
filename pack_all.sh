#!/usr/bin/env bash
# pack_all.sh
outdir=output
mkdir -p "$outdir"
pad=1.0
out=$outdir/all_groups.aiff
files=()
for group in {12..99}; do
  # skip group % 10 == 0
  if [ $((group % 10)) -eq 0 ]; then
  gfiles=(tts/${group}x*_*.aiff)
  if [ -e "${gfiles[0]}" ]; then
    files+=("${gfiles[@]}")
  fi
done
if [ ${#files[@]} -eq 0 ]; then
  echo "No files found."
  exit 1
fi
sox "${files[@]}" "$out" pad 0 "$pad"

echo "Created: $out"
