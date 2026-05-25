import { useState, useEffect, useRef } from "react";

const LEAF_COLORS = ["#4a7c4e", "#5a9460", "#3d6b42", "#6bab72", "#2e5233", "#82c288"];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function Leaf({ id, style, variant }) {
  const paths = [
    "M10,0 C20,-5 35,10 30,25 C25,40 5,45 0,30 C-5,15 0,5 10,0 Z",
    "M15,0 C30,0 40,15 35,30 C30,45 10,48 3,35 C-4,22 0,0 15,0 Z",
    "M5,0 C18,-3 32,8 28,22 C24,36 8,40 2,28 C-4,16 -8,3 5,0 Z",
  ];
  const path = paths[variant % paths.length];
  const color = LEAF_COLORS[id % LEAF_COLORS.length];
  return (
    <div style={{ position: "absolute", ...style, pointerEvents: "none" }}>
      <svg width="32" height="36" viewBox="-5 -5 50 55" style={{ display: "block" }}>
        <path d={path} fill={color} opacity="0.72" />
        <line x1="15" y1="2" x2="10" y2="36" stroke={color} strokeWidth="1" opacity="0.5" />
      </svg>
    </div>
  );
}

function useLeaves(count = 18) {
  const [leaves, setLeaves] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      variant: Math.floor(Math.random() * 3),
      left: randomBetween(0, 100),
      delay: randomBetween(0, 14),
      duration: randomBetween(8, 18),
      size: randomBetween(0.6, 1.4),
      swing: randomBetween(60, 160),
      rotation: randomBetween(-180, 180),
      rotSpeed: randomBetween(120, 400),
      key: Math.random(),
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setLeaves((prev) => {
        const idx = Math.floor(Math.random() * prev.length);
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          left: randomBetween(0, 100),
          delay: 0,
          duration: randomBetween(8, 18),
          size: randomBetween(0.6, 1.4),
          swing: randomBetween(60, 160),
          rotation: randomBetween(-180, 180),
          rotSpeed: randomBetween(120, 400),
          key: Math.random(),
        };
        return updated;
      });
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return leaves;
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Cormorant+Garamond:wght@300;400;500;600&family=Lato:wght@300;400&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

body { background: #fff; }

@keyframes leafFall {
  0% { transform: translateY(-80px) translateX(0px) rotate(var(--rot)); opacity: 0; }
  5% { opacity: 1; }
  50% { transform: translateY(50vh) translateX(var(--swing)) rotate(calc(var(--rot) + 180deg)); }
  100% { transform: translateY(105vh) translateX(0px) rotate(calc(var(--rot) + var(--rotspeed))); opacity: 0; }
}

@keyframes leafSway {
  0%, 100% { transform: rotate(var(--rot)) scale(var(--sz)); }
  33% { transform: rotate(calc(var(--rot) + 15deg)) scale(var(--sz)); }
  66% { transform: rotate(calc(var(--rot) - 12deg)) scale(var(--sz)); }
}

@keyframes floatUp {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
}

@keyframes pulseRing {
  0% { transform: scale(0.95); opacity: 0.7; }
  70% { transform: scale(1.08); opacity: 0; }
  100% { transform: scale(0.95); opacity: 0; }
}

@keyframes shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}

@keyframes countDown {
  from { stroke-dashoffset: 0; }
  to { stroke-dashoffset: 283; }
}

@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes bgPulse {
  0%, 100% { opacity: 0.04; }
  50% { opacity: 0.08; }
}

.leaf-wrap {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 1;
}

.page {
  min-height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  font-family: 'Lato', sans-serif;
}

.bg-mandala {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 700px;
  height: 700px;
  opacity: 0.035;
  animation: bgPulse 6s ease-in-out infinite;
  pointer-events: none;
  z-index: 0;
}

.bg-circles {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
}

.bg-circle {
  position: absolute;
  border-radius: 50%;
  border: 1px solid #3d6b42;
}

