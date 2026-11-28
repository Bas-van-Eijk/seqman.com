// Screenshots of the StepDeq views, in public/screens/<file>.webp.
// `how` = button route to get there, `what` = what the view does.
export interface Screen { file: string; title: string; how?: string; what?: string }
export interface ScreenGroup { name: string; screens: Screen[] }

export const screenGroups: ScreenGroup[] = [
  { name: 'Main view', screens: [
    { file: 'main-step-view', title: 'Main step view' },
    { file: 'main-pagination', title: 'Step pages' },
    { file: 'shift-main', title: 'Shift shortcuts' },
  ] },
  { name: 'Step input modes', screens: [
    { file: '909-mode', title: '909 accent mode' },
    { file: '909-mode-2', title: 'Shift view in 909 mode' },
    { file: 'keyboard-mode-2', title: 'Keyboard mode' },
    { file: 'keyboard-mode', title: 'Keyboard mode with Mod' },
  ] },
  { name: 'Playing and recording', screens: [
    { file: 'live-record-mode', title: 'Live record' },
    { file: 'roll-note-repeat', title: 'Roll / note repeat' },
  ] },
  { name: 'Tracks and sounds', screens: [
    { file: 'track-view', title: 'Track select' },
    { file: 'track-settings', title: 'Track settings' },
    { file: 'sound-select', title: 'Sound select' },
    { file: 'sound-mute', title: 'Sound mute' },
  ] },
  { name: 'Patterns and song', screens: [
    { file: 'pattern-view', title: 'Pattern select' },
    { file: 'pattern-settings', title: 'Pattern settings' },
    { file: 'song-mode', title: 'Song mode' },
    { file: 'song-mode-2', title: 'Song mode, scrolled' },
  ] },
  { name: 'Editing', screens: [
    { file: 'velocity-adjust-view', title: 'Velocity edit' },
    { file: 'edit-plus', title: 'Track edit (EDIT+)' },
    { file: 'note-adjust-view', title: 'Note edit (MIDI)' },
    { file: 'pgm-kit-modify', title: 'Note edit (samples)' },
  ] },
  { name: 'Kits (PGM)', screens: [
    { file: 'pgm-select-1', title: 'Kit browser' },
    { file: 'pgm-select-2', title: 'Kit libraries' },
    { file: 'pgm-adjust', title: 'Kit browser with Shift' },
  ] },
  { name: 'Mixer', screens: [
    { file: 'mixer-track', title: 'Mixer' },
    { file: 'mixer-master', title: 'Mixer with Mod' },
  ] },
  { name: 'Performance FX', screens: [
    { file: 'fx-performance', title: 'Performance FX' },
    { file: 'fx-performance-shift-to-params', title: 'Performance FX, Shift held' },
    { file: 'fx-performance-parameters', title: 'Performance FX parameters' },
    { file: 'fx-performance-parameters-2', title: 'Performance FX parameters, Shift held' },
  ] },
  { name: 'FX chains', screens: [
    { file: 'fx-1', title: 'Per-sound FX chain' },
    { file: 'fx-shift-params', title: 'FX chain, Shift held' },
    { file: 'fx-swap', title: 'Move an effect' },
    { file: 'fx-eq-parameters', title: 'EQ parameters' },
    { file: 'fx-master', title: 'Master FX chain' },
  ] },
  { name: 'Settings and projects', screens: [
    { file: 'settings-1', title: 'Settings, page 1' },
    { file: 'settings-2', title: 'Settings, page 2' },
    { file: 'load-project', title: 'Load project' },
    { file: 'save-project', title: 'Save project' },
  ] },
  { name: 'Stream Deck app settings', screens: [
    { file: 'elgato-settings-1', title: 'Track button settings' },
    { file: 'elgato-settings-step', title: 'Step button settings' },
    { file: 'elgato-settings-user-colors', title: 'User color schemes' },
  ] },
]
