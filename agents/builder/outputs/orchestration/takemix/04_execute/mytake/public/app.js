(() => {
  const all = window.MYTAKE_STRINGS || {};
  const lang = (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
  const strings = all[lang] || all.en || {};
  const form = document.getElementById("sign-in-form");
  const input = document.getElementById("key");
  const signOut = document.getElementById("sign-out");
  const status = document.getElementById("status");

  document.documentElement.lang = lang;
  for (const element of document.querySelectorAll("[data-string]")) {
    const key = element.getAttribute("data-string");
    if (strings[key]) element.textContent = strings[key];
  }

  async function refresh() {
    try {
      const response = await fetch("/api/me");
      if (!response.ok) throw new Error("failed");
      const me = await response.json();
      if (me.signed_in) {
        form.hidden = true;
        signOut.hidden = false;
        status.textContent = strings.signedIn || "";
      } else {
        form.hidden = false;
        signOut.hidden = true;
        status.textContent = strings.signedOut || "";
      }
    } catch {
      form.hidden = true;
      signOut.hidden = true;
      status.textContent = "";
    }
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
        await refresh();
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
    try {
      await fetch("/api/logout", { method: "POST" });
    } catch {
      // Still refresh the sign-in state below.
    }
    await refresh();
  });

  refresh();
})();
