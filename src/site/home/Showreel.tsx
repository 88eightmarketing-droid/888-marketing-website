"use client";

import { useRef, useState } from "react";

export default function Showreel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className="p-showreel-trigger" onClick={() => { dialog.current?.showModal(); setOpen(true); }}><span className="p-showreel-icon" aria-hidden="true">▶</span> Watch our website films <span className="p-showreel-duration">0:10</span></button>
    <dialog className="p-showreel" ref={dialog} onClose={() => setOpen(false)} aria-labelledby="showreel-title">
      <div className="p-showreel-top"><h2 id="showreel-title">Selected website films</h2><button type="button" aria-label="Close showreel" onClick={() => dialog.current?.close()}>×</button></div>
      {open && <video src="/work/reel.mp4" poster="/work/reel.jpg" controls autoPlay muted playsInline preload="none" aria-label="A ten-second montage of five published client websites" />}
    </dialog>
  </>;
}
