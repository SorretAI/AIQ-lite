(() => {
  const all = window.MYTAKE_STRINGS || {};
  const lang = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  const strings = all[lang] || all.en || {};
  const byId = (id) => document.getElementById(id);
  const form = byId("sign-in-form");
  const input = byId("key");
  const signOut = byId("sign-out");
  const status = byId("status");
  const tryAgain = byId("try-again");
  const signedOutShare = byId("signed-out-share");
  const signedInPart = byId("signed-in-part");
  const signedInHeading = byId("signed-in-heading");
  const sharedEmpty = byId("shared-empty");
  const sharedFields = byId("shared-fields");
  const sharedTitle = byId("shared-title");
  const sharedText = byId("shared-text");
  const sharedUrl = byId("shared-url");
  const sharedRefused = byId("shared-refused");
  const useShared = byId("use-shared");
  const copyShared = byId("copy-shared");
  const clearShared = byId("clear-shared");
  const copyStatus = byId("copy-status");
  const pasteText = byId("paste-text");
  const usePaste = byId("use-paste");
  const shareLost = byId("share-lost");
  const checkCaller = byId("check-caller");
  const checkerStatus = byId("checker-status");
  const STORAGE_KEY = "mytake-shared";
  // Set when the helper took the stored item's link after Use this.
  const USED_KEY = "mytake-used";
  const SHARE_TIMEOUT = 3000;

  let signedIn = false;
  let offline = false;
  let shared = null;
  let lost = false;
  const reel = window.MYTAKE_REEL.create({
    strings,
    buttons: [usePaste, useShared],
    changed: () => {
      showClear();
      showUseShared();
    }
  });

  function showClear() {
    clearShared.hidden = !signedIn || !(shared || lost || reel.showing());
  }

  // Hidden without a reel route: the item is already on the page, so a click would show nothing.
  function showUseShared() {
    useShared.hidden = !signedIn || !(shared && shared.ok === true) || reel.missing();
  }

  copyShared.setAttribute("aria-label", strings.copyArrived);
  document.documentElement.lang = lang;
  for (const element of document.querySelectorAll("[data-string]")) {
    const key = element.getAttribute("data-string");
    if (strings[key]) element.textContent = strings[key];
  }

  function readStored() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      if (parsed.ok === true && parsed.item && typeof parsed.item === "object") {
        return {
          ok: true,
          item: {
            title: typeof parsed.item.title === "string" ? parsed.item.title : "",
            text: typeof parsed.item.text === "string" ? parsed.item.text : "",
            url: typeof parsed.item.url === "string" ? parsed.item.url : ""
          }
        };
      }
      if (parsed.ok === false && typeof parsed.code === "string") {
        return { ok: false, code: parsed.code };
      }
      if (
        typeof parsed.title === "string" ||
        typeof parsed.text === "string" ||
        typeof parsed.url === "string"
      ) {
        return {
          ok: true,
          item: {
            title: typeof parsed.title === "string" ? parsed.title : "",
            text: typeof parsed.text === "string" ? parsed.text : "",
            url: typeof parsed.url === "string" ? parsed.url : ""
          }
        };
      }
    } catch {
      // Storage can be unavailable; a missing item is the same as none.
    }
    return null;
  }

  function saveStored(result) {
    try {
      sessionStorage.removeItem(USED_KEY);
      if (!result) {
        sessionStorage.removeItem(STORAGE_KEY);
      } else if (result.ok === true) {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result.item));
      } else {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ok: false, code: result.code }));
      }
    } catch {
      // Storage can be unavailable; the page still works for this visit.
    }
  }

  function markUsed() {
    try {
      sessionStorage.setItem(USED_KEY, "1");
    } catch {
      // Without storage a reload puts the result under the paste box.
    }
  }

  const usedIfTaken = (taken) => {
    if (taken) markUsed();
  };

  function wasUsed() {
    try {
      return sessionStorage.getItem(USED_KEY) !== null;
    } catch {
      return false;
    }
  }

  function cleanAddress() {
    try {
      const url = new URL(location.href);
      url.searchParams.delete("shared");
      const next = url.pathname + (url.search ? url.search : "") + url.hash;
      history.replaceState(null, "", next);
    } catch {
      try {
        history.replaceState(null, "", "/");
      } catch {
        // Nothing else to clean.
      }
    }
  }

  function askWorker() {
    return new Promise((resolve) => {
      let done = false;
      let timer;
      const finish = (value) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(value && typeof value === "object" ? value : null);
      };
      timer = setTimeout(() => finish(null), SHARE_TIMEOUT);
      try {
        if (!navigator.serviceWorker || !navigator.serviceWorker.ready) {
          finish(null);
          return;
        }
        Promise.resolve(navigator.serviceWorker.ready)
          .then((registration) => {
            const worker = (registration && registration.active) || navigator.serviceWorker.controller;
            if (!worker) {
              finish(null);
              return;
            }
            const channel = new MessageChannel();
            channel.port1.onmessage = (event) => finish(event.data);
            worker.postMessage({ type: "take-share" }, [channel.port2]);
          })
          .catch(() => finish(null));
      } catch {
        finish(null);
      }
    });
  }

  function refusedMessage(code) {
    const keys = {
      has_file: "refusedHasFile",
      repeated: "refusedRepeated",
      unknown_field: "refusedUnknownField",
      too_large: "refusedTooLarge",
      too_long: "refusedTooLong",
      bad_share: "refusedBadShare",
      empty: "refusedEmpty"
    };
    const key = keys[code];
    return (key && strings[key]) || strings.shareRefused || "";
  }

  function displayField(value) {
    return value.trim() === "" ? strings.emptyField || "" : value;
  }

  function renderShareView() {
    const hasWaiting = shared !== null;
    const showSignedOut = !signedIn && hasWaiting && !offline;
    signedOutShare.hidden = !showSignedOut;
    signedOutShare.textContent = showSignedOut ? strings.signInToSee || "" : "";
    signedInPart.hidden = !signedIn;
    shareLost.textContent = lost
      ? (signedIn ? strings.shareLost || "" : strings.shareLostSignedOut || "")
      : "";
    if (!signedIn) {
      sharedEmpty.hidden = false;
      sharedEmpty.textContent = strings.nothingShared || "";
      sharedFields.hidden = true;
      sharedRefused.textContent = "";
      sharedTitle.textContent = "";
      sharedText.textContent = "";
      sharedUrl.textContent = "";
      useShared.hidden = true;
      copyShared.hidden = true;
      clearShared.hidden = true;
      copyStatus.textContent = "";
      return;
    }

    const hasItem = Boolean(shared && shared.ok === true);
    const isRefused = Boolean(shared && shared.ok === false);
    sharedEmpty.hidden = Boolean(shared);
    sharedEmpty.textContent = strings.nothingShared || "";
    sharedFields.hidden = !hasItem;
    if (hasItem) {
      sharedTitle.textContent = displayField(shared.item.title);
      sharedText.textContent = displayField(shared.item.text);
      // Preview a link embedded in the text without changing the original share.
      const { url, text } = shared.item;
      sharedUrl.textContent = displayField(url.trim() ? url : window.MYTAKE_REEL.preview(text));
    } else {
      sharedTitle.textContent = "";
      sharedText.textContent = "";
      sharedUrl.textContent = "";
    }
    sharedRefused.textContent = isRefused ? refusedMessage(shared.code) : "";
    showUseShared();
    copyShared.hidden = !hasItem;
    showClear();
    pasteText.hidden = false;
    usePaste.hidden = false;
  }

  async function refresh(focusTarget) {
    try {
      const response = await fetch("/api/me");
      if (!response.ok) throw new Error("failed");
      const me = await response.json();
      offline = false;
      tryAgain.hidden = true;
      if (me.signed_in) {
        signedIn = true;
        form.hidden = true;
        signOut.hidden = false;
        status.textContent = strings.signedIn || "";
      } else {
        signedIn = false;
        form.hidden = false;
        signOut.hidden = true;
        status.textContent = strings.signedOut || "";
      }
    } catch {
      offline = true;
      signedIn = false;
      form.hidden = true;
      signOut.hidden = true;
      tryAgain.hidden = false;
      status.textContent = strings.connectFailed || "";
    }
    renderShareView();
    // Until the helper took the shared item's link, an earlier result is about another link.
    const used = Boolean(shared && shared.ok === true) && wasUsed();
    if (signedIn) reel.restore(byId(used ? "reel-by-shared" : "reel-by-paste"));
    else reel.hide();
    if (focusTarget === "heading" && signedIn) {
      if (signedInHeading) signedInHeading.focus();
    } else if (focusTarget === "key" && !signedIn && !offline) {
      input.focus();
    }
  }

  async function init() {
    let sharedParam = null;
    try {
      sharedParam = new URLSearchParams(location.search).get("shared");
    } catch {
      sharedParam = null;
    }
    shared = readStored();
    if (sharedParam === "lost") {
      lost = true;
      shared = null;
      saveStored(null);
      cleanAddress();
    } else if (sharedParam === "1") {
      cleanAddress();
      const result = await askWorker();
      if (result && result.ok === true && result.item && typeof result.item === "object") {
        shared = {
          ok: true,
          item: {
            title: typeof result.item.title === "string" ? result.item.title : "",
            text: typeof result.item.text === "string" ? result.item.text : "",
            url: typeof result.item.url === "string" ? result.item.url : ""
          }
        };
        lost = false;
        saveStored(shared);
      } else if (result && result.ok === false && typeof result.code === "string") {
        shared = { ok: false, code: result.code };
        lost = false;
        saveStored(shared);
      } else {
        lost = true;
        shared = null;
        saveStored(null);
      }
    }
    await refresh(null);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: input.value })
      });
      if (response.ok) {
        input.value = "";
        await refresh("heading");
      } else if (response.status === 401) {
        status.textContent = strings.wrongKey || "";
      } else if (response.status === 429) {
        status.textContent = strings.tooManyTries || "";
      } else {
        status.textContent = strings.failed || "";
      }
    } catch {
      status.textContent = strings.failed || "";
    }
  });

  signOut.addEventListener("click", async () => {
    reel.hide();
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {
      // Still refresh the sign-in state below.
    }
    shared = null;
    lost = false;
    saveStored(null);
    pasteText.value = "";
    copyStatus.textContent = "";
    checkerStatus.textContent = "";
    await refresh("key");
  });

  copyShared.addEventListener("click", async () => {
    if (!shared || shared.ok !== true) return;
    try {
      const payload = JSON.stringify({
        title: shared.item.title,
        text: shared.item.text,
        url: shared.item.url
      });
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("no clipboard");
      }
      await navigator.clipboard.writeText(payload);
      copyStatus.textContent = strings.copied || "";
    } catch {
      copyStatus.textContent = strings.copyFailed || "";
    }
  });

  clearShared.addEventListener("click", () => {
    shared = null;
    lost = false;
    saveStored(null);
    pasteText.value = "";
    copyStatus.textContent = "";
    reel.hide();
    renderShareView();
    pasteText.focus();
  });

  usePaste.addEventListener("click", () => {
    if (reel.working()) return;
    const text = pasteText.value;
    if (text.trim() === "") {
      copyStatus.textContent = strings.pasteFirst || "";
      return;
    }
    shared = {
      ok: true,
      item: { title: "", text, url: "" }
    };
    lost = false;
    saveStored(shared);
    copyStatus.textContent = strings.textAdded || "";
    renderShareView();
    reel.send(text, byId("reel-by-paste")).then(usedIfTaken).catch(() => {});
  });

  useShared.addEventListener("click", () => {
    if (reel.working() || !shared || shared.ok !== true) return;
    const { title, text, url } = shared.item;
    const parts = text.trim() === "" ? [] : [text];
    if (url.trim() !== "" && !text.includes(url.trim())) parts.push(url);
    const send = parts.join("\n") || (title.trim() === "" ? "" : title);
    if (send === "") {
      copyStatus.textContent = strings.pasteFirst || "";
      return;
    }
    copyStatus.textContent = "";
    reel.send(send, byId("reel-by-shared")).then(usedIfTaken).catch(() => {});
  });

  tryAgain.addEventListener("click", () => {
    refresh(null).catch(() => {});
  });

  checkCaller.addEventListener("click", async () => {
    checkerStatus.textContent = "";
    try {
      const response = await fetch("/api/caller-check", {
        headers: { "CF-Connecting-IP": "203.0.113.7" }
      });
      if (response.status === 403) {
        let ownJson = false;
        try {
          const data = await response.json();
          if (data && typeof data === "object" && typeof data.error === "string") ownJson = true;
        } catch {
          ownJson = false;
        }
        checkerStatus.textContent = ownJson
          ? strings.callerUnknown || ""
          : strings.callerGood || "";
        return;
      }
      if (!response.ok) {
        checkerStatus.textContent = strings.callerUnknown || "";
        return;
      }
      const data = await response.json();
      if (data && data.made_up_accepted === true) {
        checkerStatus.textContent = strings.callerUnsafe || "";
      } else if (data && data.present === true && data.made_up_accepted === false) {
        checkerStatus.textContent = strings.callerGood || "";
      } else {
        checkerStatus.textContent = strings.callerUnknown || "";
      }
    } catch {
      checkerStatus.textContent = strings.callerUnknown || "";
    }
  });

  init().catch(() => {});

  if (typeof navigator !== "undefined" && navigator.serviceWorker && typeof navigator.serviceWorker.register === "function") {
    try {
      const registration = navigator.serviceWorker.register("/sw.js", { type: "module" });
      if (registration && typeof registration.catch === "function") registration.catch(() => {});
    } catch {
      // A missing service worker breaks nothing.
    }
  }
})();
