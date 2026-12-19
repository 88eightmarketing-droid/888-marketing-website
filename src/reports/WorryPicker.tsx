"use client";

import { useState } from "react";
import { WORRIES } from "./guide-data";

export function WorryPicker() {
  const [selected, setSelected] = useState<string>("wifi");
  const worry = WORRIES.find((w) => w.id === selected) ?? WORRIES[0];
  return (
    <>
      <div className="rp-seg" role="group" aria-label="Choose a worry">
        {WORRIES.map((w) => (
          <button key={w.id} type="button" aria-pressed={selected === w.id} onClick={() => setSelected(w.id)}>
            {w.tab}
          </button>
        ))}
      </div>
      <div className="worry" aria-live="polite">
        <h3>{worry.question}</h3>
        <p>{worry.answer}</p>
        <div className="status">
          <div className="today">
            <b>Built into your system today</b>
            <p>{worry.today}</p>
          </div>
          {worry.growing && (
            <div className="later">
              <b>Coming soon or available as you grow</b>
              <p>{worry.growing}</p>
            </div>
          )}
        </div>
      </div>
      {/* Print and no-script readers still get every answer. */}
      <noscript>
        {WORRIES.map((w) => (
          <div className="worry" key={w.id}>
            <h3>{w.question}</h3>
            <p>{w.answer}</p>
          </div>
        ))}
      </noscript>
    </>
  );
}
