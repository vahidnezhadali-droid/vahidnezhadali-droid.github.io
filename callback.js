"use strict";
// Capture before removing query values from the visible address/history.
// The initial HTTPS request is still processed by the hosting provider.
let callbackAddress = window.location.href;
const parameters = new URLSearchParams(window.location.search);
window.history.replaceState(null, "", window.location.pathname);
window.addEventListener("DOMContentLoaded", () => {
  const status = document.getElementById("status");
  const button = document.getElementById("copy");
  const fallback = document.getElementById("fallback");
  const valid = parameters.getAll("state").length === 1 &&
    parameters.get("state") &&
    ((parameters.getAll("code").length === 1 && parameters.get("code")) ||
      parameters.has("error")) &&
    !new URL(callbackAddress).hash;
  if (!valid) {
    callbackAddress = "";
    status.textContent = "No valid authorization result is present. Start auth login in your local terminal.";
    return;
  }
  status.textContent = "Copy the result below, then return to your local terminal to finish signing in.";
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(callbackAddress);
      status.textContent = "Copied. Paste into your local terminal now, then close this tab.";
    } catch {
      fallback.value = callbackAddress;
      fallback.hidden = false;
      fallback.focus();
      fallback.select();
      status.textContent = "Clipboard access was unavailable. Copy the selected text into your local terminal.";
    }
  });
});
