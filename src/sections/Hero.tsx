import { ArrowDown, Download, MoveRight, RotateCcw, Volume2 } from "lucide-react";
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { resumePath } from "../utils/assets";

const heroVideoPath = "/videos/portfolio-landing-intro.mp4";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [introCompleted, setIntroCompleted] = useState(() => localStorage.getItem("introPlayed") === "true");

  const showFinalFrame = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) {
      return;
    }

    video.currentTime = Math.max(0, video.duration - 0.05);
    video.pause();
  };

  const handleVideoReady = () => {
    if (introCompleted) {
      showFinalFrame();
    }
  };

  const handleVideoEnd = () => {
    localStorage.setItem("introPlayed", "true");
    setIntroCompleted(true);
  };

  const replayIntro = async () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    setIntroCompleted(false);
    video.currentTime = 0;
    video.muted = !soundEnabled;
    await video.play().catch(() => undefined);
  };

  const enableSound = async () => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    video.muted = false;
    video.volume = 0.7;
    await video.play().catch(() => undefined);
    setSoundEnabled(true);
  };

  return (
    <section className="hero" id="top">
      <video
        ref={videoRef}
        className={`hero-background-video ${introCompleted ? "is-complete" : ""}`}
        src={heroVideoPath}
        autoPlay={!introCompleted}
        muted={!soundEnabled}
        playsInline
        preload="metadata"
        onLoadedMetadata={handleVideoReady}
        onEnded={handleVideoEnd}
        aria-hidden="true"
      />
      <span className="hero-background-light" aria-hidden="true" />
      <span className="hero-background-overlay" aria-hidden="true" />
      {!introCompleted ? (
        <motion.button
          className={`hero-sound-button ${soundEnabled ? "is-enabled" : ""}`}
          type="button"
          onClick={enableSound}
          disabled={soundEnabled}
          whileHover={soundEnabled ? undefined : { y: -2, scale: 1.02 }}
          whileTap={soundEnabled ? undefined : { scale: .98 }}
        >
          <Volume2 size={16} /> {soundEnabled ? "Sound On" : "Enable Sound"}
        </motion.button>
      ) : (
        <motion.button
          className="hero-sound-button hero-replay-button"
          type="button"
          onClick={replayIntro}
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: .98 }}
        >
          <RotateCcw size={14} /> Replay Intro
        </motion.button>
      )}
      <div className="hero-copy">
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="kicker">
          AI Engineer · Full Stack Developer · GraphRAG Developer
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          SUBIKSHA THANGAVEL
        </motion.h1>
        <motion.div className="role-stack" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.22 }}>
          <span>AI Engineer</span>
          <span>Full Stack Developer</span>
          <span>GraphRAG Developer</span>
          <span>Data Engineering</span>
          <span>Data Analytics</span>
          <span>Data Science</span>
        </motion.div>
        <motion.p className="hero-text" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34 }}>
          Building intelligent AI and full-stack applications while exploring data engineering, analytics, and data science to create practical, data-driven solutions.
        </motion.p>
        <motion.div className="hero-actions" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
          <a className="btn primary" href="#projects">View Projects <MoveRight size={18} /></a>
          <a className="btn" href={resumePath} download="Subiksha_Thangavel_Resume.pdf">Download Resume <Download size={18} /></a>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about"><ArrowDown size={18} /></a>
    </section>
  );
}
