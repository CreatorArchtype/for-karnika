#!/bin/sh
# Usage: npm run music -- /path/to/song.(wav|flac|aiff|m4a with ALAC)
# Converts a lossless source to lossless 16-bit PCM WAV (CD quality, which every
# browser plays) and strips tags. Stops if the source is lossy or the result is over 30 MB.
set -e
src="$1"
[ -f "$src" ] || { echo "Give the path to a WAV, FLAC, AIFF or ALAC file." >&2; exit 1; }
codec=$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$src")
case "$codec" in
  flac|alac|pcm_*) ;;
  *) echo "That file is '$codec', which is lossy. Use the original lossless file." >&2; exit 1 ;;
esac
out="$(cd "$(dirname "$0")/.." && pwd)/src/assets/music"
mkdir -p "${out:?}"
find "${out:?}" -maxdepth 1 -type f \( -name '*.wav' -o -name '*.mp3' \) -delete
ffmpeg -v error -y -i "$src" -map 0:a:0 -map_metadata -1 -vn -c:a pcm_s16le -ar 44100 -ac 2 "$out/song.wav"
size=$(stat -f%z "$out/song.wav")
echo "Wrote src/assets/music/song.wav ($((size / 1048576)) MB)"
[ "$size" -le 31457280 ] || { echo "Over 30 MB: too large to publish as one file." >&2; exit 2; }
