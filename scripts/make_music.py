"""Usage: npm run music -- /path/to/song.(wav|flac|aiff|m4a with ALAC)

Turns a lossless song into one lossless PCM WAV, src/assets/music/song.wav.
The page streams it with a single looping audio element, so it starts as soon
as the first bytes arrive and can never overlap itself. Sample rate and bit
depth are kept as they are; tags are dropped. GitHub allows files up to 100 MB."""
import json, pathlib, subprocess, sys, wave

MAX_BYTES = 95 * 1024 * 1024
OUT = pathlib.Path(__file__).resolve().parent.parent / "src/assets/music"

def main(src: str) -> None:
    p = pathlib.Path(src)
    if not p.is_file():
        sys.exit("Give the path to a WAV, FLAC, AIFF or ALAC file.")
    info = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries",
        "stream=codec_name,sample_rate,bits_per_sample,bits_per_raw_sample", "-of", "json", str(p)]))["streams"][0]
    codec = info["codec_name"]
    if not (codec in ("flac", "alac") or codec.startswith("pcm_")):
        sys.exit(f"That file is '{codec}', which is lossy. Use the original lossless file.")
    bits = int(info.get("bits_per_raw_sample") or info.get("bits_per_sample") or 16)
    pcm = "pcm_s16le" if bits <= 16 else "pcm_s24le"

    OUT.mkdir(parents=True, exist_ok=True)
    for old in list(OUT.glob("*.wav")) + list(OUT.glob("*.mp3")):
        old.unlink()
    out = OUT / "song.wav"
    subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", str(p), "-map", "0:a:0",
                           "-map_metadata", "-1", "-vn", "-c:a", pcm, str(out)])
    with wave.open(str(out)) as w:
        rate, total = w.getframerate(), w.getnframes()
    size = out.stat().st_size
    print(f"{rate} Hz, {bits}-bit, {total / rate:.1f} s -> {out.name} ({size / 1048576:.1f} MB)")
    if size > MAX_BYTES:
        out.unlink()
        sys.exit("Over 95 MB: too large for GitHub. Use a shorter song.")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "")
