(function () {
  "use strict";

  const allEmails = window.MAILBOX_EMAILS || [];
  let sessionEmails = [];
  let processedEmails = {};
  let currentEmail = null;
  let pendingAfterTeach = null;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseAddress(addr) {
    const at = addr.lastIndexOf("@");
    if (at < 0) return { local: addr, domain: "" };
    return { local: addr.slice(0, at), domain: addr.slice(at + 1) };
  }

  function highlightAddress(addr) {
    const { local, domain } = parseAddress(addr);
    if (!domain) return escapeHtml(addr);
    return `${escapeHtml(local)}@<span class="domain-hl">${escapeHtml(domain)}</span>`;
  }

  function hostFromUrl(url) {
    try {
      return new URL(url).host;
    } catch {
      return "";
    }
  }

  function highlightUrl(url) {
    try {
      const u = new URL(url);
      const host = escapeHtml(u.host);
      const rest = escapeHtml(u.pathname + u.search + u.hash);
      const proto = escapeHtml(u.protocol + "//");
      return `${proto}<span class="domain-hl">${host}</span>${rest}`;
    } catch {
      return escapeHtml(url);
    }
  }

  function avatarColor(name) {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h + name.charCodeAt(i) * 17) % 360;
    return `hsl(${h}, 55%, 42%)`;
  }

  function showScreen(id) {
    ["splash-screen", "inbox-screen", "email-screen"].forEach((s) => {
      document.getElementById(s).classList.toggle("hidden", s !== id);
    });
  }

  function startNewSession() {
    sessionEmails = shuffle(allEmails).slice(0, 10);
    processedEmails = {};
    currentEmail = null;
    renderInbox();
  }

  function renderInbox() {
    const container = document.getElementById("email-list");
    container.innerHTML = "";
    sessionEmails.forEach((email) => {
      const processed = processedEmails[email.id];
      const hasAttach = email.attachments && email.attachments.length > 0;
      const row = document.createElement("div");
      row.className = "email-row" + (processed ? " done" : "");
      row.innerHTML = `
        <div class="row-avatar" style="background:${avatarColor(email.sender.displayName)}">${escapeHtml(email.sender.displayName[0])}</div>
        <div class="row-main">
          <div class="row-top">
            <div class="row-sender">${escapeHtml(email.sender.displayName)}</div>
            <div class="row-time">${escapeHtml(email.time)}</div>
          </div>
          <div class="row-subject">${escapeHtml(email.subject)}</div>
          <div class="row-preview">${escapeHtml(email.preview)}</div>
        </div>
        ${hasAttach && !processed ? '<i class="fa-solid fa-paperclip row-clip"></i>' : ""}
        ${processed ? `<span class="decision-pill ${processed.decision}">${processed.decision.toUpperCase()}</span>` : ""}
      `;
      row.addEventListener("click", () => openEmail(email));
      container.appendChild(row);
    });
    updateProgress();
  }

  function updateProgress() {
    const n = Object.keys(processedEmails).length;
    document.getElementById("progress-text").textContent = `${n} of 10 completed`;
  }

  function openEmail(email) {
    currentEmail = email;
    showScreen("email-screen");

    document.getElementById("sender-display").textContent = email.sender.displayName;
    document.getElementById("email-time").textContent = email.time;
    const avatar = document.getElementById("sender-avatar");
    avatar.style.background = avatarColor(email.sender.displayName);
    avatar.textContent = email.sender.displayName[0];
    document.getElementById("email-subject").textContent = email.subject;

    const bodyEl = document.getElementById("email-body");
    bodyEl.innerHTML = email.bodyHTML;
    bodyEl.querySelectorAll(".interactive").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const idx = Number(el.dataset.linkIdx);
        if (!Number.isNaN(idx) && email.links[idx]) showLinkSheet(email.links[idx]);
      });
    });

    renderChips(email);

    const processed = processedEmails[email.id];
    const actionBar = document.getElementById("action-bar");
    const banner = document.getElementById("processed-banner");
    if (processed) {
      actionBar.classList.add("hidden");
      banner.classList.remove("hidden");
      banner.innerHTML = `<i class="fa-solid ${processed.decision === "keep" ? "fa-check" : "fa-trash"}"></i>
        <span>You chose to <strong>${processed.decision}</strong> this message${processed.correct ? "" : " (incorrect)"}.</span>`;
    } else {
      actionBar.classList.remove("hidden");
      banner.classList.add("hidden");
    }
  }

  function renderChips(email) {
    const section = document.getElementById("chips-section");
    const links = email.links || [];
    const atts = email.attachments || [];
    if (!links.length && !atts.length) {
      section.innerHTML = "";
      return;
    }
    let html = "";
    if (links.length) {
      html += `<div class="chips-label">Links</div>`;
      links.forEach((link, i) => {
        html += `
          <button type="button" class="chip" data-kind="link" data-idx="${i}">
            <span class="chip-icon link"><i class="fa-solid fa-link"></i></span>
            <span class="chip-text">
              <div class="chip-title">${escapeHtml(link.displayText)}</div>
              <div class="chip-sub">${escapeHtml(hostFromUrl(link.href) || "Tap to inspect")}</div>
            </span>
          </button>`;
      });
    }
    if (atts.length) {
      html += `<div class="chips-label">Attachments</div>`;
      atts.forEach((att, i) => {
        html += `
          <button type="button" class="chip" data-kind="att" data-idx="${i}">
            <span class="chip-icon file"><i class="fa-solid fa-paperclip"></i></span>
            <span class="chip-text">
              <div class="chip-title">${escapeHtml(att.displayName)}</div>
              <div class="chip-sub">${escapeHtml((att.extension || "file").toUpperCase())} · tap to inspect</div>
            </span>
          </button>`;
      });
    }
    section.innerHTML = html;
    section.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const idx = Number(btn.dataset.idx);
        if (btn.dataset.kind === "link") showLinkSheet(email.links[idx]);
        else showAttachmentSheet(email.attachments[idx]);
      });
    });
  }

  function closeEmailView() {
    showScreen("inbox-screen");
    currentEmail = null;
    renderInbox();
  }

  function showSenderSheet() {
    if (!currentEmail) return;
    const s = currentEmail.sender;
    const reply = s.replyTo
      ? `<div class="field-block">
           <div class="field-label">Reply-To</div>
           <div class="addr-line">${highlightAddress(s.replyTo)}</div>
         </div>`
      : "";

    const tip =
      s.displayName && s.fromAddress
        ? "Compare the friendly name with the address after the @. They do not have to match — and when they do not, look closer."
        : "Check the domain after the @ carefully.";

    document.getElementById("sender-sheet-body").innerHTML = `
      <div class="field-block">
        <div class="field-label">From</div>
        <div style="font-weight:600;font-size:16px;margin-bottom:4px">${escapeHtml(s.displayName)}</div>
        <div class="addr-line">${highlightAddress(s.fromAddress)}</div>
      </div>
      ${reply}
      <button type="button" class="details-toggle" id="hdr-toggle">Show details</button>
      <div id="hdr-details" class="details-panel hidden">
        <div class="field-block">
          <div class="field-label">To</div>
          <div class="addr-line">you@company.co.th</div>
        </div>
        <div class="field-block">
          <div class="field-label">Subject</div>
          <div class="addr-line">${escapeHtml(currentEmail.subject)}</div>
        </div>
      </div>
      <div class="tip-box">${tip}</div>
    `;
    document.getElementById("hdr-toggle").onclick = function () {
      const panel = document.getElementById("hdr-details");
      const open = panel.classList.toggle("hidden");
      this.textContent = open ? "Show details" : "Hide details";
    };
    openSheet("sender-sheet");
  }

  function hideSenderSheet() {
    closeSheet("sender-sheet");
  }

  function linkTip(link) {
    switch (link.technique) {
      case "lookalike_host":
        return "The link text may look fine, but the website address (highlighted) is not the company you expect.";
      case "misleading_text":
        return "The blue text says one thing; the real URL goes somewhere else. Always check the host.";
      case "http_downgrade":
        return "This link uses http (not https). Official payment or login pages almost always use https.";
      case "ip_url":
        return "The link goes to a raw IP address instead of a company name — that is unusual for banks and vendors.";
      default:
        return "Confirm the highlighted website name matches who you think sent this email.";
    }
  }

  function showLinkSheet(link) {
    document.getElementById("inspect-title").textContent = "Link";
    document.getElementById("inspect-body").innerHTML = `
      <div class="compare-row">
        <div class="field-label">What the email shows</div>
        <div class="mono-box">${escapeHtml(link.displayText)}</div>
      </div>
      <div class="compare-row">
        <div class="field-label">Where it actually goes</div>
        <div class="mono-box">${highlightUrl(link.href)}</div>
      </div>
      <div class="tip-box">${linkTip(link)}</div>
    `;
    openSheet("inspect-sheet");
  }

  function attachmentTip(att) {
    switch (att.technique) {
      case "double_extension":
        return "Windows runs the last extension. A name like Invoice.pdf.exe is a program, not a PDF.";
      case "html_attachment":
        return "HTML files can open a fake login page in your browser. Real refunds rarely arrive this way.";
      case "macro_doc":
        return ".docm files can run macros (small programs). Be careful opening them from unexpected senders.";
      case "truncated":
        return "Long names can hide the real ending. Scroll or inspect to see the full filename — this one ends in .exe.";
      default:
        return "Check the real filename ending. Safe business documents are usually .pdf.";
    }
  }

  function showAttachmentSheet(att) {
    document.getElementById("inspect-title").textContent = "Attachment";
    document.getElementById("inspect-body").innerHTML = `
      <div class="compare-row">
        <div class="field-label">Shown as</div>
        <div class="mono-box">${escapeHtml(att.displayName)}</div>
      </div>
      <div class="compare-row">
        <div class="field-label">Full filename</div>
        <div class="mono-box">${escapeHtml(att.realName)}</div>
      </div>
      <div class="compare-row">
        <div class="field-label">What actually runs / opens</div>
        <div class="mono-box">.${escapeHtml(att.extension)}</div>
      </div>
      <div class="tip-box">${attachmentTip(att)}</div>
    `;
    openSheet("inspect-sheet");
  }

  function hideInspectSheet() {
    closeSheet("inspect-sheet");
  }

  function openSheet(id) {
    document.getElementById(id).classList.remove("hidden");
  }

  function closeSheet(id) {
    document.getElementById(id).classList.add("hidden");
  }

  function makeDecision(choice) {
    if (!currentEmail || processedEmails[currentEmail.id]) return;
    const isCorrect =
      (choice === "keep" && !currentEmail.isPhishing) ||
      (choice === "delete" && currentEmail.isPhishing);
    processedEmails[currentEmail.id] = { decision: choice, correct: isCorrect };
    showTeachBack(isCorrect, choice);
  }

  function showTeachBack(isCorrect, choice) {
    const email = currentEmail;
    const tb = email.teachBack || { correctWhy: "", missedSignals: [] };
    const signals = (tb.missedSignals || [])
      .map((s) => `<li>${escapeHtml(s)}</li>`)
      .join("");

    let body = `
      <div class="result-banner ${isCorrect ? "ok" : "bad"}">
        <i class="fa-solid ${isCorrect ? "fa-circle-check" : "fa-circle-xmark"}"></i>
        <span>${isCorrect ? "Correct" : "Not quite"} — you chose ${escapeHtml(choice)}</span>
      </div>
      <p style="margin:0 0 8px;font-size:15px;line-height:1.5">${escapeHtml(tb.correctWhy)}</p>
    `;
    if (!isCorrect && signals) {
      body += `<div class="field-label">Signals to notice</div><ul class="signal-list">${signals}</ul>`;
    } else if (isCorrect && signals) {
      body += `<div class="field-label">You may have noticed</div><ul class="signal-list">${signals}</ul>`;
    }

    document.getElementById("teach-body").innerHTML = body;
    pendingAfterTeach = () => {
      showScreen("inbox-screen");
      currentEmail = null;
      renderInbox();
      if (Object.keys(processedEmails).length === 10) {
        setTimeout(showScoreScreen, 350);
      }
    };
    openSheet("teach-sheet");
  }

  function hideTeachSheet() {
    closeSheet("teach-sheet");
    if (pendingAfterTeach) {
      const fn = pendingAfterTeach;
      pendingAfterTeach = null;
      fn();
    }
  }

  function showScoreScreen() {
    let correct = 0;
    const missed = [];
    sessionEmails.forEach((email) => {
      const p = processedEmails[email.id];
      if (!p) return;
      if (p.correct) correct++;
      else {
        const signal =
          (email.teachBack && email.teachBack.missedSignals && email.teachBack.missedSignals[0]) ||
          email.teachBack?.correctWhy ||
          "Review sender, links, and attachments.";
        missed.push({ subject: email.subject, signal });
      }
    });

    document.getElementById("score-number").textContent = `${correct}/10`;
    let message = "Keep practicing — check From domains, real link hosts, and file endings.";
    if (correct >= 9) message = "Excellent awareness. You spotted most of the risky signals.";
    else if (correct >= 7) message = "Solid work. Review the misses below before your next session.";
    else if (correct >= 5) message = "Getting there. Focus on domain lookalikes and attachment extensions.";
    document.getElementById("score-message").textContent = message;

    const review = document.getElementById("missed-review");
    if (missed.length) {
      review.innerHTML =
        `<h3>Missed signals</h3>` +
        missed
          .map(
            (m) =>
              `<div class="missed-item"><div class="subj">${escapeHtml(m.subject)}</div><div class="sig">${escapeHtml(m.signal)}</div></div>`
          )
          .join("");
    } else {
      review.innerHTML = `<h3>Missed signals</h3><div class="missed-item"><div class="sig">None — great session.</div></div>`;
    }

    document.getElementById("score-screen").classList.remove("hidden");
  }

  function restartTraining() {
    hideSenderSheet();
    hideInspectSheet();
    closeSheet("teach-sheet");
    document.getElementById("score-screen").classList.add("hidden");
    startNewSession();
    showScreen("inbox-screen");
  }

  function showWelcomeBackModal() {
    openSheet("welcome-back-sheet");
  }

  function hideWelcomeBackModal() {
    closeSheet("welcome-back-sheet");
  }

  function clearSessionProgress() {
    sessionEmails = [];
    processedEmails = {};
    currentEmail = null;
    document.getElementById("email-list").innerHTML = "";
    document.getElementById("progress-text").textContent = "0 of 10 completed";
  }

  function goBackToWelcomeScreen() {
    hideWelcomeBackModal();
    hideSenderSheet();
    hideInspectSheet();
    closeSheet("teach-sheet");
    document.getElementById("score-screen").classList.add("hidden");
    clearSessionProgress();
    showScreen("splash-screen");
  }

  function startTraining() {
    startNewSession();
    document.getElementById("score-screen").classList.add("hidden");
    showScreen("inbox-screen");
  }

  function initializeApp() {
    showScreen("splash-screen");
    document.getElementById("score-screen").classList.add("hidden");

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (!document.getElementById("welcome-back-sheet").classList.contains("hidden")) hideWelcomeBackModal();
      else if (!document.getElementById("teach-sheet").classList.contains("hidden")) hideTeachSheet();
      else if (!document.getElementById("inspect-sheet").classList.contains("hidden")) hideInspectSheet();
      else if (!document.getElementById("sender-sheet").classList.contains("hidden")) hideSenderSheet();
      else if (!document.getElementById("email-screen").classList.contains("hidden")) closeEmailView();
    });
  }

  window.startTraining = startTraining;
  window.restartTraining = restartTraining;
  window.showWelcomeBackModal = showWelcomeBackModal;
  window.hideWelcomeBackModal = hideWelcomeBackModal;
  window.goBackToWelcomeScreen = goBackToWelcomeScreen;
  window.closeEmailView = closeEmailView;
  window.showSenderSheet = showSenderSheet;
  window.hideSenderSheet = hideSenderSheet;
  window.hideInspectSheet = hideInspectSheet;
  window.hideTeachSheet = hideTeachSheet;
  window.makeDecision = makeDecision;

  window.addEventListener("load", initializeApp);
})();
