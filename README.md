# 99x9 TTS Audio Generator

## 概要

CSV から九九の音声ファイルを自動生成し、グループごとや全体の音声ファイルに結合できます。

## 必要なもの

- macOS (say コマンド)
- sox, flac (Homebrew で `brew install sox flac`)

## 使い方

### 1. 音声ファイル生成

```sh
./make_tts.sh
```

- `tts/` に AIFF ファイルが生成されます

### 2. グループごとに結合

```sh
./pack_group.sh 12  # 12x? のグループを結合
```

- `output/12x_all.aiff` が生成されます

### 3. 全グループを結合

```sh
./pack_all.sh
```

- `output/all_groups.aiff` が生成されます

## サンプル 10 個の結合例

```sh
ls tts/*.aiff | head -10 > sample_list.txt
sox $(cat sample_list.txt) sample_merged.aiff pad 0 0.5
```

---

- CSV やスクリプトのパスは必要に応じて修正してください。
- 依存が足りない場合は `brew install sox flac` で導入してください。
