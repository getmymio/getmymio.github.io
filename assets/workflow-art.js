(() => {
  const accent = '#e58b6b',
    pearl = '#e6e1d8',
    steel = '#ada69b';
  const palette = { accent, pearl, steel, gray: '#938e84', silver: '#d7d1c7' };
  const speech = [
    4, 9, 6, 15, 23, 9, 4, 8, 16, 26, 15, 22, 8, 5, 12, 28, 23, 13, 7, 4, 10, 20, 29, 13, 21, 12, 5, 8,
    6, 14, 23, 15, 8, 4, 5, 12, 22, 29, 14, 17, 9, 6, 10, 21, 24, 14, 5, 3,
  ];
  const source = [
    4, 7, 14, 25, 19, 11, 18, 27, 14, 20, 24, 11, 6, 9, 18, 23, 13, 15, 5, 3, 4, 9, 22, 26, 17, 27, 23,
    12, 16, 23, 18, 8, 5, 10, 13, 8, 3, 6, 26, 19, 29, 26, 17, 12, 21, 28, 14, 9, 11, 18, 10, 5, 4, 9, 6,
    4,
  ];
  let instance = 0;

  const styles = `
    .workflow-graphic { display:block; width:100%; height:auto; overflow:hidden; }
    .workflow-graphic text { font:13px 'DM Sans',system-ui,sans-serif; fill:#ded9d0; }
    .workflow-graphic .wf-bright { fill:#f7f4ed; font-weight:650; }
    .workflow-graphic .wf-meta { font:11px 'Plex Mono',ui-monospace,monospace; fill:#bcb5aa; letter-spacing:.015em; }
    .workflow-graphic .wf-small { font-size:11.5px; }
    .workflow-graphic .wf-large { font-size:23px; font-weight:700; letter-spacing:-.035em; }
    .workflow-graphic .wf-accent { fill:#e58b6b; }
    .workflow-graphic .wf-pearl { fill:#e6e1d8; }
    .workflow-graphic .wf-steel { fill:#ada69b; }
    .workflow-graphic .wf-flow { stroke-dasharray:3 5; animation:wf-connect 260ms linear 1; }
    .workflow-graphic .wf-cursor { animation:wf-play 3.4s linear both; }
    .workflow-graphic .wf-fade { animation:wf-arrive 150ms linear both; animation-delay: min(var(--wf-delay, 0ms), 150ms); }
    @keyframes wf-connect { to { stroke-dashoffset:-16 } }
    @keyframes wf-play { to { transform:translateX(var(--wf-travel,160px)) } }
    @keyframes wf-arrive { from{ opacity:.55 } to{ opacity:1 } }
    html[data-motion='off'] .workflow-graphic .wf-animated { animation:none; }
    @media (prefers-reduced-motion:reduce) {
      .workflow-graphic .wf-animated { animation:none; }
    }`;

  const textAt = (x, y, label, cls = '', anchor = 'start') =>
    `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${label}</text>`;
  const box = (x, y, w, h, fill = '#2e2c29', stroke = '#4b4843', r = 8) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const line = (x1, y1, x2, y2, color = '#5e5952') =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}"/>`;
  const dot = (x, y, color = accent, r = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const pill = (x, y, w, label, tone = 'accent') => {
    const color = palette[tone];
    const labelClass = ['accent', 'pearl', 'steel'].includes(tone) ? `wf-${tone}` : '';
    return (
      box(x, y, w, 22, `${color}13`, `${color}55`, 6) +
      textAt(x + w / 2, y + 15, label, `wf-small ${labelClass}`, 'middle')
    );
  };
  const flow = (x, y, length, color = accent) =>
    `<path d="M${x} ${y}h${length - 5}" fill="none" stroke="${color}" stroke-width="1.7" class="wf-flow wf-animated"/><path d="m${x + length - 6} ${y - 4} 5 4-5 4" fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fade = (art, delay = 0) =>
    `<g class="wf-fade wf-animated" style="--wf-delay:${delay}ms">${art}</g>`;
  const badgeIcon = (x, y, kind, color = accent) => {
    const marks = {
      mic: 'M9 12a3 3 0 0 0 6 0V7a3 3 0 0 0-6 0zM6 11v1a6 6 0 0 0 12 0v-1M12 18v4m-3 0h6',
      film: 'M3 7h18v13H3zM3 7l3-4h15l-3 4M8 3l2 4m3-4 2 4m-7 5 3 5 4-5z',
      voice: 'M3 12v1m4-5v9m5-12v15m5-11v8m4-5v2',
      script: 'M6 3h9l4 4v14H6zM15 3v5h4M9 12h7m-7 4h5',
      check: 'm5 12 5 5L20 7',
      obs: 'M4 5h16v12H4zM8 21h8m-4-4v4M8 9h8m-8 4h5',
      phone: 'M7 3h10v18H7zM11 18h2',
      deck: 'M4 6h16v12H4zM8 10h1m3 0h1m3 0h1M8 14h1m3 0h1m3 0h1',
      heart: 'M12 20 4 12c-4-5 4-9 8-4 4-5 12-1 8 4z',
    };
    return `<path d="${marks[kind]}" transform="translate(${x} ${y})" fill="none" stroke="${color}" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>`;
  };
  const wave = (x, y, width, values, color, height = 24) => {
    const spacing = width / values.length;
    return values
      .map((value, i) => {
        const amplitude = Math.max(2, (value * height) / 29);
        const bar = Math.min(4, spacing * 0.66);
        return `<rect x="${(x + i * spacing).toFixed(2)}" y="${(y - amplitude / 2).toFixed(2)}" width="${bar.toFixed(2)}" height="${amplitude.toFixed(2)}" rx="${bar / 2}" fill="${color}"/>`;
      })
      .join('');
  };
  const cursor = (x, y, height, travel, color = accent) =>
    `<g class="wf-cursor wf-animated" style="--wf-travel:${travel}px"><path d="M${x} ${y}v${height}" stroke="${color}" stroke-width="1.4"/><path d="m${x - 4} ${y} 4 5 4-5z" fill="${color}"/></g>`;
  const ruler = (x, y, width, labels) =>
    labels
      .map((label, i) => {
        const at = x + (i * width) / (labels.length - 1);
        return (
          line(at, y, at, y + 5) +
          textAt(
            at,
            y + 20,
            label,
            'wf-meta',
            i === 0 ? 'start' : i === labels.length - 1 ? 'end' : 'middle',
          )
        );
      })
      .join('') + line(x, y, x + width, y);
  const surface = (heading, eyebrow) =>
    line(25, 19, 25, 29, accent) +
    textAt(36, 28, heading, 'wf-bright') +
    textAt(654, 28, eyebrow, 'wf-meta', 'end') +
    line(24, 43, 656, 43);

  function donation(step) {
    if (step === 0) {
      return (
        surface('Donation received', 'LIVE INPUT') +
        fade(
          box(24, 61, 292, 134) +
            box(44, 80, 42, 42, '#2e2c29', '#5e5952') +
            badgeIcon(53, 89, 'heart', pearl) +
            textAt(99, 94, 'River donated', 'wf-bright') +
            textAt(99, 120, '“Great stream today!”') +
            textAt(294, 95, '$12.00', 'wf-large wf-pearl', 'end') +
            line(44, 139, 296, 139) +
            textAt(44, 161, 'Incoming message', 'wf-meta') +
            pill(217, 151, 79, 'Ready', 'pearl'),
        ) +
        flow(325, 126, 35, pearl) +
        fade(
          box(369, 61, 286, 134) +
            textAt(389, 87, 'Alert rules', 'wf-bright') +
            textAt(389, 113, 'Message review') +
            pill(528, 96, 106, 'Ready to check', 'steel') +
            textAt(389, 143, 'Amount rule') +
            pill(528, 126, 106, '$10+ → Warm', 'pearl') +
            textAt(389, 173, 'Assigned voice') +
            pill(528, 156, 106, 'Everyday', 'accent'),
          170,
        )
      );
    }
    if (step === 1) {
      return (
        surface('Prepare speech', 'LOCAL QUEUE') +
        fade(
          box(24, 61, 205, 134) +
            textAt(43, 86, 'Message checks', 'wf-bright') +
            dot(50, 111, accent, 3) +
            textAt(63, 115, 'Message accepted', 'wf-small') +
            dot(50, 139, pearl, 3) +
            textAt(63, 143, 'Alert style: Warm', 'wf-small') +
            dot(50, 167, steel, 3) +
            textAt(63, 171, 'Voice: Everyday', 'wf-small'),
        ) +
        flow(240, 125, 33) +
        fade(
          box(283, 61, 372, 134) +
            textAt(304, 87, '“Great stream today!”', 'wf-bright') +
            pill(546, 73, 88, 'Rendering') +
            box(303, 107, 331, 49, '#201f1d', '#43413c', 5) +
            line(313, 131, 624, 131, '#3b3935') +
            wave(313, 131, 311, speech, accent, 33) +
            textAt(304, 177, 'Local speech engine', 'wf-meta') +
            textAt(634, 177, 'Queue · next', 'wf-meta', 'end'),
          140,
        )
      );
    }
    return (
      surface('Play the alert', 'OBS BROWSER SOURCE') +
      fade(
        box(24, 61, 381, 134, '#262524', '#5e5952') +
          box(37, 74, 355, 108, '#201f1d', '#43413c', 5) +
          box(49, 88, 57, 70, '#34322f', '#706b63', 5) +
          badgeIcon(65, 108, 'heart', pearl) +
          textAt(118, 116, 'River donated $12', 'wf-large wf-pearl') +
          textAt(118, 142, 'Great stream today!', 'wf-bright') +
          wave(118, 159, 120, speech.slice(12, 34), pearl, 9) +
          dot(372, 169, accent, 3),
      ) +
      flow(416, 122, 32, pearl) +
      fade(
        box(458, 61, 197, 134) +
          textAt(476, 87, 'Playing on stream', 'wf-bright') +
          dot(632, 83, accent, 3) +
          textAt(476, 111, 'Intro', 'wf-meta') +
          textAt(527, 111, 'Spoken alert', 'wf-meta') +
          box(476, 121, 40, 14, '#43413c', '#706b63', 3) +
          box(519, 121, 113, 14, '#684237', '#ac7967', 3) +
          cursor(480, 116, 26, 138) +
          textAt(476, 165, 'Next alert waits in queue', 'wf-small'),
        115,
      )
    );
  }

  function video(step, pattern) {
    if (step === 0) {
      const frames = ['#5e5952', '#5e5952', '#ac7967', '#706b63', '#706b63', '#5e5952'];
      const start = 26 + (626 * 14) / 52,
        end = 26 + (626 * 38) / 52;
      const selection = `${pattern}-selection`;
      return (
        surface('Choose a media range', 'SOURCE AUDIO') +
        fade(
          textAt(25, 68, 'Interview clip', 'wf-bright') +
            pill(513, 50, 141, 'Track 1 · Original', 'pearl') +
            frames
              .map((fill, i) => {
                const x = 26 + i * 105;
                return (
                  box(x, 81, 94, 32, fill, '#827c73', 4) +
                  `<path d="M${x + 1} 110l21-15 15 7 18-17 24 16 13-5v14z" fill="#15141288"/><circle cx="${x + 66}" cy="94" r="8" fill="#d7d1c761"/>`
                );
              })
              .join('') +
            box(25, 121, 628, 47, '#2e2c29', '#5e5952', 5) +
            wave(35, 144, 610, source, palette.gray, 31) +
            `<rect x="${start}" y="117" width="${end - start}" height="54" rx="4" fill="#e58b6b17" stroke="${accent}" stroke-width="1.2"/>
            <defs><clipPath id="${selection}"><rect x="${start + 1}" y="118" width="${end - start - 2}" height="52"/></clipPath></defs>
            <g clip-path="url(#${selection})">${wave(35, 144, 610, source, accent, 31)}</g>` +
            cursor(start + 2, 119, 49, end - start - 4) +
            ruler(26, 177, 626, ['00:00', '00:13', '00:26', '00:39', '00:52']),
        )
      );
    }
    if (step === 1) {
      return (
        surface('Find speech and speaker changes', 'MEDIA ANALYSIS') +
        fade(
          textAt(24, 69, 'Media range', 'wf-meta') +
            box(145, 51, 508, 32, '#262524', '#4b4843', 5) +
            wave(156, 66, 488, source, palette.silver, 22) +
            textAt(24, 111, 'Speaker A', 'wf-bright') +
            textAt(24, 145, 'Speaker B', 'wf-bright') +
            textAt(24, 178, 'Background', 'wf-meta') +
            [
              [101, 135],
              [135, 169],
              [169, 195],
            ]
              .map(
                ([top, bottom]) =>
                  `<rect x="145" y="${top - 6}" width="508" height="${bottom - top - 9}" fill="#2e2c29" stroke="#3b3935" rx="4"/>`,
              )
              .join('') +
            box(152, 98, 130, 25, '#684237', '#ac7967', 4) +
            textAt(165, 115, '00:14–00:21', 'wf-meta') +
            box(399, 98, 148, 25, '#684237', '#ac7967', 4) +
            textAt(412, 115, '00:28–00:34', 'wf-meta') +
            box(284, 132, 106, 25, '#3b3935', '#706b63', 4) +
            textAt(297, 149, '00:21–00:26', 'wf-meta') +
            box(555, 132, 89, 25, '#3b3935', '#706b63', 4) +
            textAt(564, 149, '00:35–00:38', 'wf-meta') +
            box(359, 166, 118, 17, '#3b3935', '#827c73', 4) +
            textAt(370, 179, 'Possible music', 'wf-small wf-pearl') +
            cursor(150, 91, 94, 490, steel) +
            textAt(653, 207, 'Review the suggested cuts', 'wf-meta', 'end'),
        )
      );
    }
    return (
      surface('Review the voice references', 'LISTEN BEFORE SAVING') +
      fade(
        box(24, 60, 319, 140) +
          textAt(42, 84, 'Speaker A · English', 'wf-bright') +
          box(39, 95, 286, 40, '#45332c', '#ac7967', 5) +
          textAt(50, 120, 'Excerpt A', 'wf-bright') +
          textAt(118, 120, '00:14–00:21', 'wf-meta') +
          wave(218, 115, 91, speech.slice(0, 13), accent, 13) +
          box(39, 144, 286, 40, '#2e2c29', '#5e5952', 5) +
          textAt(50, 169, 'Excerpt B') +
          textAt(118, 169, '00:28–00:34', 'wf-meta') +
          wave(218, 164, 91, speech.slice(15, 28), palette.silver, 13),
      ) +
      fade(
        box(357, 60, 298, 140) +
          badgeIcon(374, 75, 'voice', steel) +
          textAt(408, 89, 'Private test sentence', 'wf-bright') +
          textAt(377, 117, '“Let’s get the story started.”') +
          box(377, 130, 259, 30, '#262524', '#43413c', 4) +
          wave(385, 145, 240, speech, steel, 22) +
          textAt(377, 181, 'Check speaker, words and language', 'wf-meta'),
        130,
      )
    );
  }

  function studio(step) {
    if (step === 0) {
      return (
        surface('Write a voiceover', 'STUDIO SCRIPT') +
        fade(
          box(24, 60, 376, 137) +
            badgeIcon(40, 74, 'script', steel) +
            textAt(75, 89, 'Opening scene', 'wf-bright') +
            line(41, 103, 384, 103) +
            textAt(42, 128, '“The city is quiet this morning.”', 'wf-bright') +
            textAt(42, 154, '“Let’s see where the road leads.”') +
            textAt(42, 178, 'Two caption cues', 'wf-meta') +
            textAt(381, 178, 'Draft', 'wf-meta', 'end'),
        ) +
        fade(
          box(415, 60, 240, 137) +
            badgeIcon(434, 73, 'mic', pearl) +
            textAt(467, 90, 'Voice profile', 'wf-bright') +
            pill(434, 108, 114, 'Everyday take', 'pearl') +
            box(434, 138, 201, 37, '#262524', '#43413c', 4) +
            wave(443, 156, 181, speech.slice(6, 37), pearl, 23) +
            textAt(434, 190, 'Private quick test', 'wf-meta'),
          160,
        )
      );
    }
    if (step === 1) {
      const track = (y, name) =>
        textAt(24, y + 20, name, 'wf-bright') + box(132, y, 522, 29, '#2e2c29', '#43413c', 4);
      return (
        surface('Compile the timeline', 'VIDEO · VOICEOVER · CAPTIONS') +
        fade(
          ruler(132, 50, 520, ['00:00', '00:02', '00:04', '00:06']) +
            track(82, 'Video') +
            track(117, 'Voiceover') +
            track(152, 'Captions') +
            box(140, 87, 228, 19, '#43413c', '#827c73', 3) +
            box(372, 87, 272, 19, '#5e5952', '#827c73', 3) +
            textAt(150, 101, 'City skyline', 'wf-small') +
            textAt(383, 101, 'Road footage', 'wf-small') +
            box(143, 122, 190, 19, '#3b3935', '#706b63', 3) +
            box(350, 122, 240, 19, '#3b3935', '#706b63', 3) +
            wave(150, 131, 176, speech.slice(0, 29), steel, 12) +
            wave(359, 131, 221, speech.slice(15), steel, 12) +
            box(143, 157, 190, 19, '#684237', '#ac7967', 3) +
            box(350, 157, 240, 19, '#684237', '#ac7967', 3) +
            textAt(152, 171, 'The city is quiet this morning.', 'wf-small') +
            textAt(361, 171, 'Let’s see where the road leads.', 'wf-small') +
            cursor(145, 74, 114, 499) +
            textAt(652, 207, 'Caption cues follow generated audio', 'wf-meta', 'end'),
        )
      );
    }
    return (
      surface('Export your project', 'STUDIO OUTPUT') +
      fade(
        box(24, 61, 305, 135) +
          textAt(43, 88, 'Video render', 'wf-bright') +
          textAt(43, 113, 'Video + narration + optional captions', 'wf-small') +
          box(43, 126, 86, 35, '#34322f', '#5e5952', 4) +
          badgeIcon(54, 132, 'film', palette.silver) +
          textAt(84, 148, 'MP4', 'wf-bright') +
          textAt(145, 148, 'opening.mp4', 'wf-meta') +
          line(43, 176, 310, 176) +
          dot(48, 186, accent, 3) +
          textAt(59, 190, 'Ready to save', 'wf-small'),
      ) +
      fade(
        box(344, 61, 311, 135) +
          textAt(363, 88, 'Individual files', 'wf-bright') +
          [
            ['WAV', 'opening-voice.wav', 'pearl'],
            ['SRT', 'opening.srt', 'steel'],
            ['VTT', 'opening.vtt', 'accent'],
          ]
            .map(
              ([fmt, name, tone], i) =>
                pill(362, 100 + i * 28, 49, fmt, tone) +
                textAt(421, 115 + i * 28, name, 'wf-meta') +
                badgeIcon(613, 99 + i * 28, 'check', accent),
            )
            .join(''),
        145,
      )
    );
  }

  function launchpad(step) {
    if (step === 0) {
      const pads = [
        ['Scene', 'Gameplay', 'silver', 'obs'],
        ['Next FX', 'Radio', 'pearl', 'voice'],
        ['Alerts', 'Paused', 'steel', 'heart'],
        ['Hold FX', 'Temporary', 'accent', 'mic'],
      ];
      return (
        surface('Arrange a board', 'MYMIO LAUNCHPAD') +
        fade(
          box(24, 60, 373, 141) +
            pads
              .map(([name, state, tone, icon], i) => {
                const x = 40 + (i % 2) * 174,
                  y = 74 + Math.floor(i / 2) * 56,
                  color = palette[tone];
                return (
                  box(x, y, 166, 47, `${color}12`, `${color}59`, 5) +
                  badgeIcon(x + 9, y + 10, icon, color) +
                  textAt(x + 43, y + 19, name, 'wf-bright') +
                  textAt(x + 43, y + 36, state, 'wf-meta')
                );
              })
              .join(''),
        ) +
        flow(405, 127, 35, steel) +
        fade(
          box(450, 60, 205, 141) +
            badgeIcon(465, 74, 'obs', steel) +
            textAt(498, 90, 'OBS connection', 'wf-bright') +
            dot(473, 111, accent, 3) +
            textAt(484, 115, 'Ready', 'wf-small') +
            textAt(468, 142, 'Input: Studio Mic', 'wf-meta') +
            textAt(468, 166, 'Filter: Larynx-FX', 'wf-meta') +
            textAt(468, 189, 'Choose where the button acts', 'wf-small'),
          145,
        )
      );
    }
    if (step === 1) {
      return (
        surface('Apply an effect while held', 'LAUNCHPAD TO OBS') +
        fade(
          box(24, 61, 172, 135) +
            box(42, 78, 135, 78, '#684237', '#c4846e', 7) +
            badgeIcon(52, 89, 'mic', accent) +
            textAt(80, 108, 'Hold FX', 'wf-bright') +
            dot(67, 134, accent, 4) +
            textAt(80, 138, 'Button held', 'wf-small wf-accent') +
            textAt(42, 181, 'Momentary action', 'wf-meta'),
        ) +
        flow(204, 124, 38, accent) +
        fade(
          box(254, 61, 401, 135) +
            textAt(272, 87, 'Studio Mic · Larynx-FX', 'wf-bright') +
            pill(541, 73, 98, 'Effect active', 'pearl') +
            box(272, 103, 365, 51, '#262524', '#5e5952', 5) +
            wave(
              282,
              128,
              346,
              speech.map((v, i) => (i % 3 === 0 ? v * 0.4 : v)),
              pearl,
              35,
              true,
            ) +
            textAt(272, 178, 'Live microphone signal', 'wf-meta'),
          150,
        )
      );
    }
    const targets = [
      ['Desktop', 'Pop-out', 'obs'],
      ['Phone or tablet', 'Wi-Fi pairing', 'phone'],
      ['Stream Deck', 'Saved key', 'deck'],
    ];
    return (
      surface('Restore the previous sound', 'MOMENTARY RELEASE') +
      fade(
        box(24, 60, 241, 139) +
          textAt(41, 86, 'Studio Mic restored', 'wf-bright') +
          pill(42, 100, 132, 'Earlier effect resumes') +
          wave(43, 146, 198, speech.slice(7, 38), accent, 25) +
          textAt(42, 180, 'Action released', 'wf-meta'),
      ) +
      flow(274, 127, 30) +
      targets
        .map(([name, detail, icon], i) =>
          fade(
            box(315, 60 + i * 49, 340, 42, '#2e2c29', '#5e5952', 5) +
              badgeIcon(327, 69 + i * 49, icon, i === 1 ? pearl : steel) +
              textAt(363, 86 + i * 49, name, 'wf-bright') +
              textAt(639, 86 + i * 49, detail, 'wf-meta', 'end'),
            130 + i * 90,
          ),
        )
        .join('')
    );
  }

  function persona(step) {
    if (step === 0) return (
      surface('Choose when the persona replies', 'LIVE RULES') +
      fade(box(24, 62, 284, 134) + textAt(44, 88, 'Donation received', 'wf-bright') +
        pill(44, 104, 39, '[q]', 'accent') + textAt(94, 119, 'How do you reset the desk?', 'wf-small') +
        line(44, 145, 282, 145) + textAt(44, 172, 'Example viewer question', 'wf-meta')) +
      flow(320, 128, 33) +
      fade(box(365, 62, 290, 134) + textAt(385, 88, 'Persona mode', 'wf-bright') +
        pill(385, 105, 85, 'Answerer', 'accent') + textAt(385, 151, 'Commentator', 'wf-small') +
        textAt(385, 175, 'Impersonator', 'wf-small'), 120)
    );
    if (step === 1) return (
      surface('Write in character', 'LOCAL MODEL') +
      fade(box(24, 62, 255, 134) + textAt(44, 88, 'Persona profile', 'wf-bright') +
        textAt(44, 119, 'Questionnaire answers', 'wf-small') +
        textAt(44, 145, 'Approved speaking guide', 'wf-small') +
        textAt(44, 171, 'Optional public lookup', 'wf-small')) +
      flow(290, 128, 54) +
      fade(box(356, 62, 299, 134) + textAt(376, 88, 'First-person reply', 'wf-bright') +
        textAt(376, 124, '“I mute the mic, then', 'wf-large wf-pearl') +
        textAt(376, 153, 'check the queue.”', 'wf-large wf-pearl') +
        textAt(376, 177, 'Example draft', 'wf-meta'), 125)
    );
    return (
      surface('Review the result', 'PERSONAS SANDBOX') +
      fade(box(24, 62, 340, 134) + textAt(44, 90, 'Private test', 'wf-bright') +
        textAt(44, 118, 'I mute the mic, then check the queue.') +
        wave(46, 153, 282, speech, accent, 32) + cursor(47, 136, 33, 272) +
        textAt(44, 180, 'Text and voice preview', 'wf-meta')) +
      flow(378, 128, 37) +
      fade(box(427, 62, 228, 134) + textAt(447, 90, 'Live output', 'wf-bright') +
        badgeIcon(447, 111, 'obs', pearl) + textAt(483, 128, 'Spoken alert', 'wf-small') +
        textAt(447, 172, 'Uses your review rules', 'wf-meta'), 135)
    );
  }

  function clips(step) {
    if (step === 0) return (
      surface('Save the last moments', 'OBS REPLAY BUFFER') +
      fade(box(24, 62, 340, 134) + textAt(44, 89, 'Replay Buffer running', 'wf-bright') +
        wave(44, 126, 289, source, steel, 27) + cursor(45, 105, 40, 284) +
        textAt(44, 171, 'The last moments are ready to save', 'wf-meta')) +
      flow(378, 128, 35) +
      fade(box(426, 62, 229, 134) + textAt(446, 89, 'Save replay to Studio', 'wf-bright') +
        pill(446, 107, 145, 'Launchpad button', 'pearl') +
        textAt(446, 168, 'Or say “record video”', 'wf-small'), 125)
    );
    if (step === 1) return (
      surface('Find the moment', 'STUDIO EDIT') +
      fade(textAt(24, 68, 'Sound and picture changes', 'wf-bright') +
        box(24, 79, 631, 54, '#2e2c29', '#4b4843', 5) +
        box(193, 80, 274, 52, '#533c35', '#bf816c', 3) +
        wave(38, 106, 600, source, pearl, 27) + cursor(196, 79, 54, 267) +
        ruler(24, 144, 631, ['0:00', '0:15', '0:30', '0:45']) +
        pill(192, 175, 174, 'Review the proposed cut', 'accent'))
    );
    return (
      surface('Export a clip and a Short', 'SAME REVIEWED EDIT') +
      fade(box(24, 62, 370, 134) + box(42, 78, 331, 75, '#242522', '#726952', 4) +
        line(57, 134, 357, 134, '#8c8375') +
        `<path d="M63 133l53-34 52 27 39-17 45 24 30-19 69 19" fill="none" stroke="${pearl}" stroke-width="2"/>` +
        textAt(43, 177, 'Landscape · 1280 × 720', 'wf-meta')) +
      flow(405, 130, 23) +
      fade(box(438, 62, 217, 134) + box(451, 75, 60, 104, '#2d3029', '#726952', 4) +
        `<path d="M456 148l18-23 14 13 17-20" fill="none" stroke="${pearl}" stroke-width="2"/>` +
        textAt(523, 108, 'Vertical Short', 'wf-bright') + textAt(523, 134, '720 × 1280', 'wf-meta') +
        textAt(523, 159, 'Aligned captions', 'wf-small'), 135)
    );
  }

  function chat(step) {
    if (step === 2) return (
      box(112, 31, 456, 160, '#173c35') +
      textAt(138, 62, 'OBS  /  Featured chat', 'wf-meta') +
      fade(box(138, 88, 404, 78, '#1f2420') + dot(164, 110) +
        textAt(180, 115, 'Ari', 'wf-accent') +
        textAt(157, 147, 'How did you get that sound?', 'wf-large wf-bright'))
    );
    return box(24, 22, 314, 178) + textAt(42, 52, 'Live desk', 'wf-bright') +
      ['Great set!', 'How did you get that sound?', 'One more!'].map((item,i) =>
        fade(box(39, 65 + i * 40, 283, 34, i === 1 ? '#533f33' : '#252422') +
          dot(57, 82 + i * 40, i === 1 ? accent : steel) + textAt(75, 87 + i * 40, item), 60*i)).join('') +
      flow(350, 122, 46) + box(407, 64, 246, 115) +
      textAt(427, 95, step ? 'Message held' : 'Connected channels', 'wf-bright') +
      (step ? pill(427, 111, 96, 'Approve') + pill(532, 111, 96, 'Dismiss', 'steel') + textAt(427, 156, 'Private until featured', 'wf-meta')
        : pill(427, 116, 67, 'Twitch') + pill(501, 116, 68, 'YouTube', 'pearl') + pill(576, 116, 55, 'Kick', 'steel'));
  }
  function guests(step) {
    const portrait = (x,y,w,h,label,tone) => fade(
      box(x,y,w,h,'#343330') +
      dot(x+w/2,y+h*.38,tone,21) +
      `<path d="M${x+w/2-42} ${y+h*.38+56}a42 27 0 0 1 84 0" fill="${tone}"/>` +
      textAt(x+w/2,y+h-12,label,'wf-meta','middle'));
    if (step === 0) return box(60, 45, 250, 132) +
      textAt(84, 86, 'Guest Room', 'wf-large wf-bright') + pill(84, 111, 130, 'Private invite') +
      flow(328, 108, 78) + portrait(424, 20, 190, 182, 'Guest', accent);
    if (step === 1) return portrait(44, 19, 248, 184, 'Backstage', accent) +
      box(320, 41, 314, 140) + textAt(342, 73, 'Talkback', 'wf-bright') +
      speech.slice(0,35).map((v,i) => line(343+i*7.5,108-v,343+i*7.5,108+v,accent)).join('') +
      textAt(342,157,'Private mic check','wf-meta');
    return portrait(64, 19, 268, 184, 'Host', pearl) + portrait(348, 19, 268, 184, 'Guest', accent) +
      pill(81, 34, 72, 'Live');
  }
  function highlights(step) {
    const ranges = [[63,64],[177,125],[367,76],[479,111]];
    if (step === 2) return (
      ['A close finish', 'The comeback', 'One more round'].map((name,i) =>
        fade(box(44, 26+i*60, 254, 48) + textAt(62, 56+i*60, name, 'wf-bright') +
          pill(201,39+i*60,78,'Approved'),i*65)).join('') +
      flow(319,110,62) + box(401,47,242,128) + textAt(420,83,'YouTube', 'wf-large wf-bright') +
      textAt(420,108,'Check channel and visibility','wf-meta') + pill(420,131,86,'Private'));
    return textAt(40, 39, step ? 'Review a suggestion' : 'Clip Farm', 'wf-large wf-bright') +
      box(38, 64, 604, 92) +
      ranges.map(([x,w],i) => fade(box(x,73,w,74,step && i !== 1 ? '#35332e' : '#624137'),i*50)).join('') +
      source.map((v,i) => line(51+i*8.8,110-v,51+i*8.8,110+v,pearl)).join('') +
      (step ? line(177,60,177,160,accent) + line(302,60,302,160,accent) +
        textAt(40, 189, 'Check title and framing', 'wf-meta') + pill(504,172,138,'Approve &amp; next')
        : pill(38,172,156,'Prepare my week') + textAt(642,188,'Suggested moments','wf-meta','end'));
  }

  function publishing(step) {
    if (step === 0) return (
      textAt(36, 43, 'Video library', 'wf-large wf-bright') + pill(545, 23, 99, 'Add MP4') +
      [['Friday recap', 'Video editor', 'Draft'], ['One last round', 'Clip Farm', 'New'], ['Opening credits', 'Voiceover', 'Ready']]
        .map(([title, origin, state], i) => {
          const y = 60 + 48 * i;
          return fade(box(36, y, 608, 40, i === 1 ? '#4c342c' : '#2e2c29', i === 1 ? accent : '#4b4843') +
            badgeIcon(49, y + 8, i === 2 ? 'mic' : 'film', i === 1 ? accent : steel) +
            textAt(89, y + 25, title, 'wf-bright') + textAt(340, y + 25, origin, 'wf-meta') +
            pill(552, y + 9, 78, state, i === 1 ? 'accent' : 'steel'), i * 65);
        }).join('')
    );
    if (step === 1) return (
      box(34, 20, 208, 182, '#1a1918') + box(94, 32, 88, 155, '#4c342c', accent) +
      wave(102, 106, 72, source.slice(0, 22), pearl, 32) + textAt(138, 167, '00:32', 'wf-meta', 'middle') +
      textAt(275, 49, 'Title', 'wf-meta') + box(275, 59, 368, 40) + textAt(289, 84, 'One last round', 'wf-bright') +
      textAt(275, 126, 'The last play of the night.') + line(275, 140, 643, 140) +
      pill(275, 158, 94, 'Approve') + flow(379, 169, 60) + badgeIcon(451, 157, 'check') +
      textAt(483, 174, 'Ready · still local', 'wf-bright')
    );
    return (
      textAt(36, 43, 'Review upload', 'wf-large wf-bright') + textAt(36, 77, 'One last round', 'wf-bright') +
      textAt(36, 100, 'Friday · 18:00 local time', 'wf-meta') +
      textAt(36, 126, 'Not made for kids', 'wf-meta') + pill(36, 158, 148, 'Schedule 1 video') +
      flow(207, 169, 92) + textAt(312, 173, 'After upload', 'wf-meta') +
      box(425, 29, 212, 164) + textAt(446, 58, 'Upcoming', 'wf-bright') +
      ['M','T','W','T','F','S','S'].map((day, i) => {
        const x = 449 + i * 27;
        return textAt(x, 87, day, 'wf-meta', 'middle') + box(x - 10, 99, 20, 28, i === 4 ? '#744634' : '#383632', i === 4 ? accent : '#514d46', 3) +
          (i === 4 ? fade(dot(x, 113, pearl, 3), 130) : '');
      }).join('') + textAt(446, 162, 'Fri · One last round', 'wf-meta')
    );
  }

  const stories = { chat, guests, highlights, publishing, donation, video, persona, clips, studio, launchpad };
  window.renderWorkflowArt = (container, storyId, stepIndex) => {
    const draw = stories[storyId];
    if (
      !container ||
      !Object.hasOwn(stories, storyId) ||
      !Number.isInteger(stepIndex) ||
      stepIndex < 0 ||
      stepIndex > 2
    )
      return;
    const pattern = `wf-scene-${++instance}`;
    // Replacing the SVG discards its CSS animations with it.
    container.innerHTML = `
      <svg class="workflow-graphic" viewBox="0 0 680 222" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <style>${styles}</style>
        <rect width="680" height="222" fill="#22211f"/>
        ${draw(stepIndex, pattern)}
      </svg>`;
  };
})();
