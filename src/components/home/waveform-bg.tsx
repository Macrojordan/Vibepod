"use client";

export default function WaveformBg() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-background" />

      {/* Slow-moving purple gradient blob */}
      <div
        className="absolute -top-1/4 -left-1/4 h-[80vh] w-[80vh] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.25 280 / 0.4), transparent 70%)",
          animation: "drift1 20s ease-in-out infinite alternate",
        }}
      />

      {/* Second gradient blob */}
      <div
        className="absolute -right-1/4 top-1/3 h-[60vh] w-[60vh] rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(circle, oklch(0.65 0.25 330 / 0.3), transparent 70%)",
          animation: "drift2 25s ease-in-out infinite alternate",
        }}
      />

      {/* Subtle bottom wave gradient */}
      <div
        className="absolute bottom-0 left-0 h-[40vh] w-full opacity-10"
        style={{
          background:
            "linear-gradient(180deg, transparent, oklch(0.65 0.25 280 / 0.2))",
          animation: "drift3 15s ease-in-out infinite alternate",
        }}
      />

      {/* Keyframe animations */}
      <style jsx>{`
        @keyframes drift1 {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(10vw, 10vh) scale(1.15);
          }
        }
        @keyframes drift2 {
          0% {
            transform: translate(0, 0) scale(1);
          }
          100% {
            transform: translate(-8vw, -12vh) scale(1.1);
          }
        }
        @keyframes drift3 {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-5vw);
          }
        }
      `}</style>
    </div>
  );
}
