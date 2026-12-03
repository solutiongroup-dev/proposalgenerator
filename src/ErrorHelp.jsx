import React from "react";

// ── "Troubleshoot this" bubble shown under every error ───────────────────────
// Matches the error text to the steps people can take themselves. Anything unrecognised gets
// the general steps. "Still stuck?" opens the feedback form with the error already filled in.

const REFRESH = "Hard-refresh the page: Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac. Your work is saved on this device.";
const ADMIN = "This one needs the portal admin. Use “Still stuck? Report it” below; the error is included automatically.";

const GUIDES = [
  { test: /files? couldn.t be read|Couldn.t open|could not be read|NotReadable|permission problems|after a reference to a file|Failed to read file/i,
    title: "A file couldn't be read",
    steps: [
      "If the file is open in Excel or Word, close it (on Windows, an open file is locked).",
      "If it's in OneDrive, SharePoint or Teams, right-click it and choose “Always keep on this device”, or save a copy to your Desktop and use that copy.",
      "Remove the file here (the ×), then add it again.",
      "Try generating again.",
    ] },
  { test: /can.t be read\)|file type|Not added/i,
    title: "That file type isn't supported",
    steps: [
      "Use PDF, Word (.docx), Excel (.xlsx, .xlsm, .xlsb, .xls), CSV, text, or PNG/JPEG images.",
      "For other files (e.g. .msg, .pptx, .heic), save or export them as PDF first, or copy the text into the box.",
    ] },
  { test: /out of credits|credit balance/i,
    title: "Claude's account is out of credits",
    steps: ["Nothing you can fix from here. Your entries are saved, so you can come back once it's topped up.", ADMIN] },
  { test: /sign.?in (ran out|again|expired)|401|Please sign in/i,
    title: "Your sign-in ran out",
    steps: [REFRESH, "Sign in again with the team password. Your work stays saved on this device."] },
  { test: /too long|504|timed? ?out|did not answer/i,
    title: "It took too long",
    steps: [
      "Try again. Busy moments usually pass.",
      "Use fewer files, or remove large PDFs and paste the key details as text instead.",
      "Shorten very long pasted text (long email threads especially).",
    ] },
  { test: /too large|413|over \d+ ?MB/i,
    title: "The files are too large",
    steps: [
      "Remove the largest files, or split big PDFs into the pages that matter.",
      "Screenshots and photos are shrunk automatically, but many of them add up. Keep the ones that matter.",
      "Paste text instead of attaching a document when you can.",
    ] },
  { test: /busy|429|529|overloaded|rate limit/i,
    title: "Claude is busy",
    steps: ["Wait a minute, then try again. Your entries are saved."] },
  { test: /reach the server|Failed to fetch|network|connection|signal/i,
    title: "The portal couldn't be reached",
    steps: [
      "Check your internet connection (Wi-Fi or signal).",
      "If you're on a VPN or a customer's guest network, try without it or on your phone's hotspot.",
      REFRESH,
    ] },
  { test: /answer couldn.t be read|Unreadable/i,
    title: "Claude's answer came back garbled",
    steps: ["Try again. This is usually a one-off.", "If it repeats, paste the key details (client, scope, pricing) as text instead of attaching files."] },
  { test: /No HubSpot user matches|not found in HubSpot/i,
    title: "You weren't found in HubSpot",
    steps: ["Try your full work email (name@solutionmgt.com).", "If you're new, you may not have a HubSpot user yet. " + ADMIN] },
  { test: /changed in HubSpot after|409|already uses that email|Another contact/i,
    title: "HubSpot has newer information",
    steps: ["Reload the page to see the latest from HubSpot.", "Make your update again.", "For an email another contact already uses: link that contact to the deal in HubSpot instead."] },
  { test: /HubSpot|deal not saved|could not be attached/i,
    title: "HubSpot didn't update",
    steps: [
      "Your document still downloaded. Nothing is lost.",
      "Update the deal yourself in HubSpot, or in Review my deals.",
      "If it says a permission is missing: " + ADMIN,
    ] },
  { test: /link has expired|review link/i,
    title: "This link has expired",
    steps: ["Open the SG Portal, choose Review my deals, and enter your name or work email."] },
  { test: /belongs to someone else|Only the deal's owner|Only the BD group/i,
    title: "This isn't your deal",
    steps: ["Only the deal's owner can change it. Ask them, or ask them to change the owner to you."] },
  { test: /not (set up|switched on|configured)|missing|APP_PASSWORD|TOKEN|template ID/i,
    title: "Something isn't set up yet",
    steps: ["Nothing you can fix from here.", ADMIN] },
  { test: /password|don.t match/i,
    title: "Password didn't work",
    steps: ["Check Caps Lock, and use your work email.", "For BD, use your personal password, not the team password.", "Forgot it? " + ADMIN] },
  { test: /highlighted|required|Fill in|Pick the company|Check the email|Add a file or paste|Describe what you need/i,
    title: "Something's missing on the form",
    steps: ["Scroll up: the fields that need attention are outlined in red.", "Fill them in, then try again."] },
];

const GENERAL = {
  title: "General fixes",
  steps: [
    "Try once more. Many errors are one-offs.",
    REFRESH,
    "Use Chrome or Edge, and close other tabs of the portal.",
    "If you attached files, remove them and add them again.",
  ],
};

export function guideFor(text) {
  const t = String(text || "");
  return GUIDES.find(g => g.test.test(t)) || GENERAL;
}

// Opens the feedback form (the first one on the page) with the error filled in
const report = text => window.dispatchEvent(new CustomEvent("sg-feedback", { detail: { message: `I got this error:\n${text}\n\nWhat I was doing: ` } }));

const css = `
  .eh { margin-top: 6px; font-family: 'DM Sans', sans-serif; font-size: 12.5px; color: #4a5568; text-align: left; white-space: normal; font-weight: 400; }
  .eh summary { cursor: pointer; color: #2B579A; font-weight: 600; list-style: none; display: inline-flex; align-items: center; gap: 6px;
    background: #f3f7fc; border: 1px solid #d6e2f0; border-radius: 999px; padding: 3px 11px; user-select: none; }
  .eh summary::-webkit-details-marker { display: none; }
  .eh summary::after { content: "▾"; font-size: 10px; }
  .eh[open] summary::after { content: "▴"; }
  .eh-body { margin-top: 8px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px; line-height: 1.5; }
  .eh-body strong { color: #1a2332; }
  .eh-body ol { margin: 6px 0 0; padding-left: 20px; }
  .eh-body li { margin: 3px 0; }
  .eh-report { margin-top: 8px; background: none; border: none; padding: 0; color: #2B579A; font: inherit; font-weight: 600; text-decoration: underline; cursor: pointer; }
`;

export default function ErrorHelp({ error, canReport = true, style }) {
  if (!error) return null;
  const text = typeof error === "string" ? error : String(error?.text || error?.message || error);
  const g = guideFor(text);
  return (
    <details className="eh" style={style} onClick={e => e.stopPropagation()}>
      <style>{css}</style>
      <summary>💡 Troubleshoot this</summary>
      <div className="eh-body">
        <strong>{g.title}</strong>
        <ol>{g.steps.map(s => <li key={s}>{s}</li>)}</ol>
        {g !== GENERAL && <div style={{ marginTop: 6, color: "#7a8a9a" }}>Still happening? {REFRESH}</div>}
        {canReport && <button type="button" className="eh-report" onClick={() => report(text)}>Still stuck? Report it</button>}
      </div>
    </details>
  );
}
