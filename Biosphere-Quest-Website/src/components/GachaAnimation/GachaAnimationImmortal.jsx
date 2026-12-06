import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const IMMORTAL_STARS = [
  { id: 1, x: "-22%", y: "-14%", size: 46, delay: 0.15 },
  { id: 2, x: "22%", y: "-12%", size: 42, delay: 0.28 },
  { id: 3, x: "0%", y: "0%", size: 78, delay: 0.05 },
  { id: 4, x: "-16%", y: "18%", size: 40, delay: 0.4 },
  { id: 5, x: "18%", y: "16%", size: 44, delay: 0.52 },
];

const IMMORTAL_EMBLEMS = [
  { id: "crown", label: "SOLAR CROWN", glyph: "☀", x: "0%", y: "-26%", delay: 0.1 },
  { id: "astra", label: "ASTRAL KEY", glyph: "✦", x: "24%", y: "-9%", delay: 0.25 },
  { id: "halo", label: "ETERNAL HALO", glyph: "◎", x: "16%", y: "20%", delay: 0.4 },
  { id: "core", label: "IMMORTAL CORE", glyph: "❖", x: "0%", y: "2%", delay: 0.55 },
  { id: "tide", label: "CELESTIAL TIDE", glyph: "✺", x: "-16%", y: "20%", delay: 0.7 },
  { id: "rift", label: "STARLIGHT RIFT", glyph: "✧", x: "-24%", y: "-9%", delay: 0.85 },
];

const RUNE_STARS = [
  { id: "r1", glyph: "☀", top: "20%", left: "50%", scale: 1.15, delay: 0.1 },
  { id: "r2", glyph: "✦", top: "38%", left: "34%", scale: 0.95, delay: 0.28 },
  { id: "r3", glyph: "❖", top: "48%", left: "50%", scale: 1.05, delay: 0.45 },
  { id: "r4", glyph: "◎", top: "58%", left: "66%", scale: 0.95, delay: 0.62 },
  { id: "r5", glyph: "✧", top: "74%", left: "38%", scale: 1.0, delay: 0.78 },
];

