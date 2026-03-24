import React, { useState, useEffect, useRef } from "react";
import "./RCCursor.css";

function RCCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const keysPressed = useRef({});

  useEffect(() => {
    // Registrerar vilka styrtangenter som hålls nere.
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();
      if (
        [
          "arrowup",
          "arrowdown",
          "arrowleft",
          "arrowright",
          "w",
          "a",
          "s",
          "d",
        ].includes(key)
      ) {
        keysPressed.current[key] = true;
      }
    };

    const handleKeyUp = (e) => {
      const key = e.key.toLowerCase();
      if (
        [
          "arrowup",
          "arrowdown",
          "arrowleft",
          "arrowright",
          "w",
          "a",
          "s",
          "d",
        ].includes(key)
      ) {
        keysPressed.current[key] = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Uppdaterar märkörens position i en jämn loop.
  useEffect(() => {
    const moveSpeed = 8;
    const interval = setInterval(() => {
      setPosition((prev) => {
        let newPos = { ...prev };

        // Beräknar ny position baserat på aktiva tangenter.
        const isMoving = Object.values(keysPressed.current).some((v) => v);

        if (keysPressed.current.arrowup || keysPressed.current.w) {
          newPos.y = Math.max(0, newPos.y - moveSpeed);
        }
        if (keysPressed.current.arrowdown || keysPressed.current.s) {
          newPos.y = Math.min(window.innerHeight - 40, newPos.y + moveSpeed);
        }
        if (keysPressed.current.arrowleft || keysPressed.current.a) {
          newPos.x = Math.max(0, newPos.x - moveSpeed);
        }
        if (keysPressed.current.arrowright || keysPressed.current.d) {
          newPos.x = Math.min(window.innerWidth - 40, newPos.x + moveSpeed);
        }

        return newPos;
      });
    }, 16);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="rc-cursor"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <div className="crosshair-h"></div>
      <div className="crosshair-v"></div>
      <div className="cursor-center"></div>
      <div className="cursor-glow"></div>
    </div>
  );
}

export default RCCursor;
