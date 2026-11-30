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

In the parameter view of an effect (Shift + slot), **Track** and **Pattern** do nothing, so you stay in the edit. Back leaves it. This applies to the per-sound, per-DM and master FX chains.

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

## Effect Parameters

Two systems hold effect parameters. The tables below are the ranges, steps and defaults. Holding a button accelerates on all of them (see [Holding to Change Values](#holding-to-change-values)). A linear parameter with more than 60 steps from min to max uses the long ladder (×1 to ×64); the rest, and the frequencies, use the short one.

### Track / DM / Master FX (`FX_PARAM_DEFS`)

Used by sound, drum-machine and master FX slots. `Index` is the button (0 = first). Names and units come from `FX_PARAM_NAMES` and `FX_PARAM_UNITS`. A step marked *log* is a fraction of the value per tap (3 %), not a fixed amount.

| Effect | Index | Label | Unit | Range | Step | Default |
|---|---|---|---|---|---|---|
| `chorus` | 0 | RATE | Hz | 0.1 to 10 | 0.1 | 1.5 |
| `chorus` | 1 | DEPTH | % | 0 to 100 | 1 | 50 |
| `chorus` | 2 | MIX | % | 0 to 100 | 1 | 50 |
| `filter` | 0 | FREQ | Hz | 20 to 20000 | 0.03 (log, 3 %) | 1000 |
| `filter` | 1 | Q | - | 0.1 to 20 | 0.1 | 1 |
| `filter` | 2 | MIX | % | 0 to 100 | 1 | 100 |
| `filter` | 3 | TYPE | - | 0 to 2 | 1 | 0 |
| `delay` | 0 | TIME | s | 0.01 to 1 | 0.01 | 0.3 |
| `delay` | 1 | FDBK | % | 0 to 95 | 1 | 40 |
| `delay` | 2 | MIX | % | 0 to 100 | 1 | 30 |
| `compressor` | 0 | THRS | dB | -60 to 0 | 1 | -24 |
| `compressor` | 1 | RATIO | - | 1 to 20 | 1 | 4 |
| `compressor` | 2 | ATK | ms | 0.1 to 100 | 0.1 | 3 |
| `compressor` | 3 | REL | ms | 10 to 1000 | 1 | 250 |
| `compressor` | 4 | SC SRC | - | -1 to 7 | 1 | -1 |
| `compressor` | 5 | SC GN | dB | -60 to 12 | 1 | 0 |
| `compressor` | 6 | SC MIX | % | 0 to 100 | 1 | 100 |
| `wahwah` | 0 | FREQ | Hz | 100 to 3000 | 0.03 (log, 3 %) | 800 |
| `wahwah` | 1 | Q | - | 0.5 to 20 | 0.1 | 5 |
| `wahwah` | 2 | RATE | Hz | 0.1 to 10 | 0.1 | 2 |
| `wahwah` | 3 | DEPTH | % | 0 to 100 | 1 | 80 |
| `wahwah` | 4 | MIX | % | 0 to 100 | 1 | 100 |
| `tremolo` | 0 | RATE | Hz | 0.1 to 20 | 0.1 | 4 |
| `tremolo` | 1 | DEPTH | % | 0 to 100 | 1 | 50 |
| `phaser` | 0 | RATE | Hz | 0.1 to 10 | 0.1 | 0.5 |
| `phaser` | 1 | DEPTH | % | 0 to 100 | 1 | 70 |
| `phaser` | 2 | FDBK | % | 0 to 95 | 1 | 40 |
| `phaser` | 3 | MIX | % | 0 to 100 | 1 | 50 |
| `bitcrusher` | 0 | BITS | - | 1 to 16 | 1 | 8 |
| `bitcrusher` | 1 | RATE | % | 1 to 100 | 1 | 50 |
| `bitcrusher` | 2 | MIX | % | 0 to 100 | 1 | 100 |
| `moogFilter` | 0 | FREQ | Hz | 20 to 20000 | 0.03 (log, 3 %) | 1000 |
| `moogFilter` | 1 | RESO | % | 0 to 100 | 1 | 40 |
| `moogFilter` | 2 | MIX | % | 0 to 100 | 1 | 100 |
| `pingPongDelay` | 0 | TIME | s | 0.01 to 1 | 0.01 | 0.25 |
| `pingPongDelay` | 1 | FDBK | % | 0 to 95 | 1 | 40 |
| `pingPongDelay` | 2 | MIX | % | 0 to 100 | 1 | 30 |
| `reverb` | 0 | DECAY | s | 0.1 to 5 | 0.1 | 2 |
| `reverb` | 1 | DAMP | % | 0 to 100 | 1 | 50 |
| `reverb` | 2 | MIX | % | 0 to 100 | 1 | 30 |
| `panner` | 0 | PAN | - | -100 to 100 | 1 | 0 |
| `gain` | 0 | GAIN | dB | -24 to 24 | 1 | 0 |
| `overdrive` | 0 | DRIVE | % | 0 to 100 | 1 | 50 |
| `overdrive` | 1 | TONE | Hz | 20 to 20000 | 0.03 (log, 3 %) | 3000 |
| `overdrive` | 2 | MIX | % | 0 to 100 | 1 | 50 |
| `overdrive` | 3 | ALGO | - | 0 to 5 | 1 | 0 |
| `cabinet` | 0 | MIX | % | 0 to 100 | 1 | 50 |
| `cabinet` | 1 | TONE | Hz | 20 to 20000 | 0.03 (log, 3 %) | 2000 |
| `eq4` | 0 | LOW | dB | -12 to 12 | 1 | 0 |
| `eq4` | 1 | LM F | Hz | 100 to 2000 | 0.03 (log, 3 %) | 500 |
| `eq4` | 2 | LM G | dB | -12 to 12 | 1 | 0 |
| `eq4` | 3 | HM F | Hz | 1000 to 10000 | 0.03 (log, 3 %) | 3000 |
| `eq4` | 4 | HM G | dB | -12 to 12 | 1 | 0 |
| `eq4` | 5 | HIGH | dB | -12 to 12 | 1 | 0 |
| `limiter` | 0 | CEIL | dB | -30 to 0 | 1 | -3 |
| `limiter` | 1 | REL | ms | 10 to 500 | 1 | 100 |
| `limiter` | 2 | MKUP | dB | 0 to 12 | 1 | 0 |

### Performance FX (`PERF_FX_PARAM_DEFS`, `PERF_FX_COMMON_DEFS`)

Used by the performance slots (Mod + BPM). Index 0 and 1 are rise and fade for every type. They exist only here: stored in beats (1 bar = 4 beats), shown as bars where possible. Wet and feedback are percent (0-100), like the track FX. Where a track effect has the same parameter, the range and step match that track effect. All values are whole numbers (percent, Hz, beats, drive). `Field` is the name stored on the slot.

| Effect | Index | Field | Same as track FX | Range | Step | Default |
|---|---|---|---|---|---|---|
| all | 0 | `riseBeats` | - | 1 to 32 beats | 1 | 4 |
| all | 1 | `fadeBeats` | - | 1 to 32 beats | 1 | 4 |
| `delay` | 2 | `delayFeedback` | `delay` feedback | 0 to 95 | 1 | 40 |
| `delay` | 3 | `delayWet` | `delay` mix | 0 to 100 | 1 | 70 |
| `bitcrush` | 2 | `crushDrive` | - | 10 to 200 | 1 | 80 |
| `bitcrush` | 3 | `crushWet` | `bitcrusher` mix | 0 to 100 | 1 | 80 |
| `lpf` | 2 | `lpfFreq` | `filter` frequency, narrower range | 100 to 2000 | 0.03 (log, 3 %) | 200 |
| `lpf` | 3 | `lpfWet` | `filter` mix | 0 to 100 | 1 | 100 |
| `hpf` | 2 | `hpfFreq` | `filter` frequency, narrower range | 1000 to 10000 | 0.03 (log, 3 %) | 5000 |
| `hpf` | 3 | `hpfWet` | `filter` mix | 0 to 100 | 1 | 100 |
| `reverb` | 2 | `reverbWet` | `reverb` mix | 0 to 100 | 1 | 60 |
| `ott` | 2 | `ottWet` | `reverb` mix (no track equivalent, same scale) | 0 to 100 | 1 | 80 |
| `drumbuss` | 2 | `dbussDrive` | - | 1 to 20 | 1 | 4 |
| `drumbuss` | 3 | `dbussWet` | `reverb` mix (no track equivalent, same scale) | 0 to 100 | 1 | 85 |

Deliberate differences from the track FX:

- Rise and fade exist only on the performance FX.
- Delay time is fixed (a dotted eighth, synced to the BPM). The track delay has a time knob.
- Bitcrush has `drive` (a gain into the crusher) instead of bits and rate.
- Reverb has wet only, no decay or damping.
- Filter sweeps use narrower ranges (LPF 100 to 2000 Hz, HPF 1000 to 10000 Hz, track filter 20 to 20000 Hz) and a fixed release sweep. No Q or type.
- Defaults are stronger (a performance wants an audible effect), for example delay mix 70 against 30 on the track delay.
- Type names differ: `bitcrush` (track: `bitcrusher`). `lpf` and `hpf` have no track equivalent. `ott`, `drumbuss`, `tapestop` and `fadeout` exist only as performance FX.
- Tape stop is not in either table. Its floor (0.01 per tap) and ramp-down (0.1 bar per tap) accelerate on hold; ramp-up stays linear (1 beat per tap).

---

## Holding to Change Values

One tap changes a value by one small step (for example 1 dB, 1 BPM, 1 note). Holding the button repeats the step; the longer you hold, the bigger the step. The repeat starts after 300 ms (500 ms for FX parameters and the mixer), then runs every 80 ms (BPM: every 50 ms). A hold that goes on for a while steps up through a ladder (×1, ×2, ×3, ×6) and then the next rung for longer holds. Releasing the button resets the ladder, so the next press starts at the smallest step again.

| Value | Accelerates | Notes |
|---|---|---|
| FX parameters (sound, drum machine, master) | Yes | Frequencies move by 3% per tap (log). Params with more than 60 steps from min to max (compressor attack/release, limiter release, pan, percent params, delay time, filter Q) use the long ladder ×1 to ×64, doubling per rung. Others use ×1 to ×6. |
| Performance FX (LPF/HPF/bitcrush freq, drive, wet, feedback, rise/fade) | Yes | Same helper as the FX parameters. |
| Tape stop (floor, ramp-down) | Yes | Floor in 1% steps, ramp-down in 0.1 bar steps. Ramp-up stays linear (1 beat per step). |
| Mixer volume | Yes | |
| Sample trim (start/end) | Yes | Own ladder (×0.5, ×1, ×2, ×5). |
| BPM | Yes | Ladder ×1–×6 per repeat, clamped to 40–240. |
| Track note | Yes | Ladder ×1–×6, clamped to 0–127. |
| Transpose | Yes | Ladder ×1–×6, clamped to ±48. Resets when the button is released. |
| Navigation arrows (pattern, song, PGM, etc.) | No | Discrete steps through items. Accelerating would skip items. |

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

Notes are sent from their own thread at the moment they are due, so a busy deck (switching views, saving) does not make them late.

### Input

- **MIDI Clock**: Sync to external clock (24 PPQ). StepDeq follows both the tempo and the beat position of the clock pulses, so it stays in time with the master. When the clock stops, playback stops.
- **Start/Stop/Continue**: Responds to transport messages (Continue is treated like Start).
- **Note input**: External MIDI notes can trigger sounds.
- **Per-DM MIDI input channels** configurable via Track Settings.

### Connecting to Ableton Live (IAC Driver)

StepDeq cannot send MIDI straight into Ableton. On macOS, use the built-in **IAC Driver**: a virtual MIDI connection between apps. You create it once.

**1. Create the IAC port**

1. Open **Audio MIDI Setup** (in Applications > Utilities).
2. Choose **Window > Show MIDI Studio**.
3. Double-click **IAC Driver**.
4. Tick **Device is online**.
5. Under **Ports**, click **+** and name the port **StreamDeck-Out**.
6. Click **Apply**.

![IAC Driver with a port named StreamDeck-Out](/docs/iac-driver-setup.png)

StepDeq looks for a MIDI port whose name contains "StreamDeck" first, and then for "IAC". `StreamDeck-Out` is found automatically. If no such port exists, StepDeq uses the first MIDI output it finds, which may be another device.

**2. Receive the notes in Ableton**

1. In Ableton Live, open **Preferences > Link, Tempo & MIDI**, and scroll to **MIDI Ports**.
2. On the **In: IAC Driver (StreamDeck-Out)** line, set **Track** to on. Sync, Remote and MPE stay off.
3. Create a MIDI track with an instrument on it (for example a Drum Rack).
4. On that track, set **MIDI From** to **IAC Driver** / **StreamDeck-Out**, and **Monitor** to **In**.
5. Arm the track.

![Ableton Live MIDI Ports: In and Out on IAC Driver (StreamDeck-Out)](/docs/ableton-midi-preferences.png)

Each drum machine in StepDeq sends on its own MIDI channel (1–16, set in Track Settings). Either set the Ableton track to that channel, or leave it on **All Channels**.

**3. (Optional) Let StepDeq follow Ableton's tempo**

1. In Ableton's preferences, on the **Out: IAC Driver (StreamDeck-Out)** line, set **Sync** to on. Ableton now sends MIDI clock to the port.
2. In StepDeq, set **Clock Source** to **External** (Settings view, Shift + Track). StepDeq now starts and stops with Ableton and follows its tempo and beat. Changing the Clock Source while playing stops playback.

The **Track** and **Remote** boxes on the Out line are on in the setup above. StepDeq does not need them. Do not route a track's MIDI output to this port, or StepDeq's notes come back into Ableton.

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
| MIDI | @julusian/midi (RtMidi), output on its own thread |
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
