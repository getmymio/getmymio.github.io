import { games } from './games.mjs';
import { gameCard, shelfGames } from './game-guides.mjs';

// Shared site copy and illustrations are rendered into HTML for direct links and no-JS reading.
const tools = {
  lyv: {
    brand: 'Lyv!', kind: 'Live production', repo: 'lyv',
    summary: 'Run scenes, guests and chat games from one control room.',
    title: 'From rehearsal to the last scene.',
    intro: 'Plan a running order, check the next guest and give chat a vote. Keep your notes on your screen while OBS shows the audience only what you choose.',
    first: 'Rehearse a show', filter: 'Lyv', id: 'first-show',
    walk: [
      ['Start in Rehearsal', 'Open the dashboard and try a sample chat. Add Cue Cards for your opening, guest and first question. Keep the teleprompter on your own screen.', 'lyv-rehearsal'],
      ['Set the stage', 'Use a browser source in OBS for audience graphics. Connect OBS WebSocket for scene control, then map a scene to a Launchpad button.', 'lyv-obs'],
      ['Invite a guest', 'Set up HTTPS access in Guest Room. Check the mic and camera backstage and add a phone for another angle. Preview the feed before you bring anyone on.', 'lyv-guests'],
      ['Open the floor', 'Connect your channels in Live desk when you’re ready. Put a viewer question on screen, run a poll or open a game. Check the recap after the show.', 'lyv-chat'],
    ],
    features: [
      ['01', 'Behind the scenes', 'Cue Cards & scheduling', 'Keep timings, presenter notes and the next segment in reach. Run through the order privately with simulated chat.', 'lyv-rehearsal'],
      ['02', 'On camera', 'Guests & phone cameras', 'Bring guests into a waiting room, check their feed and decide who appears on screen. Share a guest link only with the people joining.', 'lyv-guests'],
      ['03', 'At the controls', 'Launchpad & OBS', 'Put scene switches and repeated actions on a board. Set up a tap, a hold or a toggle, then test the sequence in rehearsal.', 'lyv-launchpad'],
      ['04', 'In the room', 'Live desk & widgets', 'Follow Twitch, YouTube and Kick chats, moderate messages and feature comments. Use widgets to show a vote or a question in OBS.', 'lyv-chat'],
      ['05', 'Game night', 'Six chat games & a quiz', 'Let viewers manage a farm together or take individual turns in a campaign. For a quiz, choose questions, open voting and reveal the score.', 'lyv-games'],
      ['06', 'Between segments', 'A fishing break', 'Leave the lake on screen. Viewers pull up a chair with !chair, cast with !fish and check their catch with !bucket.', 'lyv-fishing'],
    ],
    extra: 'Want to add a voice to a tip?',
    more: [
      ['Do I need OBS to try it?', 'No. Open Rehearsal for a local preview with sample messages. Use OBS browser sources to put selected visuals on a stream. Connect OBS WebSocket separately if you want to switch scenes.'],
      ['What can viewers see?', 'Only add the output URLs from Widgets or Guest Room to OBS. Keep the dashboard, private guest preview and presenter notes out of window capture.'],
      ['Can I run a round without a full chat?', 'Yes. Try a practice game in Rehearsal and add simulated players. For a quiet break during a real show, the fishing lake lets each viewer join at their own pace.'],
    ],
    other: 'Set up a spoken alert in Yap!',
  },
  yap: {
    brand: 'Yap!', kind: 'Voice & media', repo: 'mymio-app',
    summary: 'Create voices, hear alerts and dub your recordings locally.',
    title: 'One voice, from alerts to voiceovers.',
    intro: 'Save a voice from a short recording. Test it on a donation in private, give it to a persona or use it to dub your next video.',
    first: 'Make a spoken alert', filter: 'Live', id: 'first-voice',
    walk: [
      ['Save a clean recording', 'In My Voices, record a complete phrase or upload a WAV you have permission to use. Confirm the language, type the exact words and save an Everyday take.', 'voices'],
      ['Listen in private', 'Choose the saved profile in Speech sandbox. Test a name, a pause and a viewer question. Adjust pronunciation and delivery before going live.', 'sandbox'],
      ['Decide what gets read', 'In Streamer, connect a donation provider, set the voice rules and check moderation. Decide when a message waits for approval.', 'live-alerts'],
      ['Check the OBS output', 'Paste the link from Overlay & OBS into a browser source. With your stream offline, send a test from Dashboard and check both sound and picture. Dashboard tests enter the live queue.', 'overlays'],
    ],
    features: [
      ['01', 'Voice library', 'Different takes, one profile', 'Record a calm line and an excited one, or pull clean speech from a video. Check the transcript and back up the profile as a ZIP.', 'media-import'],
      ['02', 'Delivery', 'Speech & pronunciation', 'Try names and game terms in the sandbox. Tune the pace, use a pronunciation dictionary and check how emotes and punctuation sound.', 'sandbox'],
      ['03', 'On stream', 'Spoken alerts & personas', 'Read the tip, comment on it or answer a tagged question in character. Approve the result in the queue before it reaches the overlay.', 'live-alerts'],
      ['04', 'Included workspace', 'Revoice dubbing', 'Separate speakers, check the transcript and translate scene by scene. Compare the new audio with the source before exporting. Lip sync is optional.', 'revoice'],
      ['05', 'Optional add-on', 'Studio clips & voiceovers', 'Turn a recording or OBS replay into a clip. Review the cut, add captions and record a voiceover for a landscape or vertical export.', 'studio-clips'],
      ['06', 'Optional add-on', 'Akustia songs & vocals', 'Build a song from a prompt, separate singers or try a different voice over an existing backing track. Review the mix before making a lyric video.', 'akustia'],
    ],
    extra: 'Ready to put the show together?',
    more: [
      ['Do I need a graphics card?', 'The default speech engine can run on a CPU. Start with one short phrase. Hardware support, memory needs and render time vary for optional music, video and voice models.'],
      ['Which speech engine should I start with?', 'Keep OmniVoice selected during setup. For more expressive dialogue, Windows x64 users can add Fish Audio Drama 3 under Voice models. Its optional download is about 17 GB.'],
      ['What stays on my computer?', 'Voice profiles, local model files and render jobs live in your workspace. Model downloads, online media imports, donation providers and optional online lookups use the network. Export a backup in My Voices before moving computers.'],
      ['Do I need Lyv! too?', 'No. Use Yap! on its own for voices and spoken alerts. Start Lyv! separately for show planning, audience games and scene control. Each app supplies its own OBS sources.'],
    ],
    other: 'Rehearse in Lyv!',
  },
};

