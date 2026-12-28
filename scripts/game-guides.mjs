import { arcadeStick, gameScene, gameToken } from './game-prints.mjs';
import { games } from './games.mjs';
import { playbooks } from './playbooks.mjs';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#arr"/></svg>';
const play = '<svg class="icon" aria-hidden="true"><use href="#play"/></svg>';
const commands = text => text.replace(/\[(![^\]]+)\]/g, '<code>$1</code>');
const keys = text => text.replace(/\[([^\]]+)\]/g, '<kbd>$1</kbd>');
const dualTutorials = ['cork', 'aisle', 'wagons', 'boss', 'millwater', 'empty-saddle', 'ferry-hungry'];
const mediaRevisions = { boss: '0.3.9-moves', cork: '0.3.9', millwater: '0.3.10', 'ferry-hungry': '0.3.11' };
const mediaVersion = id => mediaRevisions[id] ? '?v=' + mediaRevisions[id] : '';
const lessonPoster = id => id === 'boss' ? 'boss-guide' : id;
const featured = [
  'rift', 'boss', 'farm', 'aisle', 'climber', 'village', 'empty-saddle', 'tower', 'cork',
  'dungeon', 'estate', 'lastshop', 'seal', 'wagons', 'millwater', 'ferry-hungry',
].map(id => games.find(game => game[0] === id));
export const shelfGames = featured;

export function gameCard([id, title, genre, description], directory = false) {
  const guide = playbooks[id];
  const heading = directory ? 'h2' : 'h3';
  const image = `<img loading="lazy" alt="" width="640" height="360" src="./assets/lyv-games/${id}.webp${mediaVersion(id)}">`;
  const label = directory ? guide.mode + ' · ' + guide.pace : genre;
  const card = `${guide ? `<span class="game-cover">${image}${play}</span>` : image}
    <small>${label}</small><${heading}>${title}</${heading}><p>${description}</p>`;
  return `<article data-genre="${genre}">${guide
    ? `<a href="./lyv/games/${id}/">${card}</a>`
    : card}</article>`;
}

function directory() {
  const demos = featured.filter(([id]) => playbooks[id].browserDemo)
    .map(([id, title]) => `<a href="./assets/games/${id}/play.html">${title}</a>`);
  return `<section class="wrap game-directory">
    <a href="./lyv/#games" class="all-games">${arrow} Lyv! game library</a>
    <div class="arcade-intro"><div>
      <h1>Play with Twitch chat.</h1>
      <p>Pick a game to watch Matt explain the first moves, see both stream layouts and copy an invitation for chat.</p>
    </div>${arcadeStick}</div>
    <section class="game-walkthrough" aria-labelledby="walkthrough-title">
      <div>
        <h2 id="walkthrough-title">Set up Lyv! and explore eight games</h2>
        <p>Follow Matt from download to rehearsal, then connect Twitch and put the game on stream in OBS.</p>
        <p>The full library has ${featured.length} games. Try ${new Intl.ListFormat('en-GB', {type: 'disjunction'}).format(demos)} in your browser.</p>
        <a class="text-action" href="./downloads/#download-lyv">Get Lyv! ${arrow}</a>
      </div>
      <div>
        ${tutorial('lyv-eight-games', 'Getting started with Lyv! games', 'village')}
        <form id="game-chapters" hidden>
          <label for="chapter-choice">Chapter</label>
          <select id="chapter-choice"></select>
          <button class="button" type="submit" aria-controls="game-overview" aria-label="Play selected chapter">Play</button>
        </form>
      </div>
    </section>
    <div class="games-list">${featured.map(game => gameCard(game, true)).join('')}</div>
  </section>`;
}

