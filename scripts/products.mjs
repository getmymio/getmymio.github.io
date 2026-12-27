import { gameCard, shelfGames } from './game-guides.mjs';
import { audience, afterParty, catchOfTheDay } from './lyv-audience.mjs';
import { headset, tape } from './yap-headset.mjs';
import { lyvCamera } from './lyv-camera.mjs';
import { yapSongbird } from './yap-songbird.mjs';

// Shared site copy and illustrations are rendered into HTML for direct links and no-JS reading.
const tools = {
  lyv: {
    brand: 'Lyv!', kind: 'Live production', repo: 'lyv',
    title: 'Run your show from one desk.',
    intro: 'Plan a running order, check the next guest and give chat a vote. Keep your notes on your screen while OBS shows the audience only what you choose.',
    first: 'Rehearse a show', filter: 'Lyv', id: 'first-show',
    walk: [
      ['Start in Rehearsal', 'Open Games, choose Chatterfield Farm and start a rehearsal. Add simulated players, send them to work and check the preview. You can try this offline.', 'lyv-rehearsal'],
      ['Set the stage', 'Plan the order in Cue Cards. Switch to Live with your stream offline, copy the live widget link into an OBS browser source and connect OBS WebSocket for scene control.', 'lyv-obs'],
      ['Invite a guest', 'Set up HTTPS access in Guest Room. Check the mic and camera backstage and add a phone for another angle. Preview the feed before you bring anyone on.', 'lyv-guests'],
      ['Open the floor', 'In Live desk, connect your channels and grant the permissions you need. Put a viewer question on screen, run a poll or open a game.', 'lyv-chat'],
    ],
    features: [
      ['01', 'Behind the scenes', 'Cue Cards & scheduling', 'Plan segments in Schedule, follow private presenter notes and run through the cues with simulated chat. Use the rehearsal recap to spot missed cues.', 'lyv-rehearsal'],
      ['02', 'On camera', 'Guests & phone cameras', 'Invite guests over HTTPS, talk privately backstage and preview the camera before you take it live. Guests can approve local recording. Turn a phone into a second camera.', 'lyv-guests'],
      ['03', 'At the controls', 'Launchpad & OBS', 'Pair a phone or tablet on your network by QR or one-use code. Test a board in Rehearsal. Switch to Live to control OBS with a tap, hold or toggle.', 'lyv-launchpad'],
      ['04', 'In the room', 'Live desk & widgets', 'Feature comments from Twitch, YouTube and Kick. Run polls and predictions on Twitch. Permissions vary by platform and Kick requires an HTTPS webhook.', 'lyv-chat'],
      ['05', 'Game night', 'Chat games & quizzes', 'Rehearse a game with simulated chat, run a quick !answer round or open Trivioza from Quiz for seven game show formats.', 'lyv-games'],
      ['06', 'Between segments', 'A fishing break', 'Leave the lake on screen. Viewers pull up a chair with !chair, cast with !fish and check their catch with !bucket.', 'lyv-fishing'],
      ['07', 'Game show', 'Trivioza', 'Rehearse with sample contestants, host a question round and show a scoreboard. Open Quiz → Open Trivioza for the full game show.', 'lyv-quiz'],
      ['08', 'With Yap!', 'Spoken alert controls', 'Open Launchpad in Live and connect Yap! on the same computer. Control the alert queue while directing scenes. Grant alert access only to trusted controllers.', 'lyv-launchpad'],
    ],
    extra: 'Want to add a voice to a tip?',
    more: [
      ['What is included?', 'Launchpad, Guest Room, Cue Cards, widgets, chat games and fishing are part of Lyv! The Windows portable download also includes the runtime for Trivioza. Run the apps separately if you want Yap! to speak alerts.'],
      ['Do I need OBS to try it?', 'No. Open Rehearsal for a local preview with sample messages. Use OBS browser sources to put selected visuals on a stream. Connect OBS WebSocket separately if you want to switch scenes.'],
      ['What can viewers see?', 'Only add the output URLs from Widgets or Guest Room to OBS. Keep the dashboard, private guest preview and presenter notes out of window capture.'],
      ['Can I run a round without a full chat?', 'Yes. Try a practice game in Rehearsal and add simulated players. For a quiet break during a real show, the fishing lake lets each viewer join at their own pace.'],
    ],
    other: 'Set up a spoken alert in Yap!',
  },
  yap: {
    brand: 'Yap!', kind: 'Voice & media', repo: 'mymio-app',
    title: 'Hear it before it goes live.',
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
      ['04', 'Included workspace', 'Revoice dubbing', 'Work on excerpts up to six minutes. Separate speakers, review translations and compare original and dubbed audio by track or project. Lip sync is optional.', 'revoice'],
      ['05', 'Optional add-on', 'Studio clips & voiceovers', 'Cut an OBS replay, add captions or narrate it with a saved voice. Export a landscape video and a vertical Short from the same cut.', 'studio-clips'],
      ['06', 'Studio add-on', 'Find clips in a stream', 'Start Clip Farm with a recording, Twitch VOD or YouTube video. Check the suggested cuts, captions and framing before exporting your picks.', 'clip-farm'],
      ['07', 'Optional add-on', 'Facecast avatars', 'Animate an avatar with a microphone or camera. Try V1 for audience effects or V2 for a layered illustrated character. Add the output as a browser source in OBS.', 'facecast'],
      ['08', 'Optional add-on', 'Akustia songs & vocals', 'Write a song, rework a section, separate singers or try another voice. Compare mixes and use Quick Video to turn artwork and timed lyrics into a video.', 'akustia'],
      ['09', 'Studio add-on', 'YouTube library', 'Review finished edits, Clip Farm exports and local MP4s together. Give full videos and Shorts different release days and times, then check the order before you upload.', 'studio-youtube'],
    ],
    extra: 'Ready to put the show together?',
    more: [
      ['What is included?', 'My Voices, the sandbox, personas, spoken alerts and Revoice are in Yap! Add Studio for editing, Akustia for music or Facecast for avatars. Check each add-on guide for differences between the release and the latest source.'],
      ['Which tips can I connect?', 'Use StreamElements or Streamlabs, or set up provider webhooks for Ko-fi, Buy Me a Coffee, Fourthwall, StreamPay or Tipped. Webhooks need a public HTTPS address. Keep the rest of the dashboard private.'],
      ['Do I need a graphics card?', 'The default speech engine can run on a CPU. Start with one short phrase. Hardware support, memory needs and render time vary for optional music, video and voice models.'],
      ['Which speech engine should I start with?', 'Keep OmniVoice selected during setup. For more expressive dialogue, Windows x64 users can add Fish Audio Drama 3 under Voice models. Its optional download is about 17 GB and has separate model terms.'],
      ['What stays on my computer?', 'Voice profiles, local model files and render jobs live in your workspace. Model downloads, online media imports, donation providers and optional online lookups use the network. Export a backup in My Voices before moving computers.'],
      ['Do I need Lyv! too?', 'No. Use Yap! on its own for voices and spoken alerts. Start Lyv! separately for show planning, audience games and scene control. Each app supplies its own OBS sources.'],
    ],
    other: 'Rehearse in Lyv!',
  },
};

