window.mymioGuides = [
  {
    id: 'voices',
    title: 'Create your voice',
    summary:
      'Build a reusable voice from a short recording and its transcript. Use the same profile in Live and Studio.',
    steps: [
      {
        title: 'Record or upload',
        detail:
          'In My Voices, record your microphone or upload a clear WAV. Aim for one speaker and a complete 3–10 second phrase.',
      },
      {
        title: 'Save the voice',
        detail:
          'Enter the exact words you spoke. Keep an everyday recording as your default and add separate takes for styles you want to use.',
      },
      {
        title: 'Hear it in context',
        detail:
          'Use Test voice to generate a private sample, then select the saved profile for an alert or voiceover.',
      },
    ],
    features: [
      'Microphone recording and WAV uploads',
      'Local OmniVoice synthesis in English, Polish, Swedish, French, Italian, Spanish and German',
      'Everyday, excited, calm and other recorded styles',
      'Automatic style matching, speech pauses and supported sounds such as laughter',
      'Pronunciation dictionaries and language-aware time and currency reading',
      'Per-voice speed and generation settings',
      'Voice backup and transfer with JSON and WAV inside a ZIP',
    ],
  },
  {
    id: 'media-import',
    title: 'Find voices in a video',
    summary: 'Find usable speech in a local recording or YouTube excerpt you have permission to use.',
    steps: [
      {
        title: 'Pick the audio',
        detail:
          'Open My Voices → Add a voice → YouTube / media. Pick a track or microphone and a time range, then listen to your selection.',
      },
      {
        title: 'Find clean takes',
        detail:
          'Local analysis locates speech, estimates speaker changes and languages, and flags background sounds and overlap.',
      },
      {
        title: 'Listen and save',
        detail:
          'Check the speaker, language and exact words. Compare two leading references with the same private test sentence, then save and audition the voice.',
      },
    ],
    features: [
      'Audio track and channel selection',
      'Timed transcripts and language-change hints',
      'Speaker grouping and overlap detection',
      'Optional light cleanup with level-matched playback',
      'Optional auto-save for references that pass technical checks',
      'Reference review, private clone audition and saved import history',
    ],
  },
  {
    id: 'sandbox',
    title: 'Rehearse privately',
    summary:
      'Try the whole alert, test a line of speech or rehearse a persona reply before it goes on stream.',
    steps: [
      {
        title: 'Choose what to test',
        detail:
          'In Speech sandbox, choose Voices for text-to-speech or donations, or open Personas for a private conversation.',
      },
      {
        title: 'Preview the result',
        detail:
          'Hear the generated audio. For donations, open the floating overlay preview and check which words and speaking style were used.',
      },
      {
        title: 'Refine and compare',
        detail:
          'Choose Review this audio to open My Voices. Mark a timing, wording or sound issue and compare new settings in a private preview before saving.',
      },
    ],
    features: [
      'Private speech, donation and persona tests',
      'Reusable donation processing presets for Sandbox and Streamer',
      'Spoken wording, delivery and matching-recording inspection',
      'Timestamped Audio review and local signal checks',
      'Generation settings adviser runs on request',
    ],
  },
  {
    id: 'live-alerts',
    title: 'Run donation alerts',
    summary:
      'Route incoming tips to the right voice, sound and design. Review messages and decide when they play.',
    steps: [
      {
        title: 'Connect your stream',
        detail:
          'Open Streamer → Connections and connect your tip provider. Ko-fi, Buy Me a Coffee and Fourthwall use a public HTTPS relay. Rehearse the alert with a private donation test.',
      },
      {
        title: 'Set the rules',
        detail:
          'In Voice rules, choose a default voice, set message filters and optionally map a donation amount to a different voice, sound or overlay.',
      },
      {
        title: 'Manage delivery',
        detail:
          'Approve or reject held messages. Pause upcoming alerts while cleared audio prepares in the background, or hold generation as well.',
      },
    ],
    features: [
      'StreamElements, Streamlabs, Ko-fi, Buy Me a Coffee and Fourthwall connections',
      'Text repair, emote reading and streaming pronunciation rules',
      'Message filters and reviewable alerts',
      'Default and amount-based voice and appearance routing',
      'Independent playback and generation controls',
      'Custom alert sounds, skip and replay',
      'Donation history, goals and grouped progress logs',
    ],
  },
  {
    id: 'overlays',
    title: 'Build an OBS overlay',
    summary:
      'Design on-screen alerts and widgets in Live, then add them to your OBS scenes as Browser Sources.',
    steps: [
      {
        title: 'Build a look',
        detail:
          'Open Streamer → Overlay & OBS. Start with a template or arrange individual blocks for the message, talking head and alert details.',
      },
      {
        title: 'Rehearse the alert',
        detail:
          'Rehearse the timing, sounds and full-canvas placement. Save a named style to use with different donation amounts or OBS scenes.',
      },
      {
        title: 'Add it to OBS',
        detail:
          'Copy the Browser Source URL into OBS. Connect OBS WebSocket to use the current scene in alert rules and controls.',
      },
    ],
    features: [
      'Template library, layout blocks and word-by-word caption motion',
      'Custom talking heads with images or GIFs and up to four mouth states',
      'Separate intro and background levels, with optional speech ducking',
      'Scene-aware pause and overlay styles',
      'OBS sources for goals, counters, countdowns and recent supporter activity',
      'Combined platform chat for private monitoring, with source filters',
    ],
  },
  {
    id: 'facecast',
    title: 'Set up Facecast in OBS',
    summary:
      'Install a Facecast add-on from Extensions and open it in Mymio Live. Choose Avatar studio to stream as a character or Camera effects to add effects over your webcam.',
    steps: [
      {
        title: 'Go on stream as an avatar',
        detail:
          'Select Open avatar studio and choose or build a character. Start your camera or microphone in Tracking. In Output, select Use in OBS and then Copy avatar URL. Paste it into a 1280 × 720 OBS Browser Source.',
      },
      {
        title: 'Add effects over your webcam',
        detail:
          'Select Open camera effects and use Play preview to try an effect privately. In OBS output, select Copy effects URL and paste it into a 1280 × 720 OBS Browser Source above your camera. Start the camera in Tracking to duck and enable Track hands to catch props.',
      },
      {
        title: 'Let viewers join in',
        detail:
          'Open Interactions → Viewer inputs to enable donation tags or map Twitch Channel Points rewards. Keep Facecast open while you stream. Open Facecast game and scoreboard in Streamer → Facecast to track landed throws or viewer levels.',
      },
    ],
    features: [
      'Modular avatar creator, presets and custom PNG layers',
      'Fantasy adventurers with mix-and-match class armour and weapons',
      'Face and hand tracking, plus a microphone-only mode',
      'Companion pets you can move with your hands',
      'Transparent, solid and green-screen output options',
      'Snow-only OBS source, festive wardrobe and Christmas After Dark pranks',
      'Separate OBS scoreboard for landed throws and viewer levels',
      'Throws, visible damage, shields, notes and celebration effects',
      'Catch by button or tracked hand, with optional tracked bottle pickup',
      'Tomato residue for one minute, wheelchairs for three minutes and water droplets after spills',
    ],
  },
  {
    id: 'facecast-wardrobe',
    title: 'Wear a viewer-redeemed outfit',
    summary:
      'Dress your Facecast avatar for a timed viewer redemption, then use a gesture or the action button to play it out.',
    steps: [
      {
        title: 'Choose an outfit',
        detail:
          'In Facecast, open Avatar studio and go to Interactions → Wardrobe. Choose and wear an outfit until you take it off, or use the preview list to try one briefly.',
      },
      {
        title: 'Give viewers a turn',
        detail:
          'In Viewer inputs, map a Twitch Channel Points reward or enable donation tags such as [maid]. Set a duration from 10 seconds to 10 minutes. Your own outfit returns afterward.',
      },
      {
        title: 'Act it out',
        detail:
          'Use the action below the avatar. Turn on Require movement for outfit actions to use tracked movements such as a nod, strum or pinch-and-wipe.',
      },
    ],
    features: [
      'Trucker cap and fake moustache with a horn pull',
      'Maid outfit that wipes away water and tomato splatter, with wheelchairs kept intact',
      'Glam-metal rockstar with long hair and a guitar',
      'Business suit with an approval stamp, and nerd outfit with a scanner',
      'Dinosaur onesie with a mouth-tracked roar animation',
      '60-second default for live redemptions and manual wear until removed',
    ],
  },
  {
    id: 'chat',
    title: 'Give chat a character',
    summary: 'Shape a local persona and choose how it replies to viewers.',
    steps: [
      {
        title: 'Shape a persona',
        detail:
          'Answer the questionnaire and choose its character settings. Optionally generate a speaking guide and review it before saving.',
      },
      {
        title: 'Rehearse replies',
        detail:
          'Choose a local reply model and test questions privately. Compare fast and fuller answers, set questionnaire influence, and adjust attitude and energy.',
      },
      {
        title: 'Connect your channels',
        detail:
          'Connect Twitch, Kick or YouTube with the required permissions. Set commands and moderation rules, then review replies and enable posting when ready.',
      },
    ],
    features: [
      'Questionnaire JSON import and export',
      'Character controls and optional speaking-guide drafting',
      'Local models by language and reply length',
      'Custom tags, commands and chat moderation',
      'Impersonator, Commentator and Answerer donation modes',
      'Channel knowledge, stream context and optional viewer memory',
      'Optional public news and background lookups with reply details',
      'Native Twitch and YouTube polls or chat votes',
      'Channel rewards, viewer queues, giveaways and loyalty points',
    ],
  },
  {
    id: 'launchpad',
    title: 'Put your stream on a board',
    summary:
      'Install Launchpad from Extensions to create button boards for alert delivery, OBS and Larynx-FX controls.',
    steps: [
      {
        title: 'Arrange your controls',
        detail:
          'Open Launchpad and add a preset or custom button. Chain actions and waits, then choose tap, hold, momentary, toggle or double-tap behavior.',
      },
      {
        title: 'Connect OBS and Larynx-FX',
        detail:
          'Connect OBS in Streamer. Add Larynx-FX to an OBS audio input, then use the Launchpad kit to select, cycle or temporarily hold an effect.',
      },
      {
        title: 'Operate wherever you sit',
        detail:
          'Open the desktop pop-out for buttons or combined chat. Pair a phone or tablet on your network, or assign a saved button to a Stream Deck key.',
      },
    ],
    features: [
      'Custom boards, sticky buttons, view lock and keyboard shortcuts',
      'Quick controls for queue, voice and persona',
      'OBS scenes, inputs and media-source playback',
      'Larynx-FX presets, bypass and hold-to-restore',
      'Poll and prediction tools on supported connected platforms',
      'Paired operator and moderator views',
      'Automation triggers for donations, chat commands and rewards',
    ],
  },
  {
    id: 'studio',
    title: 'Produce a voiceover',
    summary:
      'Install Mymio Studio from Extensions to take a script through voice generation, timed captions and a local video export.',
    steps: [
      {
        title: 'Write the script',
        detail:
          'Open Studio → Voiceover and choose your saved voice. Paste a script, load a video or start with the narration draft from an edited clip.',
      },
      {
        title: 'Build the timeline',
        detail:
          'Run a quick voice test, then compile the full timeline. Review each caption cue against the generated audio and video preview.',
      },
      {
        title: 'Export your project',
        detail:
          'Download a WAV voiceover, SRT or WebVTT captions, or render an MP4 with the voiceover. Choose whether to burn the compiled captions into the video.',
      },
    ],
    features: [
      'Script drafting and private voice tests',
      'Saved Mymio voice profiles and speaking styles',
      'Timed caption cues and timeline preview',
      'Reusable audio for unchanged cues',
      'Video trimming and voiceover mix',
      'WAV, MP4, SRT and WebVTT export',
    ],
  },
  {
    id: 'studio-clips',
    title: 'Turn a stream moment into a clip',
    summary:
      'Save an OBS replay or open a recording, review an edit draft, then make a landscape clip and a vertical Short from the same cut.',
    steps: [
      {
        title: 'Capture the moment',
        detail:
          'Connect OBS and enable its Replay Buffer. Use Save replay to Studio, a Launchpad button or the armed “record video” voice command. You can also open a local recording.',
      },
      {
        title: 'Find the best cut',
        detail:
          'Use Make an edit draft to suggest highlights or tighten spoken passages. Review the moments, choose which cuts to keep and correct the timed captions.',
      },
      {
        title: 'Prepare both formats',
        detail:
          'Choose Landscape clip + vertical Short. Review both previews and set the vertical crop around the action. Export both MP4s and prepare titles or descriptions from your notes.',
      },
    ],
    features: [
      'OBS replay, finished recording import and hands-free capture',
      'Twitch clips and markers, Kick moments and local timestamp alignment',
      'Local Whisper captions and optional sound-based highlight detection',
      'Source audio track selection, editable cuts and saved versions',
      'Landscape, vertical and square framing, plus optional SRT export',
      'Cover frames, YouTube chapters, posting copy and a handoff to Voiceover',
    ],
  },
  {
    id: 'engines',
    title: 'Tune your local setup',
    summary:
      'Use the setup wizard for the essentials, then tailor speech, models and optional training to your computer.',
    steps: [
      {
        title: 'Prepare the workspace',
        detail:
          'Open Set up Mymio to check the local speech engine and install OmniVoice. Add tools for media import or persona replies when you need them.',
      },
      {
        title: 'Match the hardware',
        detail:
          'In Settings → Performance, choose a compatible speech backend, CPU threads and how long models stay loaded. Listen to a Sandbox comparison before making a new setup live.',
      },
      {
        title: 'Train when ready',
        detail:
          'For an optional LoRA adapter, prepare varied clean recordings and exact transcripts. Start training on supported NVIDIA CUDA hardware and compare the result with the base voice.',
      },
    ],
    features: [
      'Guided setup and local model management',
      'CPU speech and optional GPU acceleration',
      'Optional Vulkan speech or prepared OpenVINO CPU model on supported setups',
      'Hot and Cold model loading',
      'Simple and Advanced views with optional animated walkthroughs',
      'Opt-in LoRA training with held-out evaluation',
      'Local job progress, optional live log drawer and diagnostic history',
    ],
  },
];