function tutorial(id, label, poster, portrait = false) {
  const overview = id === 'lyv-eight-games';
  const base = './assets/games/tutorials/' + id;
  const [width, height] = portrait ? [1080, 1920] : [1920, 1080];
  return `<div class="clip-frame${portrait ? ' tutorial-portrait' : ''}">
    <video class="game-tutorial"${overview ? ' id="game-overview"' : dualTutorials.includes(id) ? ' id="game-tutorial"' : ''} controls playsinline
      preload="none" width="${width}" height="${height}" aria-label="${label}"
      poster="./assets/lyv-games/${poster}${portrait ? '-mobile' : ''}.webp${mediaVersion(id)}" src="${base}.mp4${mediaVersion(id)}">
      <track kind="captions" srclang="en" label="English" src="${base}.vtt${mediaVersion(id)}" default>
      ${!overview ? '' : `<track kind="chapters" srclang="en" label="Chapters" src="${base}.chapters.vtt">`}
      <a href="${base}.mp4${mediaVersion(id)}">Open the video</a>
    </video>
    <button type="button" class="clip-play" aria-label="Play ${label}" hidden>${play}</button>
  </div>`;
}

function chapterLinks(id, chapters, label = 'Tutorial chapters') {
  if (!chapters) return '';
  return `<nav class="game-cues" aria-label="${label}">${chapters.map(([start, title]) => {
    const stamp = Math.floor(start / 60) + ':' + String(Math.floor(start % 60)).padStart(2, '0');
    return `<a href="./assets/games/tutorials/${id}.mp4${mediaVersion(id)}#t=${start}" data-seek="${start}" aria-controls="game-tutorial"><time datetime="PT${start}S">${stamp}</time> ${title}</a>`;
  }).join('')}</nav>`;
}

function layoutLinks(id, tutorial = false) {
  const folder = tutorial ? 'tutorials' : 'clips';
  const player = tutorial ? 'game-tutorial' : 'game-video';
  const base = './assets/games/' + folder + '/' + id;
  const poster = './assets/lyv-games/' + (tutorial ? lessonPoster(id) : id);
  return `<div role="group" aria-label="${tutorial ? 'Tutorial' : 'Gameplay'} video layout">
    <a href="${base}.mp4${mediaVersion(id)}" data-poster="${poster}.webp${mediaVersion(id)}" aria-current="true" aria-controls="${player}">Landscape</a>
    <a href="${base}-mobile.mp4${mediaVersion(id)}" data-poster="${poster}-mobile.webp${mediaVersion(id)}" aria-controls="${player}">Portrait</a>
  </div>`;
}

function clip(id, title) {
  const drill = playbooks[id].drill;
  const base = './assets/games/clips/' + id;
  const poster = './assets/lyv-games/' + id;
  return `<figure class="game-clip">
    <figcaption>
      <span>Gameplay · Simulated chat</span>
      ${layoutLinks(id)}
    </figcaption>
    <div class="clip-frame">
      <video id="game-video" controls playsinline preload="none" width="1920" height="1080" aria-label="${title} gameplay" aria-describedby="game-objective"
        src="${base}.mp4${mediaVersion(id)}" poster="${poster}.webp${mediaVersion(id)}">Use the landscape or portrait link to open the clip.</video>
      <button type="button" class="clip-play" aria-label="Play ${title} preview" hidden>${play}</button>
    </div>
    ${drill ? `<div class="game-orders">
      <h3>${drill.title}</h3><p>${keys(drill.detail)}</p>
      <a class="text-action" href="./assets/games/${id}/play.html?players=1&amp;speed=0.5">Practice at half speed ${arrow}</a>
      <a class="text-action" href="#fighters">All nine fighters ${arrow}</a>
    </div>` : ''}
  </figure>`;
}

function raceGuide() {
  return `<details id="climber-race">
    <summary>Watch the Rage Climber race in Lyv! v0.2.0</summary>
    <div class="race-lesson">
      <div class="game-orders">
        <h2>Race to ledge 28</h2>
        <p>Type <code>!join</code> in Twitch chat. Send <code>!hop right</code> to climb one ledge and gain one stamina, or <code>!vault left</code> to climb two for two stamina. Leave 0.8 seconds between moves.</p>
        <p>Save four stamina for a three-ledge <code>!dash</code>. The wind steers your landing. Pick <code>!spikes</code> to grip ice or <code>!rope</code> to limit a shove to one ledge.</p>
        <p>Spend two stamina with <code>!push</code> to shove a rival on your ridge at your height or one ledge above. Use <code>!turn</code> to dodge or <code>!brace</code> to counter. Stay above the red line. The first climber to the summit wins.</p>
      </div>
      <figure class="game-lesson">
        <figcaption>Race with Matt <span>English CC</span></figcaption>
        ${tutorial('climber-race', 'How to play the Rage Climber race in Lyv! v0.2.0', 'climber-race', true)}
      </figure>
    </div>
  </details>`;
}