.content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  padding: 2rem 1.5rem;
  max-width: 700px;
  width: 100%;
  animation: fadeSlideUp 1.1s ease both;
}

.logo-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 2.2rem;
  animation: floatUp 5s ease-in-out infinite;
}

.logo-icon {
  width: 80px;
  height: 80px;
}

.brand-name {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.1rem, 6vw, 3.4rem);
  font-weight: 700;
  color: #2e5233;
  letter-spacing: -0.5px;
  text-align: center;
  line-height: 1.1;
}

.brand-sub {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(1rem, 3vw, 1.3rem);
  color: #5a9460;
  font-weight: 400;
  letter-spacing: 4px;
  text-transform: uppercase;
  text-align: center;
  margin-top: -4px;
}

.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 1.6rem 0;
  width: 100%;
  max-width: 380px;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, #5a9460, transparent);
}

.divider-leaf {
  width: 20px; height: 20px;
}

.coming-soon-text {
  font-family: 'Playfair Display', serif;
  font-size: clamp(2.4rem, 7vw, 4.2rem);
  font-weight: 600;
  font-style: italic;
  color: #2e5233;
  text-align: center;

  background: linear-gradient(135deg, #2e5233 0%, #5a9460 50%, #2e5233 100%);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 4s linear infinite;
  margin-bottom: 0.6rem;
}

.tagline {
  font-family: 'Cormorant Garamond', serif;
  font-size: clamp(1rem, 2.8vw, 1.22rem);
  color: #5a7c5e;
  text-align: center;
  font-weight: 300;
  letter-spacing: 1px;
  line-height: 1.7;
  max-width: 480px;
  margin-bottom: 2.4rem;
}

.pillars {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 2.4rem;
}

.pillar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 1rem 1.3rem;
  border: 1px solid #c2dfc4;
  border-radius: 18px;
  background: rgba(255,255,255,0.82);
  min-width: 100px;
  backdrop-filter: blur(4px);
}

.pillar-icon {
  font-size: 26px;
  line-height: 1;
}

.pillar-label {
  font-family: 'Lato', sans-serif;
  font-size: 11px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #3d6b42;
  font-weight: 400;
  text-align: center;
}

.notify-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 2.4rem;
  width: 100%;
  max-width: 440px;
}

.notify-row {
  display: flex;
  gap: 0;
  width: 100%;
  border: 1.5px solid #5a9460;
  border-radius: 50px;
  overflow: hidden;
  background: #fff;
}

.notify-input {
  flex: 1;
  border: none;
  outline: none;
  padding: 0.75rem 1.3rem;
  font-family: 'Lato', sans-serif;
  font-size: 14px;
  color: #2e5233;
  background: transparent;
}

