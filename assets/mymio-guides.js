window.mymioGuides = [
  {
    id: 'lyv-rehearsal',
    title: 'Rehearse your first show',
    summary: 'Walk through your cues and put a test message on screen before connecting a channel.',
    steps: [
      {
        title: 'Start in Rehearsal',
        detail:
          'On Windows x64, extract the portable ZIP and run Open Lyv!.cmd. Keep Lyv! running. Open the dashboard at http://127.0.0.1:8780/ and choose Rehearsal.',
      },
      {
        title: 'Run your cues',
        detail:
          'In Cue Cards, create a plan or pick an existing one. Choose Start cues, open the teleprompter and use Next cue to move through your notes.',
      },
      {
        title: 'Check the display',
        detail:
          'In Audience → Simulate chat, send a test message. Approve it if held, choose Feature and check Rehearsal display. Live has its own workspace.',
      },
    ],
    features: [
      'Local rehearsal with simulated chat and polls',
      'Run of show with scripts and cue timers',
      'Private teleprompter and separate viewer display',
      'Workspace backup for both control modes',
    ],
  },
  {
    id: 'lyv-chat',
    title: 'Put a viewer question on screen',
    summary: 'Pick a message from live chat, check what viewers see and clear it when you’ve answered.',
    steps: [
      {
        title: 'Connect chat',
        detail:
          'Switch to Live. In Live desk, choose Connect for your platform. Follow the prompts for account access, then check that new messages appear.',
      },
      {
        title: 'Review a message',
        detail:
          'Set words to hold in Audience → Message filter. In Live desk, review any held messages. Choose Approve to make a question eligible for display.',
      },
      {
        title: 'Feature and clear',
        detail:
          'Choose Feature, then check Live display. Use Clear feature when you’re done. For OBS, copy the Featured chat source from Widgets.',
      },
    ],
    features: [
      'Twitch and YouTube chat, plus Kick through a signed webhook',
      'Moderation actions depend on your channel permissions',
      'A dedicated OBS source for the featured message',
      'Channel polls where the provider supports them',
    ],
  },
  {
    id: 'lyv-guests',
    title: 'Bring a guest or phone camera into OBS',
    summary: 'Check a camera and microphone backstage before you let viewers see or hear them.',
    steps: [
      {
        title: 'Send an invite',
        detail:
          'In Guest Room → Guest access, choose Create temporary HTTPS link or enter your own HTTPS address. Choose Invite guest or Add phone camera. Share only the invitation link.',
      },
      {
        title: 'Check backstage',
        detail:
          'Have the guest allow camera and microphone access. Select their feed and Start private preview. With headphones on, use Listen to preview and Talk to guest.',
      },
      {
        title: 'Take the feed live',
        detail:
          'Paste the address from Copy OBS URL into an OBS Browser Source. In Live mode, choose Take live and check for OBS playing. Rehearsal keeps the preview private.',
      },
    ],
    features: [
      'Temporary HTTPS link or your own public address',
      'Private talkback and optional host recording with guest permission',
      'A separate OBS address for each feed',
      'Reusable camera presets',
    ],
  },
  {
    id: 'lyv-obs',
    title: 'Connect OBS and show a widget',
    summary: 'Use a browser source for what viewers see and a WebSocket connection to control OBS from Lyv!',
    steps: [
      {
        title: 'Add an overlay',
        detail:
          'In Widgets, pick a visible widget under Browser Sources. Choose Copy source URL and paste it into an OBS Browser Source. Test rehearsal URLs in a private scene.',
      },
      {
        title: 'Connect controls',
        detail:
          'Enable the server under OBS → Tools → WebSocket Server Settings. In Lyv! switch to Live, open OBS and enter the matching port and password. Choose Connect to OBS.',
      },
      {
        title: 'Check the scene',
        detail:
          'Before broadcasting, select a scene and use Switch scene. Confirm the program scene in OBS. When you go live, use the Live widget URL in your broadcast scene.',
      },
    ],
    features: [
      'Individual widget sources or all visible widgets together',
      'Separate rehearsal and live source URLs',
      'OBS program scene selection and recording controls',
      'Live Launchpad shortcuts for OBS',
    ],
  },
  {
    id: 'lyv-launchpad',
    title: 'Build a Lyv! control board',
    summary: 'Use the built-in Launchpad to give one button two jobs while you’re presenting.',
    steps: [
      {
        title: 'Make a board',
        detail:
          'In Rehearsal, open Launchpad → New board. Name the board, choose Add button and label it Notes. Set the action to Next cue.',
      },
      {
        title: 'Set a hold action',
        detail:
          'Open Behavior and shortcut and select Tap and hold. Keep Next cue for a tap and choose Previous cue for a hold. Save the board.',
      },
      {
        title: 'Test both actions',
        detail:
          'Choose Open desktop Launchpad. In Cue Cards, start a plan with at least two cues. Tap Notes to advance. Hold it for 0.6 seconds and release to go back.',
      },
    ],
    features: [
      'Custom buttons, action sequences and shortcuts',
      'Pin a button to every board',
      'Cycle options or run actions on press and release',
      'Desktop window, paired devices and Stream Deck keys',
      'Optional Trivioza controls and spoken alert controls for Yap! in Live',
    ],
  },
  {
    id: 'lyv-quiz',
    title: 'Host a multiple-choice quiz',
    summary: 'Collect one answer per viewer and reveal the vote split alongside the correct answer.',
    steps: [
      {
        title: 'Write a question',
        detail:
          'In Quiz → Question bank, add a question with two to five choices. Pick the correct option and assign points. An empty bank also offers Load example quiz.',
      },
      {
        title: 'Open answers',
        detail:
          'Connect chat in Live desk. Enable Accept viewer answers in chat, set the timer and choose Start quiz. If hidden, select Show quiz on display. Viewers type !answer A or another option letter.',
      },
      {
        title: 'Reveal the result',
        detail:
          'Choose Reveal answer to show the correct choice and vote totals. Check team scores separately, then choose Next question or Finish quiz.',
      },
    ],
    features: [
      'Choose Open Trivioza in Quiz for seven other game formats',
      'Optional teams and configurable points',
      'Timed or untimed questions',
      'Dedicated quiz output for OBS',
    ],
  },
  {
    id: 'lyv-games',
    title: 'Run a co-op game with chat',
    summary: 'Try Chatterfield Farm with a simulated crowd, then show a shared round in landscape and portrait.',
    steps: [
      {
        title: 'Pick a game',
        detail:
          'Choose Rehearsal → Games and open Chatterfield Farm. Start rehearsal, set the rehearsal size to 20 and choose Add players.',
      },
      {
        title: 'Give the farmers a job',
        detail:
          'Select Send crowd to work, wait a second, then select Play crowd actions. Under Try a move, send !talk baker to meet Pip and start your own delivery.',
      },
      {
        title: 'Share the round',
        detail:
          'In Live, connect chat and start a round. Open OBS sources. Use Copy 16:9 link or Copy 9:16 link and paste each URL into its own Browser Source. Select Show on OBS when ready.',
      },
    ],
    features: [
      'Local simulated crowds of 20, 50 or 80',
      'Individual viewer moves and shared objectives',
      'Private player stats and a chat prompt',
      'Landscape and portrait views of one round',
    ],
  },
  {
    id: 'lyv-fishing',
    title: 'Open a fishing lake during a break',
    summary: 'Give viewers a spot on the dock and let them compete for the best catch while you’re away.',
    steps: [
      {
        title: 'Open the dock',
        detail:
          'In Fishing, set a round length and choose Start fishing. Keep Automatic reeling on when stream delay would make it hard to react to a bite.',
      },
      {
        title: 'Try a cast',
        detail:
          'In Rehearsal, choose a simulated viewer. Try !chair to sit and !fish to cast. With automatic reeling off, send !reel when a fish bites.',
      },
      {
        title: 'Show the results',
        detail:
          'For a live round, connect chat, start Fishing in Live mode and use Copy OBS link for your break scene. Viewers can type !bucket for points. Choose Finish round to see the standings.',
      },
    ],
    features: [
      'Three baits with different catch odds',
      'Species points plus one point per full 100 grams',
      'Optional angler numbers in place of chat names',
      'Pause, resume or finish a round manually',
    ],
  },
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
      'Open Facecast V1 from Add-ons in Yap! Choose Avatar studio to stream as a character or Camera effects to add effects over your webcam.',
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
          'Open Interactions → Viewer inputs to enable donation tags or map Twitch Channel Points rewards. Keep Facecast open while you stream. Use Facecast game and scoreboard to track landed throws or viewer levels.',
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
    title: 'Set up Launchpad in earlier Mymio builds',
    summary:
      'These steps cover alerts, OBS and Larynx-FX in the earlier Mymio extension. In Lyv!, use the built-in Launchpad guide.',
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
        title: 'Choose a controller',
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
      'Open Studio to take a script through voice generation, timed captions and a local video export.',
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
      'Saved Yap! voice profiles and speaking styles',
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
          'Connect OBS and enable its Replay Buffer. Use Save replay to Studio or the armed “record video” voice command. If you saved a replay from Lyv! Launchpad, open that OBS recording in Studio.',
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
    id: 'clip-farm',
    title: 'Find and review highlights in Clip Farm',
    summary: 'Use Clip Farm in the current Studio source. The Studio v0.1.0 release does not include this workflow.',
    steps: [
      {
        title: 'Load a stream',
        detail: 'Open Video editor → Clip Farm → Prepare my week. Use your own recording, a Twitch VOD or a completed YouTube video. Choose the time range to scan.',
      },
      {
        title: 'Choose the cuts',
        detail: 'Review each suggestion. Check the title, the cut and vertical framing. Adjust subtitles if you enabled transcription. Approve the highlights you want to keep.',
      },
      {
        title: 'Export or schedule',
        detail: 'Keep the files locally or connect a YouTube channel using desktop OAuth credentials. Check the channel, visibility and dates. Uploads start only after you confirm.',
      },
    ],
    features: [
      'Vertical clips from longer sources',
      'Twitch chat activity alongside the recording when available',
      'Private uploads by default and optional scheduling',
    ],
  },
  {
    id: 'studio-youtube',
    title: 'Plan a YouTube release',
    summary: 'Review a finished video today and schedule it for Friday. The YouTube library needs the current Yap! and Studio source.',
    steps: [
      {
        title: 'Find the right cut',
        detail: 'Open Studio → YouTube. Search for a finished edit, voiceover video or Clip Farm export. Choose Add MP4 to bring in a video from your computer.',
      },
      {
        title: 'Approve the draft',
        detail: 'In Needs review, play the video and edit its title and description. Save draft keeps your notes. Approve moves it to Ready. Neither action uploads the video.',
      },
      {
        title: 'Confirm and track the release',
        detail: 'Connect your channel. Under Ready, choose Upload or schedule. Set the audience, select Schedule public releases and pick a local time. Choose Review upload and confirm. Keep Yap! open until the transfer finishes.',
      },
    ],
    features: [
      'Search and filter by source or review stage',
      'Private uploads by default, with single or batch scheduling',
      'Track transfers, upcoming releases and local upload history',
    ],
  },
  {
    id: 'revoice',
    title: 'Dub a video with Revoice',
    summary: 'Review who said what, approve the translation and compare the new dialogue against the original.',
    steps: [
      {
        title: 'Prepare the clip',
        detail:
          'Open Revoice in Add-ons. Import a video you can use or paste its YouTube link. Choose the languages and an excerpt up to six minutes, then select Prepare audio editor.',
      },
      {
        title: 'Review the voices',
        detail:
          'Play the speaker tracks against the picture. Assign any overlapping dialogue, mark the timeline reviewed and prepare the script. Edit the translation before approving it.',
      },
      {
        title: 'Compare the dub',
        detail:
          'Assign a verified My Voices profile to each dubbed track and generate the dub. Compare A · Original with B · Translated at the same time. Open Files & downloads to save the result.',
      },
    ],
    features: [
      'Timestamped speaker tracks and background audio',
      'Editable dialogue, masks and focused separation',
      'Track or project A/B playback',
      'Optional lip-sync and subtitle export',
    ],
  },
  {
    id: 'akustia',
    title: 'Turn a song idea into a music video',
    summary: 'Create a short music preview in the Akustia add-on, then pair the finished audio with your artwork.',
    steps: [
      {
        title: 'Describe the music',
        detail:
          'Open Akustia and check Model setup for Create music. Choose an instrumental or a song with vocals. Describe the instruments and mood, then add lyrics if you want singing.',
      },
      {
        title: 'Listen first',
        detail:
          'Try a 30-second preview with one verse or chorus. Open the finished job in Render queue to listen, then adjust the direction and render a longer take.',
      },
      {
        title: 'Add your artwork',
        detail:
          'Open Quick Video, choose your finished mix and add artwork. Set the timing, preview the visualizer and queue the video. Open the completed render to download your MP4.',
      },
    ],
    features: [
      'Song prompt helper and singing language',
      'Create or replace vocals with permitted recordings',
      'Saved versions and waveform previews',
      'Artwork, audio-reactive effects and lyric videos',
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
          'Open Set up Yap! to check the local speech engine and install OmniVoice. Add tools for media import or persona replies when you need them.',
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