const arrow = '<svg class="icon" aria-hidden="true"><use href="#arr"/></svg>';
const sound = Array.from({ length: 82 }, (_, i) => {
  const height = 4 + (52 + 40 * Math.sin(i * .34)) * (.30 + .68 * Math.sin(i * 3.9) ** 2);
  return `<i style="height:${Math.round(height)}%"></i>`;
}).join('');

function preview(id) {
  return `<div class="mini-screen" aria-hidden="true">
    <div class="mini-head"><b>${tools[id].brand}</b><span>${id === 'lyv' ? 'Live desk' : 'Speech sandbox'}</span><span class="mini-indicator">${id === 'lyv' ? 'Rehearsal' : 'Private'}</span></div>
    ${id === 'lyv' ? `<div class="mini-lyv">
      <div class="mini-poll"><small>Audience poll</small><b>What should we play next?</b>
        <span>Chatterfield Farm <b>62%</b></span><span>Fishing <b>38%</b></span></div>
      <div class="mini-cues"><small>Cue Cards</small><span>01 &nbsp; Opening</span><span>02 &nbsp; Poll</span><span>03 &nbsp; Game</span></div></div>` :
    `<div class="mini-yap"><small>Donation preview</small><b>“That was a close one!”</b><div class="mini-wave">${sound}</div>
      <div class="mini-play">▶ &nbsp; 0:02 <span>Everyday take</span></div></div>`}
  </div>`;
}