function setup(id, title, guide) {
  return `<section id="host-game" class="host-game" aria-labelledby="host-title">
    <div class="host-start">
      <h2 id="host-title">Host in Lyv!</h2>
      <a class="text-action" href="./downloads/#download-lyv">Get Lyv! ${arrow}</a>
      <details>
        <summary>Give players private stats</summary>
        <p>During a live round, open <strong>Private player stats</strong>. With cloudflared installed, select <strong>Open temporary HTTPS link</strong>, then <strong>Copy player link</strong>. Share only that link with Twitch chat.</p>
        <p>Viewers can choose <strong>Pair in chat</strong> and send the <code>!link</code> command generated on their own device. Keep one-time passwords private. Viewers still play by sending commands in Twitch chat.</p>
      </details>
      ${gameScene(id)}
    </div>
    <ol class="game-steps">
      <li><h3>Rehearse locally</h3>
        <p>Launch Lyv! and open <strong>${guide.controls ? 'Games → Rehearsal' : 'Rehearsal → Games'} → ${title}</strong>.${guide.controls ? ' Pick a portrait under <strong>Choose your fighter</strong> to see the arena and signature move.' : ''} Select <strong>Start rehearsal</strong>. Send <code>${guide.opener}</code> under <strong>Try a move</strong> or choose <strong>Add players</strong> to fill the game with simulated chatters.${guide.controls ? ' Select <strong>Fight as boss</strong> to take keyboard control.' : ''}</p></li>
      <li><h3>Connect Twitch</h3>
        <p>Connect chat in <a href="./guides/#guide/lyv-chat">Live desk</a> and approve game commands. Open <strong>Live → Games</strong> and pick <strong>${title}</strong>.${guide.seconds ? ' For slower chats, choose a longer round timer or close each turn yourself.' : ''}</p>
        <p>For optional bot help, enable <strong>Reply in Twitch chat</strong> with chat write access. ${commands(guide.help)} The bot sends at most one game reply every 20 seconds across the channel.</p></li>
      <li><h3>Set the audio</h3>
        <p>Before starting, open <strong>Game audio</strong> and select <strong>Test on desk</strong> for an eight-second preview. ${guide.effectsOnly ? 'The <strong>Music track</strong> menu reads <strong>Effects only</strong>. Adjust <strong>Sound effects</strong> for the game or set it to 0% to mute it.' : 'Adjust <strong>Music</strong> and <strong>Sound effects</strong> independently. Set either to 0% to mute it.'} Rehearsal and live settings are saved separately for each game.</p>
        <p>For <strong>Audio output</strong>, choose <strong>Landscape OBS</strong> or <strong>Portrait OBS</strong>. Capture audio from that browser source only. Use <strong>Desk only</strong> for private listening. Monitor links stay silent.</p></li>
      <li><h3>Put the game on stream</h3>
        <p>Select <strong>Start live round</strong>, then open <strong>OBS sources</strong>. Choose <strong>Copy 16:9 link</strong> for 1920 × 1080 or <strong>Copy 9:16 link</strong> for 1080 × 1920. Paste each link into its own OBS Browser Source. Both can show the same round. Select <strong>Show on OBS</strong> when ready and paste the invitation into chat.</p>
        <p>Keep your desk and OBS links private.</p></li>
    </ol>
  </section>`;
}

