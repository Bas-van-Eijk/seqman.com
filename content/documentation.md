# StepDeq Documentation

## What is StepDeq?

StepDeq is a step sequencer and drum machine that runs entirely on the Elgato Stream Deck. It turns 15 buttons into a tactile beat-making instrument — no DAW required.

## Unique Selling Points

- **Hardware-first workflow** — No screen needed. Compose, perform, and mix beats by touch using the Stream Deck's physical buttons.
- **Zero-latency standalone** — Built-in audio engine plays samples directly. Plug in headphones and make music immediately.
- **DAW integration** — Send MIDI via IAC Driver to control Ableton, Logic, or any DAW. Sync to external MIDI clock.
- **Performance FX** — 10 slots (9 FX types by default) — delay, reverb, filters, bitcrush, tape stop, fade out and more — triggered by holding buttons like a DJ controller.
- **Deep editing from 15 buttons** — Velocity, tuning, per-track FX chains, mixer, master FX, song mode — all accessible through Shift/Mod modifiers and view navigation.
- **Custom drum kits** — Load your own WAV samples. Organize them in folders with a simple JSON config.
- **Record & export** — Bounce your session to WAV or MP3 directly from the Stream Deck.

---

## Button Layout

StepDeq uses all 15 buttons on a standard Stream Deck (5×3 grid):

```
[ Step 1 ] [ Step 2 ] [ Step 3 ] [ Step 4 ] [  Track  ]
[ Step 5 ] [ Step 6 ] [ Step 7 ] [ Step 8 ] [ Pattern ]
[  Shift ] [  Sound  ] [  BPM  ] [Mod/Roll] [Back/Play]
```

### Button Roles

| Button | Normal | With Shift | With Mod |
|--------|--------|------------|----------|
| **Step 1–8** | Toggle steps on/off | Shift shortcuts | Context-dependent |
| **Track** | Select track / drum machine | Open info/settings view | Step page up |
| **Pattern** | Enter pattern select | Toggle song mode | Step page down |
| **Sound** | Hold to select sounds | Toggle mute view | — |
| **BPM** | Increase BPM (+1) | Decrease BPM (−1) | Toggle FX view |
| **Mod/Roll** | Toggle mod modifier | Toggle roll mode | — |
| **Shift** | Hold for modifier | — | Copy/save (in pattern select or project save) |
| **Back/Play** | Play (stopped) / Back (sub-views) | Stop (playing) or toggle recording (stopped) | Enter live record overdub (playing) |

---

## Views & Navigation

StepDeq organizes its interface into views. You enter views by pressing button combinations and exit by pressing Back/Play.

### Main View: Sequencer (`normal`)

The default view. Steps 1–8 show the current pattern. Tap to toggle steps on/off. The playhead animates across the steps during playback. A spinning tape reel animation plays on the Play button when the sequencer is running.

- **Step pages**: Patterns can be 8, 16, 32, or 64 steps long. Use Mod + Track/Pattern to page through steps.
- **Step input modes**: Press Shift + Step 5 (STP) to cycle **Step → 909 → Keyboard → Step**.
  - **Step** — normal toggle on/off
  - **909** — accent cycle: off → velocity 80 → velocity 127 → off
  - **Keyboard** — steps trigger pitches in real time (and can write notes into the pattern)

### Track Select

Press **Track** to open. Shows all 8 drum machine slots. Tap to select the active track. The Track button displays the current track number and loaded kit name (e.g. "T1 808").

While Track Select is open, holding **Sound** shows mute toggles for each drum machine.

### Pattern Select

Press **Pattern** to open. Shows up to 6 patterns per page across 8 pages (48 total). Steps 4 and 8 navigate pages. Tap a pattern to switch. Supports queued switching (immediate, 1–4 bar modes).

### Song Mode

Press **Shift + Pattern** to toggle between pattern mode and song mode. Song mode provides a 128-row × 8-column grid for chaining patterns into a full arrangement. Navigate the 2×4 viewport using Track (columns) and Pattern (rows).

### Sound Select

Hold **Sound** to open. Steps 1–8 correspond to the 8 sounds/tracks of the current drum machine. Tap to select which sound you're editing.

### Mute View

Press **Shift + Sound** to enter mute view. Steps show mute status for each sound. Tap to toggle mute. The view stays locked until you exit.

### Performance FX (`fx`)

