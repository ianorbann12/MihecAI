"use client";

const elements = [
  { emoji: "⭐", top: "5%", left: "3%", size: 28, delay: 0, duration: 6 },
  { emoji: "📚", top: "12%", left: "88%", size: 26, delay: 1.5, duration: 7 },
  { emoji: "✏️", top: "25%", left: "5%", size: 24, delay: 0.8, duration: 5.5 },
  { emoji: "🎨", top: "8%", left: "45%", size: 22, delay: 2, duration: 8 },
  { emoji: "🔢", top: "70%", left: "92%", size: 24, delay: 3, duration: 6.5 },
  { emoji: "🌈", top: "80%", left: "4%", size: 30, delay: 1, duration: 7.5 },
  { emoji: "💡", top: "45%", left: "95%", size: 22, delay: 2.5, duration: 5 },
  { emoji: "🎵", top: "60%", left: "2%", size: 20, delay: 0.5, duration: 6 },
  { emoji: "🚀", top: "15%", left: "70%", size: 24, delay: 3.5, duration: 7 },
  { emoji: "🧩", top: "85%", left: "75%", size: 22, delay: 1.2, duration: 6 },
  { emoji: "🌻", top: "35%", left: "90%", size: 26, delay: 2.8, duration: 8 },
  { emoji: "📐", top: "90%", left: "40%", size: 20, delay: 0.3, duration: 5.5 },
  { emoji: "🦋", top: "50%", left: "7%", size: 24, delay: 4, duration: 7 },
  { emoji: "🎈", top: "3%", left: "25%", size: 26, delay: 1.8, duration: 6.5 },
  { emoji: "🌍", top: "75%", left: "20%", size: 24, delay: 3.2, duration: 7.5 },
  { emoji: "✨", top: "40%", left: "50%", size: 18, delay: 0.6, duration: 5 },
];

export function FloatingElements() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {elements.map((el, i) => (
        <span
          key={i}
          className="absolute select-none opacity-30"
          style={{
            top: el.top,
            left: el.left,
            fontSize: el.size,
            animation: `float-element ${el.duration}s ease-in-out ${el.delay}s infinite`,
          }}
        >
          {el.emoji}
        </span>
      ))}
    </div>
  );
}
