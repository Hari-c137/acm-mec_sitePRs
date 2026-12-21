import { useEffect, useState, useRef } from "react";

export default function TypingHeadline({ text, speed = 50 }) {
  const [display, setDisplay] = useState("");
  const [i, setI] = useState(0);
  const [complete, setComplete] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    if (complete) return;
    if (i < text.length) {
      rafRef.current = setTimeout(() => {
        setDisplay(text.slice(0, i + 1));
        setI(i + 1);
      }, speed);
    } else {
      setComplete(true);
    }
    return () => clearTimeout(rafRef.current);
  }, [i, text, speed, complete]);

  return (
    <span className="relative">
      {display}
      {!complete && <span className="typewriter-cursor bg-accent" aria-hidden="true" />}
    </span>
  );
}
