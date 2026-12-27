(() => {
  'use strict';
  const $ = (s, parent = document) => parent.querySelector(s);
  const all = (s, parent = document) => Array.from(parent.querySelectorAll(s));
  const icon = (name) => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>';
  const home = new URL($('.brand').href);
  if (document.documentElement.dataset.page === 'home') {
    const relocateBookmark = () => {
      const { hash } = location;
      const destinations = {
        '#how-it-works': 'workflows', '#lab': 'workflows',
        '#facecast': 'facecast', '#facecast-demo': 'facecast',
        '#guides': 'guides', '#start': 'downloads',
        '#download-mymio': 'downloads', '#download-lyv': 'downloads', '#download-yap': 'downloads', '#download-larynx': 'downloads',
      };
      const page = hash.startsWith('#guide/') ? 'guides' : destinations[hash];
      if (!page) return false;
      const url = new URL(page + '/', home);
      url.hash = hash;
      location.replace(url);
      return true;
    };
    if (relocateBookmark()) return;
    window.addEventListener('hashchange', relocateBookmark);
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let motionChoice;
  try {
    motionChoice = localStorage.getItem('mymio-site-motion');
  } catch {}
  function applyMotion() {
    const on = !reduced.matches && motionChoice !== 'off';
    document.documentElement.dataset.motion = on ? 'on' : 'off';
    const button = $('#motion-control');
    if (button) {
      button.disabled = reduced.matches;
      button.innerHTML = icon(on ? 'pause' : 'play') + '<span>' +
        (reduced.matches ? 'Motion off' : on ? 'Pause motion' : 'Resume motion') + '</span>';
      button.setAttribute(
        'aria-label',
        reduced.matches
          ? 'Motion off in your device settings'
          : (on ? 'Pause' : 'Resume') + ' motion across the site',
      );
      button.title = button.getAttribute('aria-label');
    }
    window.dispatchEvent(new Event('mymio-motion'));
  }
  if ($('#motion-control')) $('#motion-control').hidden = false;
  $('#motion-control')?.addEventListener('click', () => {
    motionChoice = document.documentElement.dataset.motion === 'on' ? 'off' : 'on';
    try {
      localStorage.setItem('mymio-site-motion', motionChoice);
    } catch {}
    applyMotion();
  });
  reduced.addEventListener('change', applyMotion);
  const menu = $('#menu-toggle');
  function setMenu(open) {
    $('#nav').classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', (open ? 'Close' : 'Open') + ' navigation');
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
  all('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });

  const storybook = {
    chat: {
      guide: 'lyv-chat',
      steps: [
        ['Connect a channel', 'In Lyv!, open Live desk in Live mode. Connect your channel and check that messages are arriving. Kick needs a signed webhook.', 'Live desk'],
        ['Check the message', 'Hold messages with Audience → Message filter. Approve a question after checking it. It still needs a separate action to go on screen.', 'Moderation'],
        ['Bring it on air', 'Choose Feature and check Live display. Put the Featured chat source from Widgets in OBS. Choose Clear feature when you finish answering.', 'Audience view'],
      ],
    },
    guests: {
      guide: 'lyv-guests',
      steps: [
        ['Invite a guest', 'Start Guest Room with HTTPS access. Send the private invite to your guest or open a phone camera link on a second device.', 'Invite'],
        ['Check backstage', 'Preview the guest and check their microphone using talkback. Keep this private view out of your screen capture.', 'Backstage'],
        ['Take the guest live', 'Add only the guest output link to an OBS browser source. Choose Take live when the guest is ready, then check the program view.', 'Program'],
      ],
    },
    highlights: {
      guide: 'clip-farm',
      steps: [
        ['Scan your recording', 'Use the current Studio source for Clip Farm. Choose Prepare my week and load a local video, Twitch VOD or YouTube recording you can use.', 'Recording'],
        ['Choose the highlights', 'Check the cut, framing, suggested title and optional captions for each clip. Approve the ones worth keeping.', 'Review'],
        ['Save or schedule', 'Keep local exports or connect YouTube. Check the channel and visibility before confirming. A private upload stays private unless you change the settings.', 'Export'],
      ],
    },
    publishing: {
      guide: 'studio-youtube',
      steps: [
        ['Choose a finished video', 'In the current Studio source, open YouTube. Find the final cut from Clip Farm or the editor, or use Add MP4 for a local file.', 'Library'],
        ['Review the draft', 'Play the cut and edit the title and description. Approve moves the draft to Ready. Your video stays on this computer.', 'Approval'],
        ['Set a release time', 'Choose Upload or schedule. Check the channel, audience, visibility and time before confirming. After transfer, scheduled videos appear in Upcoming.', 'Schedule'],
      ],
    },
    donation: {
      guide: 'live-alerts',
      steps: [
        [
          'Donation received',
          'A tip from a viewer arrives in Yap! Live. The message and amount determine which saved alert rules apply.',
          'Message input',
        ],
        [
          'Prepare the speech',
          'Filters check the text. A held message waits for approval. The selected voice then generates the spoken line.',
          'Speech queue',
        ],
        [
          'Play the alert',
          'The approved alert reaches the OBS Browser Source. Its message, voice and visual play together.',
          'Overlay output',
        ],
      ],
    },
    video: {
      guide: 'media-import',
      steps: [
        [
          'Choose a media range',
          'Select a local clip or a YouTube excerpt you can use. Listen to the range and choose the audio track.',
          'Media input',
        ],
        [
          'Find clean speech',
          'The importer locates speech, estimates speaker changes and flags overlapping voices or background sound.',
          'Speaker analysis',
        ],
        [
          'Review the reference',
          'Play the suggested takes, confirm the speaker, language and exact transcript, then save the voice.',
          'Voice library',
        ],
      ],
    },
    persona: {
      guide: 'chat',
      steps: [
        [
          'Choose when the persona replies',
          'Give the persona a speaking guide and an answer model. Use Answerer mode to reply to [q] donations, or choose Commentator or Impersonator for other kinds of response.',
          'Persona rules',
        ],
        [
          'Write in character',
          'The local reply model uses the persona’s approved questionnaire and speaking guide. Optional public lookup can add context for timely questions.',
          'Local reply',
        ],
        [
          'Review the result',
          'Try the reply in the Personas sandbox first. In Live, a configured donation reply can use a saved voice and play through the overlay after the applicable review.',
          'Reply and voice',
        ],
      ],
    },
    clips: {
      guide: 'studio-clips',
      steps: [
        [
          'Save the last moments',
          'Start the OBS Replay Buffer before streaming. Save a replay from Studio, or arm the microphone command and say “record video”. If you trigger a replay in Lyv!, open the saved OBS file in Studio.',
          'OBS replay',
        ],
        [
          'Find the moment',
          'Scan for changes in picture and sound, or use local speech analysis to find a line. Review the proposed timing and choose which cuts to keep.',
          'Studio edit',
        ],
        [
          'Export a clip and a Short',
          'Check the landscape and vertical framing. Export both MP4s from the same reviewed edit, with the same audio and subtitle timing.',
          'Two exports',
        ],
      ],
    },
    studio: {
      guide: 'studio',
      steps: [
        [
          'Write a voiceover',
          'Open Studio from Add-ons in Yap!, then choose Voiceover. Choose a saved voice, add your video and paste the lines you want it to say.',
          'Script input',
        ],
        [
          'Compile the timeline',
          'Studio renders the spoken cues. Check each against the picture. When you edit a line, unchanged cues can reuse their audio.',
          'Cue alignment',
        ],
        [
          'Export the project',
          'Take out the WAV voiceover, captions or an MP4 render. You can burn the compiled captions into the video.',
          'File output',
        ],
      ],
    },
    launchpad: {
      guide: 'larynx-launchpad',
      steps: [
        [
          'Arrange a board',
          'In an earlier Mymio build with Launchpad, connect OBS in Live. Add Larynx-FX to your microphone source and map that filter to a momentary Launchpad button.',
          'Button input',
        ],
        [
          'Hold for an effect',
          'Press the assigned button. Live sends the preset change to the named filter through OBS WebSocket.',
          'OBS control',
        ],
        [
          'Release to restore',
          'Release the momentary button to restore the previous sound if it still controls the filter. A newer change stays in place. A saved board can also run from a paired phone.',
          'Filter state',
        ],
      ],
    },
  };
  const stepDots = $('#step-dots');
  const stepButtons = stepDots ? storybook.donation.steps.map((_, n) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const number = document.createElement('span');
    number.className = 'route-number';
    const hint = document.createElement('span');
    hint.className = 'sr';
    number.textContent = String(n + 1);
    const label = document.createElement('span');
    label.className = 'route-name';
    btn.append(number, ' ', label, hint);
    btn.addEventListener('click', () => {
      stopLab();
      showStep(n);
    });
    stepDots.append(btn);
    return btn;
  }) : [];
  let story = 'donation',
    step = 0,
    labTimer = 0;
  function showStep(n) {
    step = n;
    const data = storybook[story],
      info = data.steps[step];
    $('#stage-counter').textContent = 'Step ' + (step + 1) + ' of 3';
    $('#stage-title').textContent = info[0];
    $('#stage-detail').textContent = info[1];
    $('#lab-stage-label').textContent = info[2];
    $('#stage-guide').href = new URL('guides/#guide/' + data.guide, home);
    stepButtons.forEach((b, i) => {
      b.querySelector('.route-name').textContent = data.steps[i][2];
      b.classList.toggle('route-complete', i < step);
      b.querySelector('.sr').textContent = '. ' + data.steps[i][0];
      if (i === step) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    window.renderWorkflowArt($('#lab-art'), story, step);
    labButton();
  }
  function labButton() {
    const play = $('#lab-play');
    if (!play) return;
    const manual = document.documentElement.dataset.motion === 'off';
    const text = labTimer
      ? 'Pause sequence'
      : manual
        ? step === 2
          ? 'First step'
          : 'Next step'
        : step === 2
          ? 'Replay sequence'
          : 'Play sequence';
    play.innerHTML =
      icon(labTimer ? 'pause' : manual ? 'arr' : step === 2 ? 'reset' : 'play') +
      '<span>' +
      text +
      '</span>';
  }
  function stopLab() {
    clearInterval(labTimer);
    labTimer = 0;
    labButton();
  }
  function playLab() {
    stopLab();
    if (step === 2) showStep(0);
    if (document.documentElement.dataset.motion === 'off') return;
    labTimer = setInterval(() => {
      showStep(step + 1);
      if (step === 2) stopLab();
    }, 3900);
    labButton();
  }
  $('#lab-play')?.addEventListener('click', () => {
    if (labTimer) stopLab();
    else if (document.documentElement.dataset.motion === 'off') showStep((step + 1) % 3);
    else playLab();
  });
  all('[data-story]').forEach((b) =>
    b.addEventListener('click', () => {
      stopLab();
      story = b.dataset.story;
      const url = new URL(location.href);
      if (url.searchParams.get('story') !== story && (url.searchParams.has('story') || story !== 'chat')) {
        url.searchParams.set('story', story);
        history.replaceState(null, '', url);
      }
      showStep(0);
      all('[data-story]').forEach((el) => el.setAttribute('aria-pressed', String(el === b)));
    }),
  );
  const labFrame = $('.lab-frame');
  if (labFrame) {
    new IntersectionObserver(
      ([entry]) => {
        $('.lab-stage').classList.toggle('out-of-view', !entry.isIntersecting);
        if (!entry.isIntersecting && labTimer) stopLab();
      },
      { rootMargin: '100px' },
    ).observe(labFrame);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLab();
      pauseGuide();
    }
  });

  const library = [...(window.mymioGuides ?? []), ...(window.larynxGuides ?? [])];
  const categories = (id) => {
    if (id.startsWith('lyv-')) return id === 'lyv-launchpad' ? ['Lyv', 'Launchpad'] : ['Lyv'];
    if (id.startsWith('larynx-')) return ['Larynx'];
    if (id.startsWith('studio') || id === 'clip-farm') return ['Studio'];
    if (id.startsWith('facecast')) return ['Facecast', 'Live'];
    if (id === 'launchpad') return ['Launchpad'];
    if (['voices', 'engines', 'media-import'].includes(id)) return ['Live', 'Studio'];
    return ['Live'];
  };
  const productName = (id) =>
    categories(id)
      .map((c) => (c === 'Lyv' ? 'Lyv!' : c === 'Live' ? 'Yap!' : c))
      .join(' / ');
  let filter = 'All';
  function renderGuides() {
    const terms = $('#guide-search').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const results = library.filter((g) => {
      if (filter !== 'All' && !categories(g.id).includes(filter)) return false;
      const searchable = [g.title, g.summary, productName(g.id), ...g.features,
        ...g.steps.map((s) => s.title + ' ' + s.detail)].join(' ').toLowerCase();
      return terms.every((term) => searchable.includes(term));
    });
    const root = $('#guide-grid');
    root.replaceChildren();
    results.forEach((g) => {
      const link = document.createElement('a');
      link.href = '#guide/' + g.id;
      link.className = 'guide-entry';
      const title = document.createElement('strong');
      title.textContent = g.title;
      const product = document.createElement('span');
      product.className = 'guide-badge';
      product.textContent = productName(g.id);
      const summary = document.createElement('span');
      summary.className = 'guide-abstract';
      summary.textContent = g.summary;
      const label = document.createElement('span');
      label.append(title, summary);
      link.append(label, product);
      root.append(link);
    });
    if (!results.length) {
      const empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = 'No guides match this search. ';
      const reset = document.createElement('button');
      reset.textContent = 'Show all guides';
      reset.addEventListener('click', () => {
        chooseFilter('All', true);
        $('#guide-search').focus();
      });
      empty.append(reset);
      root.append(empty);
    }
    $('#found').textContent = results.length + (results.length === 1 ? ' task' : ' tasks');
  }
  function chooseFilter(value, clear) {
    filter = value;
    if (clear) $('#guide-search').value = '';
    all('[data-filter]').forEach((el) =>
      el.setAttribute('aria-pressed', String(el.dataset.filter === filter)),
    );
    renderGuides();
    const url = new URL(location.href);
    if (value === 'All') url.searchParams.delete('product');
    else url.searchParams.set('product', value);
    history.replaceState(null, '', url);
  }
  all('[data-filter]').forEach((b) =>
    b.addEventListener('click', () => chooseFilter(b.dataset.filter, false)),
  );
  $('#guide-search')?.addEventListener('input', renderGuides);

  const dialog = $('#guide-dialog');
  let guide = null,
    guideStep = 0,
    guideTimer = 0,
    opener = null,
    previousHash = '',
    inPageGuide = false;
  function guideControl() {
    if (!guide) return;
    const moving = document.documentElement.dataset.motion === 'on';
    $('#guide-run').innerHTML =
      icon(guideTimer ? 'pause' : moving ? 'play' : 'arr') +
      (guideTimer
        ? 'Pause walkthrough'
        : !moving
          ? guideStep === 2
            ? 'First step'
            : 'Next step'
          : guideStep === 2
            ? 'Replay walkthrough'
            : 'Play walkthrough');
  }
  function pauseGuide() {
    clearInterval(guideTimer);
    guideTimer = 0;
    guideControl();
  }
  function drawGuide(i) {
    guideStep = i;
    window.renderGuideArt($('#guide-art'), guide.id, i);
    const active = guide.steps[i];
    $('#guide-active').textContent = 'Step ' + (i + 1) + ' of 3';
    $('#guide-step-title').textContent = active.title;
    $('#guide-step-copy').textContent = active.detail;
    all('.guide-step-select').forEach((b, n) => {
      b.setAttribute('aria-pressed', String(i === n));
    });
    guideControl();
  }
  function openGuide(g) {
    if (!dialog.open) {
      stopLab();
      dialog.showModal();
      document.body.classList.add('modal-open');
      window.dispatchEvent(new Event('mymio-guide-visibility'));
    }
    pauseGuide();
    guide = g;
    guideStep = 0;
    $('#dialog-product').textContent = productName(g.id) + ' / Field guide';
    $('#dialog-body').innerHTML =
      '<h2 id="dialog-title">' +
      g.title +
      '</h2><p>' +
      g.summary +
      '</p><div class="guide-screen"><div id="guide-art" aria-hidden="true"></div><div class="guide-trans"><span id="guide-active"></span><button id="guide-run" class="transport"></button></div></div><div class="guide-selectors" aria-label="Walkthrough steps"></div><div class="guide-description" aria-live="polite"><h3 id="guide-step-title"></h3><p id="guide-step-copy"></p></div><h3 class="guide-features-title">Tools in this workflow</h3><ul class="capabilities">' +
      g.features.map((f) => '<li>' + f + '</li>').join('') +
      '</ul>';
    const paths = {
      'clip-farm': ['addons/studio/#source-build', 'Get the Clip Farm source build'],
      'studio-youtube': ['addons/studio/#youtube', 'Set up the YouTube library'],
      'studio-clips': ['addons/studio/#first-use', 'Edit your first recording'],
      studio: ['addons/studio/', 'Set up Studio'],
      akustia: ['addons/akustia/', 'Set up Akustia'],
      'lyv-games': ['lyv/games/', 'Watch the game guides'],
      'lyv-quiz': ['addons/trivioza/', 'Open the Trivioza guide'],
      'lyv-launchpad': ['addons/launchpad/', 'Set up Launchpad'],
      launchpad: ['addons/launchpad/', 'See the current Launchpad in Lyv!'],
    };
    const [target, text] = paths[g.id] ||
      (g.id.startsWith('lyv-') ? ['downloads/#download-lyv', 'Get Lyv!'] :
        g.id.startsWith('facecast') ? ['addons/facecast-v1/', 'Set up Facecast V1'] :
        g.id.startsWith('larynx-') ? ['downloads/#download-larynx', 'Get Larynx for OBS'] :
        ['downloads/#download-yap', 'Get Yap!']);
    const link = document.createElement('a');
    link.className = 'addon-text-link guide-next';
    link.href = new URL(target, home);
    link.textContent = text;
    $('#dialog-body').append(link);
    g.steps.forEach((s, i) => {
      const b = document.createElement('button');
      b.className = 'guide-step-select';
      b.innerHTML = '<span>' + (i + 1) + '</span>' + s.title;
      b.addEventListener('click', () => {
        pauseGuide();
        drawGuide(i);
      });
      $('.guide-selectors').append(b);
    });
    $('#guide-run').addEventListener('click', () => {
      if (guideTimer) {
        pauseGuide();
        return;
      }
      if (document.documentElement.dataset.motion === 'off') {
        drawGuide((guideStep + 1) % 3);
        return;
      }
      if (guideStep === 2) drawGuide(0);
      guideTimer = setInterval(() => {
        drawGuide(guideStep + 1);
        if (guideStep === 2) pauseGuide();
      }, 4400);
      guideControl();
    });
    drawGuide(0);
    dialog.scrollTop = 0;
    $('#dialog-close').focus({ preventScroll: true });
  }
  function shutGuide() {
    if (!dialog.open) return;
    pauseGuide();
    guide = null;
    dialog.close();
    $('#dialog-body').replaceChildren();
    document.body.classList.remove('modal-open');
    window.dispatchEvent(new Event('mymio-guide-visibility'));
    if (opener?.isConnected) opener.focus({ preventScroll: true });
    else {
      $('#guides').scrollIntoView();
      $('#guide-search').focus({ preventScroll: true });
    }
    opener = null;
    inPageGuide = false;
  }
  function route() {
    const hash = location.hash;
    const g = hash.startsWith('#guide/') && library.find((item) => hash === '#guide/' + item.id);
    if (g) openGuide(g);
    else shutGuide();
  }
  function requestClose() {
    if (inPageGuide && history.length > 1) {
      history.back();
      return;
    }
    history.replaceState(null, '', previousHash || '#guides');
    route();
  }
  if (dialog) {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('a[href^="#guide/"]');
      if (target && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        opener = target;
        previousHash = location.hash;
        inPageGuide = true;
      }
    });
    $('#dialog-close').addEventListener('click', requestClose);
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      requestClose();
    });
    dialog.addEventListener('click', (e) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        requestClose();
    });
    window.addEventListener('hashchange', route);
  }
  window.addEventListener('mymio-motion', () => {
    stopLab();
    pauseGuide();
  });

  // On the organisation's Pages domain, link to the owning GitHub account.
  const owner = location.hostname.match(/^([a-z0-9](?:[a-z0-9-]*[a-z0-9])?)\.github\.io$/i);
  if (owner) {
    const a = $('#github-org');
    a.href = 'https://github.com/' + owner[1];
    a.hidden = false;
  }
  const copyLarynxFolder = $('#copy-larynx-folder');
  if (copyLarynxFolder && navigator.clipboard?.writeText) {
    copyLarynxFolder.hidden = false;
    copyLarynxFolder.addEventListener('click', async () => {
      const status = $('#larynx-copy-status');
      try {
        await navigator.clipboard.writeText($('#larynx-folder').textContent);
        status.textContent = 'Copied. Paste it into File Explorer’s address bar.';
      } catch {
        status.textContent = 'Select the path above to copy it.';
      }
      status.hidden = false;
    });
  }
  const sources = $('#source-links');
  if (sources) {
    for (const [key, url] of Object.entries(window.mymioProjects)) {
      if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/i.test(url)) continue;
      const link = document.createElement('a');
      link.href = url;
      link.textContent = ({ mymio: 'Yap!', lyv: 'Lyv!', larynx: 'Larynx' }[key] || key) + ' on GitHub';
      sources.append(link);
    }
    $('#source-strip').hidden = sources.childElementCount === 0;
  }
  applyMotion();
  if (labFrame) {
    const requested = new URLSearchParams(location.search).get('story');
    const active = all('[data-story]').find(button => button.dataset.story === requested);
    (active || $('[data-story][aria-pressed="true"]')).click();
  }
  if (dialog) {
    const product = new URLSearchParams(location.search).get('product');
    const selected = all('[data-filter]').find((option) => option.dataset.filter === product);
    chooseFilter(selected?.dataset.filter ?? 'All', false);
    route();
  }
})();
