#!/usr/bin/env bash
# Download a royalty‑free background music track for the video
# The file will be saved as 'music.mp3' in the project root
curl -L -o music.mp3 "https://cdn.pixabay.com/download/audio/2022/10/24/audio_5c6a9694c2.mp3?filename=ambient-cinematic-158450.mp3"

if [[ -f music.mp3 ]]; then
  echo "Music downloaded successfully."
else
  echo "Failed to download music." >&2
  exit 1
fi