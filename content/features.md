# StepDeq - Stream Deck Step Sequencer

A powerful multi-track drum sequencer plugin for Elgato Stream Deck with variable pattern lengths (8/16/32/64 steps).

## Core Features

### Sequencer

- **8 sounds per drum machine** — Each sound can trigger a different sample/note
- **Up to 8 drum machines** — Layer kits and routes
- **8/16/32/64 Steps per pattern** — Variable-length drum machine style sequencing
- **48 Patterns** — Store different beats across 8 pages (6 patterns per page)
- **Variable BPM** — 40–240 BPM with tap tempo support
- **Swing** — Adjustable swing amount (50–80%) for groove

### Playback Modes

- **MIDI Output** — Send MIDI notes to your DAW or hardware (per drum machine)
- **Sample Output** — Play WAV files directly (no DAW required)
- **Internal Clock** — Standalone operation
- **External Clock** — Sync to MIDI clock from DAW/hardware

### Pattern System

- **48 Patterns** — 8 pages × 6 patterns per page, each with independent track data
- **Paginated Navigation:**
  - Buttons 1–3 and 5–7 show patterns on current page
  - Button 4 (↑) navigates to previous page
  - Button 8 (↓) navigates to next page
  - Page indicator dots show current position (1–8)
- **Pattern Change Modes:**
  - Immediate — Switch instantly
  - 1–4 Bar — Queue change, switch after N bars
- **Song Mode** — 128-bar × 8-track song grid for chaining patterns into arrangements

### Track Features

- **Per-sound volume** — Individual volume control in dB (−70 to +6)
- **Per-sound mute** — Mute individual sounds
- **Retrigger/Roll** — Drum roll effect with adjustable rates:
  - 1/32, 1/24, 1/16, 1/12, 1/8, 1/4, 1/2
- **Choke Groups** — 4 choke groups for hi-hat behavior (0 = none, 1–4)
- **Sound Selection** — Choose from 8 sounds per drum machine
- **Step input modes** — Step, 909 accent, or Keyboard (Shift+Step 5 cycles)

---

## Drum Kit System

### Bundled Kits (with samples)

**Drums:** 606, 808 1915, 909 - My first, Blomp (`klomp`)

**Bass:** 303, 101 Essential

### Kit Browser (Shift+Step 4)

- Press **Shift + Step 4** to open the PGM kit browser
- Navigate folders and kits across factory and user libraries
- 6 entries per page with page navigation on steps 4 and 8
- Tap to load a kit; Shift + tap loads and enters note edit
- Press Back/Play to exit

### Custom Kits

Create your own kits by adding a folder to the user kits directory:

