"use client";
import { useEffect, useState, useSyncExternalStore } from "react";

type TypewriterProps = {
  strings: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  pause?: number;
};

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

/**
 * Types and deletes each string in a loop. The first string is rendered
 * in full on the server (and for users who prefer reduced motion), so the
 * role is always in the HTML and nothing is empty before hydration.
 */
const Typewriter = ({
  strings,
  typeSpeed = 60,
  deleteSpeed = 30,
  pause = 1500,
}: TypewriterProps) => {
  const [text, setText] = useState(strings[0]);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true, // server: render static text
  );

  useEffect(() => {
    if (reduced) return;
    let index = 0;
    let current = strings[0];
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (!deleting) {
        if (current.length < strings[index].length) {
          current = strings[index].slice(0, current.length + 1);
          setText(current);
          timer = setTimeout(tick, typeSpeed);
        } else {
          deleting = true;
          timer = setTimeout(tick, pause);
        }
      } else if (current.length > 0) {
        current = current.slice(0, -1);
        setText(current);
        timer = setTimeout(tick, deleteSpeed);
      } else {
        deleting = false;
        index = (index + 1) % strings.length;
        timer = setTimeout(tick, typeSpeed);
      }
    };

    timer = setTimeout(tick, pause);
    return () => clearTimeout(timer);
  }, [reduced, strings, typeSpeed, deleteSpeed, pause]);

  return (
    <span>
      <span className="sr-only">{strings.join(", ")}</span>
      <span aria-hidden="true">
        {reduced ? strings[0] : text}
        {!reduced && <span className="animate-pulse">|</span>}
      </span>
    </span>
  );
};

export default Typewriter;