const arrow = '<svg class="icon" aria-hidden="true"><use href="#arr"/></svg>';
function gameShelf() {
  const genres = [...new Set(shelfGames.map(game => game[2]))].sort();
  return `<section class="wrap shelf" id="games" aria-labelledby="game-title">
    <div class="shelf-header"><div><h2 id="game-title">Play with chat.</h2><p>Watch ${shelfGames.length} video guides and try the chat commands in rehearsal.</p></div>
      ${catchOfTheDay}
      <div class="browse-games" hidden>
        <select aria-label="Game genre"><option value="">All games</option>${genres.map(g => `<option>${g}</option>`).join('')}</select>
        <span role="status"></span>
        <button type="button" aria-label="Previous games" data-dir="-1">${arrow}</button>
        <button type="button" aria-label="Next games" data-dir="1">${arrow}</button>
      </div>
    </div>
    <div class="games-list">${shelfGames.map(game => gameCard(game)).join('')}</div>
    <div class="actions">
      <a class="button" href="./lyv/games/">All ${shelfGames.length} video guides ${arrow}</a>
      <a class="text-action" href="./guides/#guide/lyv-games">Host your first game</a>
    </div>
  </section>`;
}

export function productPage(id, template) {
  const product = tools[id];
  const other = id === 'lyv' ? 'yap' : 'lyv';
  const [monitor, experiments] = template.split('<!-- experiments -->');
  const lead = `<section class="wrap product-lead ${id}">
    <div><h1>${product.brand} <span>by Mymio</span></h1>
      <h2>${product.title}</h2><p>${product.intro}</p><div class="actions">
      <a class="button" href="./downloads/#download-${id}">Get ${product.brand} ${arrow}</a>
      <a class="text-action" href="#${product.id}">${product.first}</a>
      </div>
    </div>
    <div class="family-art">${id==='lyv' ? audience : headset}${monitor}</div>
  </section>
  <nav class="wrap chapter-index" aria-label="On this page">
    <a href="#${id === 'lyv' ? 'games' : 'demos'}">${id === 'lyv' ? 'Games' : 'Demos'}</a>
    <a href="#${product.id}">First steps</a><a href="#tools">Features</a><a href="#questions">FAQ</a>
    <a href="./workflows/?story=${id === 'lyv' ? 'chat' : 'donation'}#lab">Try a workflow ${arrow}</a>
  </nav>`;
  const details = `<section class="wrap journey" id="${product.id}">
    <div><p class="eyebrow">Getting started</p><h2>${product.first}.</h2>
    <a class="addon-text-link" href="./downloads/#download-${id}">Installation instructions</a>
    ${id==='lyv' ? lyvCamera : yapSongbird}</div>
    <ol>${product.walk.map(([name, body, guide]) => `<li><h3>${name}</h3><p>${body}</p><a href="./guides/#guide/${guide}" aria-label="Show steps for ${name}">Show steps ${arrow}</a></li>`).join('')}</ol>
  </section>
  <section class="wrap toolkit" id="tools"><h2>Inside ${product.brand}</h2>
    <div>${product.features.map(([, type, name, body, guide]) => `<article><p class="eyebrow">${type}</p><h3>${name}</h3><p>${body}</p><a href="./guides/#guide/${guide}" aria-label="Open guide for ${name}">Open guide ${arrow}</a></article>`).join('')}</div>
    <div class="extra-links"><a href="./guides/?product=${product.filter}">All ${product.brand} guides</a>
    <a href="${id === 'lyv' ? './guides/#guide/lyv-quiz' : './addons/'}">${id === 'lyv' ? 'Host a quiz' : 'Find Facecast and other add-ons'}</a>
    <a href="https://github.com/getmymio/${product.repo}">Source on GitHub</a></div>
  </section>
  <section class="wrap common-questions" id="questions"><div><h2>Before you start</h2>${id==='lyv' ? afterParty : tape}</div><div>
    ${product.more.map(([question,answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}
    <a class="button" href="./downloads/#download-${id}">Get ${product.brand} ${arrow}</a>
  </div></section>
  <div class="wrap companion-link"><span>${product.extra}</span><a href="./${other}/">${product.other} ${arrow}</a></div>`;
  return lead + experiments.replace('<!-- game shelf -->', gameShelf) + details;
}
