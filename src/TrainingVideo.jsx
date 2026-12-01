import React, { useState } from "react";

// Training videos on Vimeo, one per portal section. Each shows as a "Watch the training video"
// bar that expands into the player; the player only loads once someone opens it.
export const TRAINING = {
  generate: { id: "1251821003", title: "Proposal generator" },
  files:    { id: "1251827294", title: "Custom file creation" },
  lead:     { id: "1251827632", title: "Entering a sales lead" },
  review:   { id: "1251828210", title: "Review my deals" },
};

const css = `
  .tv { max-width: 760px; margin: 0 auto 22px; text-align: left; font-family: 'DM Sans', sans-serif; }
  .tv-bar { width: 100%; display: flex; align-items: center; gap: 10px; background: #f3f7fc; border: 1.5px solid #d6e2f0; border-radius: 10px;
    padding: 10px 14px; cursor: pointer; font-family: inherit; font-size: 14px; color: #2B579A; font-weight: 600; text-align: left; }
  .tv-bar:hover { background: #eaf1fa; }
  .tv-bar .tv-play { width: 26px; height: 26px; border-radius: 50%; background: #2B579A; color: white; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; flex: none; }
  .tv-bar .tv-sub { color: #7a8a9a; font-weight: 400; font-size: 13px; }
  .tv-bar .tv-chev { margin-left: auto; color: #7a8a9a; font-size: 12px; }
  .tv-frame { position: relative; padding-top: 56.25%; margin-top: 10px; border-radius: 10px; overflow: hidden; background: #000; }
  .tv-frame iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
`;

export default function TrainingVideo({ section }) {
  const v = TRAINING[section];
  const [open, setOpen] = useState(false);
  if (!v) return null;
  return (
    <div className="tv">
      <style>{css}</style>
      <button className="tv-bar" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <span className="tv-play">▶</span>
        <span>Watch the training video <span className="tv-sub">· {v.title}</span></span>
        <span className="tv-chev">{open ? "Hide ▲" : "Show ▼"}</span>
      </button>
      {open && (
        <div className="tv-frame">
          <iframe src={`https://player.vimeo.com/video/${v.id}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`}
            title={`Training: ${v.title}`} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        </div>
      )}
    </div>
  );
}
