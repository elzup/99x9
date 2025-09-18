#!/usr/bin/env bash
# pack_group.sh

outdir=output
mkdir -p "$outdir"
pad=1.0

for group in {12..99}; do
  # skip group % 10 == 0
  if [ $((group % 10)) -eq 0 ]; then
  files=(tts/${group}x*_*.aiff)
  # tts/.gitkeep だけの場合はスキップ
  if [ "${files[0]}" = "tts/.gitkeep" ] || [ ! -e "${files[0]}" ]; then
    echo "Skip group $group (no files)"
    continue
  fi
  sox "${files[@]}" "$outdir/${group}x_all.aiff" pad 0 "$pad"
  echo "Created: $outdir/${group}x_all.aiff"
done