Press **Mod + BPM** to enter the FX view. 10 slots are available. Default mapping:

| Slot | Button | Default FX |
|------|--------|------------|
| 1–7 | Step 1–7 | Delay, Bitcrush, LPF, HPF, Reverb, OTT, Drum buss |
| 8 | Step 8 | Tape Stop (volcano animation) |
| 9 | Pattern | Fade Out (ghost animation) |
| 10 | Track | Empty (`none`) — assignable |

**Hold** a slot button to activate the effect. **Release** to deactivate. Effects ramp in/out smoothly.

**Shift + slot** enters the FX parameter editor for that slot, where steps become parameter knobs.

#### Available Performance FX Types

| Type | Label | Description |
|------|-------|-------------|
| Delay | DELAY | Tempo-synced echo |
| Bitcrush | CRUSH | Lo-fi bit reduction |
| Low-pass filter | LPF | Removes high frequencies |
| High-pass filter | HPF | Removes low frequencies |
| Reverb | VERB | Spatial reverb |
| OTT | OTT | Over-the-top multiband compression |
| Drum buss | DBUSS | Drum bus processing |
| Tape stop | TAPE | Vinyl slowdown effect |
| Fade out | FADE | Master volume fade to silence |

### Mixer

Press **Shift + Step 7** (MIXER). Shows per-sound volume with VU meters. Volume is in **dB (−70 to +6)**. Use step buttons to adjust volume (Shift = decrease). With Mod held, adjusts per-drum-machine volume instead.

### Velocity Edit

Press **Shift + Step 2** (VEL). Adjust per-step velocity values. With Mod held, edits per-step pitch instead.

### Track Edit

Press **Shift + Step 3** (EDIT+). Deep editing for the selected sound:

- Tuning / transpose
- Choke group assignment (0 = none, 1–4)
- Envelope parameters
- Sound preview (press Sound button to audition)

### Per-Track / Per-DM FX Chain

Press **Shift + Step 6** (TRK FX) or enter via Track Settings. Apply FX per sound or per drum machine (up to 20 slots per chain):

| Type | Label | Description |
|------|-------|-------------|
| Chorus | CHRS | Stereo chorus |
| Filter | FLTR | Resonant filter |
| Delay | DLY | Echo effect |
| Compressor | COMP | Dynamics control |
| Wah-wah | WAH | Auto-wah |
| Tremolo | TREM | Volume modulation |
| Phaser | PHSR | Phase shifting |
| Bitcrusher | CRSH | Bit reduction |
| Moog filter | MOOG | Ladder filter emulation |
| Ping-pong delay | PPNG | Stereo bouncing delay |
| Reverb | VERB | Spatial reverb |
| Panner | PAN | Auto-panning |
| Gain | GAIN | Volume boost/cut |
| Overdrive | OD | Saturation/distortion |
| Cabinet | CAB | Speaker cabinet simulation |
| 4-band EQ | EQ | Parametric equalizer |
| Limiter | LIM | Brick-wall limiter |

### Master Channel

Press **Shift + Step 8** (MSTR). Opens the **master FX chain** — the same 17 FX types as per-track FX (including 4-band EQ and compressor as selectable slot types), applied to the master bus.

Default `eq4` mid bands: Low-Mid **500 Hz**, High-Mid **3000 Hz** (both editable). Low/high shelves and gains are adjustable per band (±12 dB).

### PGM Browser

Press **Shift + Step 4** (PGM). Browse and load drum kits:

- Navigate folders and kits across factory and user libraries
- 6 entries per page with page navigation on steps 4 and 8
- Tap to load a kit; Shift + tap to load and immediately enter note edit
- Supports hierarchical folder structure (drums, bass, etc.)

### BPM View

Displayed on the BPM button. Press BPM to increase tempo, Shift + BPM to decrease. Range: 40–240 BPM. In the settings grid, tap tempo is also available.

### Info / Settings Grid

Press **Shift + Track** to open. A paginated settings grid (2 pages × 8 items):

