// The card's play view on a TV or a phone, like the Gesture Tree (the owner, 2026-12-20: "hide all the function
// buttons when there are no movement for 5 sec ... add the similar music list ... add full screen ... so people can
// put it on TV"). After 5 s with no move, tap or key, the buttons, the hint and the cursor fade (card.css). Full
// screen shows just the card: a laptop until the mouse moves, a phone (an iPhone fills the page, as it can't go full
// screen) until a tap. The music box plays the Gesture Tree's carols (starlight-music.js, loaded on the first open).
(() => {
  const $ = id => document.getElementById(id);
  const body = document.body, playing = () => body.classList.contains("is-playing");
  const touch = matchMedia("(pointer: coarse)").matches;
  const src = document.currentScript?.src;
  const symbol = (el, id) => el.querySelector("use").setAttribute("href", "#" + id);
  const full = $("fullScreen"), musicBtn = $("musicBtn"), tunes = $("tunes"), status = $("musicStatus");

  let noteTimer;
  function say(text) {
    $("screenNote").textContent = text;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { $("screenNote").textContent = ""; }, 3500);
  }

  // Resting: the buttons fade until the pointer moves a few pixels, a tap or a key. A menu, a dialog or a card
  // still waiting to be opened keeps them.
  let only = false, idleTimer, quietUntil = 0, lastX, lastY;
  function wake() {
    clearTimeout(idleTimer);
    if (only) return;
    body.classList.remove("idle");
    if (playing()) idleTimer = setTimeout(rest, 5000);
  }
  function rest(now) {
    if (!playing()) return;
    const busy = body.classList.contains("awaiting") || document.querySelector("#maker dialog[open], #playTop [aria-expanded=true]");
    if (busy && now !== true) return wake();
    if (now === true) quietUntil = performance.now() + 700;
    body.classList.add("idle");
  }
  function setOnly(on) {
    only = on;
    body.classList.toggle("only", on);
    if (on) say("Tap the card to bring back the buttons.");
    else wake();
  }
  // A move counts once the pointer is 6 px from where it last woke the buttons, so a still mouse's jitter doesn't, and a
  // slow one does: measured from the last event, a pull in 4 px steps never woke them (UAT row 815).
  addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const moved = lastX === undefined || Math.hypot(event.clientX - lastX, event.clientY - lastY) > 6;
    if (!moved || performance.now() <= quietUntil) return;
    lastX = event.clientX; lastY = event.clientY;
    wake();
  }, {capture: true, passive: true});
  let down;
  addEventListener("pointerdown", event => {
    down = {x: event.clientX, y: event.clientY, t: performance.now()};
    wake();
  }, {capture: true, passive: true});
  addEventListener("pointerup", event => {   // a tap, not a drag that turns the card, brings the buttons back
    if (only && down && Math.hypot(event.clientX - down.x, event.clientY - down.y) < 10 && performance.now() - down.t < 450) setOnly(false);
    else wake();  // the end of a pull or a turn starts the 5 s again
  }, {capture: true, passive: true});
  for (const type of ["keydown", "wheel"]) addEventListener(type, wake, {capture: true, passive: true});

  full.hidden = !document.fullscreenEnabled && !touch;
  full.onclick = async () => {
    if (document.fullscreenElement) return document.exitFullscreen().catch(() => {});
    if (touch) setOnly(true);
    try {
      if (document.fullscreenEnabled) await document.documentElement.requestFullscreen();
    } catch { if (!touch) return say("Full screen isn’t available here."); }
    rest(true);
  };
  document.addEventListener("fullscreenchange", () => {
    const on = Boolean(document.fullscreenElement);
    symbol(full, on ? "leave-full" : "go-full");
    full.title = on ? "Exit full screen" : "Full screen";
    full.setAttribute("aria-label", full.title);
    if (!on && only) setOnly(false);
  });

  // The music box: Play or Pause, the carols (all in turn, or one again and again), and the chimes as you play.
  let sound, songs, choice = -1, on = false, loading;
  const offline = !src || !/^https?:/.test(src);   // the playable file saved to keep has no music box
  function load() {
    loading ||= import(new URL("./starlight-music.js", src).href).then(({music, SONGS}) => {
      songs = SONGS;
      sound = music((now, error) => {
        on = now;
        musicBtn.classList.toggle("on", now);
        symbol($("playMusic"), now ? "pause" : "play");
        $("playMusic").querySelector("span").textContent = now ? "Pause music" : "Play music";
        if (error) status.textContent = error;
        else if (!now) status.textContent = "";
      }, name => { if (on) status.textContent = "Playing " + name; });
      $("carols").innerHTML = [["-1", "All carols, in turn"], ...SONGS.map((song, i) => [String(i), song.name])]
        .map(([value, name]) => `<button role="menuitemradio" aria-checked="${value === "-1"}" data-carol="${value}"><span>${name}</span></button>`).join("");
    }, () => {
      status.textContent = "Music is unavailable here.";
      $("playMusic").hidden = true;
    });
    return loading;
  }
  if (offline) {
    $("playMusic").hidden = $("carolsLabel").hidden = true;
    musicBtn.setAttribute("aria-label", "Chimes");
    musicBtn.title = "Chimes";
  }
  $("playMusic").onclick = () => sound?.toggle();
  $("carols").onclick = event => {
    const pick = event.target.closest("[data-carol]");
    if (!pick || !sound) return;
    choice = Number(pick.dataset.carol);
    for (const item of $("carols").children) item.setAttribute("aria-checked", String(item === pick));
    sound.choose(choice);
    if (!on) sound.toggle();
  };

  const items = () => [...tunes.querySelectorAll("[role^=menuitem]")].filter(item => !item.hidden);
  function close(focus) {
    if (tunes.hidden) return;
    tunes.hidden = true;
    musicBtn.setAttribute("aria-expanded", "false");
    if (focus) musicBtn.focus();
  }
  musicBtn.onclick = async () => {
    if (!tunes.hidden) return close(true);
    tunes.hidden = false;
    musicBtn.setAttribute("aria-expanded", "true");
    if (!offline) await load();
    if (!tunes.hidden) items()[0]?.focus();
  };
  tunes.addEventListener("keydown", event => {
    const all = items(), at = all.indexOf(document.activeElement);
    const to = {ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: all.length - 1}[event.key];
    if (to === undefined) return;
    event.preventDefault();
    all[(to + all.length) % all.length]?.focus();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !tunes.hidden) { event.preventDefault(); event.stopPropagation(); close(true); }
  }, true);
  document.addEventListener("pointerdown", event => {
    if (!tunes.hidden && !event.target.closest(".music-hold")) close(false);
  });

  // Back to the editor: out of full screen, buttons back, music off.
  let was = playing();
  new MutationObserver(() => {
    const now = playing();
    if (now === was) return;
    was = now;
    if (now) return wake();
    close(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (only) setOnly(false);
    body.classList.remove("idle");
    clearTimeout(idleTimer);
    if (on) sound.pause();
  }).observe(body, {attributes: true, attributeFilter: ["class"]});
  wake();
})();