function detail([id, title, , description], next) {
  const guide = playbooks[id];
  const dual = dualTutorials.includes(id);
  const wide = dual || id === 'seal';
  const timing = guide.controls ? 'Leave 0.8 seconds between chat orders. The streamer fights in real time.' : guide.seconds
    ? `The first main order starts a ${guide.seconds}-second timer at normal speed. Everyone acts together. Leave 1.1 seconds between messages. Your last valid order counts. Later turns can close early once everyone has chosen.`
    : 'Each player can act every 0.8 seconds.';
  return `<article class="wrap game-guide">
    <a href="./lyv/games/" class="all-games">${arrow} All video guides</a>
    <header class="game-intro${wide ? ' wide-lesson' : ''}">
      <div>
        <p class="eyebrow">${guide.mode} · ${guide.pace}</p>
        <h1>${title}</h1>
        <p id="game-objective">${description}</p>
        ${id === 'climber' ? '<p class="game-build-note">Playing the original race in Lyv! v0.2.0? <a id="watch-race" href="#climber-race">Watch the race tutorial</a>.</p>' : ''}
        <div class="actions">
          ${guide.browserDemo ? `<a class="button primary" href="./assets/games/${id}/play.html">Try in browser</a>` : ''}
          <a class="${guide.browserDemo ? 'text-action' : 'button'}" href="#how-to-play">${guide.controls ? 'Boss keys and chat' : 'Chat commands'}</a>
          <a class="text-action" href="#host-game">Host setup</a>
        </div>
      </div>
      <figure class="game-lesson${dual ? ' game-clip' : ''}">
        <figcaption>How to play with Matt <span>English CC</span>${dual ? layoutLinks(id, true) : ''}</figcaption>
        ${tutorial(id, 'How to play ' + title, lessonPoster(id), !wide)}
      </figure>
    </header>
    ${chapterLinks(id, guide.chapters)}
    ${guide.specials ? `<details class="move-chapters" id="fighter-specials">
      <summary>Watch all nine <kbd>R</kbd> specials at half speed</summary>
      ${chapterLinks(id, guide.specials, 'Fighter specials')}
    </details>` : ''}
    ${id === 'climber' ? raceGuide() : ''}
    <section class="game-rules" id="how-to-play" aria-labelledby="play-title">
      <div class="game-orders">
        <div class="game-rule-heading"><h2 id="play-title">${id === 'climber' ? 'Survival rules' : 'How to play'}</h2>${gameToken(id)}</div>
        ${guide.controls ? `<h3>Play the boss</h3>${guide.controls.map(line => `<p>${keys(line)}</p>`).join('')}<h3>Play in chat</h3>` : ''}
        <p>Send <code>!join</code> in Twitch chat and look for your name or number. Send one command per message. ${timing}</p>
        ${guide.finale ? `<p>${commands(guide.finale)}</p>` : ''}
      </div>
      ${clip(id, title)}
      <ol class="game-steps">${guide.steps.map(([name, detail]) =>
        `<li><h3>${name}</h3><p>${commands(detail)}</p></li>`).join('')}</ol>
    </section>
    <section class="game-invite" aria-labelledby="invite-title">
      <div>
        <h2 id="invite-title">Invite chat</h2>
        <p id="chat-invite">${guide.invite}</p>
        <button type="button" id="copy-invite" class="button" hidden>Copy invitation</button>
        <span role="status"></span>
      </div>
      <div><h3>Keep the round moving</h3><p>${commands(guide.host)}</p></div>
    </section>
    ${setup(id, title, guide)}
    <nav class="next-game" aria-label="More Lyv! game guides">
      <a href="./lyv/games/" class="all-games">${arrow} All video guides</a>
      <a href="./lyv/games/${next[0]}/">Next · ${next[1]} ${arrow}</a>
    </nav>
  </article>`;
}

export const gamePages = {
  'lyv/games': {
    title: 'Lyv! game guides for Twitch',
    description: `Watch ${featured.length} Lyv! tutorials with English captions, learn Twitch chat commands and run a round in OBS.`,
    assets: ['game-guide'],
    render: directory,
  },
};
featured.forEach((game, i) => {
  gamePages['lyv/games/' + game[0]] = {
    title: 'How to play ' + game[1] + ' — Twitch commands and host setup',
    description: game[3],
    assets: ['game-guide'],
    render: () => detail(game, featured[(i + 1) % featured.length]),
  };
});