| Setting | Description |
|---------|-------------|
| Rec Quantize | Off, 1/8, 1/16 for live recording |
| Metronome | Toggle metronome on/off (accent on beat 1) |
| Record | Start/stop master output recording |
| Project Load | 48 project slots (6 pages × 8) |
| Clock Source | Internal or external MIDI clock |
| User Library | Open user sample/project folder |
| Swing | 50–80% swing amount |
| Project Save | Save to 48 slots (6 pages × 8) |
| Version | Current version number |
| Pattern Length | Default 8, 16, 32, or 64 steps |
| Tutorial | Open tutorial / help link |
| Color Scheme | 8 preset + 8 user-customizable step color themes |
| Project Switch Mode | Immediate or next-bar project slot switching |
| Tape Animation | Toggle play button animation on/off |
| Pattern Change Mode | Immediate, 1–4 bar queued switching |
| Factory Reset | Long-press to reset all data |

**Output mode (MIDI / Sample)** is configured per drum machine in **Track Settings**, not in this grid.

### Record Settings

Accessed via Shift on the Record item in settings:

- **Format**: WAV or MP3
- **MP3 Bitrate**: 128, 192, 256, or 320 kbps
- **WAV Bit Depth**: 16, 24, or 32-bit

### Track Settings

Per-drum-machine configuration:

- Output mode (MIDI / Sample)
- Transpose
- Per-DM FX chain
- MIDI input channel
- MIDI output channel

### Live Record Mode

Press **Mod + Play** during playback to enter live record overdub. Finger-drum on steps 1–8 to record hits into the pattern in real time. Quantize options: off, 1/8, 1/16.

- Mod during live record adds drum rolls
- Track button arms pattern clear
- Back/Play exits live record

### Roll / Retrigger Mode

Press **Shift + Mod** to toggle. When active, holding a step button triggers rapid-fire repeats at adjustable rates: 1/32, 1/24, 1/16, 1/12, 1/8, 1/4, 1/2. Use Track to increase rate, Pattern to decrease.

---

## Shift Shortcuts

Hold Shift and press a step button for quick access (configurable via `shift-shortcuts.json`):

| Step | Label | Action |
|------|-------|--------|
| 1 | VERSION | Display-only label (`V` + version) while Shift is held |
| 2 | VEL | Velocity edit view |
| 3 | EDIT+ | Track edit view |
| 4 | PGM | Program/kit browser |
| 5 | STP | Cycle step input mode (Step → 909 → Keyboard) |
| 6 | TRK FX | Per-track / DM FX chain |
| 7 | MIXER | Mixer view |
| 8 | MSTR | Master FX chain |

---

## Drum Kit System

### Factory Kits

Bundled kits (with samples):

**Drums**

- **606** — Classic Roland-style drum machine
- **808 1915** — Analog-style drum sounds
- **909 - My first** — Dance music staple
- **Blomp** (`klomp`) — Electronic percussion

**Bass**

- **303** — Bass synthesizer (chromatic)
- **101 Essential** — Analog bass (chromatic)

### Custom Kits

Create your own kits in the user directory:

