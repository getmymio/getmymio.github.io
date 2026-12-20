(() => {
  'use strict';

  const mono = "'Plex Mono', ui-monospace, monospace";
  const sans = "'DM Sans', system-ui, sans-serif";
  const paper = '#f1eee7';
  const graphite = '#262524';
  const accent = '#a84127';

  function text(x, y, copy, options = {}) {
    const { size = 10, weight = 550, color = '#676259', type = sans, anchor = 'start' } = options;
    return `<text x="${x}" y="${y}" fill="${color}" font-family="${type}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${copy}</text>`;
  }

  function waveform(x, center, width, amplitude, count, color, phase = 0) {
    const columns = [];
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const burst = Math.sin(t * Math.PI * 4.4 + 0.26 + phase) ** 2;
      const articulation = 0.18 + 0.82 * Math.abs(Math.sin(i * 2.21 + Math.sin(i * 0.31) + phase));
      const level = Math.max(0.8, amplitude * burst * articulation * Math.sin(t * Math.PI) ** 0.45);
      const pos = (x + (i * width) / count).toFixed(2);
      columns.push(`M${pos} ${(center - level).toFixed(2)}v${(level * 2).toFixed(2)}`);
    }
    return `<path d="${columns.join(' ')}" fill="none" stroke="${color}" stroke-width="${Math.min(2.1, (width / count) * 0.58)}" stroke-linecap="round"/>`;
  }

  function live(state) {
    const held = state === 'held';
    const delivered = state === 'delivered';
    const stage = held ? 'HELD' : delivered ? 'SENT' : 'QUEUED';
    const route = held ? 'Waiting for approval' : delivered ? 'Approved' : 'Ready for review';
    const stroke = '#e58b6b';
    return `<svg class="product-plate" viewBox="0 0 490 216" aria-hidden="true" focusable="false">
      <rect x="-500" y="-350" width="1490" height="916" fill="${graphite}"/>
      <rect x="18.5" y="21.5" width="453" height="173" rx="3" fill="#302e2b" stroke="#716a61"/>
      <path d="M19 59.5h452M291.5 60v134" stroke="#5e5952"/>
      <path d="M34 40h5l2-5 3 11 3-15 3 10 2-3h5" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
      ${text(69, 45, 'Alert rehearsal', { size: 14, color: '#fcfaf6', weight: 620 })}
      ${text(454, 44, stage, { size: 9, type: mono, color: stroke, anchor: 'end' })}
      ${text(35, 86, 'Ari donated', { size: 12, color: '#d0c9bd' })}
      ${text(35, 111, '“Love the new setup!”', { size: 19, color: '#fcfaf6', weight: 560 })}
      <rect x="34.5" y="124.5" width="239" height="38" rx="1" fill="#262524" stroke="#514d46"/>
      <path d="M42 144h224" stroke="#625c52" stroke-dasharray="1 3"/>
      ${waveform(42, 144, 223, 15, 73, delivered ? stroke : '#b1aa9f')}
      ${delivered ? '<g class="plate-playhead"><path d="M86 127v33" stroke="#fcfaf6"/><path d="M83 126h6l-3 4z" fill="#fcfaf6"/></g>' : ''}
      ${text(35, 179, 'Everyday voice', { size: 10, color: '#d0c9bd' })}
      ${text(308, 85, 'Playback queue', { size: 12, color: '#fcfaf6', weight: 610 })}
      <g stroke="${stroke}" fill="none" stroke-width="1.6">${held ? '<path d="M310 98v9m4-9v9"/>' : delivered ? '<path d="m308 102 3 3 6-7"/>' : '<path d="M308 99h10m-10 4h7m-7 4h5"/>'}</g>
      ${text(326, 106, route, { size: 10, color: '#ded9cf' })}
      <path d="M308 122.5h146" stroke="#5e5952"/>
      ${text(308, 146, 'OBS overlay', { size: 12, color: '#fcfaf6', weight: 610 })}
      ${delivered ? '<path class="plate-handoff" pathLength="1" d="M308 165h9m-3-3 3 3-3 3" fill="none" stroke="#e58b6b" stroke-width="1.5"/>' : '<path d="M308 165h9" stroke="#9c958b" stroke-width="1.5"/>'}
      ${text(326, 169, delivered ? 'Alert delivered' : 'Standby', { size: 10, color: delivered ? stroke : '#d0c9bd' })}
    </svg>`;
  }

  function studio(state) {
    const draft = state === 'draft';
    const rebuilt = state === 'rebuilt';
    const caption = state === 'original' ? 'Meet the crew.' : 'Meet the team.';
    return `<svg class="product-plate" viewBox="0 0 250 165" aria-hidden="true" focusable="false">
      <rect x="-200" y="-200" width="650" height="565" fill="${paper}"/>
      <rect x="18" y="27" width="212" height="111" rx="3" fill="#fcfaf6" stroke="#b1aa9f"/>
      <path d="M18 51.5h212" stroke="#d7d1c7"/>
      <g transform="translate(30 35)" fill="none" stroke="#5e5952" stroke-width="1.1"><rect width="13" height="10" rx="1.5"/><path d="m4.5 3 4 2-4 2z"/></g>
      ${text(50, 44, 'Voiceover timeline', { size: 10.5, color: '#34322f' })}
      ${text(217, 43, '00:06', { type: mono, size: 7, color: '#706b63', anchor: 'end' })}
      <g stroke="#b1aa9f" stroke-width=".7">${Array.from({ length: 23 }, (_, i) => `<path d="M${57 + i * 7} 56v${i % 4 === 0 ? 5 : 2.5}"/>`).join('')}</g>
      <g fill="#f1eee7" stroke="#ded9cf" stroke-width=".7"><rect x="29" y="67" width="189" height="16" rx="2"/><rect x="29" y="87" width="189" height="18" rx="2"/><rect x="29" y="109" width="189" height="15" rx="2"/></g>
      <g fill="none" stroke="#79746a" stroke-width="1.1"><rect x="36" y="71.5" width="10" height="7" rx=".8"/><path d="m37 77 3-3 2.5 2 2-1.5M36 96h2l2-4 2 8 2-6 2 2M36 114h10m-10 4h6"/></g>
      <g fill="#ded9cf" stroke="#bcb6ab" stroke-width=".7"><rect x="55" y="67" width="78" height="16" rx="2"/><rect x="137" y="67" width="76" height="16" rx="2"/></g>
      <g fill="none" stroke="#8b857b" stroke-width=".8">${[60, 83, 106, 142, 165, 188].map((x) => `<path d="M${x} 79l5-4 3 2 5-6 5 8z"/>`).join('')}</g>
      <rect x="55" y="87" width="73" height="18" rx="2" fill="#ebe6dd" stroke="#c5bfb5" stroke-width=".8"/>
      <rect x="133" y="87" width="80" height="18" rx="2" fill="${draft ? '#fcfaf6' : '#f5e7df'}" stroke="${accent}" stroke-width=".85" ${draft ? 'stroke-dasharray="3 2"' : ''}/>
      ${waveform(60, 96, 62, 7, 32, '#79746a')}
      ${draft ? text(173, 99, 'Awaiting rebuild', { size: 7.5, anchor: 'middle' }) : waveform(138, 96, 69, 7, 33, accent, rebuilt ? 1.45 : 0)}
      <rect x="55" y="109" width="73" height="15" rx="2" fill="#ebe6dd" stroke="#c5bfb5" stroke-width=".7"/><rect x="133" y="109" width="80" height="15" rx="2" fill="#ebe6dd" stroke="#c5bfb5" stroke-width=".7"/>
      ${text(60, 119, 'Welcome back.', { size: 7.5 })}${text(138, 119, caption, { size: 7.5, color: '#973e28' })}
      <g class="${rebuilt ? 'plate-cue-rebuilt' : ''}" fill="${accent}" stroke="${accent}"><path d="M134.5 59v69" stroke-width="1"/><path d="M131.5 56h6v3l-3 3-3-3z" stroke-width=".5"/></g>
    </svg>`;
  }

  function dial(cx, name, angle) {
    return `<g transform="translate(${cx} 85)">
      <path d="M-21 17a27 27 0 1 1 42 0" stroke="#c5bfb5" stroke-width="1.4" fill="none"/>
      ${Array.from({ length: 21 }, (_, i) => `<path d="M0 -23.5v${i % 5 === 0 ? -3.7 : -2}" stroke="#79746a" stroke-width=".9" transform="rotate(${i * 13 - 130})"/>`).join('')}
      <circle r="18.2" fill="#f1eee7" stroke="#938e84"/><circle r="15.1" stroke="#d0c9bd" stroke-width=".7" fill="none"/>
      <path d="M0 -7v-8" transform="rotate(${angle})" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
      ${text(0, 42, name, { type: mono, size: 7, color: '#676259', anchor: 'middle' })}</g>`;
  }

  function fx(state = 'idle') {
    const wet = state === 'fx';
    return `<svg class="product-plate" viewBox="0 0 250 165" aria-hidden="true" focusable="false">
      <rect x="-200" y="-200" width="650" height="565" fill="${paper}"/>
      <rect x="17" y="28" width="214" height="110" rx="3" fill="#fcfaf6" stroke="#b1aa9f"/>
      <g fill="none" stroke="#938e84" stroke-width=".7">${[
        [24, 35],
        [223, 35],
        [24, 131],
        [223, 131],
      ]
        .map(
          ([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/><path d="M${x - 0.9} ${y + 0.8}l1.8-1.6"/>`,
        )
        .join('')}</g>
      ${text(35, 47, 'Larynx-FX', { size: 10.5, color: '#34322f', weight: 620 })}
      ${text(217, 47, wet ? 'CLASSIC ROBOT' : state === 'dry' ? 'BYPASS' : 'FILTER', { size: 7, type: mono, color: '#79746a', anchor: 'end' })}
      <path d="M31 53.5h185" fill="none" stroke="#d0c9bd"/>
      ${dial(80, 'DRY / WET', wet ? 125 : -125)}${dial(148, 'OUTPUT', -30)}
      <rect x="195" y="64" width="12" height="44" rx="1.5" fill="#43413c" stroke="#827c73" stroke-width=".7"/>
      ${Array.from({ length: 10 }, (_, i) => `<rect data-level="${10 - i}" x="197.5" y="${67 + i * 4}" width="7" height="2.4" fill="#676259"/>`).join('')}
      ${text(201, 127, 'LEVEL', { size: 7, type: mono, color: '#676259', anchor: 'middle' })}
    </svg>`;
  }

  const examples = {
    live: {
      draw: live,
      initial: 'queued',
      label: 'Try the moderation queue',
      states: {
        queued: { status: 'Ari’s test alert is queued.', action: 'Hold alert', next: 'held' },
        held: {
          status: 'Held for review. The audience sees nothing.',
          action: 'Approve & play',
          next: 'delivered',
        },
        delivered: {
          status: 'Approved. The message and voice reached the overlay.',
          action: 'Reset demo',
          next: 'queued',
        },
      },
    },
    studio: {
      draw: studio,
      initial: 'original',
      label: 'Try a cue edit',
      states: {
        original: { status: 'Cue 2 reads “Meet the crew.”', action: 'Change cue 2', next: 'draft' },
        draft: {
          status: 'Cue 2 now reads “Meet the team.” Its audio needs a rebuild.',
          action: 'Rebuild cue 2',
          next: 'rebuilt',
        },
        rebuilt: {
          status: 'Cue 2 rebuilt. Cue 1 kept its original audio.',
          action: 'Reset demo',
          next: 'original',
        },
      },
    },
  };

  const icons = {
    play: '<path d="m8 5 11 7-11 7Z"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1"/>',
    hold: '<path d="M8 5v14M16 5v14"/>',
    edit: '<path d="m5 14 10-10 5 5L10 19l-6 1zM12 7l5 5"/>',
    rebuild: '<path d="M4 12a8 8 0 1 1 3 6M4 5v7h7"/>',
    approve: '<path d="m4 12 5 5L20 6"/>',
  };

  function controlIcon(name) {
    return (
      '<svg aria-hidden="true" viewBox="0 0 24 24" class="experiment-icon">' + icons[name] + '</svg>'
    );
  }

  const states = new Map();
  let currentAudio;
  let fxPanel;

  // RMS of each bundled take in 160 ms windows, mapped from -45 to 0 dBFS.
  // Reading the media clock keeps the meter in sync without a second audio decoder.
  const auditionLevels = {
    dry: [0, 6, 6, 6, 6, 6, 6, 5, 5, 6, 4, 5, 4, 0, 0, 0, 0, 0, 0, 0],
    fx: [0, 5, 7, 5, 6, 6, 5, 6, 5, 6, 5, 4, 2, 0, 0, 0, 0, 0, 0, 0],
  };
  function updateMeter(player, clip) {
    if (player !== currentAudio) return;
    const moving = document.documentElement.dataset.motion === 'on';
    const level = moving ? auditionLevels[clip][Math.floor(player.currentTime / 0.16)] || 0 : 0;
    for (const segment of fxPanel.art.querySelectorAll('[data-level]')) {
      const threshold = Number(segment.dataset.level);
      const lit = threshold >= 6 ? '#e58b6b' : '#ebe6dd';
      segment.setAttribute('fill', level >= threshold ? lit : '#676259');
    }
  }

  function setExample(panel, name, state) {
    const { draw, states: options } = examples[name];
    const choice = options[state];
    panel.art.innerHTML = draw(state);
    panel.note.textContent = choice.status;
    panel.card.dataset.previewState = state;
    const symbol =
      name === 'live'
        ? { queued: 'hold', held: 'approve', delivered: 'rebuild' }[state]
        : state === 'original'
          ? 'edit'
          : 'rebuild';
    panel.action.innerHTML = controlIcon(symbol) + '<span></span>';
    panel.action.lastElementChild.textContent = choice.action;
    panel.state = state;
  }

  function setAudition(state, message) {
    if (!fxPanel) return;
    fxPanel.art.innerHTML = fx(state);
    fxPanel.note.textContent = message;
    for (const button of fxPanel.actions.children) {
      const selected = button.dataset.clip === state;
      const title = button.dataset.clip === 'dry' ? 'Original' : 'Classic Robot';
      button.setAttribute('aria-pressed', String(selected));
      button.setAttribute('aria-label', (selected ? 'Stop ' : 'Play ') + title);
      button.innerHTML = controlIcon(selected ? 'stop' : 'play') + '<span>' + title + '</span>';
    }
  }

  function stopAudio(message = 'Playback stopped.') {
    if (!currentAudio) return;
    const previous = currentAudio;
    currentAudio = null;
    previous.pause();
    setAudition('idle', message);
  }

  function audition(clip) {
    const alreadyPlaying = currentAudio?.dataset.clip === clip;
    stopAudio();
    if (alreadyPlaying) return;
    const player = new Audio(new URL('assets/audio/' + clip + '.mp3', document.querySelector('.brand').href).href);
    const name = clip === 'dry' ? 'Original' : 'Classic Robot';
    player.dataset.clip = clip;
    currentAudio = player;
    setAudition(clip, 'Loading ' + name + '…');
    player.addEventListener('playing', () => {
      if (player === currentAudio) setAudition(clip, 'Playing ' + name + ' · 3 seconds');
    });
    player.addEventListener('timeupdate', () => updateMeter(player, clip));
    player.addEventListener('ended', () => {
      if (player === currentAudio) stopAudio(name + ' finished. Try the other take.');
    });
    const fail = () => {
      if (player === currentAudio) stopAudio('Audio could not start. Select a take to try again.');
    };
    player.addEventListener('error', fail, { once: true });
    player.play().catch(fail);
  }

  function button() {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'experiment-button';
    return control;
  }

  const observer =
    'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          for (const entry of entries) {
            entry.target.toggleAttribute('data-plate-visible', entry.isIntersecting);
            if (!entry.isIntersecting && entry.target === fxPanel?.card) stopAudio();
          }
        })
      : null;

  const suite = document.querySelector('.product-grid');
  if (!suite) return;
  for (const art of suite.querySelectorAll('[data-art]')) {
    const name = art.dataset.art;
    const example = examples[name];
    if (!example && name !== 'fx') continue;
    const card = art.closest('.product');
    art.removeAttribute('aria-hidden');
    const controls = document.createElement('div');
    controls.className = 'experiment-controls';
    const groupName = example?.label || 'Hear the voice effect';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', groupName);
    const heading = document.createElement('strong');
    heading.className = 'experiment-heading';
    heading.textContent = groupName;
    const note = document.createElement('span');
    note.className = 'experiment-note';
    note.setAttribute('role', 'status');
    note.setAttribute('aria-atomic', 'true');
    const description = document.createElement('div');
    description.className = 'experiment-description';
    description.append(heading, note);
    const actions = document.createElement('div');
    actions.className = 'experiment-actions';
    const panel = { card, art, note, actions };
    controls.append(description, actions);
    card.append(controls);
    if (example) {
      panel.action = button();
      panel.action.dataset.experiment = name;
      actions.append(panel.action);
      states.set(name, panel);
      setExample(panel, name, example.initial);
    } else {
      fxPanel = panel;
      for (const clip of ['dry', 'fx']) {
        const control = button();
        control.dataset.clip = clip;
        actions.append(control);
      }
      setAudition('idle', 'One test line, level-matched before and after processing.');
    }
    if (observer) observer.observe(card);
  }

  suite.addEventListener('click', (event) => {
    const target = event.target.closest('.experiment-button');
    if (!target) return;
    if (target.dataset.clip) {
      audition(target.dataset.clip);
      return;
    }
    const name = target.dataset.experiment;
    const panel = states.get(name);
    if (panel) setExample(panel, name, examples[name].states[panel.state].next);
  });

  window.addEventListener('pagehide', () => stopAudio());
  window.addEventListener('mymio-guide-visibility', () => {
    if (document.body.classList.contains('modal-open')) stopAudio();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopAudio();
  });
})();
