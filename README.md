# Spelling Bee Loopable Scenes (Intro • Break • Outro)

A single HTML page that renders three seamless, loopable scenes for a Spelling Bee stream/intermission. Includes a flying bee, letter-synced pollen, an outro hive, and an on-canvas recorder (WebM) at 1×/2× resolution.

## Run
- Open `bee-animation.html` directly in your browser (no build needed). Chrome recommended for recording.

## Controls
- Buttons: Intro, Break (BRB), Outro
- Record: Start/Stop Recording (saves a WebM). Scale 1× (960×540) or 2× (1920×1080).
- Text fields: Event title, BRB text, Outro text, Verse, Bee words (comma-separated)
- Keyboard shortcuts: 1=Intro, 2=Break, 3=Outro, R=Start/Stop recording

Notes:
- During recording, DOM overlays are hidden and redrawn onto the canvas to ensure the video has baked-in titles, verse, and ticker.
- Verse shows in Intro and Outro; hidden in Break.

## Export tips
- The built-in recorder produces `.webm`. Convert to MP4/GIF with ffmpeg:

```bash
# WebM → MP4 (H.264)
ffmpeg -i spelling-bee-*.webm -c:v libx264 -crf 18 -pix_fmt yuv420p output.mp4

# WebM → GIF (palette optimized)
ffmpeg -i spelling-bee-*.webm -vf "fps=30,scale=960:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse" output.gif
```

## Customization
- Colors: tweak CSS variables in `:root`.
- Words: use the "Bee words" field (comma-separated). Pollen emits per letter.
- Resolution: use the scale dropdown before recording.
- Ticker: uses BRB text + helpful messages; it’s drawn to canvas during recording.

## Scene summary
- Intro: Bee loops in a circle; title + subtitle; verse visible.
- Break: Bee flies a figure-eight around a podium; words appear; pollen emits letter-by-letter; ticker runs; verse hidden.
- Outro: Bee orbits a hive entrance; outro title + subtitle; verse visible.

## Known good
- Chrome/Edge recent versions. Firefox works for playback, but MediaRecorder capabilities vary.

## Attribution
Created for a high-school Spelling Bee. Verse: Matthew 5:8 — "Blessed are the pure in heart, for they shall see God."
