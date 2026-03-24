import { Link, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Container,
} from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AddIcon from "@mui/icons-material/Add";
import RCRemoteControl from "./components/RCRemoteControl";
import RCCursor from "./components/RCCursor";
import DestructionEffect from "./components/DestructionEffect";
import ThankYouPage from "./components/ThankYouPage";

function App() {
  const location = useLocation();
  const isAdminPage = location.pathname === "/admin";

  const [remoteActive, setRemoteActive] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);
  const [destructionActive, setDestructionActive] = useState(false);

  const handleNavigation = (direction) => {
    const event = new CustomEvent("rcNavigate", { detail: direction });
    window.dispatchEvent(event);
  };

  const handleCursorClick = () => {
    const cursorElement = document.querySelector(".rc-cursor");
    if (cursorElement) {
      const rect = cursorElement.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const originalPointerEvents = cursorElement.style.pointerEvents;
      const remoteControl = document.querySelector(".rc-remote-container");
      const remotePointerEvents = remoteControl?.style.pointerEvents;

      if (cursorElement) cursorElement.style.pointerEvents = "none";
      if (remoteControl) remoteControl.style.pointerEvents = "none";

      const element = document.elementFromPoint(centerX, centerY);

      if (cursorElement)
        cursorElement.style.pointerEvents = originalPointerEvents;
      if (remoteControl)
        remoteControl.style.pointerEvents = remotePointerEvents;

      if (element && element !== document.body) {
        element.style.transform = "scale(0.95)";
        setTimeout(() => {
          element.style.transform = "";
        }, 100);
        element.click();
      }
    }
  };

  const handleDestroy = () => {
    setDestructionActive(true);
  };

  const handleDestructionComplete = () => {
    setDestructionActive(false);
    setTimeout(() => {
      setShowThankYou(true);
    }, 500);
  };

  const handleReset = () => {
    setShowThankYou(false);
    setRemoteActive(false);
    window.location.reload();
  };

  const handleTerminate = () => {
    setRemoteActive(false);
  };

  const handleActivateRemote = () => {
    setRemoteActive(true);
  };

  if (showThankYou) {
    return <ThankYouPage onReset={handleReset} />;
  }

  return (
    <>
      {/* Visar styrmarkoren nar fjarrkontrollen ar aktiv. */}
      {remoteActive && <RCCursor />}

      {/* Visar overlagringen for avslutningsanimationen. */}
      {remoteActive && (
        <DestructionEffect
          isActive={destructionActive}
          onComplete={handleDestructionComplete}
        />
      )}

      {/* Visar fjarrkontrollen endast nar den ar aktiv och inte i destruction-state. */}
      {remoteActive && !destructionActive && (
        <RCRemoteControl
          onNavigate={handleNavigation}
          onDestroy={handleDestroy}
          onCursorMove={handleCursorClick}
          onTerminate={handleTerminate}
        />
      )}

      <Box
        sx={{
          flexGrow: 1,
          display: destructionActive ? "none" : "block",
          opacity: destructionActive ? 0 : 1,
          pointerEvents: destructionActive ? "none" : "auto",
        }}
      >
        <AppBar
          position="static"
          sx={{
            background:
              "linear-gradient(135deg, #0f1419 0%, #1a1f2e 50%, #0d1b2a 100%)",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.4)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
          }}
        >
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              component={Link}
              to="/"
              sx={{
                mr: 2,
                transition: "all 0.3s ease",
                color: "#00d4ff",
                "&:hover": {
                  color: "#00f0ff",
                  transform: "scale(1.1)",
                },
              }}
            >
              <DirectionsCarIcon />
            </IconButton>

            <Typography
              variant="h6"
              component="div"
              sx={{
                flexGrow: 1,
                fontWeight: "600",
                fontSize: "20px",
                letterSpacing: "1px",
                color: "#ffffff",
                textTransform: "uppercase",
              }}
            >
              <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
                SPL PERFORMANCE
              </Link>
            </Typography>

            <Button
              color="inherit"
              component={Link}
              to="/products/new"
              sx={{
                transition: "all 0.3s ease",
                color: "#b0b0b0",
                textTransform: "uppercase",
                fontSize: "12px",
                letterSpacing: "0.5px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                "&:hover": {
                  color: "#00d4ff",
                  backgroundColor: "rgba(0, 212, 255, 0.1)",
                },
              }}
            >
              <AddIcon sx={{ fontSize: "16px" }} />
              Add Product
            </Button>

            {/* Visar knapp for att aktivera fjarrkontrollen pa adminsidan. */}
            {isAdminPage && !remoteActive && (
              <Button
                color="inherit"
                onClick={handleActivateRemote}
                sx={{
                  transition: "all 0.3s ease",
                  ml: 1.5,
                  background: "rgba(0, 212, 255, 0.08)",
                  border: "1.5px solid rgba(0, 212, 255, 0.3)",
                  color: "#00d4ff",
                  textTransform: "uppercase",
                  fontSize: "11px",
                  fontWeight: 600,
                  letterSpacing: "0.5px",
                  padding: "5px 12px",
                  "&:hover": {
                    background: "rgba(0, 212, 255, 0.15)",
                    border: "1.5px solid rgba(0, 212, 255, 0.5)",
                    boxShadow: "0 0 15px rgba(0, 212, 255, 0.25)",
                  },
                }}
              >
                RC Remote
              </Button>
            )}

            <IconButton
              color="inherit"
              component={Link}
              to="/Cart"
              sx={{
                transition: "all 0.3s ease",
                ml: 2,
                color: "#b0b0b0",
                "&:hover": {
                  color: "#00d4ff",
                  transform: "scale(1.15)",
                },
              }}
            >
              <Badge color="secondary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Toolbar>
        </AppBar>
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          mt: 4,
          mb: 4,
          display: destructionActive ? "none" : "block",
          opacity: destructionActive ? 0 : 1,
          pointerEvents: destructionActive ? "none" : "auto",
        }}
      >
        <Outlet
          context={{ remoteActive, onActivateRemote: handleActivateRemote }}
        />
      </Container>
    </>
  );
}

export default App;