function formatCountdown(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const hrs = String(Math.floor(safe / 3600)).padStart(2, "0");
  const mins = String(Math.floor((safe % 3600) / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return `06:${hrs}:${mins}:${secs}`;
}

export default function GachaAnimationImmortal({
  reward = {
    name: "Sovereign of Eternal Dawn",
    title: "IMMORTAL TITLE",
    rarity: "IMMORTAL",
    icon: "👑",
    subtitle: "Mythic Celestial Artifact & Title",
  },
  onComplete,
  onSkip,
  playSfx,
}) {
  // Phases: "pull" -> "emblems" -> "runes" -> "countdown" -> "reveal"
  const [phase, setPhase] = useState("pull");
  const [flashActive, setFlashActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(21);
  const [replayKey, setReplayKey] = useState(0);

  const streaks = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 11 + 4) % 96}%`,
        height: 70 + (i % 5) * 38,
        width: i % 3 === 0 ? 3 : 1.5,
        delay: (i * 0.12) % 1.4,
        duration: 1.1 + (i % 4) * 0.25,
        gold: i % 2 === 0,
      })),
    []
  );

  const ambientParticles = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 7) % 98}%`,
        top: `${(i * 29 + 13) % 94}%`,
        size: (i % 3) + 2,
        delay: (i * 0.17) % 2.5,
        duration: 2.2 + (i % 4) * 0.6,
      })),
    []
  );

  const waveBars = useMemo(() => Array.from({ length: 28 }, (_, i) => i), []);

  useEffect(() => {
    setPhase("pull");
    setFlashActive(false);
    setSecondsLeft(21);
    playSfx?.("levelup");

    const t1 = setTimeout(() => {
      setFlashActive(true);
      playSfx?.("correct");
      setTimeout(() => setFlashActive(false), 320);
      setPhase("emblems");
    }, 3200);

    const t2 = setTimeout(() => {
      setPhase("runes");
    }, 6400);

    const t3 = setTimeout(() => {
      setPhase("countdown");
    }, 9200);

    const t4 = setTimeout(() => {
      setFlashActive(true);
      playSfx?.("levelup");
      setTimeout(() => setFlashActive(false), 380);
      setPhase("reveal");
    }, 12400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [replayKey, playSfx]);

  useEffect(() => {
    if (phase !== "countdown") return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 18 ? prev - 1 : 21));
    }, 950);
    return () => clearInterval(interval);
  }, [phase]);

  const handleReplay = () => {
    setReplayKey((k) => k + 1);
  };

  const handleFinish = () => {
    onComplete?.(reward);
  };

  return (
    <div
      key={replayKey}
      style={{
        position: "relative",
        width: "100%",
        minHeight: 540,
        borderRadius: 24,
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 42%, #28194a 0%, #110d29 52%, #050612 100%)",
        border: "1.5px solid rgba(255, 215, 102, 0.45)",
        boxShadow: "0 24px 70px rgba(0, 0, 0, 0.7), 0 0 45px rgba(250, 204, 21, 0.18)",
        color: "#fff",
        fontFamily: "'Nunito', 'Segoe UI', system-ui, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        boxSizing: "border-box",
      }}
    >
      {/* Subtle Celestial Grid & Radial Glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255, 215, 102, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 215, 102, 0.06) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <motion.div
        animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, rgba(251, 191, 36, 0.24), rgba(139, 92, 246, 0.14) 48%, transparent 75%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Twinkling Gold & Starlight Dust */}
      {ambientParticles.map((pt) => (
        <motion.span
          key={pt.id}
          animate={{ opacity: [0.15, 0.95, 0.15], scale: [0.7, 1.4, 0.7] }}
          transition={{ duration: pt.duration, repeat: Infinity, delay: pt.delay }}
          style={{
            position: "absolute",
            left: pt.left,
            top: pt.top,
            width: pt.size,
            height: pt.size,
            borderRadius: "50%",
            background: pt.id % 3 === 0 ? "#fde047" : "#fef08a",
            boxShadow: "0 0 10px rgba(253, 224, 71, 0.85)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      ))}

      {/* Vertical Light Streaks */}
      {streaks.map((s) => (
        <motion.div
          key={s.id}
          initial={{ y: -120, opacity: 0 }}
          animate={{ y: 560, opacity: [0, 0.75, 0] }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            top: 0,
            left: s.left,
            width: s.width,
            height: s.height,
            background: s.gold
              ? "linear-gradient(180deg, transparent, #fde047, #f59e0b, transparent)"
              : "linear-gradient(180deg, transparent, #e0f2fe, #c084fc, transparent)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      ))}

      {/* Top HUD Bar: Tier Badge + Skip / Replay */}
      <div
        style={{
          position: "absolute",
          top: 16,
          left: 18,
          right: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 20,
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 12px",
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 900,
            letterSpacing: 1.2,
            color: "#fef08a",
            background: "rgba(245, 158, 11, 0.16)",
            border: "1px solid rgba(253, 224, 71, 0.5)",
          }}
        >
          ✦ IMMORTAL ASCENSION • RAREST TIER
        </span>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            onClick={handleReplay}
            style={{
              background: "rgba(15, 23, 42, 0.78)",
              border: "1px solid rgba(253, 224, 71, 0.35)",
              color: "#fef08a",
              borderRadius: 10,
              padding: "5px 11px",
              fontSize: 11.5,
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            ↻ Replay
          </button>
          {phase !== "reveal" && (
            <button
              type="button"
              onClick={() => {
                setPhase("reveal");
                onSkip?.();
              }}
              style={{
                background: "rgba(15, 23, 42, 0.78)",
                border: "1px solid rgba(148, 163, 184, 0.35)",
                color: "#e2e8f0",
                borderRadius: 10,
                padding: "5px 11px",
                fontSize: 11.5,
                fontWeight: 800,
                cursor: "pointer",
              }}
            >
              Skip →
            </button>
          )}
        </div>
      </div>

      {/* Transition Flash Overlay */}
      <AnimatePresence>
        {flashActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.92 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle, #fffbeb 0%, #fde047 45%, rgba(245, 158, 11, 0.4) 100%)",
              pointerEvents: "none",
              zIndex: 30,
            }}
          />
        )}
      </AnimatePresence>

      {/* BEAT 1: STAR PULL & INTERSECTING CELESTIAL RINGS */}
      {phase === "pull" && (
        <motion.div
          key="pull"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "relative",
            width: "100%",
            height: 420,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          {/* Rotating Golden Astrolabe Rings */}
          <motion.div
            animate={{ rotate: 360, scale: [0.95, 1.05, 0.95] }}
            transition={{ rotate: { duration: 12, repeat: Infinity, ease: "linear" }, scale: { duration: 3, repeat: Infinity } }}
            style={{
              position: "absolute",
              width: 270,
              height: 270,
              borderRadius: "50%",
              border: "1.5px solid rgba(253, 224, 71, 0.55)",
              boxShadow: "0 0 30px rgba(250, 204, 21, 0.25), inset 0 0 24px rgba(250, 204, 21, 0.15)",
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              width: 340,
              height: 340,
              borderRadius: "50%",
              border: "1px dashed rgba(254, 240, 138, 0.45)",
            }}
          />

          {/* 4-Point Celestial Stars */}
          {IMMORTAL_STARS.map((st) => (
            <motion.div
              key={st.id}
              initial={{ scale: 0, opacity: 0, rotate: -45 }}
              animate={{ scale: [0, 1.25, 1], opacity: [0, 1, 0.95], rotate: 0 }}
              transition={{ duration: 0.85, delay: st.delay, ease: "easeOut" }}
              style={{
                position: "absolute",
                left: `calc(50% + ${st.x})`,
                top: `calc(50% + ${st.y})`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <motion.svg
                width={st.size}
                height={st.size}
                viewBox="0 0 100 100"
                animate={{ scale: [1, 1.18, 1], rotate: [0, 12, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ filter: "drop-shadow(0 0 18px rgba(253, 224, 71, 0.95))" }}
              >
                <path
                  d="M50 2 C54 34, 66 46, 98 50 C66 54, 54 66, 50 98 C46 66, 34 54, 2 50 C34 46, 46 34, 50 2 Z"
                  fill="#fffbeb"
                />
                <circle cx="50" cy="50" r="9" fill="#fde047" />
              </motion.svg>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* BEAT 2: GLOWING IMMORTAL EMBLEMS CONSTELLATION */}
      {phase === "emblems" && (
        <motion.div
          key="emblems"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "relative",
            width: "100%",
            height: 430,
            zIndex: 10,
          }}
        >
          {IMMORTAL_EMBLEMS.map((em) => (
            <motion.div
              key={em.id}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.55, delay: em.delay, ease: "easeOut" }}
              style={{
                position: "absolute",
                left: `calc(50% + ${em.x})`,
                top: `calc(50% + ${em.y})`,
                transform: "translate(-50%, -50%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 16px rgba(250, 204, 21, 0.45)",
                    "0 0 34px rgba(253, 224, 71, 0.9)",
                    "0 0 16px rgba(250, 204, 21, 0.45)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: "22px",
                  background: "rgba(24, 18, 54, 0.85)",
                  border: "1.5px solid rgba(253, 224, 71, 0.75)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 30,
                  color: "#fde047",
                }}
              >
                {em.glyph}
              </motion.div>
              <span
                style={{
                  fontSize: 9.5,
                  fontWeight: 900,
                  letterSpacing: 1,
                  color: "#fef08a",
                  textShadow: "0 0 10px rgba(250, 204, 21, 0.7)",
                }}
              >
                {em.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* BEAT 3: RUNE 4-POINT STARS WITH VERTICAL LIGHT RAYS */}
      {phase === "runes" && (
        <motion.div
          key="runes"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "relative",
            width: "100%",
            height: 430,
            zIndex: 10,
          }}
        >
          {/* Central Vertical Pillar Ray */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: [0.35, 0.8, 0.45] }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: "50%",
              top: "6%",
              bottom: "6%",
              width: 2,
              transform: "translateX(-50%)",
              background: "linear-gradient(180deg, transparent, #fde047, #fffbeb, transparent)",
              boxShadow: "0 0 18px rgba(253, 224, 71, 0.8)",
            }}
          />

          {RUNE_STARS.map((rs) => (
            <motion.div
              key={rs.id}
              initial={{ scale: 0.2, opacity: 0 }}
              animate={{ scale: rs.scale, opacity: 1 }}
              transition={{ duration: 0.5, delay: rs.delay }}
              style={{
                position: "absolute",
                top: rs.top,
                left: rs.left,
                transform: "translate(-50%, -50%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: 2,
                  height: 54,
                  background: "linear-gradient(180deg, transparent, rgba(253, 224, 71, 0.75), transparent)",
                  marginBottom: -10,
                }}
              />
              <motion.div
                animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.12, 1] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(253,224,71,0.28), rgba(15,23,42,0.85))",
                  border: "1px solid rgba(253, 224, 71, 0.65)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  color: "#fffbeb",
                  boxShadow: "0 0 24px rgba(250, 204, 21, 0.65)",
                }}
              >
                {rs.glyph}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* BEAT 4: COUNTDOWN CLOCK + HORIZONTAL WAVEFORM HUD */}
      {phase === "countdown" && (
        <motion.div
          key="countdown"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 780,
            padding: "36px 18px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            zIndex: 10,
          }}
        >
          <div style={{ fontSize: 11, fontWeight: 900, letterSpacing: 2.2, color: "#fde047" }}>
            SYNCHRONIZING IMMORTAL RESONANCE
          </div>

          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            {/* Left Waveform */}
            <div style={{ display: "flex", alignItems: "center", gap: 3, height: 48, flex: 1, justifyContent: "flex-end" }}>
              {waveBars.slice(0, 14).map((b) => (
                <motion.span
                  key={b}
                  animate={{ height: [8, 36, 12, 42, 10] }}
                  transition={{ duration: 0.9 + (b % 4) * 0.2, repeat: Infinity, delay: b * 0.05 }}
                  style={{
                    width: 3,
                    borderRadius: 999,
                    background: "linear-gradient(180deg, #fef08a, #f59e0b)",
                  }}
                />
              ))}
            </div>

            {/* Digital Timer */}
            <div
              style={{
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                fontSize: "clamp(28px, 5vw, 48px)",
                fontWeight: 900,
                letterSpacing: 3,
                color: "#ffffff",
                textShadow: "0 0 24px rgba(253, 224, 71, 0.9)",
                padding: "8px 18px",
                borderRadius: 16,
                background: "rgba(15, 23, 42, 0.72)",
                border: "1px solid rgba(253, 224, 71, 0.45)",
              }}
            >
              {formatCountdown(secondsLeft)}
            </div>

            {/* Right Waveform */}
            <div style={{ display: "flex", alignItems: "center", gap: 3, height: 48, flex: 1, justifyContent: "flex-start" }}>
              {waveBars.slice(14).map((b) => (
                <motion.span
                  key={b}
                  animate={{ height: [10, 42, 12, 34, 8] }}
                  transition={{ duration: 0.9 + (b % 4) * 0.2, repeat: Infinity, delay: b * 0.05 }}
                  style={{
                    width: 3,
                    borderRadius: 999,
                    background: "linear-gradient(180deg, #fef08a, #f59e0b)",
                  }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* BEAT 5: IMMORTAL REWARD CARD REVEAL */}
      {phase === "reveal" && (
        <motion.div
          key="reveal"
          initial={{ scale: 0.75, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          style={{
            position: "relative",
            zIndex: 12,
            maxWidth: 420,
            width: "100%",
            textAlign: "center",
            padding: "32px 26px",
            borderRadius: 28,
            background: "linear-gradient(160deg, rgba(30, 20, 62, 0.94), rgba(15, 23, 42, 0.94))",
            border: "2px solid rgba(253, 224, 71, 0.75)",
            boxShadow: "0 24px 60px rgba(0, 0, 0, 0.65), 0 0 50px rgba(250, 204, 21, 0.35)",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "5px 14px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 900,
              letterSpacing: 1.5,
              color: "#080d18",
              background: "linear-gradient(90deg, #fde047, #f59e0b)",
              marginBottom: 14,
            }}
          >
            ✦ {reward.rarity || "IMMORTAL"} PULL ✦
          </div>

          <motion.div
            animate={{ y: [-6, 6, -6], scale: [1, 1.07, 1] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: 96,
              height: 96,
              margin: "0 auto 14px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(253,224,71,0.32), rgba(245,158,11,0.08))",
              border: "1.5px solid rgba(253, 224, 71, 0.65)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 46,
              boxShadow: "0 0 32px rgba(250, 204, 21, 0.45)",
            }}
          >
            {reward.icon || "👑"}
          </motion.div>

          <h3
            style={{
              margin: 0,
              fontSize: 24,
              fontWeight: 900,
              background: "linear-gradient(90deg, #ffffff, #fde047, #f59e0b)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {reward.name}
          </h3>

          <p style={{ margin: "8px 0 20px", fontSize: 13, color: "#cbd5e1", fontWeight: 700 }}>
            {reward.subtitle || reward.title || "Rarest Immortal Reward Unlocked"}
          </p>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={handleFinish}
            style={{
              width: "100%",
              padding: "12px 20px",
              borderRadius: 14,
              border: "none",
              background: "linear-gradient(90deg, #fde047, #f59e0b)",
              color: "#080d18",
              fontWeight: 900,
              fontSize: 14,
              cursor: "pointer",
              boxShadow: "0 0 24px rgba(250, 204, 21, 0.45)",
            }}
          >
            Claim Immortal Reward
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}