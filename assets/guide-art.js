(() => {
  const silver = '#d7d1c7',
    accent = '#e58b6b',
    pearl = '#e6e1d8',
    steel = '#ada69b';
  const neutral = '#a7a197',
    dim = '#827c73',
    track = '#4b4843',
    white = '#f7f4ed';
  const sound = [
    4, 7, 11, 5, 8, 19, 27, 19, 11, 5, 6, 15, 20, 27, 14, 9, 6, 10, 23, 17, 14, 26, 10, 8, 4, 7, 12, 19,
    24, 15, 8, 3,
  ];
  const css = `
    .guide-signal { display:block; width:100%; height:auto; background:#22211f; border-radius:6px; }
    .guide-signal text { fill:#ded9cf; font:13px 'DM Sans',system-ui,sans-serif; }
    .guide-signal .gs-head { fill:#f7f4ed; font-weight:680; }
    .guide-signal .gs-key { fill:#c3bcb1; font:11px 'Plex Mono',ui-monospace,monospace; }
    .guide-signal .gs-accent { fill:#e58b6b; }
    .guide-signal .gs-pearl { fill:#e6e1d8; }
    .guide-signal .gs-steel { fill:#ada69b; }
    .guide-signal .gs-flow { stroke-dasharray:3 4; animation:gs-flow 260ms linear 1; }
    .guide-signal .gs-fade { animation:gs-reveal 140ms linear both; }
    .guide-signal .gs-caret { animation:gs-cursor 3.4s linear both; }
    @keyframes gs-flow { to{stroke-dashoffset:-14} }
    @keyframes gs-reveal { from{opacity:.55} to{opacity:1} }
    @keyframes gs-cursor { to{transform:translateX(var(--gs-travel,0px))} }
    html[data-motion='off'] .guide-signal .gs-animated { animation:none; }
    @media(prefers-reduced-motion:reduce) { .guide-signal .gs-animated { animation:none; } }
  `;

  const txt = (x, y, label, cls = '', anchor = 'start') =>
    `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${label}</text>`;
  const box = (x, y, w, h, stroke = track, fill = '#2e2c29', r = 5) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const line = (x, y, x2, y2, stroke = track) =>
    `<path d="M${x} ${y}L${x2} ${y2}" stroke="${stroke}" fill="none"/>`;
  const dot = (x, y, color = accent, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const path = (d, color = accent, extra = '') =>
    `<path d="${d}" stroke="${color}" fill="none" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const pulse = (x, y, w, color = accent) =>
    path(`M${x} ${y}h${w - 5}`, color, 'class="gs-flow gs-animated"') +
    path(`m${x + w - 6} ${y - 4} 5 4-5 4`, color);
  const tag = (x, y, w, label, color = dim) =>
    box(x, y, w, 24, color, `${color}1a`, 4) + txt(x + w / 2, y + 16, label, 'gs-key', 'middle');
  const card = (x, y, w, label, detail, color = neutral) =>
    box(x, y, w, 55, color, `${color}11`) +
    txt(x + 12, y + 21, label, 'gs-head') +
    txt(x + 12, y + 41, detail, 'gs-key');
  const grid = (x, y, w, h, cols = 8, rows = 4) =>
    Array.from({ length: cols + 1 }, (_, i) =>
      line(x + (i * w) / cols, y, x + (i * w) / cols, y + h, '#43413c'),
    ).join('') +
    Array.from({ length: rows + 1 }, (_, i) =>
      line(x, y + (i * h) / rows, x + w, y + (i * h) / rows, '#43413c'),
    ).join('');
  const meter = (x, y, w, values = sound, color = accent, h = 26) => {
    const spacing = w / values.length;
    return values
      .map((value, i) => {
        const amplitude = Math.max(1, (value * h) / 27);
        return `<rect x="${x + i * spacing}" y="${y - amplitude / 2}" width="${Math.min(3.6, spacing * 0.67)}" height="${amplitude}" rx="1.2" fill="${color}"/>`;
      })
      .join('');
  };
  const point = (x, y, tone = accent) =>
    `<circle cx="${x}" cy="${y}" r="4" fill="#2e2c29" stroke="${tone}" stroke-width="1.7"/>`;
  const caret = (x, y, h, travel, color = accent) =>
    `<path d="M${x} ${y}v${h}" stroke="${color}" class="gs-caret gs-animated" style="--gs-travel:${travel}px"/>`;
  const check = (x, y, color = accent) => path(`M${x} ${y}l4 4 8-8`, color);
  const fader = (x, y, h, t, label, active) =>
    line(x, y, x, y + h, dim) +
    box(x - 7, y + t * h - 4, 14, 8, active ? accent : neutral, active ? accent : '#3b3935', 2) +
    txt(x, y + h + 16, label, 'gs-key', 'middle');
  const row = (y, name, label, color = dim) =>
    txt(21, y + 15, name, 'gs-key') +
    box(139, y, 380, 22, track, '#2e2c29', 4) +
    box(141, y + 2, label[0], 18, color, `${color}24`, 3) +
    txt(151, y + 15, label[1], 'gs-key');
  const icon = (name, x, y, color = silver) => {
    const marks = {
      folder: 'M1 5h8l2 3h12v12H1z',
      mic: 'M8 11a4 4 0 0 0 8 0V6a4 4 0 0 0-8 0zM5 11a7 7 0 0 0 14 0M12 18v4m-4 0h8',
      doc: 'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h7',
      obs: 'M2 3h20v14H2zM8 22h8m-4-5v5M7 8h10m-10 4h7',
      phone: 'M6 2h12v20H6zM11 18h2',
      deck: 'M2 5h20v14H2zM6 9h2m3 0h2m3 0h2M6 15h2m3 0h2m3 0h2',
      chat: 'M2 4h20v13H9l-5 4v-4H2zM6 9h12m-12 4h8',
      play: 'M6 3l14 9-14 9z',
      layer: 'M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5',
    };
    return `<path d="${marks[name]}" transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>`;
  };

  // These small diagrams use the same controls and labels as their walkthrough steps.
  const strip = (x, w, glyph, label, caption, color = steel) =>
    box(x, 46, w, 64, color, `${color}0e`) + icon(glyph, x + 12, 65, color) +
    txt(x + 46, 73, label, 'gs-head') + txt(x + 46, 92, caption, 'gs-key');
  const selection = (items, current) =>
    items.map((item, i) => {
      const active = current === i;
      const y = 45 + i * 27;
      return box(21, y, 194, 23, active ? accent : track, active ? '#51372f' : '#2e2c29') +
        (active ? check(31, y + 11) : dot(37, y + 11, dim, 2)) +
        txt(53, y + 16, item, active ? 'gs-head' : 'gs-key');
    }).join('');
  const board = (active) =>
    ['Next cue', 'Title', 'Break', 'Clock'].map((label, i) => {
      const x = 21 + (i % 2) * 105;
      const y = 45 + Math.floor(i / 2) * 39;
      return box(x, y, 97, 33, i === active ? accent : track, i === active ? '#634336' : '#2e2c29') +
        txt(x + 49, y + 21, label, i === active ? 'gs-head' : 'gs-key', 'middle');
    }).join('');
  const guestFrame = (x, y, width, h, color) =>
    box(x, y, width, h, color, '#342f2b') +
    dot(x + width / 2, y + h * 0.38, color, h * 0.16) +
    path(`M${x + width / 2 - h * 0.3} ${y + h * 0.83}q${h * 0.3} ${-h * 0.5} ${h * 0.6} 0`, color);
  const guides = {
    'lyv-rehearsal': {
      headings: ['Check the local dashboard', 'Follow the current cue', 'See the question as a viewer'],
      render(step) {
        if (step === 0)
          return strip(21, 215, 'deck', 'Rehearsal', '127.0.0.1:8780', accent) +
            pulse(248, 78, 38) + box(296, 46, 223, 64) +
            check(311, 65) + txt(335, 70, 'Check the microphone') +
            check(311, 90) + txt(335, 95, 'Open the cue plan');
        if (step === 1)
          return selection(['01   Welcome', '02   Viewer questions', '03   Wrap up'], 1) +
            pulse(227, 82, 32) + box(270, 45, 249, 77) +
            txt(285, 67, 'Teleprompter', 'gs-key') + txt(503, 67, '01:20', 'gs-accent', 'end') +
            txt(285, 92, '“Let’s take a question.”', 'gs-head') + line(285, 105, 481, 105);
        return strip(21, 174, 'chat', 'Test message', 'Audience') + pulse(207, 78, 27) +
          tag(245, 66, 80, 'Feature', accent) + pulse(336, 78, 22) +
          box(369, 43, 150, 72, accent) + txt(444, 66, 'Display', 'gs-key', 'middle') +
          tag(377, 81, 134, 'What mic is that?', pearl);
      },
    },
    'lyv-chat': {
      headings: ['Choose a channel in Live desk', 'Decide which question can go on air', 'Clear the question after your answer'],
      render(step) {
        if (step === 0)
          return selection(['Twitch', 'Kick', 'YouTube'], 0) + pulse(227, 82, 42) +
            strip(281, 238, 'chat', 'Live desk', 'Chat connected', accent);
        if (step === 1)
          return card(21, 51, 237, '“Can we see the blue setup?”', 'Held for review', silver) +
            pulse(271, 79, 28) + tag(312, 67, 96, 'Approve', accent) + tag(420, 67, 99, 'Dismiss');
        return box(21, 44, 301, 75, accent) + txt(37, 66, 'Featured chat', 'gs-key') +
          box(33, 77, 277, 31) + dot(48, 92) + txt(61, 97, 'Can we see the blue setup?', 'gs-head') +
          pulse(335, 81, 35) + tag(383, 69, 136, 'Clear feature', steel);
      },
    },
    'lyv-guests': {
      headings: ['Keep the guest link private', 'Test sound and picture backstage', 'Send the separate output to OBS'],
      render(step) {
        if (step === 0)
          return strip(21, 209, 'phone', 'Guest access', 'HTTPS enabled') +
            pulse(243, 78, 48) + tag(303, 48, 216, 'Invite guest', accent) +
            tag(303, 84, 216, 'Add phone camera', silver);
        if (step === 1)
          return guestFrame(21, 44, 130, 74, pearl) + icon('mic', 175, 66, accent) +
            meter(213, 78, 115, sound, accent) + txt(173, 114, 'Private preview', 'gs-key') +
            tag(356, 48, 163, 'Listen to preview', silver) + tag(356, 84, 163, 'Talk to guest');
        return guestFrame(21, 47, 107, 63, accent) + pulse(138, 78, 34) +
          tag(182, 66, 122, 'Take live', accent) + pulse(316, 78, 32) +
          strip(359, 160, 'obs', 'OBS', 'Browser Source', pearl);
      },
    },
    'lyv-obs': {
      headings: ['Pass a widget URL to a browser source', 'Connect scene controls separately', 'Verify the program scene before going live'],
      render(step) {
        if (step === 0)
          return selection(['Lower third', 'Countdown', 'Featured chat'], 1) + pulse(227, 82, 30) +
            box(268, 44, 251, 76, silver) + grid(279, 53, 229, 58, 6, 2) +
            tag(348, 70, 92, '04:30', accent);
        if (step === 1)
          return strip(21, 173, 'obs', 'OBS', 'WebSocket') + pulse(206, 78, 25) +
            tag(241, 66, 105, 'Port 4455', steel) + pulse(357, 78, 23) +
            card(393, 51, 126, 'Lyv!', 'Connected', accent);
        return selection(['Starting soon', 'Interview', 'Break'], 1) + pulse(226, 82, 31) +
          guestFrame(270, 45, 119, 74, pearl) + guestFrame(400, 45, 119, 74, accent);
      },
    },
    'lyv-launchpad': {
      headings: ['Put the next cue on a button', 'Two actions on the same button', 'Test the board with a running cue plan'],
      render(step) {
        if (step === 0)
          return strip(21, 219, 'deck', 'New board', 'Show controls', silver) +
            pulse(251, 78, 40) + '<g transform="translate(296 0)">' + board(0) + '</g>';
        if (step === 1)
          return board(0) + pulse(237, 81, 40) +
            tag(290, 50, 229, 'Tap   →   Next cue', accent) + tag(290, 88, 229, 'Hold  →   Previous cue', pearl);
        return card(21, 51, 147, '01   Welcome', 'Previous cue', steel) +
          path('M185 68h161l-6 -5m6 5-6 5') + txt(264, 57, 'Tap', 'gs-key', 'middle') +
          path('M346 91H185l6 -5m-6 5 6 5', silver) + txt(264, 111, 'Hold 0.6 s', 'gs-key', 'middle') +
          card(368, 51, 151, '02   Questions', 'Next cue', accent);
      },
    },
    'lyv-quiz': {
      headings: ['Set the answer before you open the quiz', 'Take one answer per viewer', 'Reveal the correct choice and the vote split'],
      render(step) {
        if (step === 0)
          return strip(21, 250, 'doc', 'Which is a planet?', 'Question bank', steel) +
            tag(286, 48, 187, 'A   Mars', accent) + check(490, 59) + tag(286, 86, 187, 'B   Sirius');
        if (step === 1)
          return selection(['River   !answer A', 'Sky      !answer B', 'Moss    !answer A'], 0) +
            pulse(229, 82, 43) + strip(283, 215, 'chat', 'Quiz open', '00:12 remaining', accent);
        return row(51, 'A   Mars', [252, '2 votes']) + check(477, 62) +
          row(88, 'B   Sirius', [126, '1 vote'], dim);
      },
    },
    'lyv-games': {
      headings: ['Rehearse Chatterfield Farm with a crowd', 'Send orders to the same farm', 'Use two views of one game'],
      render(step) {
        if (step === 0)
          return strip(21, 235, 'deck', 'Chatterfield Farm', 'Add players', silver) + pulse(268, 78, 46) +
            Array.from({ length: 20 }, (_, i) => dot(344 + (i % 5) * 36, 50 + Math.floor(i / 5) * 20, accent, 5)).join('');
        if (step === 1)
          return card(21, 51, 197, 'Play crowd actions', '20 players', accent) + pulse(230, 79, 42) +
            box(283, 45, 236, 72) + grid(283, 45, 236, 72, 6, 2) +
            Array.from({ length: 12 }, (_, i) => {
              const x = 303 + (i % 6) * 39;
              const y = 72 + Math.floor(i / 6) * 36;
              return path(`M${x} ${y}v-12q0 -8 8 -8q-1 8 -8 8q-8 0 -8 -7q7 0 8 7`, i % 3 === 0 ? silver : accent);
            }).join('');
        return box(21, 43, 130, 74, accent) + grid(28, 50, 116, 60, 4, 2) + tag(49, 68, 74, '16:9', accent) +
          pulse(163, 80, 30) + card(205, 52, 150, 'Shared round', 'Same score', pearl) +
          pulse(367, 80, 32) + box(438, 40, 49, 87, accent) + txt(462, 88, '9:16', 'gs-key', 'middle');
      },
    },
    'lyv-fishing': {
      headings: ['Decide how long to keep the lake open', 'Watch for a bite', 'Count the catch and check the standings'],
      render(step) {
        if (step === 0)
          return selection(['Until I finish', '5 minutes', '10 minutes'], 1) +
            check(253, 60) + txt(278, 65, 'Automatic reeling', 'gs-head') + tag(248, 88, 217, 'Start fishing', accent);
        if (step === 1)
          return tag(21, 48, 105, '!chair') + tag(21, 87, 105, '!fish', accent) +
            path('M146 96h47V78h-26V60m8 37v18m16-18v18M193 78q44-50 89-22', pearl) +
            path('M282 56v42', dim) + dot(282, 96, accent, 5) +
            path('M218 99q9 4 18 0t18 0t18 0t18 0t18 0t18 0t18 0t18 0', steel) +
            path('M284 112q17-14 32 0l8-7v14l-8-7q-16 14-32 0Z') +
            tag(389, 68, 130, '!reel', pearl);
        return card(21, 51, 159, 'Perch', '650 g', pearl) + pulse(191, 78, 34) +
          card(236, 51, 145, '16 points', '10 base + 6', accent) + pulse(393, 78, 27) +
          tag(431, 66, 88, '!bucket', steel);
      },
    },
    revoice: {
      headings: ['Set the translation direction', 'Check each speaker against the picture', 'Compare both versions at the same playhead'],
      render(step) {
        if (step === 0)
          return strip(21, 180, 'play', 'Source clip', '00:00 – 01:20', pearl) +
            tag(221, 66, 111, 'Polish', silver) + pulse(345, 78, 46) + tag(403, 66, 116, 'English', accent);
        if (step === 1)
          return guestFrame(21, 44, 120, 75, pearl) + txt(161, 64, 'Voice 1', 'gs-key') +
            txt(161, 100, 'Voice 2', 'gs-key') + box(224, 45, 295, 64) +
            meter(234, 62, 120, sound, silver, 21) + meter(348, 95, 125, sound, accent, 21) +
            caret(262, 43, 69, 168);
        return tag(21, 47, 129, 'A   Original', silver) + tag(21, 89, 129, 'B   Translated', accent) +
          meter(172, 59, 342, sound, silver) +
          meter(172, 101, 342, sound.map((v, i) => sound[(i + 7) % sound.length]), accent) +
          caret(180, 42, 76, 278, white);
      },
    },
    akustia: {
      headings: ['Describe the mood, instruments and voice', 'Listen before rendering the full song', 'Pair the mix with artwork for Quick Video'],
      render(step) {
        if (step === 0)
          return selection(['Slow build', 'Fiddle and bass', 'Three voices'], 1) +
            pulse(227, 82, 37) + strip(278, 237, 'doc', 'Song with vocals', 'Verse + chorus', accent);
        if (step === 1)
          return icon('play', 27, 65, pearl) + box(70, 45, 450, 65) +
            meter(83, 76, 423, sound, accent, 38) + caret(84, 46, 62, 394) +
            txt(70, 126, '0:00', 'gs-key') + txt(520, 126, '0:30', 'gs-key', 'end');
        return strip(21, 173, 'layer', 'Artwork', 'Finished mix') + pulse(207, 78, 38) +
          box(256, 42, 143, 80, accent) + path('M257 107l40-38 29 29 25-20 47 31', dim) +
          dot(367, 60, pearl, 6) + meter(265, 100, 117, sound, accent, 18) +
          pulse(410, 80, 28) + tag(449, 68, 70, 'MP4', accent);
      },
    },
    voices: {
      headings: [
        'Capture one clean phrase',
        'Pair the voice with exact words',
        'Rehearse with the saved voice',
      ],
      render(step) {
        if (step === 0)
          return (
            icon('mic', 32, 56) +
            txt(22, 104, 'Microphone', 'gs-key') +
            pulse(108, 67, 32) +
            box(151, 42, 370, 61) +
            meter(169, 68, 331, sound, accent, 34) +
            txt(151, 121, 'Single speaker', 'gs-key') +
            txt(521, 121, '3–10 seconds', 'gs-key', 'end')
          );
        if (step === 1)
          return (
            box(21, 43, 180, 76) +
            meter(33, 70, 156, sound, silver, 26) +
            txt(33, 104, 'Everyday take', 'gs-key') +
            pulse(212, 77, 34, steel) +
            box(258, 43, 262, 76, steel, '#2e2c29') +
            txt(273, 69, '“Welcome to the stream.”', 'gs-head') +
            txt(273, 96, 'Exact transcript · English', 'gs-key')
          );
        return (
          card(21, 50, 152, 'Everyday voice', 'Saved profile', accent) +
          pulse(184, 77, 30) +
          box(226, 42, 294, 77) +
          icon('play', 238, 52, pearl) +
          txt(270, 68, 'Today we try something new.', 'gs-head') +
          meter(239, 99, 260, sound.slice(4), pearl, 20)
        );
      },
    },
    'media-import': {
      headings: [
        'Select an audio excerpt',
        'Separate likely speaker turns',
        'Compare complete references',
      ],
      render(step) {
        if (step === 0)
          return (
            box(21, 44, 498, 55) +
            grid(24, 48, 492, 47) +
            meter(28, 72, 484, sound, neutral, 34) +
            box(152, 43, 211, 57, accent, '#e58b6b17', 4) +
            meter(158, 72, 197, sound.slice(7, 21), accent, 34) +
            txt(21, 120, '00:00', 'gs-key') +
            txt(152, 120, '00:08', 'gs-key') +
            txt(363, 120, '00:20', 'gs-key') +
            txt(519, 120, '00:30', 'gs-key', 'end')
          );
        if (step === 1)
          return (
            row(42, 'Voice A', [155, 'Speaking turn'], accent) +
            txt(21, 87, 'Voice B', 'gs-key') +
            box(139, 72, 380, 22) +
            box(303, 74, 147, 18, steel, '#ada69b24', 3) +
            txt(312, 87, 'Reply', 'gs-key') +
            row(102, 'Sound cues', [103, 'Background'], pearl) +
            caret(146, 40, 82, 358, steel)
          );
        return ['Excerpt A', 'Excerpt B']
          .map(
            (name, i) =>
              box(21, 45 + i * 38, 498, 31, i ? steel : accent, '#2e2c29', 4) +
              txt(34, 65 + i * 38, name, 'gs-head') +
              meter(128, 60 + i * 38, 237, i ? sound.slice(4) : sound, i ? steel : accent, 20, i === 0) +
              txt(504, 65 + i * 38, i ? 'Listen again' : 'Review words', 'gs-key', 'end'),
          )
          .join('');
      },
    },
    sandbox: {
      headings: ['Choose a private test', 'Preview a complete alert', 'Compare an audio revision'],
      render(step) {
        if (step === 0)
          return [
            ['Speech', 'Test a line', silver],
            ['Donation', 'Check the alert', pearl],
            ['Persona', 'Rehearse a reply', steel],
          ]
            .map(([a, b, c], i) => card(21 + i * 168, 49, 162, a, b, c))
            .join('');
        if (step === 1)
          return (
            box(21, 42, 325, 77, pearl, '#2e2c29') +
            icon('obs', 34, 54, pearl) +
            txt(69, 66, 'Sam sent $5', 'gs-head') +
            txt(69, 89, '“That was a great round!”') +
            meter(70, 104, 156, sound.slice(3, 23), pearl, 11) +
            txt(504, 53, 'Spoken text', 'gs-key', 'end') +
            tag(365, 64, 154, 'Everyday voice', silver) +
            tag(365, 95, 154, 'Private preview', steel)
          );
        return (
          txt(21, 62, 'Original', 'gs-key') +
          txt(21, 103, 'Revision', 'gs-key') +
          box(93, 43, 426, 32) +
          box(93, 84, 426, 32) +
          meter(105, 59, 400, sound, steel, 22) +
          meter(
            105,
            100,
            400,
            sound.map((v) => Math.min(23, v + 3)),
            accent,
            24,
          ) +
          path('M275 39v78', pearl) +
          txt(287, 125, 'Review this point', 'gs-key')
        );
      },
    },
    'live-alerts': {
      headings: [
        'Receive a tip from your provider',
        'Route the message by your rules',
        'Keep control of playback',
      ],
      render(step) {
        if (step === 0)
          return (
            card(21, 49, 139, 'Tip provider', 'Connected', neutral) +
            pulse(171, 77, 21, pearl) +
            card(205, 49, 141, 'Incoming tip', 'Sam · $12', pearl) +
            pulse(356, 77, 21, pearl) +
            card(390, 49, 129, 'Yap!', 'Alert intake', accent)
          );
        if (step === 1)
          return (
            box(21, 43, 498, 74) +
            txt(37, 67, '$12 tip', 'gs-head') +
            pulse(100, 63, 31, pearl) +
            txt(146, 67, '$10+ amount rule', 'gs-head') +
            pulse(276, 63, 31, pearl) +
            txt(322, 67, 'Warm overlay', 'gs-head') +
            tag(37, 82, 127, 'Message checked', steel) +
            tag(177, 82, 129, 'Everyday voice', silver) +
            tag(319, 82, 181, 'Intro sound + spoken alert', pearl)
          );
        return [
          ['Held', 'Needs a moderator', steel],
          ['Queued', 'Ready to play', silver],
          ['Playing', 'On stream', pearl],
        ]
          .map(
            ([a, b, c], i) =>
              dot(30, 50 + i * 31, c) +
              txt(43, 54 + i * 31, a, 'gs-head') +
              box(151, 39 + i * 31, 369, 24, c, `${c}12`, 4) +
              txt(163, 55 + i * 31, b, 'gs-key') +
              (i === 2 ? meter(374, 51 + i * 31, 132, sound.slice(0, 20), pearl, 14) : ''),
          )
          .join('');
      },
    },
    overlays: {
      headings: [
        'Arrange your alert elements',
        'Rehearse animation and sound',
        'Add a source to your OBS scene',
      ],
      render(step) {
        if (step === 2)
          return (
            card(21, 49, 195, 'Overlay &amp; OBS', 'Copy Browser Source', accent) +
            pulse(226, 76, 32) +
            box(269, 45, 250, 65, silver, '#2e2c29') +
            icon('obs', 283, 64, silver) +
            txt(319, 73, 'OBS scene', 'gs-head') +
            txt(319, 94, 'Source: donation alert', 'gs-key')
          );
        return (
          box(21, 41, 312, 79, neutral, '#262524') +
          grid(25, 44, 304, 73, 6, 3) +
          box(40, 57, 50, 46, steel, '#3b3935', 4) +
          icon('layer', 53, 68, steel) +
          box(101, 63, 207, 33, step ? pearl : accent, step ? '#34322f' : '#45332c', 4) +
          txt(112, 84, step ? 'Sam sent $5' : 'Alert message', 'gs-head') +
          (step
            ? meter(113, 105, 177, sound, pearl, 11)
            : [102, 305].flatMap((x) => [64, 95].map((y) => dot(x, y, accent, 2))).join('')) +
          tag(352, 43, 167, step ? 'Placement checked' : 'Avatar layer', steel) +
          tag(352, 70, 167, step ? 'Intro volume' : 'Message layer', silver) +
          tag(352, 97, 167, step ? 'Background volume' : 'Entrance motion', pearl)
        );
      },
    },
    chat: {
      headings: [
        'Choose how a persona writes',
        'Read a private model reply',
        'Route approved chat replies',
      ],
      render(step) {
        if (step === 0)
          return (
            box(21, 43, 237, 73) +
            icon('doc', 33, 56, steel) +
            txt(67, 68, 'Speaking guide', 'gs-head') +
            txt(34, 97, '“Warm, concise, a little dry.”', 'gs-key') +
            box(275, 43, 244, 73) +
            txt(289, 65, 'Voice &amp; energy', 'gs-head') +
            line(290, 87, 497, 87, dim) +
            point(433, 87, steel) +
            txt(289, 106, 'Dry', 'gs-key') +
            txt(497, 106, 'Animated', 'gs-key', 'end')
          );
        if (step === 1)
          return (
            box(21, 45, 498, 29, steel, '#34322f') +
            icon('chat', 28, 48, steel) +
            txt(61, 64, '“What are we playing tonight?”', 'gs-head') +
            box(61, 82, 458, 34, accent, '#684237') +
            txt(74, 103, '“Co-op first. Bad decisions right after.”', 'gs-head')
          );
        return (
          card(21, 49, 161, 'Viewer chat', 'Twitch · Kick · YouTube', steel) +
          pulse(191, 77, 24, steel) +
          card(224, 49, 124, 'Review reply', 'Approve first', pearl) +
          pulse(358, 77, 25, pearl) +
          card(394, 49, 125, 'Channel', 'Send reply', accent)
        );
      },
    },
    launchpad: {
      headings: [
        'Build a board from saved actions',
        'Connect a button to OBS',
        'Bring your board to another device',
      ],
      render(step) {
        if (step === 2)
          return [
            ['Desktop', 'Pop-out', 'obs'],
            ['Phone', 'Wi-Fi pairing', 'phone'],
            ['Stream Deck', 'Assign a saved key', 'deck'],
          ]
            .map(([name, detail, glyph], i) => {
              const x = 21 + i * 168;
              return (
                box(x, 44, 162, 72, i === 1 ? pearl : neutral) +
                icon(glyph, x + 13, 63, i === 1 ? pearl : silver) +
                txt(x + 46, 69, name, 'gs-head') +
                txt(x + 46, 93, detail, 'gs-key')
              );
            })
            .join('');
        const button = (x, y, label, active) =>
          box(x, y, 91, 30, active ? accent : neutral, active ? '#684237' : '#2e2c29', 4) +
          txt(x + 45.5, y + 19, label, active ? 'gs-head gs-accent' : 'gs-key', 'middle');
        return (
          box(21, 41, 315, 81) +
          ['Scene', 'Media', 'Hold FX', 'Queue', 'Mic', 'Alerts']
            .map((name, i) =>
              button(32 + (i % 3) * 101, 49 + Math.floor(i / 3) * 34, name, step ? i === 2 : i === 0),
            )
            .join('') +
          pulse(344, 81, 28, step ? steel : accent) +
          card(
            385,
            53,
            134,
            step ? 'OBS audio filter' : 'Button editor',
            step ? 'Studio Mic → FX' : 'Action sequence',
            step ? steel : silver,
          )
        );
      },
    },
    studio: {
      headings: [
        'Write the voiceover',
        'Line up picture, speech and captions',
        'Export the files you need',
      ],
      render(step) {
        if (step === 0)
          return (
            box(21, 43, 345, 75) +
            icon('doc', 33, 55, steel) +
            txt(68, 68, 'Opening scene', 'gs-head') +
            txt(34, 96, '“The city is quiet this morning.”') +
            card(381, 54, 138, 'Selected voice', 'Everyday take', pearl)
          );
        if (step === 1)
          return (
            row(40, 'Picture', [283, 'Opening scene footage'], silver) +
            row(68, 'Voiceover', [225, ''], steel) +
            meter(150, 79, 207, sound, steel, 12) +
            row(96, 'Captions', [225, 'The city is quiet this morning.'], accent) +
            caret(148, 36, 91, 223, white)
          );
        return [
          ['MP4', 'opening.mp4', silver],
          ['WAV', 'narration.wav', pearl],
          ['SRT', 'captions.srt', steel],
          ['VTT', 'captions.vtt', accent],
        ]
          .map(
            ([format, file, color], i) =>
              tag(22 + (i % 2) * 255, 43 + Math.floor(i / 2) * 40, 53, format, color) +
              txt(86 + (i % 2) * 255, 59 + Math.floor(i / 2) * 40, file, 'gs-key') +
              check(226 + (i % 2) * 255, 54 + Math.floor(i / 2) * 40, color),
          )
          .join('');
      },
    },
    engines: {
      headings: [
        'Install the core models locally',
        'Fit the workload to your computer',
        'Compare an optional trained adapter',
      ],
      render(step) {
        if (step === 0)
          return ['Speech engine', 'OmniVoice', 'Optional tools']
            .map(
              (name, i) =>
                box(21 + i * 168, 46, 162, 67, i === 2 ? neutral : accent) +
                txt(35 + i * 168, 69, name, 'gs-head') +
                txt(35 + i * 168, 95, i === 2 ? 'Choose as needed' : 'Installed locally', 'gs-key') +
                (i < 2 ? check(151 + i * 168, 93) : ''),
            )
            .join('');
        if (step === 1)
          return (
            txt(22, 56, 'Processor', 'gs-key') +
            tag(97, 41, 100, 'CPU', accent) +
            tag(207, 41, 135, 'Compatible GPU', neutral) +
            txt(22, 102, 'Memory', 'gs-key') +
            tag(97, 86, 100, 'Hot', pearl) +
            tag(207, 86, 135, 'Cold', neutral) +
            box(361, 42, 158, 70) +
            txt(375, 67, 'CPU threads', 'gs-head') +
            line(375, 89, 504, 89, dim) +
            point(450, 89, pearl)
          );
        return (
          card(21, 51, 150, 'Training examples', 'Speech + transcript', steel) +
          pulse(181, 77, 26, steel) +
          card(219, 51, 138, 'LoRA adapter', 'Supported CUDA', pearl) +
          pulse(368, 77, 25, pearl) +
          txt(405, 61, 'A/B listen', 'gs-head') +
          tag(405, 74, 114, 'Base / adapter', accent)
        );
      },
    },
    'larynx-install': {
      headings: [
        'Install the three plugin folders',
        'Choose an audio input',
        'Listen to the filter chain',
      ],
      render(step) {
        if (step === 0)
          return (
            icon('folder', 23, 58, pearl) +
            txt(55, 74, 'OBS plugins folder', 'gs-head') +
            txt(55, 96, 'OBS closed · Windows x64', 'gs-key') +
            [
              ['Larynx', accent],
              ['Larynx-FX', steel],
              ['Larynx-SC', pearl],
            ]
              .map(([name, color], i) => tag(277, 39 + i * 29, 241, name, color))
              .join('')
          );
        if (step === 1)
          return (
            box(21, 43, 265, 73) +
            icon('mic', 33, 52, silver) +
            txt(64, 66, 'Studio Mic', 'gs-head') +
            meter(35, 96, 235, sound, accent, 21) +
            pulse(298, 77, 33) +
            card(343, 50, 176, 'Audio/Video Filters', 'Add a filter', pearl)
          );
        return (
          card(21, 51, 146, 'Studio Mic', 'Audio input', silver) +
          pulse(175, 77, 23, accent) +
          card(209, 51, 143, 'Larynx', 'Dynamics', accent) +
          pulse(360, 77, 23, steel) +
          card(394, 51, 125, 'Larynx-FX', 'Voice effects', steel)
        );
      },
    },
    'larynx-dynamics': {
      headings: [
        'Set a clean input level',
        'Reduce loud peaks',
        'Compare the original and processed mic',
      ],
      render(step) {
        if (step === 0)
          return (
            grid(21, 43, 329, 64) +
            line(21, 92, 350, 92, pearl) +
            meter(26, 72, 322, sound, accent, 45) +
            txt(21, 121, 'Quiet phrase → loud phrase', 'gs-key') +
            fader(399, 46, 56, 0.41, 'Gain', true) +
            fader(483, 46, 56, 0.65, 'Gate', false)
          );
        if (step === 1)
          return (
            grid(29, 42, 251, 69, 5, 4) +
            path('M34 110 120 80 182 63 273 45', neutral) +
            path('M34 110 120 80 182 72 273 65', pearl) +
            point(120, 80, pearl) +
            txt(30, 125, 'Input level', 'gs-key') +
            tag(306, 42, 212, 'Compressor 1 · Peaks', pearl) +
            tag(306, 71, 212, 'Compressor 2 · Level', steel) +
            tag(306, 100, 212, 'De-esser · Sharp sounds', silver)
          );
        return (
          txt(21, 61, 'Original', 'gs-key') +
          txt(21, 102, 'Processed', 'gs-key') +
          box(115, 42, 404, 34) +
          meter(125, 59, 384, sound, pearl, 27) +
          box(115, 83, 404, 34, accent) +
          meter(
            125,
            100,
            384,
            sound.map((v) => Math.min(17, v + 2)),
            accent,
            25,
          )
        );
      },
    },
    'larynx-tone': {
      headings: [
        'Balance lows and highs',
        'Add saturation texture',
        'Blend the original with the room tail',
      ],
      render(step) {
        if (step === 0)
          return (
            grid(21, 43, 350, 67) +
            path('M23 62C86 59 100 78 163 79S257 76 302 87Q335 92 369 90', accent) +
            point(85, 65) +
            point(311, 88) +
            txt(21, 124, 'Low frequencies', 'gs-key') +
            txt(370, 124, 'High', 'gs-key', 'end') +
            fader(413, 45, 59, 0.29, 'Low EQ', true) +
            fader(486, 45, 59, 0.62, 'High EQ', false)
          );
        if (step === 1)
          return (
            grid(21, 42, 300, 75, 6, 3) +
            path('M23 116 319 44', neutral) +
            path('M23 110C104 111 116 103 160 80S228 44 319 47', pearl) +
            point(160, 80, pearl) +
            card(343, 52, 176, 'Saturation', 'Drive · Tape', pearl)
          );
        return (
          txt(21, 63, 'Dry', 'gs-key') +
          txt(21, 105, 'Wet', 'gs-key') +
          box(78, 43, 441, 31) +
          box(78, 85, 441, 31) +
          meter(89, 58, 186, sound, accent, 21) +
          meter(89, 100, 186, sound, steel, 21) +
          meter(294, 100, 95, sound.slice(5, 24), steel, 14) +
          meter(410, 100, 53, sound.slice(4, 17), neutral, 7)
        );
      },
    },
    'larynx-fx': {
      headings: [
        'Hear the clean mic first',
        'Try a character preset',
        'Blend the effect or bleep a word',
      ],
      render(step) {
        if (step === 0)
          return (
            card(21, 49, 160, 'Larynx-FX', 'Preset: Clean', neutral) +
            pulse(190, 77, 27, silver) +
            box(229, 44, 290, 66) +
            meter(241, 75, 264, sound, silver, 33) +
            txt(240, 101, 'Speech reference', 'gs-key')
          );
        if (step === 1)
          return [
            ['Tiny Droid', 'Higher character', accent],
            ['Vintage Telephone', 'Narrow bandwidth', pearl],
            ['Deep Cave', 'Room and delay', steel],
          ]
            .map(([name, desc, color], i) => {
              const x = 21 + i * 168;
              return (
                box(x, 42, 162, 76, color, `${color}12`) +
                txt(x + 11, 62, name, 'gs-head') +
                meter(x + 11, 85, 140, sound.slice(i * 5, 23 + i * 3), color, 17, i === 0) +
                txt(x + 11, 106, desc, 'gs-key')
              );
            })
            .join('');
        return (
          txt(21, 59, 'Dry', 'gs-key') +
          txt(323, 59, 'Wet', 'gs-key') +
          line(48, 55, 315, 55, dim) +
          point(230, 55, steel) +
          box(21, 76, 498, 41) +
          meter(32, 96, 149, sound.slice(1, 19), neutral, 25) +
          box(190, 80, 125, 32, pearl, '#e6e1d818', 3) +
          txt(252, 101, 'Hold to bleep', 'gs-key', 'middle') +
          meter(325, 96, 178, sound.slice(8), steel, 25)
        );
      },
    },
    'larynx-ducking': {
      headings: [
        'Put the filter on the music source',
        'Route mic and alerts into the sidechain',
        'Watch music dip under speech',
      ],
      render(step) {
        if (step === 0)
          return (
            box(21, 44, 298, 67) +
            txt(35, 65, 'Music source', 'gs-head') +
            meter(35, 90, 263, sound, silver, 23) +
            pulse(330, 77, 29) +
            card(370, 49, 149, 'Larynx-SC', 'Filter on music', accent)
          );
        if (step === 1)
          return (
            tag(21, 45, 141, 'Microphone', pearl) +
            tag(21, 82, 141, 'Yap! alert audio', steel) +
            path('M173 57h29q10 0 13 16m-42 21h29q10 0 13-16', pearl) +
            pulse(221, 76, 34, pearl) +
            card(268, 49, 251, 'Larynx-SC trigger', 'Loudest selected signal leads', accent)
          );
        return (
          txt(21, 61, 'Speech', 'gs-key') +
          txt(21, 101, 'Music', 'gs-key') +
          grid(100, 43, 419, 73, 9, 4) +
          meter(216, 56, 166, sound.slice(6, 23), pearl, 18) +
          `<path d="M103 82H201Q214 82 224 104H373Q386 104 408 82H516V116H103z" fill="#e58b6b20"/>` +
          path('M103 82H201Q214 82 224 104H373Q386 104 408 82H516', accent) +
          caret(107, 43, 73, 405, white) +
          txt(216, 128, 'Attack', 'gs-key') +
          txt(382, 128, 'Release', 'gs-key')
        );
      },
    },
    facecast: {
      headings: ['Build an avatar', 'Connect tracking and OBS', 'Try a viewer interaction'],
      render(step) {
        if (step === 0) return (
          tag(21, 49, 120, 'Preset', pearl) + tag(21, 87, 120, 'PNG layers', steel) +
          pulse(154, 76, 42, pearl) + icon('layer', 211, 64, accent) +
          card(251, 49, 268, 'Avatar Creator', 'Head, features, wardrobe and pets', accent)
        );
        if (step === 1) return (
          card(21, 49, 128, 'Camera', 'Head and hands', steel) + pulse(158, 77, 27) +
          card(196, 49, 123, 'Facecast', 'Rigged avatar', accent) + pulse(330, 77, 24, steel) +
          card(365, 49, 154, 'OBS output', 'Browser or capture', pearl)
        );
        return (
          card(21, 49, 164, 'Viewer input', 'Donation or reward', pearl) + pulse(193, 77, 32) +
          box(235, 44, 284, 70) + dot(274, 78, accent, 22) +
          path('M259 65Q277 72 288 60M252 83Q277 83 288 98', white) +
          txt(315, 74, 'Catch with an open hand', 'gs-head') + txt(315, 95, 'Or use the Catch ball button', 'gs-key')
        );
      },
    },
    'facecast-wardrobe': {
      headings: ['Wear an outfit', 'Set the viewer timer', 'Use the outfit action'],
      render(step) {
        if (step === 0) return (
          tag(21, 47, 85, 'Trucker', steel) + tag(113, 47, 85, 'Maid', accent) + tag(205, 47, 88, 'Rockstar', steel) +
          tag(21, 85, 85, 'Business', steel) + tag(113, 85, 85, 'Nerd', steel) + tag(205, 85, 88, 'Dinosaur', steel) +
          pulse(303, 77, 31) + card(346, 49, 173, 'Maid outfit', 'Wear until removed', pearl)
        );
        if (step === 1) return (
          card(21, 49, 150, 'Viewer reward', '[maid] donation tag', steel) + pulse(181, 77, 29) +
          card(221, 49, 123, '60 seconds', 'Default timer', accent) + pulse(355, 77, 26, steel) +
          card(392, 49, 127, 'Return', 'Your own outfit', pearl)
        );
        return (
          tag(21, 48, 122, 'Require movement', accent) + txt(21, 102, 'Pinch and wipe', 'gs-head') +
          pulse(152, 77, 32) + box(195, 44, 324, 70) +
          dot(229, 79, steel, 9) + path('M241 79h54m-6-5 6 5-6 5', accent) + dot(311, 79, white, 9) +
          txt(350, 74, 'Tomatoes cleaned', 'gs-head') + txt(350, 95, 'Water dried', 'gs-key')
        );
      },
    },
    'clip-farm': {
      headings: ['Choose the recording', 'Check the cut', 'Review before sending'],
      render(step) {
        if (step === 0) return (
          selection(['Local recording', 'Twitch VOD', 'YouTube video'], 1) + pulse(227, 82, 32) +
          card(278, 50, 241, 'Clip Farm', 'Prepare my week', accent)
        );
        if (step === 1) return (
          box(21, 53, 285, 56) + box(104, 53, 118, 56, accent, '#593e35') +
          meter(28, 82, 262, sound, pearl, 25) + caret(104, 52, 57, 118) +
          pulse(320, 81, 22) + card(360, 53, 159, 'Approve &amp; next', 'Check title and cut', accent)
        );
        return card(21, 51, 208, 'Approved clips', 'Export locally or upload', pearl) +
          pulse(242, 82, 33) + card(290, 51, 229, 'Review upload', 'YouTube · Private', accent);
      },
    },
    'studio-youtube': {
      headings: ['Studio / YouTube', 'Approval stays local', 'After you confirm the schedule'],
      render(step) {
        if (step === 0) return (
          selection(['Video editor', 'Clip Farm', 'Add MP4'], 1) + pulse(229, 84, 40) +
          card(285, 55, 234, 'One last round', 'Vertical · 00:32', accent)
        );
        if (step === 1) return (
          box(21, 46, 142, 75) + path('M82 68v28l23-14z', pearl) + caret(34, 111, 5, 114) +
          txt(181, 71, 'One last round', 'gs-head') + txt(181, 95, 'Needs review', 'gs-key') +
          tag(313, 70, 82, 'Approve', accent) + pulse(406, 82, 31) + check(451, 82) + txt(475, 86, 'Ready', 'gs-head')
        );
        return (
          card(21, 51, 137, 'Transfers', 'Private upload', steel) + pulse(170, 78, 26) +
          card(207, 51, 144, 'Upcoming', 'Fri · 18:00', accent) + pulse(363, 78, 26) +
          card(400, 51, 119, 'History', 'Local record', pearl)
        );
      },
    },
    'studio-clips': {
      headings: ['Capture the play', 'Review the cut', 'Export both sizes'],
      render(step) {
        if (step === 0) return (
          card(21, 49, 152, 'OBS Replay Buffer', 'Keep the last moments', accent) + pulse(183, 76, 31) +
          card(226, 49, 293, 'Save replay to Studio', 'Use Studio or an armed voice command', pearl)
        );
        if (step === 1) return (
          txt(21, 58, 'Source recording', 'gs-key') + box(21, 68, 498, 41) +
          box(179, 68, 173, 41, accent, '#593e35') + meter(34, 90, 469, sound, pearl, 25) +
          caret(180, 64, 47, 170) + txt(358, 126, 'Review suggested cut', 'gs-key')
        );
        return (
          box(21, 44, 153, 72) + icon('obs', 33, 58, steel) + txt(64, 72, 'Landscape', 'gs-head') +
          txt(64, 96, '1280 × 720', 'gs-key') + box(188, 44, 135, 72) + icon('phone', 200, 58, pearl) +
          txt(232, 72, 'Short', 'gs-head') + txt(232, 96, '720 × 1280', 'gs-key') +
          pulse(334, 79, 27) + card(372, 50, 147, 'Paired export', 'Same captions', accent)
        );
      },
    },
    'larynx-launchpad': {
      headings: [
        'Connect to the target OBS filter',
        'Choose how a button changes effects',
        'Hold an effect and release to restore',
      ],
      render(step) {
        if (step === 0)
          return (
            card(21, 50, 151, 'Mymio', 'OBS connection', accent) +
            pulse(184, 76, 28) +
            card(224, 50, 141, 'Studio Mic', 'OBS audio input', silver) +
            pulse(375, 76, 26, steel) +
            card(411, 50, 108, 'Larynx-FX', 'Audio filter', steel)
          );
        if (step === 1)
          return (
            box(21, 44, 181, 65, accent, '#684237') +
            txt(34, 67, 'Next effect', 'gs-head') +
            txt(34, 92, 'Tap to advance', 'gs-key') +
            pulse(211, 77, 26) +
            tag(249, 43, 118, 'Vintage Telephone', pearl) +
            tag(378, 43, 141, 'Tiny Droid', steel) +
            tag(249, 85, 118, 'Deep Cave', silver) +
            txt(391, 101, 'Saved order', 'gs-key')
          );
        return (
          tag(21, 46, 110, 'While held', pearl) +
          tag(21, 87, 110, 'After release', accent) +
          meter(
            150,
            57,
            350,
            sound.map((v, i) => (i % 2 ? v * 0.4 : v)),
            pearl,
            24,
          ) +
          meter(150, 98, 350, sound, accent, 24) +
          path('M150 76H515', track)
        );
      },
    },
  };

  window.renderGuideArt = (container, id, stepIndex) => {
    if (
      !container ||
      !Object.hasOwn(guides, id) ||
      !Number.isInteger(stepIndex) ||
      stepIndex < 0 ||
      stepIndex > 2
    )
      return;
    const guide = guides[id];
    container.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 136" class="guide-signal" aria-hidden="true" focusable="false">
      <style>${css}</style>
      <rect x=".5" y=".5" width="539" height="135" fill="none" stroke="#4b4843" rx="5.5"/>
      ${line(21, 15, 21, 24, accent)}${txt(32, 24, guide.headings[stepIndex], 'gs-head')}${line(21, 33, 519, 33)}
      <g class="gs-fade gs-animated">${guide.render(stepIndex)}</g>
    </svg>`;
  };
})();
