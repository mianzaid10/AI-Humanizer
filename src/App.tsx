import { useEffect, useState } from "react";

type ConfettiPiece = {
  id: number;
  left: number;
  delay: number;
  duration: number;
  rotation: number;
  drift: number;
  size: number;
  color: string;
};

const confettiPalette = ["#d95f59", "#f5b69b", "#4b2939", "#f1d4a6", "#c76d79", "#f6efe4"];

function CakeIllustration() {
  return (
    <div className="cake-scene" aria-label="Animated birthday cake illustration">
      <svg viewBox="0 0 420 360" className="cake-svg" role="img" aria-hidden="true">
        <g className="cake-tilt">
          <path
            d="M90 222C90 196 110 176 136 176H286C312 176 332 196 332 222V230C332 257 309 280 282 280H140C113 280 90 257 90 230V222Z"
            fill="#f8ead6"
            stroke="#4b2939"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M128 178H294L310 120C315 100 300 82 279 82H143C122 82 107 100 112 120L128 178Z"
            fill="#d95f59"
            stroke="#4b2939"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          <path d="M118 132H304" stroke="#4b2939" strokeWidth="4" strokeLinecap="round" />
          <path d="M135 116H287" stroke="#4b2939" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M176 91C176 76 189 64 205 64H217C233 64 246 76 246 91V102H176V91Z"
            fill="#f4d28a"
            stroke="#4b2939"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          <g>
            <path d="M170 180V125M210 180V115M250 180V125M190 90L190 66M230 90L230 62M215 60L215 82" stroke="#4b2939" strokeWidth="4" strokeLinecap="round" />
            <path d="M150 100H272" stroke="#4b2939" strokeWidth="5" strokeLinecap="round" />
            <g>
              <path d="M152 80C152 67 162 56 175 56H186C199 56 209 67 209 80V92H152V80Z" fill="#f6efe4" stroke="#4b2939" strokeWidth="4" strokeLinejoin="round" />
              <path d="M258 80C258 67 268 56 281 56H292C305 56 315 67 315 80V92H258V80Z" fill="#f6efe4" stroke="#4b2939" strokeWidth="4" strokeLinejoin="round" />
            </g>
          </g>

          <g>
            <path d="M195 84C195 68 207 56 223 56C239 56 251 68 251 84V103H195V84Z" fill="#f6efe4" stroke="#4b2939" strokeWidth="4" strokeLinejoin="round" />
            <path d="M188 71C188 62 195 55 204 55H203C210 55 217 62 217 71V77H188V71Z" fill="#d95f59" stroke="#4b2939" strokeWidth="4" strokeLinejoin="round" />
            <path d="M202 90C202 80 210 72 220 72H224C234 72 242 80 242 90V103H202V90Z" fill="#f5df67" stroke="#4b2939" strokeWidth="4" strokeLinejoin="round" />
          </g>

          <g>
            <circle cx="160" cy="146" r="12" fill="#f5d67e" stroke="#4b2939" strokeWidth="4" />
            <circle cx="255" cy="146" r="12" fill="#f5d67e" stroke="#4b2939" strokeWidth="4" />
            <path d="M160 160C175 174 185 179 200 179C215 179 228 174 240 160" fill="none" stroke="#4b2939" strokeWidth="4" strokeLinecap="round" />
          </g>

          <path d="M118 228H298" stroke="#4b2939" strokeWidth="4" strokeLinecap="round" />
          <path d="M112 246H306" stroke="#4b2939" strokeWidth="5" strokeLinecap="round" />
          <path d="M122 293H298" stroke="#4b2939" strokeWidth="4" strokeLinecap="round" />
        </g>

        <g className="cake-candle candle-one">
          <rect x="158" y="32" width="8" height="34" rx="4" fill="#f6efe4" stroke="#4b2939" strokeWidth="3" />
          <path d="M162 20C168 24 170 29 162 36C154 29 156 24 162 20Z" fill="#f5d67e" stroke="#4b2939" strokeWidth="3" />
          <path d="M162 38V50" stroke="#4b2939" strokeWidth="3" strokeLinecap="round" />
          <path d="M162 48C168 48 172 52 172 58C172 66 166 70 162 74C158 70 152 66 152 58C152 52 156 48 162 48Z" fill="#d95f59" stroke="#4b2939" strokeWidth="3" />
        </g>
        <g className="cake-candle candle-two">
          <rect x="204" y="18" width="8" height="40" rx="4" fill="#f6efe4" stroke="#4b2939" strokeWidth="3" />
          <path d="M208 8C214 12 216 17 208 24C200 17 202 12 208 8Z" fill="#f5d67e" stroke="#4b2939" strokeWidth="3" />
          <path d="M208 26V38" stroke="#4b2939" strokeWidth="3" strokeLinecap="round" />
          <path d="M208 36C214 36 218 40 218 46C218 54 212 58 208 62C204 58 198 54 198 46C198 40 202 36 208 36Z" fill="#d95f59" stroke="#4b2939" strokeWidth="3" />
        </g>
        <g className="cake-candle candle-three">
          <rect x="250" y="30" width="8" height="34" rx="4" fill="#f6efe4" stroke="#4b2939" strokeWidth="3" />
          <path d="M254 18C260 22 262 27 254 34C246 27 248 22 254 18Z" fill="#f5d67e" stroke="#4b2939" strokeWidth="3" />
          <path d="M254 36V48" stroke="#4b2939" strokeWidth="3" strokeLinecap="round" />
          <path d="M254 46C260 46 264 50 264 56C264 64 258 68 254 72C250 68 244 64 244 56C244 50 248 46 254 46Z" fill="#d95f59" stroke="#4b2939" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

function CatFallback() {
  return (
    <div className="fallback-portrait" role="img" aria-label="Goofy cat in a party hat">
      <div className="cat-shape">
        <div className="cat-ear left" />
        <div className="cat-ear right" />
        <div className="party-hat">
          <div className="hat-band" />
        </div>
        <div className="cat-face">
          <span className="eye left" />
          <span className="eye right" />
          <span className="nose" />
          <span className="smile" />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    document.title = "Happy Birthday, Rabia Ahsan";
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setConfetti([]);
    }
  }, [isOpen]);

  const triggerConfetti = () => {
    const pieces = Array.from({ length: 28 }, (_, index) => ({
      id: index,
      left: 10 + Math.random() * 80,
      delay: index * 0.03,
      duration: 1.5 + Math.random() * 1.4,
      rotation: Math.random() * 220 - 110,
      drift: Math.random() * 120 - 60,
      size: 8 + Math.random() * 10,
      color: confettiPalette[index % confettiPalette.length],
    }));

    setConfetti(pieces);
    window.setTimeout(() => setConfetti([]), 2200);
  };

  const handleToggle = () => {
    setIsOpen((previous) => {
      const next = !previous;
      if (next) {
        triggerConfetti();
      }
      return next;
    });
  };

  return (
    <div className="birthday-page">
      <div className="grain-overlay" aria-hidden="true" />

      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-seal" aria-hidden="true">
            R
          </div>
          <span>THE RABIA EDITION — MADE WITH SISTERLY LOVE</span>
        </div>

        <div className="topbar-note">AN OFFICIAL DAY OFF FROM BEING NORMAL</div>
      </header>

      <main className="hero-shell">
        <section className="hero-copy">
          <p className="eyebrow">TODAY'S FORECAST: ALL ABOUT YOU</p>

          <h1>
            Happy birthday, <span className="name-highlight">Rabia Ahsan.</span>
          </h1>

          <p className="love-note">
            Tum meri behen hi nahi, meri favourite partner-in-crime ho. May your year be full of belly laughs,
            lovely surprises, and cake you absolutely do not have to share.
          </p>

          <p className="signature">
            Love you loads, <span>Your (obviously) favourite sibling</span>
          </p>

          <button
            type="button"
            className="surprise-button"
            aria-expanded={isOpen}
            aria-controls="birthday-surprise"
            onClick={handleToggle}
          >
            {isOpen ? "Hide the evidence" : "Open your surprise"}
          </button>
        </section>

        <section id="birthday-surprise" className="hero-visual" aria-live="polite">
          {isOpen ? (
            <div className="photo-frame">
              {imageError ? (
                <CatFallback />
              ) : (
                <img
                  src="/rabia-funny.jpg"
                  alt="Birthday girl being iconic"
                  onError={() => setImageError(true)}
                />
              )}

              <div className="polaroid-caption">
                {imageError ? "A VERY SERIOUS PORTRAIT" : "EXHIBIT A — Birthday girl. Caught being iconic."}
              </div>

              {imageError ? <p className="photo-hint">The funniest photo is still under investigation.</p> : null}
            </div>
          ) : (
            <>
              <CakeIllustration />
              <div className="save-note">Save me a slice.</div>
            </>
          )}
        </section>

        {confetti.length > 0 ? (
          <div className="confetti-layer" aria-hidden="true">
            {confetti.map((piece) => (
              <span
                key={piece.id}
                className="confetti-piece"
                style={{
                  left: `${piece.left}%`,
                  width: `${piece.size}px`,
                  height: `${piece.size * 1.5}px`,
                  background: piece.color,
                  animationDelay: `${piece.delay}s`,
                  animationDuration: `${piece.duration}s`,
                  transform: `translate(0, -20px) rotate(${piece.rotation}deg)`,
                  // use CSS variables so the fall animation can transform again cleanly,
                  // while this inline transform acts as a starting point.
                }}
              />
            ))}
          </div>
        ) : null}
      </main>

      <footer className="site-footer">
        HAPPY BIRTHDAY, RABIA AHSAN · CAKE CALORIES DO NOT COUNT TODAY
      </footer>
    </div>
  );
}
