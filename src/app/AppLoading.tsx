"use client";

import { Fragment } from "react";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";

export default function AppLoading() {
  return (
    <Fragment>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "80vh",
        }}
      >
        {/* Icon avec animation légère d'opacité */}
        <CircularProgress
          color="primary"
          size={60}
          sx={{
            mb: 2,
            animation: "pulse 1.2s ease-in-out infinite",
          }}
        />
        <Typography variant="h6" color="text.secondary">
          Chargement...
        </Typography>

        {/* Animation keyframes */}
        <style>
          {`
            @keyframes pulse {
              0% { opacity: 0.4; transform: scale(0.9); }
              50% { opacity: 1; transform: scale(1.1); }
              100% { opacity: 0.4; transform: scale(0.9); }
            }
          `}
        </style>
      </Box>
    </Fragment>
  );
}
