#!/usr/bin/env bash
# ファイル名: make_tts.sh
VOICE=${VOICE:-Kyoko}   # 日本語女性: Kyoko / 男性: Otoya
OUTDIR=tts
CSV="888_readings-next.csv"

mkdir -p "$OUTDIR"
# 先頭行(ヘッダ)はスキップ
tail -n +2 "$CSV" | while IFS=, read -r a b res a_abbrev b_full res_full spoken; do
  # 出力ファイル名例: 12x2_024.aiff
  fname=$(printf "%02dx%d_%03d.aiff" "$a" "$b" "$res")
  say -v "$VOICE" -o "$OUTDIR/$fname" "$spoken"
  echo "generated: $OUTDIR/$fname"
done
echo "done: $OUTDIR"