.notify-input::placeholder { color: #aac4ad; }

.notify-btn {
  border: none;
  background: #3d6b42;
  color: #fff;
  padding: 0 1.5rem;
  font-family: 'Lato', sans-serif;
  font-size: 13px;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.2s;
  border-radius: 0 50px 50px 0;
  font-weight: 400;
}

.notify-btn:hover { background: #2e5233; }

.notify-msg {
  font-size: 13px;
  color: #5a9460;
  text-align: center;
  min-height: 18px;
}

.contact-card {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 1rem 1.8rem;
  border: 1px solid #c2dfc4;
  border-radius: 60px;
  background: rgba(255,255,255,0.9);
  margin-bottom: 1.8rem;
  position: relative;
  backdrop-filter: blur(4px);
}

.contact-ring {
  position: absolute;
  top: 50%; left: 1.3rem;
  transform: translate(-50%,-50%);
  width: 42px; height: 42px;
  border-radius: 50%;
  border: 1.5px solid #5a9460;
  animation: pulseRing 2.4s ease-out infinite;
  pointer-events: none;
}

.contact-icon {
  width: 36px; height: 36px;
  background: #3d6b42;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.contact-info {
  display: flex; flex-direction: column; gap: 1px;
}

.contact-label {
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #8ab48d;
  font-family: 'Lato', sans-serif;
}

.contact-number {
  font-family: 'Playfair Display', serif;
  font-size: 1.25rem;
  color: #2e5233;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.footer-note {
  font-size: 11px;
  color: #aac4ad;
  letter-spacing: 2px;
  text-transform: uppercase;
  text-align: center;
}

.arch-top {
  position: absolute;
  top: 0; left: 50%;
  transform: translateX(-50%);
  width: min(520px, 90vw);
  height: 180px;
  border: 1px solid #c2dfc4;
  border-top: none;
  border-radius: 0 0 300px 300px;
  pointer-events: none;
  z-index: 0;
  background: linear-gradient(180deg, rgba(200,230,202,0.13) 0%, transparent 100%);
}
`;

export default function App() {
  const leaves = useLeaves(20);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  function handleNotify() {
    if (!email.includes("@")) { setMsg("Please enter a valid email."); return; }
    setMsg("Thank you! We'll notify you when we launch. 🌿");
    setEmail("");
    setTimeout(() => setMsg(""), 4000);
  }

  return (
    <>
      <style>{styles}</style>

      {/* Falling leaves */}
      <div className="leaf-wrap">
        {leaves.map((l) => (
          <div
            key={l.key + l.id}
            style={{
              position: "absolute",
              left: `${l.left}%`,
              top: "-60px",
              "--rot": `${l.rotation}deg`,
              "--swing": `${l.swing}px`,
              "--sz": l.size,
              "--rotspeed": `${l.rotSpeed}deg`,
              animation: `leafFall ${l.duration}s ${l.delay}s linear forwards`,
              transform: `scale(${l.size})`,
            }}
          >
            <Leaf id={l.id} variant={l.variant} />
          </div>
        ))}
      </div>

      <div className="page">
        {/* Background arch */}
        <div className="arch-top" />

        {/* Background mandala SVG */}
        <svg className="bg-mandala" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          {[40, 80, 120, 160, 190].map((r, i) => (
            <circle key={i} cx="200" cy="200" r={r} stroke="#3d6b42" strokeWidth="0.6" />
          ))}
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return (
              <line key={i} x1={200 + 40 * Math.cos(a)} y1={200 + 40 * Math.sin(a)}
                x2={200 + 190 * Math.cos(a)} y2={200 + 190 * Math.sin(a)}
                stroke="#3d6b42" strokeWidth="0.5" />
            );
          })}
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * 45 * Math.PI) / 180;
            const x = 200 + 115 * Math.cos(a), y = 200 + 115 * Math.sin(a);
            return <ellipse key={i} cx={x} cy={y} rx="16" ry="28"
              transform={`rotate(${i * 45 + 90}, ${x}, ${y})`}
              stroke="#3d6b42" strokeWidth="0.5" />;
          })}
        </svg>

        <div className="content">
          {/* Logo */}
          <div className="logo-wrap">
            <svg className="logo-icon" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="40" cy="40" r="38" stroke="#5a9460" strokeWidth="1.5" />
              <circle cx="40" cy="40" r="30" stroke="#c2dfc4" strokeWidth="0.8" />
              {/* Lotus */}
              <path d="M40 55 C36 50 30 46 30 40 C30 33 35 28 40 26 C45 28 50 33 50 40 C50 46 44 50 40 55Z" fill="#3d6b42" opacity="0.9" />
              <path d="M40 55 C38 48 28 47 26 42 C24 37 28 31 33 30 C31 36 34 43 40 55Z" fill="#5a9460" opacity="0.7" />
              <path d="M40 55 C42 48 52 47 54 42 C56 37 52 31 47 30 C49 36 46 43 40 55Z" fill="#5a9460" opacity="0.7" />
              <path d="M40 55 C37 52 24 53 23 48 C22 43 26 37 31 36 C28 41 33 50 40 55Z" fill="#82c288" opacity="0.5" />
              <path d="M40 55 C43 52 56 53 57 48 C58 43 54 37 49 36 C52 41 47 50 40 55Z" fill="#82c288" opacity="0.5" />
              <line x1="40" y1="55" x2="40" y2="62" stroke="#3d6b42" strokeWidth="1.5" />
              <path d="M35 60 Q40 56 45 60" stroke="#3d6b42" strokeWidth="1" fill="none" />
            </svg>

            <h1 className="brand-name">Healthcare Ayurvedha</h1>
            <p className="brand-sub">Authentic Healing · Ancient Wisdom</p>
          </div>

          {/* Divider */}
          <div className="divider">
            <div className="divider-line" />
            <svg className="divider-leaf" viewBox="0 0 20 20">
              <path d="M10,1 C16,1 19,7 16,13 C13,19 4,19 2,13 C0,7 4,1 10,1Z" fill="#5a9460" opacity="0.7" />
            </svg>
            <div className="divider-line" />
          </div>

          <h2 className="coming-soon-text">Coming Soon</h2>
          <p className="tagline">
            We are preparing something truly healing for you.<br />
            Rooted in the ancient science of Ayurveda — for your body, mind &amp; soul.
          </p>

          {/* Pillars */}
          {/* <div className="pillars">
            {[
              { icon: "🌿", label: "Panchakarma" },
              { icon: "🧘", label: "Yoga & Wellness" },
              { icon: "🌸", label: "Herbal Therapies" },
              { icon: "💆", label: "Rejuvenation" },
            ].map((p) => (
              <div className="pillar" key={p.label}>
                <span className="pillar-icon">{p.icon}</span>
                <span className="pillar-label">{p.label}</span>
              </div>
            ))}
          </div> */}
{/* WhatsApp + Contact */}
<div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: "2.4rem",
  }}
>
  {/* Call */}
  <div className="contact-card">
    <div className="contact-ring" />

    <div className="contact-icon">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"
          fill="#fff"
        />
      </svg>
    </div>

    <div className="contact-info">
      <span className="contact-label">Call Us</span>
      <span className="contact-number">+91 96053 06082</span>
    </div>
  </div>

  {/* WhatsApp */}
  <a
    href="https://wa.me/919605306082?text=Hello%20Healthcare%20Ayurvedha%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services."
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: "none" }}
  >
    <div
      className="contact-card"
      style={{
        cursor: "pointer",
        transition: "0.3s",
      }}
    >
      <div
        className="contact-icon"
        style={{ background: "#25D366" }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 32 32"
          fill="none"
        >
          <path
            d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.8 2 6.8L3 29l6.6-1.9c1.9 1 4 1.5 6.4 1.5 7.2 0 13-5.7 13-12.8C29 8.7 23.2 3 16 3z"
            fill="#fff"
          />
          <path
            d="M12.4 10.8c-.3-.7-.6-.7-.9-.7h-.8c-.3 0-.8.1-1.2.6-.4.5-1.5 1.5-1.5 3.7s1.6 4.3 1.8 4.6c.2.3 3.2 5 7.8 6.8 3.8 1.5 4.6 1.2 5.4 1.1.8-.1 2.5-1 2.9-2 .4-1 .4-1.8.3-2-.1-.2-.4-.3-.9-.5-.5-.2-2.7-1.3-3.1-1.4-.4-.2-.7-.2-1 .2-.3.5-1.2 1.4-1.5 1.7-.3.3-.6.3-1.1.1-.5-.2-2.1-.8-4-2.5-1.5-1.3-2.5-3-2.8-3.5-.3-.5 0-.8.2-1.1.2-.2.5-.6.7-.9.2-.3.3-.5.5-.8.2-.3.1-.6 0-.8-.1-.2-.9-2.2-1.3-3z"
            fill="#25D366"
          />
        </svg>
      </div>

      <div className="contact-info">
        <span className="contact-label">WhatsApp</span>
        <span className="contact-number">Chat Now</span>
      </div>
    </div>
  </a>
</div>

        

          <p className="footer-note">© 2025 Healthcare Ayurvedha · Launching Soon</p>
        </div>
      </div>
    </>
  );
}