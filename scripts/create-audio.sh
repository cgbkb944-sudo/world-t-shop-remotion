#!/usr/bin/env bash
set -euo pipefail
mkdir -p public
espeak-ng -v ru -s 132 -p 42 -a 165 -f public/narration.txt -w public/narration.wav
ffmpeg -y -f lavfi -i "aevalsrc=0.018*sin(2*PI*110*t)+0.014*sin(2*PI*164.81*t)+0.012*sin(2*PI*220*t)+0.008*sin(2*PI*329.63*t)+0.006*sin(2*PI*55*t)*pow(max(0,cos(2*PI*0.5*t)),16):s=44100:d=600" -af "lowpass=f=1800,afade=t=in:st=0:d=8,afade=t=out:st=585:d=15,volume=0.9" -ac 2 public/music.wav
