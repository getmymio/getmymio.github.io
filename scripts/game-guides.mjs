import { arcadeStick, gameScene, gameToken } from './game-prints.mjs';
import { games } from './games.mjs';
import { playbooks } from './playbooks.mjs';

const arrow = '<svg class="icon" aria-hidden="true"><use href="#arr"/></svg>';
const play = '<svg class="icon" aria-hidden="true"><use href="#play"/></svg>';
const commands = text => text.replace(/\[(![^\]]+)\]/g, '<code>$1</code>');
const featured = ['dungeon', 'climber', 'farm', 'village', 'rift', 'estate']
  .map(id => games.find(game => game[0] === id));
export const shelfGames = featured;

export function gameCard([id, title, genre, description], directory = false) {
  const guide = playbooks[id];
  const heading = directory ? 'h2' : 'h3';
  const image = `<img loading="lazy" alt="" width="640" height="360" src="./assets/lyv-games/${id}.webp">`;
  const label = directory ? guide.mode + ' · ' + guide.pace : genre;
  const card = `${guide ? `<span class="game-cover">${image}${play}</span>` : image}
    <small>${label}</small><${heading}>${title}</${heading}><p>${description}</p>`;
  return `<article data-genre="${genre}">${guide
    ? `<a href="./lyv/games/${id}/">${card}</a>`
    : card}</article>`;
}

function directory() {
  return `<section class="wrap game-directory">
    <a href="./lyv/#games" class="all-games">${arrow} Lyv! game library</a>
    <div class="arcade-intro"><div>
      <h1>Play with Twitch chat.</h1>
      <p>Watch a gameplay clip, learn your first moves and copy an invitation for chat. Each game has a landscape and a portrait preview.</p>
    </div>${arcadeStick}</div>
    <section class="game-walkthrough" aria-labelledby="walkthrough-title">
      <div>
        <h2 id="walkthrough-title">Six games your Twitch chat can play</h2>
        <p>Matt shows how to download Lyv!, start a rehearsal and play through all six games.</p>
        <a class="text-action" href="./downloads/#download-lyv">Get Lyv! ${arrow}</a>
      </div>
      ${tutorial('lyv-six-games', 'Getting started with Lyv! games', 'village')}
    </section>
    <div class="games-list">${featured.map(game => gameCard(game, true)).join('')}</div>
  </section>`;
}

function tutorial(id, label, poster, portrait = false) {
  const base = './assets/games/tutorials/' + id;
  const [width, height] = portrait ? [1080, 1920] : [1920, 1080];
  return `<video class="game-tutorial${portrait ? ' game-tutorial-portrait' : ''}" controls playsinline
      preload="none" width="${width}" height="${height}" aria-label="${label}"
      poster="./assets/lyv-games/${poster}${portrait ? '-mobile' : ''}.webp" src="${base}.mp4">
      <track kind="captions" srclang="en" label="English" src="${base}.vtt">
      <a href="${base}.mp4">Open the video</a>
    </video>`;
}

function clip(id, title) {
  const base = './assets/games/clips/' + id;
  const poster = './assets/lyv-games/' + id;
  return `<figure class="game-clip">
    <figcaption>
      <span>Simulated chat</span>
      <div role="group" aria-label="Gameplay video layout">
        <a href="${base}.mp4" data-poster="${poster}.webp" aria-current="true" aria-controls="game-video">Landscape</a>
        <a href="${base}-mobile.mp4" data-poster="${poster}-mobile.webp" aria-controls="game-video">Portrait</a>
      </div>
    </figcaption>
    <div class="clip-frame">
      <video id="game-video" controls playsinline preload="none" width="1920" height="1080" aria-label="${title} gameplay" aria-describedby="game-objective"
        src="${base}.mp4" poster="${poster}.webp">Use the landscape or portrait link to open the clip.</video>
      <button type="button" class="clip-play" aria-label="Play ${title} preview" hidden>${play}</button>
    </div>
  </figure>`;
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
        <p>Launch Lyv! and open <strong>Rehearsal → Games → ${title}</strong>. Select <strong>Start rehearsal</strong>. Send <code>${guide.opener}</code> under <strong>Try a move</strong> or choose <strong>Add players</strong> to fill the game with simulated chatters.</p></li>
      <li><h3>Connect Twitch</h3>
        <p>Connect chat in <a href="./guides/#guide/lyv-chat">Live desk</a> and approve game commands. Open <strong>Live → Games</strong> and pick <strong>${title}</strong>.${guide.seconds ? ' For slower chats, choose a longer round timer or close each turn yourself.' : ''}</p>
        <p>For optional bot help, enable <strong>Reply in Twitch chat</strong> with chat write access. ${commands(guide.help)} The channel shares one game reply every 20 seconds.</p></li>
      <li><h3>Set the audio</h3>
        <p>Before starting, open <strong>Game audio</strong> and select <strong>Test on desk</strong> for an eight-second preview. Adjust <strong>Music</strong> and <strong>Sound effects</strong> independently. Set either to 0% to mute it. Rehearsal and live settings are saved separately for each game.</p>
        <p>For <strong>Audio output</strong>, choose <strong>Landscape OBS</strong> or <strong>Portrait OBS</strong>. Capture audio from that browser source only. Use <strong>Desk only</strong> for private listening. Monitor links stay silent.</p></li>
      <li><h3>Put the game on stream</h3>
        <p>Select <strong>Start live round</strong>. Use the live <strong>Copy 16:9 OBS</strong> link in an OBS Browser Source at 1920 × 1080, or <strong>Copy 9:16 OBS</strong> at 1080 × 1920. Both sources can show the same round. Select <strong>Show on OBS</strong> when ready and paste the invitation into chat.</p>
        <p>Keep your desk and OBS links private.</p></li>
    </ol>
  </section>`;
}

function detail([id, title, , description], next) {
  const guide = playbooks[id];
  const timing = guide.seconds
    ? `The first main order starts a ${guide.seconds}-second timer at normal speed. Everyone acts together. Leave 1.1 seconds between messages. Your last valid order counts. Later turns can close early once everyone has chosen.`
    : 'Each player can act every 0.8 seconds.';
  return `<article class="wrap game-guide">
    <a href="./lyv/games/" class="all-games">${arrow} All video guides</a>
    <header class="game-intro">
      <div>
        <p class="eyebrow">${guide.mode} · ${guide.pace}</p>
        <h1>${title}</h1>
        <p id="game-objective">${description}</p>
        <div class="actions">
          <a class="button" href="#how-to-play">How to play</a>
          <a class="text-action" href="#host-game">Host in Lyv!</a>
        </div>
        <details class="game-short">
          <summary>Watch the narrated short</summary>
          ${tutorial(id, title + ' narrated short', id, true)}
        </details>
      </div>
      ${clip(id, title)}
    </header>
    <section class="game-rules" id="how-to-play" aria-labelledby="play-title">
      <div class="game-rule-heading"><h2 id="play-title">How to play</h2>${gameToken(id)}</div>
      <p>Send <code>!join</code> in Twitch chat and look for your name or number. Send one command per message. ${timing}</p>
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
    description: 'Watch Lyv! gameplay in landscape and portrait, learn Twitch chat commands and run a round in OBS.',
    assets: ['game-guide'],
    render: directory,
  },
};
featured.forEach((game, i) => {
  gamePages['lyv/games/' + game[0]] = {
    title: game[1] + ' — Gameplay and Twitch commands',
    description: game[3],
    assets: ['game-guide'],
    render: () => detail(game, featured[(i + 1) % featured.length]),
  };
});
