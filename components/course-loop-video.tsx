"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

/**
 * The course page's signature: Esteban's real AI commercial as a living loop.
 *
 * The poster (frame 0 of the same file) is what no-JS and reduced-motion
 * visitors see. Safari can ignore a bare `autoplay`, so playback is asked for
 * explicitly once the file can play, again when the tab comes back, and it is
 * paused while the video is off screen. The sound toggle is a real control
 * (aria-pressed), not a decorative play badge.
 */
export function CourseLoopVideo({
  src,
  poster,
  label,
  soundOn,
  soundOff,
}: {
  src: string;
  poster: string;
  label: string;
  soundOn: string;
  soundOff: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    video.muted = true; // React does not render the muted attribute on the server.
    const tryPlay = () => {
      if (reduce.matches || !visible || document.hidden) return;
      video.play().catch(() => {
        /* Blocked: the poster stays, which is the designed resting state. */
      });
    };
    const onVisibility = () => (document.hidden ? video.pause() : tryPlay());
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) tryPlay();
      else video.pause();
    });
    io.observe(video);
    video.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", onVisibility);
    tryPlay();
    return () => {
      io.disconnect();
      video.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
    if (!next) video.play().catch(() => {});
  };

  return (
    <div className="emc-loop">
      <video
        ref={ref}
        className="emc-loop__video"
        muted={muted}
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        className="emc-loop__sound"
        aria-pressed={!muted}
        onClick={toggleSound}
        data-cta="ai_course_hero_sound"
      >
        {muted ? <VolumeX className="size-4" aria-hidden="true" /> : <Volume2 className="size-4" aria-hidden="true" />}
        {muted ? soundOn : soundOff}
      </button>
    </div>
  );
}