export const pair = Object.entries(tools).map(([id, item]) =>
  `<a href="./${id}/" class="family-card ${id}"><div class="family-top"><h2>${item.brand} <span>by Mymio</span></h2>${arrow}</div>
    <p>${item.summary}</p>${preview(id)}</a>`
).join('');

function gameShelf() {
  const genres = [...new Set(games.map(game => game[2]))].sort();
  return `<section class="wrap shelf" id="games" aria-labelledby="game-title">
    <div class="shelf-header"><div><p class="eyebrow">Play with chat</p><h2 id="game-title">Pick a game for your stream.</h2></div>
      <div class="browse-games" hidden>
        <select aria-label="Game genre"><option value="">All games</option>${genres.map(g => `<option>${g}</option>`).join('')}</select>
        <span role="status"></span>
        <button type="button" aria-label="Previous games" data-dir="-1">${arrow}</button>
        <button type="button" aria-label="Next games" data-dir="1">${arrow}</button>
      </div>
    </div>
    <div class="games-list">${shelfGames.map(game => gameCard(game)).join('')}</div>
    <div class="actions">
      <a class="button" href="./lyv/games/">Browse video guides ${arrow}</a>
      <a class="text-action" href="./guides/#guide/lyv-games">Host your first game</a>
    </div>
  </section>`;
}

export function productPage(id, template) {
  const product = tools[id];
  const other = id === 'lyv' ? 'yap' : 'lyv';
  const [monitor, experiments] = template.split('<!-- experiments -->');
  const lead = `<section class="wrap product-lead ${id}">
    <div><p class="eyebrow">${product.kind}</p><h1>${product.brand} <span>by Mymio</span></h1>
      <h2>${product.title}</h2><p>${product.intro}</p><div class="actions">
      <a class="button" href="./downloads/#download-${id}">Get ${product.brand} ${arrow}</a>
      <a class="text-action" href="#${product.id}">${product.first}</a>
      ${id === 'lyv' ? `<a class="text-action" href="./lyv/games/">Game guides ${arrow}</a>` : ''}</div>
    </div>
    <div class="family-art">${monitor}</div>
  </section>`;
  const details = `<section class="wrap journey" id="${product.id}">
    <div><p class="eyebrow">Getting started</p><h2>${product.first}.</h2>
    <a class="addon-text-link" href="./downloads/#download-${id}">Installation instructions</a></div>
    <ol>${product.walk.map(([name, body, guide]) => `<li><h3>${name}</h3><p>${body}</p><a href="./guides/#guide/${guide}">Show steps ${arrow}</a></li>`).join('')}</ol>
  </section>
  <section class="wrap toolkit" id="tools"><p class="eyebrow">Inside ${product.brand}</p><h2>What you can do.</h2>
    <div>${product.features.map(([num, type, name, body, guide]) => `<article><p class="eyebrow">${num} / ${type}</p><h3>${name}</h3><p>${body}</p><a href="./guides/#guide/${guide}">Open guide ${arrow}</a></article>`).join('')}</div>
    <div class="extra-links"><a href="./guides/?product=${product.filter}">All ${product.brand} guides</a>
    <a href="${id === 'lyv' ? './guides/#guide/lyv-quiz' : './addons/'}">${id === 'lyv' ? 'Host a quiz' : 'Find Facecast and other add-ons'}</a>
    <a href="https://github.com/getmymio/${product.repo}">Source on GitHub</a></div>
  </section>
  <section class="wrap common-questions"><h2>Before you start</h2><div>
    ${product.more.map(([question,answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}
    <a class="button" href="./downloads/#download-${id}">Get ${product.brand} ${arrow}</a>
  </div></section>
  <div class="wrap companion-link"><span>${product.extra}</span><a href="./${other}/">${product.other} ${arrow}</a></div>`;
  return lead + experiments.replace('<!-- game shelf -->', gameShelf) + details;
}