**macOS:** `~/Library/Application Support/com.seqman.stepdeq/kits/`
**Windows:** `%APPDATA%\com.seqman.stepdeq\kits\`

Each kit folder needs:

- `kit.json` — Kit configuration file
- Sample files (WAV format)

**kit.json format:**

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

**Choke Groups:** Tracks in the same choke group (1–4) cut each other off. Use 0 for no choke. Typical use: closed and open hi-hats in the same group.

**Kit Builder:** Build drum and keys kits in your browser at [seqman.com/kit-builder](https://www.seqman.com/kit-builder), then download a ready-to-use `.zip`.

---

## Audio Engine (Sample Mode)

### Sample Playback

- **Low-latency playback** — Optimized for real-time performance
- **Polyphonic** — Multiple samples can play simultaneously
- **WAV support** — Load your own sample folders
- **Factory kits** — Bundled drum and bass kits included

### Master Channel

- **Master FX chain** — Same 17 insert FX types as per-sound / per-DM chains (chorus, filter, delay, compressor, EQ, limiter, reverb, and more)
- **4-band EQ** available as an FX type (`eq4`): Low / Low-Mid / High-Mid / High, ±12 dB; default mid freqs 500 Hz and 3000 Hz
- **Compressor / limiter** available as FX types in the same chain

### VU Meters

- Real-time per-sound level visualization in mixer view

---

## Visual Customization

### Step Button Color Schemes

**8 Preset Schemes:**

1. **NEON MINT** — Fresh mint greens with cyan
2. **MODERN** — Subtle blue-based
3. **BPM GREEN** — Like the BPM button style
4. **SUNSET** — Warm oranges and reds
5. **CYBERPUNK** — Neon pink and cyan
6. **MONO** — Elegant grayscale
7. **OCEAN** — Deep blues and teals
8. **RAINBOW** — Over the top pinks, purples, yellows

**8 User Custom Schemes (defaults):**

1. **CLASSIC** — Bright green/yellow/orange (original)
2. **LAVENDER** — Soft purples and pinks
3. **BLOOD MOON** — Deep reds and crimsons
4. **GOLDEN** — Warm golds and ambers
5. **ELECTRIC** — Vivid electric blues
6. **FOREST** — Earthy greens and browns
7. **CORAL** — Tropical corals and teals
8. **MIDNIGHT** — Deep navy with silver

Each user scheme is fully customizable via the Property Inspector:

- Off color (inactive step)
- On color (active step)
- Playhead color (current position, inactive)
- Playhead+Active color (current position, active)
- Text colors (active/inactive)
- Border color

### Modifier Button Colors

Customize the appearance of:

- **Shift Button** — Active/inactive background and border
- **Roll Button** — Active/inactive background, border, and text
- **Page Button** — Background and border

---

## Views & Modes

### Main Views

- **Sequencer** — Step buttons show pattern, tap to toggle steps
- **Mixer** — Per-sound volume faders with VU meters (dB)
- **Pattern Select** — Choose from 48 patterns (8 pages × 6 per page)
- **Song Mode** — 128-bar × 8-track arrangement grid
- **Performance FX** — 10 hold-to-activate slots

### Edit Modes

- **Note Edit** — Change the MIDI note for each sound
- **Track Edit** — Tuning, envelope, retrigger, choke group
- **Sound Select** — Pick from 8 sounds per drum machine
- **Velocity / Pitch** — Per-step velocity (Mod = pitch)
- **Master FX** — Master bus insert FX chain
- **Per-sound / Per-DM FX** — Insert FX chains (up to 20 slots)
  - In a parameter view, Track and Pattern do nothing (Back leaves it)

### Settings View (Shift + Track)

- Rec quantize, metronome, record, project load/save
- Clock source, user library, swing (50–80%)
- Version, default pattern length, tutorial
- Color scheme, project switch mode, tape animation
- Pattern change mode, factory reset

Output mode (MIDI/Sample) is per drum machine under **Track Settings**.

---

## Save & Load

### Project Persistence

- **Auto-save** — Dirty state flushed to disk about every 5 seconds
- **48 Project Slots** — 6 pages × 8 slots
- **Full State Saved:**
  - All 48 patterns with track data
  - BPM, swing, per-DM output mode
  - Clock source
  - Kit assignments
  - Song grid
  - Master FX chain
  - Color scheme preferences
  - Modifier button colors

### File Location

- **macOS:** `~/Library/Application Support/com.seqman.stepdeq/`
- **Windows:** `%APPDATA%\com.seqman.stepdeq\`

---

## Button Layout

### Stream Deck Layout (5×3 grid, 15 buttons)

```
[ Step 1 ] [ Step 2 ] [ Step 3 ] [ Step 4 ] [  Track  ]
[ Step 5 ] [ Step 6 ] [ Step 7 ] [ Step 8 ] [ Pattern ]
[  Shift ] [  Sound  ] [  BPM  ] [Mod/Roll] [Back/Play]
```

### Button Roles

- **Step 1–8** — Toggle steps on/off; Shift-hold for shortcuts
- **Track** — Select track / drum machine; Shift = info/settings; Mod = step page up
- **Pattern** — Pattern selection; Shift = toggle song mode; Mod = step page down
- **Shift** — Hold for modifier layer
- **Sound** — Hold to select sounds; Shift = toggle mute view
- **BPM** — Increase tempo (+1); Shift = decrease (−1); Mod = toggle FX view
- **Mod/Roll** — Toggle mod modifier; Shift = toggle roll mode
- **Back/Play** — Play (stopped) / Back (sub-views); Shift = stop (playing) or toggle recording (stopped); Mod = live record overdub (playing)

---

## Property Inspector Settings

Access by clicking any StepDeq button in Stream Deck:

### User Color Schemes (U1–U8)

- Name
- Off/On colors
- Playhead colors
- Text colors
- Border color

### Modifier Button Colors

- Shift button colors
- Roll button colors
- Page button colors

---

## Shift Shortcuts

When holding Shift, step buttons show hint labels (from `shift-shortcuts.json`):

| Button | Shortcut | Label | Function |
|--------|----------|-------|----------|
| 1 | Shift+1 | VERSION | Version label only (no action) |
| 2 | Shift+2 | VEL | Velocity / pitch edit view |
| 3 | Shift+3 | EDIT+ | Track edit view |
| 4 | Shift+4 | PGM | Kit browser |
| 5 | Shift+5 | STP | Cycle Step → 909 → Keyboard |
| 6 | Shift+6 | TRK FX | Per-track / DM FX chain |
| 7 | Shift+7 | MIXER | Mixer view |
| 8 | Shift+8 | MSTR | Master FX chain |

Other Shift combinations:

- **Shift + Track** — Open info/settings view
- **Shift + Pattern** — Toggle song mode
- **Shift + Sound** — Toggle mute view
- **Shift + BPM** — Decrease BPM
- **Shift + Mod** — Toggle roll mode
- **Shift + Back/Play** — Stop playback (playing) or toggle recording (stopped)

---

## Technical Specifications

- **Node.js** runtime via Stream Deck SDK
- **Web Audio API** for sample playback
- **MIDI** via @julusian/midi (RtMidi), output on its own thread
- **SVG** dynamic button rendering
- **TypeScript** codebase
- **Rollup** bundler

---

## Version History

See CHANGELOG.md for detailed version history (if present). App version is shown in settings (currently driven by `APP_VERSION` in code).
