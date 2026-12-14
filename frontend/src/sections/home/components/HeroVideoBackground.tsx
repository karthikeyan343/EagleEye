import React, { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";

import {
  HeroVideoConfig,
  resolveHeroVideoUrl,
} from "../../../utils/videoLoader";

interface HeroVideoBackgroundProps {
  videos: HeroVideoConfig[];
}

const HeroVideoBackground: React.FC<HeroVideoBackgroundProps> = ({
  videos,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const [slideProgress, setSlideProgress] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const animFrameRef = useRef<number | null>(null);

  const slideStartRef = useRef<number>(Date.now());

  if (!videos || videos.length === 0) {
    return null;
  }

  const activeVideo = videos[activeIndex];

  const duration =
    activeVideo?.duration && activeVideo.duration > 0
      ? activeVideo.duration
      : 7500;

  const videoUrl = resolveHeroVideoUrl(activeVideo.fileName);

  /*
   * SVG circle configuration
   * Matching mentor's indicator:
   * 28px circle
   * 11.5px radius
   * 2px stroke
   */
  const circleSize = 28;
  const center = circleSize / 2;
  const radius = 11.5;
  const strokeWidth = 2;

  const circumference = 2 * Math.PI * radius;

  /*
   * Reset video and progress when active slide changes
   */
  useEffect(() => {
    const video = videoRef.current;

    slideStartRef.current = Date.now();
    setSlideProgress(0);

    if (!video) {
      return;
    }

    video.load();

    video.play().catch((error) => {
      console.warn(
        "Hero video autoplay failed:",
        error
      );
    });
  }, [activeIndex]);

  /*
   * Circular progress animation
   *
   * The progress follows the configured duration
   * and automatically moves to the next video
   * when the circle reaches 100%.
   */
  useEffect(() => {
    if (videos.length <= 1) {
      return;
    }

    slideStartRef.current = Date.now();
    setSlideProgress(0);

    const updateProgress = () => {
      const elapsed =
        Date.now() - slideStartRef.current;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      setSlideProgress(progress);

      if (progress >= 1) {
        setActiveIndex(
          (previousIndex) =>
            (previousIndex + 1) % videos.length
        );

        return;
      }

      animFrameRef.current =
        requestAnimationFrame(updateProgress);
    };

    animFrameRef.current =
      requestAnimationFrame(updateProgress);

    return () => {
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(
          animFrameRef.current
        );
      }
    };
  }, [activeIndex, duration, videos.length]);

  console.log(
    "Playing hero video:",
    videoUrl
  );

  return (
    <Box
      sx={{
        position: "absolute",
        inset: 0,

        width: "100%",
        height: "100%",

        overflow: "hidden",

        zIndex: 0,

        backgroundColor: "#001B5C",
      }}
    >
      {/* HERO VIDEO */}
      <Box
        component="video"
        ref={videoRef}
        key={videoUrl}
        src={videoUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={() => {
          console.log(
            "Hero video loaded successfully:",
            videoUrl
          );
        }}
        onError={() => {
          console.error(
            "Hero video failed to load:",
            videoUrl
          );
        }}
        sx={{
          position: "absolute",
          inset: 0,

          width: "100%",
          height: "100%",

          objectFit: "cover",
          objectPosition: "center",

          display: "block",

          zIndex: 0,
        }}
      />

      {/* DARK OVERLAY */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,

          backgroundColor:
            "rgba(0, 0, 0, 0.28)",

          zIndex: 1,

          pointerEvents: "none",
        }}
      />

      {/* BLUE GRADIENT OVERLAY */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,

          background:
            "linear-gradient(180deg, rgba(0, 35, 110, 0.12) 0%, rgba(0, 20, 70, 0.35) 100%)",

          zIndex: 2,

          pointerEvents: "none",
        }}
      />

      {/* RIGHT SIDE SLIDE INDICATORS */}
      {videos.length > 1 && (
        <Box
          sx={{
            position: "absolute",

            right: {
              xs: 16,
              sm: 24,
              md: 36,
            },

            top: "50%",

            transform:
              "translateY(-50%)",

            display: "flex",

            flexDirection: "column",

            alignItems: "center",

            gap: 1.75,

            zIndex: 3,

            pointerEvents: "auto",
          }}
        >
          {videos.map((video, index) => {
            const isActive =
              index === activeIndex;

            /*
             * Converts progress from 0 → 1
             * into SVG stroke offset.
             *
             * 0%   = full circle hidden
             * 100% = full circle visible
             */
            const strokeOffset =
              circumference *
              (1 - slideProgress);

            return (
              <Box
                key={video.id || index}
                component="button"
                type="button"
                onClick={() => {
                  setActiveIndex(index);
                }}
                aria-label={`Show hero video ${
                  index + 1
                }`}
                sx={{
                  width: circleSize,
                  height: circleSize,

                  padding: 0,

                  border: "none",

                  background:
                    "transparent",

                  display: "flex",

                  alignItems: "center",

                  justifyContent:
                    "center",

                  cursor: "pointer",

                  position: "relative",

                  transition:
                    "transform 0.25s ease",

                  "&:hover": {
                    transform:
                      "scale(1.15)",
                  },
                }}
              >
                <svg
                  width={circleSize}
                  height={circleSize}
                  viewBox={`0 0 ${circleSize} ${circleSize}`}
                  style={{
                    overflow: "visible",
                  }}
                >
                  {/* OUTER CIRCLE / TRACK */}
                  <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={
                      isActive
                        ? "rgba(255, 255, 255, 0.35)"
                        : "rgba(255, 255, 255, 0.55)"
                    }
                    strokeWidth={
                      strokeWidth
                    }
                  />

                  {/* ACTIVE CIRCULAR PROGRESS */}
                  {isActive && (
                    <circle
                      cx={center}
                      cy={center}
                      r={radius}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth={
                        strokeWidth
                      }
                      strokeDasharray={
                        circumference
                      }
                      strokeDashoffset={
                        strokeOffset
                      }
                      strokeLinecap="round"
                      transform={`rotate(-90 ${center} ${center})`}
                      style={{
                        transition:
                          "stroke-dashoffset 0.05s linear",
                        filter:
                          "drop-shadow(0 0 2px rgba(255,255,255,0.7))",
                      }}
                    />
                  )}

                  {/* CENTER DOT */}
                  <circle
                    cx={center}
                    cy={center}
                    r={
                      isActive
                        ? 3.6
                        : 3.2
                    }
                    fill={
                      isActive
                        ? "#ffffff"
                        : "rgba(255, 255, 255, 0.55)"
                    }
                    style={{
                      transition:
                        "fill 0.3s ease, r 0.3s ease",
                    }}
                  />
                </svg>
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );
};

export default HeroVideoBackground;