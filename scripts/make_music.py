"""Usage: npm run music -- /path/to/song.(wav|flac|aiff|m4a with ALAC)

Turns a lossless song into lossless PCM WAV pieces in src/assets/music/:
a short first piece so playback starts almost at once, then pieces under
25 MB (claude.ai takes at most 30 MB per file). The page plays them back to
back with Web Audio, sample-accurate, so there is no gap and nothing is lost.
Sample rate and bit depth are kept as they are; tags are dropped."""
import json, pathlib, subprocess, sys, tempfile, wave

FIRST_SECONDS = 12
MAX_PIECE_BYTES = 25 * 1024 * 1024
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

    with tempfile.TemporaryDirectory() as tmp:
        full = pathlib.Path(tmp) / "full.wav"
        subprocess.check_call(["ffmpeg", "-v", "error", "-y", "-i", str(p), "-map", "0:a:0",
                               "-map_metadata", "-1", "-vn", "-c:a", pcm, str(full)])
        with wave.open(str(full)) as w:
            params, rate, frame_bytes = w.getparams(), w.getframerate(), w.getsampwidth() * w.getnchannels()
            total = w.getnframes()
            sizes = [min(total, FIRST_SECONDS * rate)]
            per_piece = MAX_PIECE_BYTES // frame_bytes
            left = total - sizes[0]
            count = -(-left // per_piece) if left else 0
            sizes += [left // count + (1 if i < left % count else 0) for i in range(count)]
            OUT.mkdir(parents=True, exist_ok=True)
            for old in list(OUT.glob("*.wav")) + list(OUT.glob("*.mp3")):
                old.unlink()
            for i, n in enumerate(sizes, 1):
                with wave.open(str(OUT / f"song-{i:02d}.wav"), "wb") as o:
                    o.setparams(params)
                    o.writeframes(w.readframes(n))
    pieces = sorted(OUT.glob("song-*.wav"))
    print(f"{rate} Hz, {bits}-bit, {total / rate:.1f} s in {len(pieces)} pieces:")
    for f in pieces:
        print(f"  {f.name}  {f.stat().st_size / 1048576:.1f} MB")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "")