- **macOS**: `~/Library/Application Support/com.seqman.stepdeq/kits/`
- **Windows**: `%APPDATA%\com.seqman.stepdeq\kits\`

Each kit is a folder containing WAV samples and a `kit.json`:

```json
{
  "name": "My Kit",
  "author": "Your Name",
  "tracks": [
    { "sample": "kick.wav", "chokeGroup": 0 },
    { "sample": "snare.wav", "chokeGroup": 0 },
    { "sample": "hat-closed.wav", "chokeGroup": 1 },
    { "sample": "hat-open.wav", "chokeGroup": 1 },
    { "sample": "tom-lo.wav", "chokeGroup": 0 },
    { "sample": "tom-hi.wav", "chokeGroup": 0 },
    { "sample": "cymbal.wav", "chokeGroup": 0 },
    { "sample": "clap.wav", "chokeGroup": 0 }
  ]
}
```

**Choke groups** (0–4): Sounds in the same group (1–4) cut each other off. Use for open/closed hi-hat pairs. Set to 0 for no choking.

### Multisample Kits (Keys / Bass)

For pitched instruments, set `"type": "multisample"` on the kit. Each track has a `rootNote` (the MIDI note its sample was recorded at) and a `zones` list. StepDeq pitches each note from the nearest zone. The factory **101 Essential** kit uses this format with a zone for every octave.

```json
{
  "name": "My Bass",
  "author": "Your Name",
  "type": "multisample",
  "tracks": [
    {
      "sample": "bass_c3.wav",
      "chokeGroup": 0,
      "rootNote": 60,
      "zones": [
        { "sample": "bass_c2.wav", "rootNote": 48 },
        { "sample": "bass_c3.wav", "rootNote": 60 },
        { "sample": "bass_c4.wav", "rootNote": 72 }
      ]
    }
  ]
}
```

### Kit Builder (Browser Tool)

You can build drum and keys kits without writing JSON, using the [Kit Builder](https://www.seqman.com/kit-builder) on seqman.com:

1. Drop WAV files into the drop zone and assign them to pads
2. Choose **Drum Kit** or **Keys Kit**
3. Drum kits: set the choke group per pad (0–4)
4. Keys kits: set each pad's root note and add zones
5. Download the `.zip` and unzip it into your user kits folder (paths above)

---

## MIDI

### Output

StepDeq sends MIDI note on/off messages through the system's virtual MIDI ports. It auto-detects ports named "StreamDeck" or "IAC", falling back to the first available port.

Each drum machine can be assigned its own MIDI output channel (1–16) via Track Settings.

### Input

- **MIDI Clock**: Sync to external clock (24 PPQ). Automatically derives BPM.
- **Start/Stop/Continue**: Responds to transport messages (Continue is treated like Start).
- **Note input**: External MIDI notes can trigger sounds.
- **Per-DM MIDI input channels** configurable via Track Settings.

---

## Recording & Export

StepDeq can record the master output directly:

1. Open Info/Settings (Shift + Track)
2. Tap the Record setting, or press Shift on it to configure format/quality
3. Start playback — recording captures everything
4. Stop recording to save

**Formats**: WAV (16/24/32-bit) or MP3 (128–320 kbps)

**Output location**:

- **macOS**: `~/Library/Application Support/com.seqman.stepdeq/recordings/`
- **Windows**: `%APPDATA%\com.seqman.stepdeq\recordings\`

Files are named `stepdeq_YYYY-MM-DD_HH-MM-SS.wav` (or `.mp3`).

---

## Visual Customization

### Step Color Schemes

**8 preset schemes:** NEON MINT, MODERN, BPM GREEN, SUNSET, CYBERPUNK, MONO, OCEAN, RAINBOW.

**8 user schemes** (defaults): CLASSIC, LAVENDER, BLOOD MOON, GOLDEN, ELECTRIC, FOREST, CORAL, MIDNIGHT — fully customizable via the Stream Deck Property Inspector (off/on, playhead, text, border).

### Animations

- **Tape reels** — Spinning reel animation on the Play button (BPM-synced)
- **Maneki Neko** — Lucky cat animation on Shift + Track (info button)
- **Ghost** — Pixel-art ghost on the Fade Out FX slot (Pattern)
- **Volcano** — Pixel-art volcano on the Tape Stop FX slot (Step 8 by default)

---

## Save & Load

### Auto-save

Changes are marked dirty and written to disk about every **5 seconds** while dirty. Explicit saves also run on stop and other state transitions.

### 48 Project Slots

6 pages × 8 slots. Full state is preserved per slot:

- All patterns and track data
- BPM, swing, per-DM output mode
- Clock source
- Kit assignments
- Song arrangement
- Master FX chain
- Color scheme preferences

### File Location

- **macOS**: `~/Library/Application Support/com.seqman.stepdeq/`
- **Windows**: `%APPDATA%\com.seqman.stepdeq\`

---

## Technical Specifications

| Spec | Detail |
|------|--------|
| Platform | Elgato Stream Deck (15 buttons) |
| Runtime | Node.js 20 via Stream Deck SDK |
| Audio engine | Web Audio API (`node-web-audio-api`) |
| MIDI | easymidi / @julusian/midi |
| Rendering | Dynamic SVG generation (off-thread worker) |
| Language | TypeScript |
| Bundler | Rollup |
| OS support | macOS 12+, Windows 10+ |
| BPM range | 40–240 |
| Swing | 50–80% |
| Patterns | 48 (8 pages × 6 per page) |
| Project slots | 48 (6 pages × 8 per page) |
| Steps per pattern | 8, 16, 32, or 64 |
| Tracks per pattern | 8 sounds × up to 8 drum machines |
| Song length | 128 bars × 8 drum machines |
| Performance FX slots | 10 (9 types + empty) |
| Insert FX types | 17 |
| Insert FX slots per chain | 20 |
| Volume | dB (−70 to +6) |
| Choke groups | 0–4 |
