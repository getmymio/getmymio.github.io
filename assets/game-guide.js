(() => {
  const video = document.getElementById('game-video');
  if (!video) return;

  const clip = video.closest('.game-clip');
  const links = clip.querySelectorAll('[data-poster]');
  const play = clip.querySelector('.clip-play');
  play.hidden = false;
  play.addEventListener('click', () => video.play().catch(() => { play.hidden = true; }));
  video.addEventListener('play', () => { play.hidden = true; });
  video.addEventListener('error', () => { play.hidden = true; });

  // Both cameras follow the same round. Keep the viewer’s place when they switch.
  function show(link) {
    if (link.hasAttribute('aria-current')) return;
    const resume = !video.paused;
    const time = video.currentTime;
    for (const item of links) item.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'true');
    clip.classList.toggle('portrait', link === links[1]);
    video.poster = link.dataset.poster;
    video.src = link.href;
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

  const invite = document.getElementById('chat-invite');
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
