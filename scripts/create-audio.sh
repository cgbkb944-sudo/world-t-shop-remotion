#!/usr/bin/env bash
set -euo pipefail
mkdir -p public
python scripts/generate_russian_voice.py
ffmpeg -y \
  -f lavfi -i "sine=frequency=110:duration=600:sample_rate=44100" \
  -f lavfi -i "sine=frequency=164.81:duration=600:sample_rate=44100" \
  -filter_complex "[0:a]volume=0.035[a0];[1:a]volume=0.018[a1];[a0][a1]amix=inputs=2:duration=longest,lowpass=f=1200,afade=t=in:st=0:d=8,afade=t=out:st=585:d=15[out]" \
  -map "[out]" -ac 2 public/music.wav
