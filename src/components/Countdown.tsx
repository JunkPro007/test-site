"use client";

import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const end = new Date(target).getTime();
  const diff = now === null ? null : Math.max(0, end - now);

  if (diff !== null && diff <= 0) {
    return (
      <div className="cd cd-closed" role="timer">
        DROP CLOSED.
      </div>
    );
  }

  const s = diff === null ? null : Math.floor(diff / 1000);
  const parts: [string, string][] = [
    ["DAYS", s === null ? "--" : pad(Math.floor(s / 86400))],
    ["HOURS", s === null ? "--" : pad(Math.floor((s % 86400) / 3600))],
    ["MINUTES", s === null ? "--" : pad(Math.floor((s % 3600) / 60))],
    ["SECONDS", s === null ? "--" : pad(s % 60)],
  ];

  return (
    <div className="cd" role="timer" aria-label="Countdown to drop">
      {parts.map(([label, v], i) => (
        <div className="cd-unit" key={label}>
          <b>{v}</b>
          <small>{label}</small>
          {i < 3 && <em>:</em>}
        </div>
      ))}
    </div>
  );
}
