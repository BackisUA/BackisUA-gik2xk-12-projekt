import React from "react";
import { Box, Typography, Button } from "@mui/material";
import "./ThankYouPage.css";

function ThankYouPage({ onReset }) {
  return (
    <Box className="thank-you-page">
      <div className="thank-you-container">
        {/* Bakgrundslager med enklare animationseffekt. */}
        <div className="animated-bg">
          <div className="particle-bg particle-1"></div>
          <div className="particle-bg particle-2"></div>
        </div>

        {/* Huvudinnehåll för tack-vyn. */}
        <div className="thank-you-content">
          <Typography variant="h2" component="h1" className="thank-you-title">
            THANK YOU FOR LISTENING
          </Typography>

          <Typography variant="h4" className="thank-you-question">
            QUESTIONS?
          </Typography>

          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={onReset}
            className="reset-button"
          >
            Return
          </Button>
        </div>
      </div>
    </Box>
  );
}

export default ThankYouPage;
