"use client";

import Image from "next/image";
import { Box, Button, Link, Stack, Typography } from "@mui/material";

export default function HomePage() {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: (theme) =>
          theme.palette.mode === "dark" ? "black" : "grey.50",
        fontFamily: "sans-serif",
      }}
    >
      <Box
        component="main"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: { xs: "center", sm: "flex-start" },
          justifyContent: "space-between",
          minHeight: "100vh",
          width: "100%",
          maxWidth: 480,
          py: 8,
          px: 4,
          bgcolor: (theme) =>
            theme.palette.mode === "dark" ? "black" : "white",
        }}
      >
        {/* Logo Next.js */}
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />

        {/* Texte principal */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: { xs: "center", sm: "flex-start" },
            gap: 2,
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          <Typography
            variant="h4"
            sx={{
              maxWidth: 320,
              fontWeight: 600,
              lineHeight: 1.25,
              color: (theme) =>
                theme.palette.mode === "dark" ? "grey.50" : "text.primary",
            }}
          >
            To get started, edit the page.tsx file.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              maxWidth: 400,
              lineHeight: 1.75,
              color: (theme) =>
                theme.palette.mode === "dark" ? "grey.400" : "grey.600",
            }}
          >
            Looking for a starting point or more instructions? Head over to{" "}
            <Link
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              underline="hover"
              sx={{ fontWeight: 500, color: "inherit" }}
            >
              Templates
            </Link>{" "}
            or the{" "}
            <Link
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              underline="hover"
              sx={{ fontWeight: 500, color: "inherit" }}
            >
              Learning
            </Link>{" "}
            center.
          </Typography>
        </Box>

        {/* Boutons */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ mt: 4, width: "100%" }}
        >
          <Button
            variant="contained"
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            startIcon={
              <Image
                src="/vercel.svg"
                alt="Vercel logomark"
                width={16}
                height={16}
              />
            }
            sx={{
              flex: 1,
              maxWidth: 158,
              height: 48,
              borderRadius: "999px",
              bgcolor: "text.primary",
              color: "background.paper",
              "&:hover": {
                bgcolor: (theme) =>
                  theme.palette.mode === "dark" ? "#ccc" : "#383838",
              },
            }}
          >
            Deploy Now
          </Button>

          <Button
            variant="outlined"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              flex: 1,
              maxWidth: 158,
              height: 48,
              borderRadius: "999px",
              borderColor: (theme) =>
                theme.palette.mode === "dark"
                  ? "rgba(255,255,255,0.145)"
                  : "rgba(0,0,0,0.08)",
              color: "text.primary",
              "&:hover": {
                borderColor: "transparent",
                bgcolor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "#1a1a1a"
                    : "rgba(0,0,0,0.04)",
              },
            }}
          >
            Documentation
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
