(() => {
  const players = document.querySelectorAll('.clip-frame video');
  for (const player of players) {
    const button = player.nextElementSibling;
    button.hidden = false;
    button.addEventListener('click', () => player.play().catch(() => { button.hidden = true; }));
    player.addEventListener('play', () => {
      button.hidden = true;
      for (const other of players) if (other !== player && !other.paused) other.pause();
    });
    player.addEventListener('ended', () => { button.hidden = false; });
    player.addEventListener('error', () => { button.hidden = true; });
  }

  // Request the small chapter track without starting the movie or changing captions.
  const overview = document.getElementById('game-overview');
  const chapters = overview?.querySelector('track[kind="chapters"]');
  if (chapters?.track) {
    const form = document.getElementById('game-chapters');
    const choice = document.getElementById('chapter-choice');
    function populate() {
      choice.length = 0;
      for (const cue of Array.from(chapters.track.cues ?? [])) {
        const title = cue.text.trim();
        if (!title) continue;
        const start = Math.floor(cue.startTime);
        const stamp = Math.floor(start / 60) + ':' + String(start % 60).padStart(2, '0');
        choice.add(new Option(stamp + ' · ' + title, String(cue.startTime)));
      }
      form.hidden = !choice.length;
    }
    chapters.addEventListener('load', populate);
    chapters.addEventListener('error', () => { form.hidden = true; });
    chapters.track.mode = 'hidden';
    if (chapters.readyState === chapters.LOADED) populate();
    form.addEventListener('submit', event => {
      event.preventDefault();
      overview.currentTime = Number(choice.value);
      overview.play().catch(() => overview.focus());
    });
  }

  const lesson = document.getElementById('game-tutorial');
  if (lesson) {
    for (const cue of document.querySelectorAll('.game-cues [data-seek]')) {
      cue.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        lesson.currentTime = Number(cue.dataset.seek);
        lesson.focus({ preventScroll: true });
        lesson.scrollIntoView({ block: 'nearest' });
        lesson.play().catch(() => lesson.focus());
      });
    }
  }

  const race = document.getElementById('climber-race');
  if (race) {
    document.getElementById('watch-race').addEventListener('click', () => { race.open = true; });
    race.addEventListener('toggle', () => {
      if (!race.open) race.querySelector('video').pause();
    });
  }

  function wireLayout(clip) {
    const video = clip.querySelector('video');
    const links = clip.querySelectorAll('[data-poster]');
    const play = clip.querySelector('.clip-play');

    // Both cameras follow the same round. Keep the viewer’s place when they switch.
    function show(link) {
      if (link.hasAttribute('aria-current')) return;
      const resume = !video.paused;
      const time = video.currentTime;
      for (const item of links) item.removeAttribute('aria-current');
      link.setAttribute('aria-current', 'true');
      clip.classList.toggle('portrait', link === links[1]);
      video.poster = link.dataset.poster;
      const captions = video.querySelector('track[kind="captions"]')?.track;
      const mode = captions?.mode;
      video.src = link.href;
      if (captions) captions.mode = mode;
      play.hidden = resume || time > 0;
      if (time > 0) {
        video.preload = 'metadata';
        video.currentTime = time;
      }
      if (resume) video.play().catch(() => { play.hidden = false; });
    }
    for (const link of links) {
      link.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        show(link);
      });
    }
    if (matchMedia('(max-width: 600px) and (orientation: portrait)').matches) show(links[1]);
  }
  for (const clip of document.querySelectorAll('.game-clip')) wireLayout(clip);

  const invite = document.getElementById('chat-invite');
  if (!invite) return;
  const copy = document.getElementById('copy-invite');
  const status = copy.nextElementSibling;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(invite.textContent);
      status.textContent = 'Copied. Paste it into Twitch chat.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(invite);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Copy the selected text and paste it into Twitch chat.';
    }
  });
})();
