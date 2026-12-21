import {notes, hall, perform} from "./starlight-band.js";

// Six carols everyone knows, all public domain, played by the music box: the tune on bells, with the bar's chord
// under it (its root on the first beat, then its notes one a beat). Each bar is "chord note length note length ...",
// a length in quarter notes; "-" is a bar without a chord (a pickup), R a rest.
export const SONGS = [
  {name: "Jingle Bells", bpm: 168, tune: `G B4 1 B4 1 B4 2 | G B4 1 B4 1 B4 2 | G B4 1 D5 1 G4 1.5 A4 .5 | G B4 4 |
    C C5 1 C5 1 C5 1.5 C5 .5 | G C5 1 B4 1 B4 1 B4 .5 B4 .5 | A7 B4 1 A4 1 A4 1 B4 1 | D7 A4 2 D5 2 |
    G B4 1 B4 1 B4 2 | G B4 1 B4 1 B4 2 | G B4 1 D5 1 G4 1.5 A4 .5 | G B4 4 |
    C C5 1 C5 1 C5 1.5 C5 .5 | G C5 1 B4 1 B4 1 B4 .5 B4 .5 | D7 D5 1 D5 1 C5 1 A4 1 | G G4 4`},
  {name: "We Wish You a Merry Christmas", bpm: 156, tune: `- D4 1 | G G4 1 G4 .5 A4 .5 G4 .5 F#4 .5 | C E4 1 E4 1 E4 1 |
    A7 A4 1 A4 .5 B4 .5 A4 .5 G4 .5 | D F#4 1 D4 1 D4 1 | B7 B4 1 B4 .5 C5 .5 B4 .5 A4 .5 | Em G4 1 E4 1 D4 .5 D4 .5 |
    D7 E4 1 A4 1 F#4 1 | G G4 3 | G G4 1 G4 1 G4 1 | D F#4 2 F#4 1 | Em G4 1 F#4 1 E4 1 | D D4 2 A4 1 |
    G B4 1 A4 .5 A4 .5 G4 1 | D D5 1 D4 1 D4 .5 D4 .5 | D7 E4 1 A4 1 F#4 1 | G G4 3`},
  {name: "Deck the Halls", bpm: 144, tune: `G D5 1.5 C5 .5 B4 1 A4 1 | G G4 1 A4 1 B4 1 G4 1 | D7 A4 .5 B4 .5 C5 .5 A4 .5 B4 1.5 A4 .5 |
    G G4 1 F#4 1 G4 2 | G D5 1.5 C5 .5 B4 1 A4 1 | G G4 1 A4 1 B4 1 G4 1 | D7 A4 .5 B4 .5 C5 .5 A4 .5 B4 1.5 A4 .5 |
    G G4 1 F#4 1 G4 2 | D A4 1.5 B4 .5 C5 1 A4 1 | G B4 1.5 C5 .5 D5 1 A4 1 | A7 B4 .5 C#5 .5 D5 1 E5 .5 F#5 .5 G5 1 |
    D F#5 1 E5 1 D5 2 | G D5 1.5 C5 .5 B4 1 A4 1 | G G4 1 A4 1 B4 1 G4 1 | C E5 .5 E5 .5 E5 .5 E5 .5 D5 1.5 C5 .5 |
    G B4 1 A4 1 G4 2`},
  {name: "O Christmas Tree", bpm: 92, tune: `- D4 1 | G G4 .75 G4 .25 G4 1 A4 1 | G B4 .75 B4 .25 B4 1.5 B4 .5 |
    D7 A4 .5 B4 .5 C5 1 F#4 1 | G A4 1 G4 1 D4 1 | G G4 .75 G4 .25 G4 1 A4 1 | G B4 .75 B4 .25 B4 1.5 B4 .5 |
    D7 A4 .5 B4 .5 C5 1 F#4 1 | G A4 1 G4 1 R .5 D5 .5 | G D5 .5 B4 .5 E5 1.5 D5 .5 | Am D5 .5 C5 .5 C5 1.5 C5 .5 |
    D7 C5 .5 A4 .5 D5 1.5 C5 .5 | G C5 .5 B4 .5 B4 1 D4 1 | G G4 .75 G4 .25 G4 1 A4 1 | G B4 .75 B4 .25 B4 1.5 B4 .5 |
    D7 A4 .5 B4 .5 C5 1 F#4 1 | G A4 1 G4 2`},
  {name: "Silent Night", bpm: 72, tune: `C G4 1.5 A4 .5 G4 1 | C E4 3 | C G4 1.5 A4 .5 G4 1 | C E4 3 | G D5 2 D5 1 | G B4 3 |
    C C5 2 C5 1 | C G4 3 | F A4 2 A4 1 | F C5 1.5 B4 .5 A4 1 | C G4 1.5 A4 .5 G4 1 | C E4 3 | F A4 2 A4 1 |
    F C5 1.5 B4 .5 A4 1 | C G4 1.5 A4 .5 G4 1 | C E4 3 | G D5 2 D5 1 | G7 F5 1.5 D5 .5 B4 1 | C C5 3 | C E5 3 |
    C C5 1.5 G4 .5 E4 1 | G7 G4 1.5 F4 .5 D4 1 | C C4 3 | C C4 3`},
  {name: "Joy to the World", bpm: 116, tune: `D D5 2 C#5 1.5 B4 .5 | G A4 3 G4 1 | D F#4 2 E4 2 | A7 D4 3 A4 1 | G B4 3 B4 1 |
    A C#5 3 C#5 1 | D D5 3 D5 1 | D D5 1 C#5 1 B4 1 A4 1 | D A4 1.5 G4 .5 F#4 1 D5 1 | D D5 1 C#5 1 B4 1 A4 1 |
    D A4 1.5 G4 .5 F#4 1 F#4 1 | D F#4 1 F#4 1 F#4 1 F#4 .5 G4 .5 | D A4 3 G4 .5 F#4 .5 | A7 E4 1 E4 1 E4 1 E4 .5 F#4 .5 |
    A G4 3 F#4 .5 E4 .5 | D D4 1 D5 2 B4 1 | D A4 1.5 G4 .5 F#4 1 G4 1 | A7 F#4 2 E4 2 | D D4 4`},
];
const STEP = {C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11};
const pitch = name => 12 * (Number(name.at(-1)) + 1) + STEP[name[0]] + (name[1] === "#" ? 1 : name[1] === "b" ? -1 : 0);
function chord(name) {
  if (name === "-") return null;
  const [, root, kind] = name.match(/^([A-G][#b]?)(m|7)?$/);
  const bass = pitch(root + "3");
  return [bass, ...(kind === "m" ? [3, 7] : kind === "7" ? [4, 10] : [4, 7]).map(n => bass + 12 + n)];
}
// Each song as bars of {chord, length, notes: [[pitch or 0, start, length]]}, read once.
export function bars(song) {
  return song.tune.split("|").map(bar => {
    const [name, ...rest] = bar.trim().split(/\s+/);
    const notes = [];
    let at = 0;
    for (let i = 0; i < rest.length; i += 2) {
      const length = Number(rest[i + 1]);
      notes.push([rest[i] === "R" ? 0 : pitch(rest[i]), at, length]);
      at += length;
    }
    return {chord: chord(name), length: at, notes};
  });
}

// The carols play through a small band (starlight-band.js): a recorded music box for the tune, soft piano broken
// chords and a string pad, in a hall. Its notes (about 1.1 MB, in starlight-notes/) load on the first Play; if they
// can't, the same band is made in code. onSong(name) says which carol is playing. choice: -1 plays the carols one
// after another, else that one again and again.
// A playable tree file carries the notes by name (starlight-keep.js), as its modules have no address to go from.
const NOTES = globalThis.TreeFiles ? "notes" : new URL("./starlight-notes", import.meta.url).href;
export const INSTRUMENTS = ["music_box", "acoustic_grand_piano", "string_ensemble_1"];
// The recorded notes are soft and the made-in-code band loud: these bring both to the old bells' loudness
// (measured as RMS over Jingle Bells, 2026-12-20: old bells .030, recorded ×4.5 = .031, code ×.5 = .029).
export const LOUD = {box: 4.5, synth: .5};

export function music(onChange, onSong = () => {}) {
  let ctx, master, room, track, timer, kit, loading, take;   // take: the gain the carol now playing goes through
  let playing = false, volume = .4, attempt = 0, choice = -1, song = 0, ends = 0;

  // The star's chime: three soft bells
  function bell(note, time, level) {
    const hz = 440 * 2 ** ((note - 69) / 12);
    for (const [ratio, strength, seconds] of [[1, 1, 2.3], [2.01, .17, .8], [5.4, .055, .33]]) {
      const osc = ctx.createOscillator(), envelope = ctx.createGain();
      osc.frequency.value = hz * ratio;
      envelope.gain.setValueAtTime(0, time);
      envelope.gain.linearRampToValueAtTime(level * strength, time + .008);
      envelope.gain.exponentialRampToValueAtTime(.00001, time + seconds);
      osc.connect(envelope).connect(room.input);
      osc.start(time);
      osc.stop(time + seconds);
    }
  }

  function band() {
    loading ||= Promise.all(INSTRUMENTS.map(i => notes(ctx, NOTES, i)))
      .then(([lead, piano, strings]) => lead.size && piano.size && strings.size ? {leadName: "music_box", lead, piano, strings} : {synth: true},
            () => ({synth: true}));
    return loading;
  }

  // Each carol is scheduled whole on the audio clock, so drawing or hand tracking can't change the tempo; the next
  // one is set up a second before this one ends (with a breath between them, perform's tail).
  function next() {
    take = ctx.createGain();
    take.gain.value = kit.synth ? LOUD.synth : LOUD.box;
    take.connect(room.input);
    onSong(SONGS[song].name);
    ends = perform(ctx, take, SONGS[song], Math.max(ends, ctx.currentTime + .1), kit);
    if (choice < 0) song = (song + 1) % SONGS.length;
    timer = setTimeout(next, (ends - ctx.currentTime - 1) * 1000);
  }
  function hush() {   // silence what's scheduled, at once, even while paused
    if (!take) return;
    const old = take;
    take = null;
    old.gain.setValueAtTime(0, ctx.currentTime);
    setTimeout(() => old.disconnect(), 50);
    ends = 0;
  }

  function choose(i) {   // -1: all the carols in turn
    choice = i;
    song = i < 0 ? 0 : i;
    clearTimeout(timer);
    if (ctx) hush();
    if (playing && !track && kit) next();
  }

  function pause(message = "") {
    attempt++;
    playing = false;
    clearTimeout(timer);
    track?.pause();
    ctx?.suspend();
    onChange(false, message);
  }

  async function play() {
    const id = ++attempt;
    try {
      // An iPhone on silent mutes a page's sound unless the page says it's playing music, as a video does (the
      // owner, 2026-12-20: "her phone tap music button, but no music"). Safari 17 and later read this.
      if (navigator.audioSession) navigator.audioSession.type = "playback";
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      room ||= hall(ctx);
      if (!master) {
        master = ctx.createGain();
        master.gain.value = volume;
        master.connect(ctx.destination);
        room.output.disconnect();
        room.output.connect(master);
        if (track) ctx.createMediaElementSource(track).connect(master);
      }
      playing = true;
      onChange(true, "");
      await Promise.all([ctx.resume(), track?.play()]);
      if (id !== attempt || track) return;
      kit ||= await band();   // the first Play waits for the notes
      if (id !== attempt) return;
      if (take && ends > ctx.currentTime + 1) timer = setTimeout(next, (ends - ctx.currentTime - 1) * 1000);
      else next();
    } catch {
      if (id === attempt) pause(track ? "Try another song or use the music box." : "Music is unavailable in this browser.");
    }
  }

  function setFile(file) {
    const resume = playing;
    pause();
    if (ctx) hush();
    master?.disconnect();
    master = null;
    song = Math.max(choice, 0);
    if (track) {
      track.onerror = null;
      URL.revokeObjectURL(track.src);
      track = null;
    }
    if (file) {
      track = new Audio();
      track.loop = true;
      track.onerror = () => pause("Try another song or use the music box.");
      track.src = URL.createObjectURL(file);
    }
    if (resume) play();
  }

  function setVolume(value) {
    volume = Math.max(0, Math.min(1, Number(value)));
    if (master) master.gain.setTargetAtTime(volume, ctx.currentTime, .02);
  }

  function chime() {
    if (playing && room) [81, 86, 90].forEach((note, i) => bell(note, ctx.currentTime + i * .09, .12));
  }

  return {toggle: () => playing ? pause() : play(), pause: () => pause(), setVolume, setFile, chime, choose};
}
