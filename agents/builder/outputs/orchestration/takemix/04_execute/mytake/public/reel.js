// "Use this" starts a reel on this computer. app.js calls create() and uses the four methods.
(() => {
  const POLL_MS = 2000;
  const TRIES = 3;
  const MAX_PASTED = 20000;
  // These kinds show a page's picture and text, not the video's fields.
  const PAGE_KINDS = ["news", "blog", "page", "post"];

  // This is only the address shown while waiting. The helper receives the whole
  // share, decides what to read and can replace this preview with its own link.
  function preview(text) {
    for (const [token] of text.matchAll(/https?:\/\/[^\s<>"]+/gi)) {
      // Keep balanced brackets in paths and drop surrounding punctuation.
      const excess = {};
      for (const [open, close] of ["()", "[]", "{}"]) {
        excess[close] = token.split(close).length - token.split(open).length;
      }
      let end = token.length;
      while (end) {
        const last = token[end - 1];
        if (excess[last] > 0) excess[last]--;
        else if (!/[.,;:!?*'`‘’“”«»…]/u.test(last)) break;
        end--;
      }
      const address = token.slice(0, end);
      if (URL.canParse(address)) return address;
    }
    return "";
  }

  const webLink = (value) => typeof value === "string" && /^https?:\/\/[^\s<>"]+$/i.test(value) && URL.canParse(value);
  const multiple = (value) => (value.match(/https?:\/\//gi) || []).length > 1;

  function create({ strings, buttons, changed }) {
    const byId = (id) => document.getElementById(id);
    const box = byId("reel-box");
    const status = byId("reel-status");
    const saveStatus = byId("save-status");
    const target = byId("reel-target");
    const selected = byId("reel-selected");
    const recover = byId("reel-recover");
    const original = byId("reel-original");
    const confirmLabel = byId("reel-confirm-label");
    const confirm = byId("reel-confirm");
    const wordCount = byId("reel-word-count");
    const paste = byId("reel-paste");
    const pasteText = byId("reel-paste-text");
    const saveText = byId("save-text");
    const result = byId("reel-result");
    const heading = byId("reel-heading");
    const page = byId("reel-page");
    const video = byId("reel-video");
    const picked = byId("reel-picked");
    const [title, author, date, text, hook, length, transcript] =
      ["title", "author", "date", "text", "hook", "length", "transcript"].map((name) => byId(`reel-${name}`));
    const anchor = byId("reel-link");
    const picture = byId("reel-picture");
    const points = byId("reel-points");
    const allButtons = [...buttons, saveText];
    // A save belongs only to this submission. A restore never reads a pending share.
    let source = "";
    // The line that is spoken to: under Save text from a press of it until the save has worked.
    let line = status;
    // Every new link, restore and hide gets a number; answers for an older number are dropped.
    let turn = 0;
    let timer;
    let working = false;
    // True once this address answered that it has no reel route.
    let missing = false;
    let lost = 0;

    const has = (key) => Object.prototype.hasOwnProperty.call(strings, key);
    const say = (code) => (has(`reel_${code}`) ? strings[`reel_${code}`] : strings.reel_internal);

    function setWorking(value) {
      working = value;
      original.readOnly = pasteText.readOnly = value;
      confirm.disabled = value;
      for (const button of allButtons) {
        if (value) button.setAttribute("aria-disabled", "true");
        else button.removeAttribute("aria-disabled");
      }
    }

    function clearResult() {
      result.hidden = true;
      heading.textContent = strings.reelHeading;
      for (const field of [title, author, date, text, hook, length, transcript, wordCount, anchor, picture]) field.textContent = "";
      anchor.removeAttribute("href");
      picture.removeAttribute("href");
      points.replaceChildren();
      page.hidden = true;
      video.hidden = false;
      picked.hidden = false;
    }

    function select(value, fromHelper = false) {
      const address = fromHelper ? (webLink(value) ? value : "") : preview(value);
      const needsConfirmation = Boolean(address) && !fromHelper && multiple(value);
      selected.textContent = address;
      target.hidden = !address;
      // Only an explicitly confirmed preview can replace a multi-link share.
      source = needsConfirmation ? address : value;
      if (!address) source = "";
      recover.hidden = Boolean(source);
      confirmLabel.hidden = !needsConfirmation;
      confirm.checked = false;
    }

    function clearPaste() {
      select("");
      original.value = "";
      saveStatus.textContent = "";
      line = status;
      paste.hidden = true;
      pasteText.value = "";
    }

    function reset() {
      turn += 1;
      clearTimeout(timer);
      lost = 0;
      setWorking(false);
      status.textContent = "";
      clearPaste();
      clearResult();
      changed();
    }

    function finish(message) {
      clearTimeout(timer);
      setWorking(false);
      line.textContent = message;
      changed();
    }

    function setLink(element, address, words) {
      const web = /^https?:/i.test(address || "");
      if (web) element.setAttribute("href", address);
      else element.removeAttribute("href");
      element.textContent = web ? words : strings.notGiven;
    }

    function show(reel, failed) {
      const kind = has(`kind_${reel.kind}`) ? strings[`kind_${reel.kind}`] : "";
      heading.textContent = [kind, reel.site].filter(Boolean).join(" · ") || strings.reelHeading;
      title.textContent = reel.title || strings.notGiven;
      author.textContent = reel.author || strings.notGiven;
      date.textContent = reel.date || strings.notGiven;
      setLink(anchor, reel.link, reel.link);
      setLink(picture, reel.picture, strings.reelOpenPicture);
      text.textContent = reel.text || strings.notGiven;
      const tooLong = reel.note === "too_long_for_transcript";
      // Only a video that was listened to can have "no speech": not after a failure, a long video, pasted text
      // or a page that only says it is a video (no length and no transcript).
      const unheard = Boolean(failed || tooLong || reel.text || (reel.seconds === null && !reel.transcript));
      hook.textContent = reel.hook || strings.notGiven;
      const list = reel.points && reel.points.length ? reel.points : [strings.notGiven];
      points.replaceChildren(...list.map((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        return item;
      }));
      const seconds = Math.round(reel.seconds);
      length.textContent = seconds > 0
        ? `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
        : strings.notGiven;
      transcript.textContent = reel.transcript
        || (tooLong ? say("too_long_for_transcript") : unheard ? strings.notGiven : strings.reel_no_speech);
      const count = reel.transcript?.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}’']*/gu)?.length;
      wordCount.textContent = count ? `${count} ${count === 1 ? strings.reelWord : strings.reelWords}` : "";
      const isPage = PAGE_KINDS.includes(reel.kind);
      page.hidden = !isPage && !reel.text && !reel.picture;
      video.hidden = isPage || Boolean(failed && !reel.kind);
      picked.hidden = unheard;
      result.hidden = false;
    }

    function done(reel) {
      // The paste part is about to be hidden: do not leave the focus inside it.
      const held = [original, pasteText, confirm, saveText].includes(document.activeElement);
      clearPaste();
      show(reel);
      if (held) heading.focus();
      finish(strings.reelDone);
    }

    // A failed answer to POST, poll or restore.
    function failed(data) {
      // A failed save must leave both the draft and its destination intact.
      if (line === status) {
        if (data.reel) show(data.reel, true);
        if (["sign_in_needed", "private"].includes(data.reason_code)) paste.hidden = false;
      }
      finish(say(data.reason_code));
    }

    function wait(mine) {
      setWorking(true);
      line.textContent = strings.reelWorking;
      timer = setTimeout(() => poll(mine), POLL_MS);
      changed();
    }

    async function ask(init) {
      const mine = turn;
      try {
        const response = await fetch("/api/reel", init);
        const data = await response.json();
        if (mine === turn) {
          if (response.status === 404) missing = true;
          else if (response.status === 200) missing = false;
          const address = data?.reel?.link || data?.link;
          if (line === status && (data?.status === "no_link" || data?.reason_code === "no_link")) select("");
          else if (line === status && address) select(address, true);
        }
        return { code: response.status, data: data || {} };
      } catch {
        return { code: 0, data: {} };
      }
    }

    async function poll(mine) {
      const { code, data } = await ask();
      if (mine !== turn) return;
      if (code === 200) {
        lost = 0;
        if (data.status === "working") wait(mine);
        else if (data.status === "done" && data.reel) done(data.reel);
        else if (data.status === "failed") failed(data);
        else finish(say("stopped"));
      } else if (code === 403) {
        finish(say("forbidden"));
      } else if (code === 404) {
        finish("");
      } else {
        lost += 1;
        if (lost < TRIES) timer = setTimeout(() => poll(mine), POLL_MS);
        else finish(say(data.error === "helper_off" ? "helper_off" : "internal"));
      }
    }

    // Moved only when needed, so the status line is not taken out of the page for nothing.
    function stand(place) {
      if (box.parentNode !== place) place.append(box);
    }

    // The line that follows a press can be off the screen.
    function reveal() {
      line.scrollIntoView?.({ block: "nearest" });
    }

    function refuse(message) {
      line.textContent = message;
      reveal();
    }

    // For a link and for pasted text. True only when the answer was "working".
    async function post(body) {
      const mine = turn;
      setWorking(true);
      line.textContent = strings.reelWorking;
      changed();
      reveal();
      const { code, data } = await ask({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (mine !== turn) return false;
      // No such route here (MyTake opened online): the button only does what it did before.
      if (code === 404) {
        if (line === status) select("");
        finish("");
        return false;
      }
      const taken = code === 200 && data.status === "working";
      if (taken) wait(mine);
      else if (data.status === "failed") failed(data);
      else finish(say(data.error || data.status));
      return taken;
    }

    async function send(value, place) {
      if (working) return false;
      reset();
      stand(place);
      select(value);
      return post({ text: value });
    }

    // The pasted text stays until the save has worked (done) or the reel is left (reset).
    saveText.addEventListener("click", () => {
      if (working || paste.hidden) return;
      const pasted = pasteText.value;
      const text = source || original.value.trim();
      line = saveStatus;
      if (pasted.trim() === "") refuse(strings.pasteFirst);
      else if (Array.from(pasted).length > MAX_PASTED) refuse(say("pasted_too_long"));
      else if (!source && (!webLink(text) || multiple(text))) refuse(strings.reelNeedLink);
      else if (!confirmLabel.hidden && !confirm.checked) refuse(strings.reelNeedConfirmation);
      else post({ text, pasted });
    });

    // After a reload or a sign-in. Says nothing unless there is a reel to speak of.
    async function restore(place) {
      if (working) return;
      reset();
      stand(place);
      const mine = turn;
      const { code, data } = await ask();
      if (mine !== turn) return;
      if (code === 404) changed();
      if (code !== 200) return;
      if (data.status === "working") wait(mine);
      else if (data.status === "done" && data.reel) done(data.reel);
      else if (data.status === "failed") failed(data);
    }

    return {
      send,
      restore,
      hide: reset,
      working: () => working,
      missing: () => missing,
      showing: () => status.textContent !== "" || saveStatus.textContent !== ""
    };
  }

  window.MYTAKE_REEL = { create, preview };
})();
