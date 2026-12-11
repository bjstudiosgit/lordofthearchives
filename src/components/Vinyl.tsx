"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { createScratchPlayer } from "./scratchPlayer";
import styles from "./ArchiveHero.module.css";

const turn = 2 * Math.PI;
const bars = Array.from({ length: 240 }, (_, i) => {
  const height = 6 + 13 * (1 + Math.sin(i * .17)) * (.3 + Math.abs(Math.sin(i * 2.1)));
  return <line key={i} x1="300" y1="50" x2="300" y2={(50-height).toFixed(2)}
    transform={`rotate(${i * 1.5} 300 300)`} stroke="currentColor" strokeWidth={i % 5 ? 1 : 2} />;
});

export default function Vinyl() {
  const disc = useRef<HTMLButtonElement>(null);
  const player = useRef<ReturnType<typeof createScratchPlayer> | null>(null);
  const [discovered, setDiscovered] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const record = disc.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let rotation = 0;
    let velocity = 0;
    let pointer: number | null = null;
    let centerX = 0, centerY = 0, radius = 0;
    let x = 0, y = 0, travel = 0, last = 0;
    let linear = false;

    function enableAudio() {
      setDiscovered(true);
      if (muted || !window.AudioContext) return;
      try {
        player.current ??= createScratchPlayer();
        player.current.resume();
      } catch { /* Some private browsers disable Web Audio. */ }
    }

    function rotate(angle: number) {
      rotation = angle;
      record.style.transform = `rotate(${rotation}rad)`;
    }

    function release(speed: number) {
      const start = performance.now();
      const from = rotation;
      const duration = reduced.matches ? 0 : Math.min(1.7, .57 + Math.abs(speed) * .08);
      const target = turn * Math.round((from + speed * duration / 3) / turn);
      // Coast with the flick, then settle with the crown upright.
      function coast(now: number) {
        const time = Math.max(0, (now - start) / 1000);
        const remaining = duration ? Math.max(0, 1 - time / duration) : 0;
        rotate(target + (from - target) * remaining ** 3);
        if (!muted && time < .55) player.current?.scratch(speed * (1 - time / .55) ** 2);
        if (remaining) frame = requestAnimationFrame(coast);
        else {
          rotate(0);
          player.current?.stop();
        }
      }
      if (reduced.matches) {
        // Honour explicit taps without a prolonged inertial animation.
        if (speed) {
          rotate(rotation + Math.sign(speed) * turn / 12);
          if (!muted) player.current?.scratch(speed / 2);
        }
        return;
      }
      frame = requestAnimationFrame(coast);
    }

    function down(e: PointerEvent) {
      if (pointer !== null || e.button !== 0 || !e.isPrimary) return;
      cancelAnimationFrame(frame);
      enableAudio();
      player.current?.stop();
      record.setPointerCapture(e.pointerId);
      pointer = e.pointerId;
      const bounds = record.parentElement!.getBoundingClientRect();
      centerX = bounds.left + bounds.width / 2;
      centerY = bounds.top + bounds.height / 2;
      radius = record.offsetWidth / 2;
      x = e.clientX - centerX;
      y = e.clientY - centerY;
      linear = Math.hypot(x, y) < radius * .35;
      last = e.timeStamp;
      travel = velocity = 0;
    }

    function move(e: PointerEvent) {
      if (e.pointerId !== pointer) return;
      const nx = e.clientX - centerX;
      const ny = e.clientY - centerY;
      const dx = nx - x, dy = ny - y;
      // Use a straight scratch near the spindle, where the angle is unstable.
      const delta = linear || Math.hypot(nx, ny) < radius * .2
        ? (Math.abs(dx) >= Math.abs(dy) ? dx : dy) / radius
        : Math.atan2(x * ny - y * nx, x * nx + y * ny);
      const elapsed = Math.max(6, e.timeStamp - last);
      travel += Math.hypot(dx, dy);
      velocity = Math.min(18, Math.max(-18, 1000 * delta / elapsed));
      rotate(rotation + delta);
      if (!muted) player.current?.scratch(velocity);
      x = nx; y = ny; last = e.timeStamp;
    }

    function up(e: PointerEvent) {
      if (e.pointerId !== pointer) return;
      pointer = null;
      if (e.type !== "pointerup") release(0);
      else release(travel < 4 ? 13 : e.timeStamp - last > 85 ? 0 : velocity);
    }

    function keyboard(e: MouseEvent) {
      if (e.detail || pointer !== null) return;
      enableAudio();
      cancelAnimationFrame(frame);
      release(13);
    }

    record.addEventListener("pointerdown", down);
    record.addEventListener("pointermove", move);
    record.addEventListener("pointerup", up);
    record.addEventListener("lostpointercapture", up);
    record.addEventListener("click", keyboard);
    return () => {
      cancelAnimationFrame(frame);
      rotate(0);
      record.removeEventListener("pointerdown", down);
      record.removeEventListener("pointermove", move);
      record.removeEventListener("pointerup", up);
      record.removeEventListener("lostpointercapture", up);
      record.removeEventListener("click", keyboard);
      player.current?.dispose();
      player.current = null;
    };
  }, [muted]);

  return (
    <div className={styles.deck}>
      <div className={styles.stage}>
        <svg className={styles.wave} viewBox="0 0 600 600" aria-hidden="true">{bars}</svg>
        <button type="button" className={styles.record} ref={disc} aria-label="Spin record">
          <span className={styles.label}>
            <Image src="/android-chrome-512x512.png" width={512} height={512} alt="" priority draggable={false} />
          </span>
        </button>
      </div>
      {discovered && (
        <button type="button" className={styles.sound} onClick={() => setMuted(!muted)}
          aria-label={muted ? "Enable scratch sound" : "Mute scratch sound"}>
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
      )}
    </div>
  );
}
