window.larynxGuides = [
  {
    id: 'larynx-install',
    title: 'Add the filters to OBS',
    summary: 'Set up the three experimental Larynx filters in OBS Studio on 64-bit Windows.',
    steps: [
      {
        title: 'Install with OBS closed',
        detail:
          'For OBS 33, extract the Windows x64 package and copy its three named folders into %PROGRAMDATA%\\obs-studio\\plugins. Keep each DLL in its own folder.',
      },
      {
        title: 'Pick an audio source',
        detail:
          'Open OBS. Right-click your microphone or Mymio audio source, open Filters and select the plus under Audio/Video Filters.',
      },
      {
        title: 'Listen to the filter chain',
        detail:
          'Add Larynx by Mymio for voice processing. Put Larynx-FX after it for character effects. Use the separate Larynx-SC filter on your music source for ducking, then audition the chain in a short recording.',
      },
    ],
    features: ['Windows x64', 'OBS 33 install layout', 'Three separate filters'],
  },
  {
    id: 'larynx-dynamics',
    title: 'Even out a microphone',
    summary: 'Keep a quiet aside and a sudden shout intelligible in the same conversation.',
    steps: [
      {
        title: 'Set the input level',
        detail:
          'Speak a quiet line, then a loud one. Set input gain and raise the gate threshold just enough to quiet the room between words.',
      },
      {
        title: 'Tame loud syllables',
        detail:
          'Adjust the thresholds and ratios of the two compressors. Use the de-esser on sharp S sounds, and the low-level expander to soften quiet background sound.',
      },
      {
        title: 'Compare the recording',
        detail:
          'Set output gain, then compare the recording with the filter on and off. Listen for cut-off word endings as well as sudden peaks. The output clamp caps sample peaks at −1 dBFS.',
      },
    ],
    features: [
      'Gate and expander',
      'Two compressors',
      'Three sidechain inputs',
      'De-esser',
      'Input and output gain',
      '−1 dBFS sample-peak clamp',
    ],
  },
  {
    id: 'larynx-tone',
    title: 'Shape the tone and space',
    summary: 'Give a thin voice more body, soften a bright mic or put a little room behind a line.',
    steps: [
      {
        title: 'Balance the tone',
        detail: 'Move the low and high EQ controls in small steps while listening to the same phrase.',
      },
      {
        title: 'Colour the voice',
        detail:
          'Choose a saturation character, such as Tape or Tube. Raise its drive gradually to hear the texture it adds.',
      },
      {
        title: 'Place it in a room',
        detail:
          'Set the delay time and amount, add room tail and use Dry / wet to blend the processed and original sound.',
      },
    ],
    features: ['Low and high EQ', 'Five saturation curves', 'Delay', 'Room tail', 'Dry / wet blend'],
  },
  {
    id: 'larynx-fx',
    title: 'Perform a character voice',
    summary: 'Audition 40 experimental voice effects using the same short recording.',
    steps: [
      {
        title: 'Open Larynx-FX',
        detail:
          'Add Larynx-FX (Voice Effects) to your OBS audio source. Select Clean to hear your starting point.',
      },
      {
        title: 'Choose an effect',
        detail:
          'Try Tiny Droid for a higher character, Vintage Telephone for a narrow radio sound or Deep Cave for space. Compare them with the same line.',
      },
      {
        title: 'Blend or bleep',
        detail:
          'Use Dry / wet to set the blend and listen for phase changes with pitch-shifted effects. Censor Bleep and the OBS hold-to-bleep hotkey both replace your input with a 1 kHz tone. Test the routing in a recording.',
      },
    ],
    features: [
      '40 experimental presets',
      'Pitch and formant shifting',
      'Character and radio sounds',
      'Room effects',
      'Hold-to-bleep hotkey',
    ],
  },
  {
    id: 'larynx-ducking',
    title: 'Duck music under speech',
    summary:
      'Let a microphone or Mymio alert turn the background music down, then bring it back automatically.',
    steps: [
      {
        title: 'Put Larynx-SC on the music',
        detail:
          'Open Filters on the OBS source whose volume should drop. Add Larynx-SC (Sidechain Compressor).',
      },
      {
        title: 'Choose the triggers',
        detail:
          'Select up to four other OBS sources, such as your microphone and a Mymio alert source. The loudest selected signal controls the ducking. Reselect an input after renaming it.',
      },
      {
        title: 'Listen to the handoff',
        detail:
          'Play music and speak over it. Use threshold and ratio to set the depth, then attack and release to set the timing. Check your output peaks after adding makeup gain.',
      },
    ],
    features: [
      'Four trigger sources',
      'Attack and release',
      'Threshold and ratio',
      'Makeup gain',
      'Wet mix',
    ],
  },
  {
    id: 'larynx-launchpad',
    title: 'Switch effects in the earlier Launchpad extension',
    summary:
      'Make a matching set of effect controls for your microphone on a Launchpad board, paired device or Stream Deck.',
    steps: [
      {
        title: 'Connect Mymio to OBS',
        detail:
          'In a Mymio build with the original Launchpad extension, open Streamer, then Connections and OBS Studio. In OBS, add Larynx-FX (Voice Effects) to the input you want to control.',
      },
      {
        title: 'Set up the control kit',
        detail:
          'In Launchpad, open Edit board, then Add button, Larynx-FX and Set up kit. Choose one OBS input and filter. Set a shared rotation for Next and Previous, then add direct, bypass or while-held controls.',
      },
      {
        title: 'Perform from the board',
        detail:
          'Step through effects or hold to apply one temporarily. Release restores the earlier effect and bypass state if the button still controls it. On Stream Deck 7.1 or later, assign a while-held button to its own key.',
      },
    ],
    features: [
      'Larynx-FX control kit',
      'Shared Next and Previous rotation',
      'While-held effects',
      'Bypass and restore',
      'Desktop and LAN Launchpad',
      'Stream Deck',
    ],
  },
];
