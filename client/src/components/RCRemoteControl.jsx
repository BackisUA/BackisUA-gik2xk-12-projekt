import React, { useState, useEffect } from "react";
import { Box, Button, Paper } from "@mui/material";
import "./RCRemoteControl.css";

function RCRemoteControl({ onNavigate, onDestroy, onCursorMove, onTerminate }) {
  const [activeButton, setActiveButton] = useState(null);
  const [joystickPos, setJoystickPos] = useState({ x: 0, y: 0 });
  const [remoteMovement, setRemoteMovement] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleNavigation = (event) => {
      const direction = event.detail;

      // Flyttar fjärrkontrollen visuellt en kort stund vid riktningskommando.
      let movement = { x: 0, y: 0 };
      switch (direction) {
        case "up":
          movement.y = -3;
          break;
        case "down":
          movement.y = 3;
          break;
        case "left":
          movement.x = -3;
          break;
        case "right":
          movement.x = 3;
          break;
        default:
          break;
      }

      setRemoteMovement(movement);
      setTimeout(() => setRemoteMovement({ x: 0, y: 0 }), 150);
    };

    window.addEventListener("rcNavigate", handleNavigation);
    return () => window.removeEventListener("rcNavigate", handleNavigation);
  }, []);

  useEffect(() => {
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
        e.preventDefault();

        // Matchar tangent till riktning och joystick-position.
        let direction = null;
        let joyPos = { x: 0, y: 0 };

        if (key === "arrowup" || key === "w") {
          direction = "up";
          joyPos = { x: 0, y: -8 };
        }
        if (key === "arrowdown" || key === "s") {
          direction = "down";
          joyPos = { x: 0, y: 8 };
        }
        if (key === "arrowleft" || key === "a") {
          direction = "left";
          joyPos = { x: -8, y: 0 };
        }
        if (key === "arrowright" || key === "d") {
          direction = "right";
          joyPos = { x: 8, y: 0 };
        }

        if (direction) {
          onNavigate(direction);
          setActiveButton(direction);
          setJoystickPos(joyPos);
        }
      }

      // Utlöser klickfunktion via mellanslag.
      if (key === " ") {
        e.preventDefault();
        onCursorMove?.();
        setActiveButton("joystick-click");
        setTimeout(() => setActiveButton(null), 200);
      }

      // Utlöser destroy-funktion via tangenten R.
      if (key === "r") {
        onDestroy();
        setActiveButton("destroy");
        setTimeout(() => setActiveButton(null), 200);
      }

      // Stänger fjärrkontrollen via Escape.
      if (key === "escape") {
        e.preventDefault();
        onTerminate?.();
        setActiveButton("terminate");
        setTimeout(() => setActiveButton(null), 200);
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
        setJoystickPos({ x: 0, y: 0 });
      }
      setActiveButton(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [onNavigate, onDestroy, onCursorMove, onTerminate]);

  const handleButtonClick = (direction) => {
    setActiveButton(direction);
    onNavigate(direction);
    let joyPos = { x: 0, y: 0 };
    if (direction === "up") joyPos = { x: 0, y: -8 };
    if (direction === "down") joyPos = { x: 0, y: 8 };
    if (direction === "left") joyPos = { x: -8, y: 0 };
    if (direction === "right") joyPos = { x: 8, y: 0 };
    setJoystickPos(joyPos);
    setTimeout(() => {
      setActiveButton(null);
      setJoystickPos({ x: 0, y: 0 });
    }, 200);
  };

  const handleDestroyClick = () => {
    setActiveButton("destroy");
    onDestroy();
    setTimeout(() => setActiveButton(null), 200);
  };

  const handleJoystickClick = () => {
    setActiveButton("joystick-click");
    onCursorMove?.();
    setTimeout(() => setActiveButton(null), 200);
  };

  const handleTerminateClick = () => {
    setActiveButton("terminate");
    onTerminate?.();
    setTimeout(() => setActiveButton(null), 200);
  };

  return (
    <Paper className="rc-remote-container" elevation={8}>
      <div className="rc-remote">
        {/* Visuell enhet som reagerar på styrning. */}
        <div
          className="remote-body"
          style={{
            transform: `translate(${remoteMovement.x}px, ${remoteMovement.y}px) translateZ(0)`,
            transition: "transform 0.15s ease-out",
          }}
        >
          {/* Informationsdisplay för fjärrkontrollen. */}
          <div className="remote-screen">
            <div className="screen-content">RC CAR CONTROL</div>
          </div>

          {/* Joysticksektion för riktning och klick. */}
          <div className="remote-section joystick-section">
            <div className="label-small">JOYSTICK</div>
            <div
              className={`joystick-container ${activeButton === "joystick-click" ? "active" : ""}`}
              onClick={handleJoystickClick}
              title="Press Space to click/select"
            >
              <div
                className="joystick-stick"
                style={{
                  transform: `translate(${joystickPos.x}px, ${joystickPos.y}px)`,
                }}
              ></div>
            </div>
          </div>

          {/* Knappsektion för action-knappar. */}
          <div className="remote-section buttons-section">
            <div className="label-small">ACTION</div>
            <div className="buttons-row">
              <button
                className={`destroy-button ${activeButton === "destroy" ? "active" : ""}`}
                onClick={handleDestroyClick}
                title="Press R to destroy"
              >
                CARMAGEDDON
              </button>
            </div>
          </div>

          {/* Dekorativ systemindikator. */}
          <div className="battery-section">
            <div className="label-tiny">SYS</div>
            <div className="battery-indicator">
              <div className="battery-bar"></div>
            </div>
          </div>

          {/* Handtag på respektive sida av kontrollen. */}
          <div className="grip-left"></div>
          <div className="grip-right"></div>
        </div>

        {/* Kort översikt över tillgängliga kortkommandon. */}
        <div className="instructions">
          <small>
            Arrow Keys / WASD • Space to click • R to destroy • ESC to exit
          </small>
        </div>
      </div>

      {/* Separat avslutningsknapp placerad under enheten. */}
      <Box
        sx={{
          position: "absolute",
          bottom: -45,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10000,
        }}
      >
        <Button
          variant="text"
          size="small"
          onClick={handleTerminateClick}
          sx={{
            color: "rgba(201, 26, 90, 0.6)",
            textTransform: "uppercase",
            fontSize: "9px",
            fontWeight: 600,
            letterSpacing: "0.5px",
            padding: "4px 8px",
            transition: "all 0.3s ease",
            "&:hover": {
              color: "rgba(201, 26, 90, 1)",
              backgroundColor: "rgba(201, 26, 90, 0.08)",
            },
          }}
          title="ESC to terminate"
        >
          Exit
        </Button>
      </Box>
    </Paper>
  );
}

export default RCRemoteControl;
