// "Use this" starts a reel on this computer. app.js calls create() and uses the four methods.
(() => {
  const POLL_MS = 2000;
  const TRIES = 3;

  function create({ strings, buttons, changed }) {
    const byId = (id) => document.getElementById(id);
    const status = byId("reel-status");
    const result = byId("reel-result");
    const fields = ["reel-title", "reel-author", "reel-hook", "reel-transcript"].map(byId);
    const points = byId("reel-points");
    // Every new link, restore and hide gets a number; answers for an older number are dropped.
    let turn = 0;
    let timer;
    let working = false;
    let sending = false;
    // True once this address answered that it has no reel route.
    let missing = false;
    let lost = 0;

    const has = (key) => Object.prototype.hasOwnProperty.call(strings, key);
    const say = (code) => (has(`reel_${code}`) ? strings[`reel_${code}`] : strings.reel_internal);

    function setWorking(value) {
      working = value;
      for (const button of buttons) {
        if (value) button.setAttribute("aria-disabled", "true");
        else button.removeAttribute("aria-disabled");
      }
    }

    function clearResult() {
      result.hidden = true;
      for (const field of fields) field.textContent = "";
      points.replaceChildren();
    }

    function reset() {
      turn += 1;
      clearTimeout(timer);
      sending = false;
      lost = 0;
      setWorking(false);
      status.textContent = "";
      clearResult();
      changed();
    }

    function finish(message) {
      clearTimeout(timer);
      setWorking(false);
      status.textContent = message;
      changed();
    }

    function show(reel) {
      const [title, author, hook, transcript] = fields;
      title.textContent = reel.title || strings.emptyField;
      author.textContent = reel.author || strings.emptyField;
      hook.textContent = reel.hook || strings.emptyField;
      transcript.textContent = reel.transcript || strings.reel_no_speech;
      points.replaceChildren(...(reel.points || []).map((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        return item;
      }));
      result.hidden = false;
      finish(strings.reelDone);
    }

    function wait(mine) {
      setWorking(true);
      status.textContent = strings.reelWorking;
      timer = setTimeout(() => poll(mine), POLL_MS);
      changed();
    }

    async function ask(init) {
      try {
        const response = await fetch("/api/reel", init);
        if (response.status === 404) missing = true;
        else if (response.status === 200) missing = false;
        const data = await response.json();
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
        else if (data.status === "done" && data.reel) show(data.reel);
        else finish(say(data.status === "failed" ? data.reason_code : "stopped"));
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

    async function send(text) {
      if (working || sending) return;
      reset();
      const mine = turn;
      sending = true;
      const { code, data } = await ask({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text })
      });
      if (mine !== turn) return;
      sending = false;
      // No such route here (MyTake opened online): the button only does what it did before.
      if (code === 404) return changed();
      if (code === 200 && data.status === "working") wait(mine);
      else if (data.status === "failed") finish(say(data.reason_code));
      else finish(say(data.error || data.status));
    }

    // After a reload or a sign-in. Says nothing unless there is a reel to speak of.
    async function restore() {
      if (working || sending) return;
      reset();
      const mine = turn;
      const { code, data } = await ask();
      if (mine !== turn) return;
      if (code === 404) changed();
      if (code !== 200) return;
      if (data.status === "working") wait(mine);
      else if (data.status === "done" && data.reel) show(data.reel);
      else if (data.status === "failed") finish(say(data.reason_code));
    }

    return {
      send,
      restore,
      hide: reset,
      working: () => working,
      missing: () => missing,
      showing: () => status.textContent !== ""
    };
  }

  window.MYTAKE_REEL = { create };
})();
