// Hands a GitHub issue or pull request on to Deskbar. https://deskbar.app/new#<thread URL>
// becomes deskbar://new/<thread URL, percent-encoded>, which Deskbar registers on the PC as a
// URL protocol and answers by starting a new task for that thread. See the comment at the top
// of index.html; the sibling /task/ page does the same for an existing task's id.
(function () {
  "use strict";

  var heading = document.getElementById("heading");
  var status = document.getElementById("status");
  var button = document.getElementById("open");
  var thread = "";
  try {
    thread = decodeURIComponent(location.hash.replace(/^#/, "")).trim();
  } catch (e) {
    thread = "";
  }

  // Only an issue or pull request of a repository on github.com goes on, so this page cannot
  // be used to send other text to the protocol handler. The pattern allows no query, no
  // fragment, no trailing path and no user info, and "/" in the owner or repo name cannot
  // happen, so the whole string is one plain thread URL.
  if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/(issues|pull)\/\d+$/i.test(thread)) {
    heading.textContent = "This link is not complete";
    status.textContent = "This link does not name a GitHub issue or pull request.";
    // Removed rather than hidden: site.css gives .button display: inline-flex, which beats the hidden attribute.
    button.remove();
    return;
  }

  var target = "deskbar://new/" + encodeURIComponent(thread);
  // The link text is set with textContent, never as markup, and the href is the validated
  // https URL, so nothing from the fragment is interpreted as HTML.
  var link = document.getElementById("thread");
  link.href = thread;
  link.textContent = thread.replace(/^https:\/\/github\.com\//i, "");
  status.lastChild.textContent = ". If Deskbar did not open, use the button below.";
  // The button is the way back if the browser's own prompt was dismissed.
  button.href = target;

  // Straight away, the way a short link forwards. The browser asks before it starts
  // Deskbar the first time, and can remember the answer for deskbar.app.
  location.href = target;
})();
