import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Ticket, ExternalLink, Star } from "lucide-react";

const loadGsapST = async () => {
  try {
    const g = await import("gsap");
    const st = await import("gsap/ScrollTrigger");
    g.gsap.registerPlugin(st.ScrollTrigger);
    return { gsap: g.gsap, ScrollTrigger: st.ScrollTrigger };
  } catch {
    return null;
  }
};

const PLANS = [
  {
    id: 1,
    name: "STARTER",
    tier: "For MVPs & Prototypes",
    description: "Perfect for startups validating ideas fast",
    status: "on-sale",
    image: "/gallery-1.jpg",
  },
  {
    id: 2,
    name: "GROWTH",
    tier: "For Funded Startups",
    description: "Full MERN stack with custom features & integrations",
    status: "sold-out",
    image: "/gallery-2.jpg",
  },
  {
    id: 3,
    name: "SCALE",
    tier: "For Growing Products",
    description: "React Native + Web with automation & AI layer",
    status: "coming-soon",
    image: "/gallery-3.jpg",
  },
  {
    id: 4,
    name: "ENTERPRISE",
    tier: "Custom Engagement",
    description: "Dedicated team, custom SLA, priority support",
    status: "on-sale",
    image: "/gallery-4.jpg",
  },
];

const STATUS_MAP = {
  "on-sale": {
    text: "Available",
    color: "color: #059669; background: #d1fae5;",
  },
  "sold-out": {
    text: "Popular",
    color: "color: #dc2626; background: #fee2e2;",
  },
  "coming-soon": { text: "New", color: "color: #d97706; background: #fef3c7;" },
};

const BackgroundDecor = () => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      overflow: "hidden",
      pointerEvents: "none",
      zIndex: 5,
    }}
  >
    {[...Array(20)].map((_, i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          width: "2px",
          height: "2px",
          background: "rgba(255, 255, 255, 0.4)",
          borderRadius: "50%",
          filter: "blur(1px)",
          animation: `gsapFadeUp ${2 + Math.random() * 4}s linear infinite`,
          animationDelay: `${Math.random() * 5}s`,
        }}
      />
    ))}
    <svg
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        opacity: 0.05,
      }}
    >
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path
          d="M 40 0 L 0 0 0 40"
          fill="none"
          stroke="white"
          strokeWidth="0.5"
        />
      </pattern>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  </div>
);

const PricingTour = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    let stRef = null;

    loadGsapST().then((libs) => {
      if (!libs) {
        // Fallback: use IntersectionObserver to trigger visibility
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
          },
          { threshold: 0.2 },
        );
        observer.observe(sectionRef.current);
        return;
      }
      const { gsap, ScrollTrigger } = libs;
      stRef = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 80%",
        onEnter: () => setIsVisible(true),
      });
    });

    return () => {
      if (stRef) stRef.kill();
    };
  }, []);

  useEffect(() => {
    if (!isVisible || !contentRef.current) return;

    loadGsapST().then((libs) => {
      if (!libs) {
        // CSS fallback: just show items with a simple animation
        contentRef.current?.querySelectorAll(".tour-item").forEach((el, i) => {
          el.style.animation = `gsapFadeUp 0.6s ease-out ${i * 0.1}s both`;
        });
        return;
      }
      const { gsap } = libs;
      gsap.fromTo(
        contentRef.current.querySelectorAll(".tour-item"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out" },
      );
    });
  }, [isVisible]);

  const getStatus = (status) =>
    STATUS_MAP[status] || {
      text: "Contact Us",
      color: "color: #6b7280; background: #f3f4f6;",
    };

  return (
    <section
      id="pricing"
      ref={sectionRef}
      className="relative w-full min-h-screen tour-bg overflow-hidden"
      style={{ padding: "clamp(3rem, 10vw, 5rem) 0" }}
    >
      <BackgroundDecor />

      {/* Vinyl disc decoration */}
      <div
        className="absolute transition-all duration-700 pointer-events-none"
        style={{
          top: "2rem",
          right: "-5rem",
          width: "clamp(180px, 40vw, 320px)",
          height: "clamp(180px, 40vw, 320px)",
          zIndex: 10,
          opacity: 0.6,
        }}
      >
        <div className="relative w-full h-full">
          {/* SVG vinyl disc */}
          <svg
            viewBox="0 0 200 200"
            style={{ width: "100%", height: "100%" }}
            className="animate-spin-slow"
          >
            <circle
              cx="100"
              cy="100"
              r="98"
              fill="#080808"
              stroke="#1a1a1a"
              strokeWidth="1"
            />
            {[...Array(24)].map((_, i) => (
              <circle
                key={i}
                cx="100"
                cy="100"
                r={20 + i * 3.2}
                fill="none"
                stroke={`rgba(255,255,255,${0.02 + i * 0.005})`}
                strokeWidth="0.5"
              />
            ))}
            {/* Inner Label */}
            <circle
              cx="100"
              cy="100"
              r="22"
              fill="#1F1F1F"
              stroke="#333"
              strokeWidth="1"
            />
            <circle cx="100" cy="100" r="18" fill="var(--neon-cyan)" opacity="0.1" />
            <text
              x="100"
              y="95"
              textAnchor="middle"
              fill="white"
              style={{
                fontSize: "4px",
                fontWeight: 900,
                fontFamily: "monospace",
                letterSpacing: "1px",
              }}
            >
              STEPPING
            </text>
            <text
              x="100"
              y="105"
              textAnchor="middle"
              fill="white"
              style={{
                fontSize: "4px",
                fontWeight: 900,
                fontFamily: "monospace",
                letterSpacing: "1px",
              }}
            >
              STONES
            </text>

            <circle cx="100" cy="100" r="3" fill="#000" />

            {/* Rainbow iridescent effect */}
            <defs>
              <radialGradient id="vinyl-rainbow" cx="50%" cy="50%">
                <stop offset="0%" stopColor="rgba(0,212,255,0.1)" />
                <stop offset="50%" stopColor="rgba(77,159,255,0.05)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
              </radialGradient>
              <linearGradient id="needle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff" />
                <stop offset="100%" stopColor="#888" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="98" fill="url(#vinyl-rainbow)" />
          </svg>

          {/* Stylus / Needle */}
          <div
            style={{
              position: "absolute",
              top: "10%",
              right: "40%",
              width: "40%",
              height: "4px",
              background: "linear-gradient(to right, #888, #ddd)",
              borderRadius: "99px",
              transform: "rotate(-35deg)",
              transformOrigin: "right center",
              zIndex: 11,
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: "-2px",
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#ff4d4d",
                border: "1px solid #fff",
              }}
            />
          </div>
        </div>
      </div>

      <div
        ref={contentRef}
        style={{
          position: "relative",
          zIndex: 20,
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: "clamp(2rem, 8vw, 4rem)" }}>
          <p
            className="font-mono-custom uppercase tracking-wider"
            style={{
              fontSize: "0.7rem",
              color: "rgba(31,31,31,0.6)",
              marginBottom: "0.5rem",
            }}
          >
            PRICING PLANS
          </p>
          <h2
            className="font-display leading-tight"
            style={{
              fontSize: "clamp(2.5rem, 8vw, 5rem)",
              color: "#1F1F1F",
              maxWidth: "15ch",
            }}
          >
            PICK YOUR PLAN
          </h2>
        </div>

        {/* Responsive Grid: single col on mobile/tablet, 2 cols on lg */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: image preview (desktop only) */}
          <div className="hidden lg:block sticky top-24">
            <div
              style={{
                borderRadius: "1.5rem",
                overflow: "hidden",
                background: "rgba(31,31,31,0.1)",
                aspectRatio: "4/3",
                position: "relative",
                boxShadow: "0 30px 60px -15px rgba(31,31,31,0.2)",
              }}
            >
              <img
                src={PLANS[activeIndex]?.image}
                alt={PLANS[activeIndex]?.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, #1F1F1F, transparent)",
                  padding: "1.5rem",
                  display: "flex",
                  alignItems: "flex-end",
                }}
              >
                <div>
                  <p
                    className="font-display text-white"
                    style={{ fontSize: "1.5rem" }}
                  >
                    {PLANS[activeIndex]?.name}
                  </p>
                  <p
                    className="font-mono-custom"
                    style={{
                      fontSize: "0.85rem",
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    {PLANS[activeIndex]?.tier}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right/Main: plan rows */}
          <div className="flex flex-col gap-4">
            {/* Mobile Image Preview */}
            <div
              className="lg:hidden"
              style={{
                marginBottom: "1rem",
                borderRadius: "1rem",
                overflow: "hidden",
                background: "rgba(31,31,31,0.1)",
                aspectRatio: "16/9",
                position: "relative",
              }}
            >
              <img
                src={PLANS[activeIndex]?.image}
                alt={PLANS[activeIndex]?.name}
                className="w-full h-full object-cover transition-opacity duration-500"
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, #1F1F1F, transparent)",
                  padding: "1.5rem",
                  display: "flex",
                  alignItems: "flex-end",
                }}
              >
                <div>
                  <p
                    className="font-display text-white"
                    style={{ fontSize: "clamp(1.2rem, 5vw, 1.5rem)" }}
                  >
                    {PLANS[activeIndex]?.name}
                  </p>
                  <p
                    className="font-mono-custom"
                    style={{
                      fontSize: "0.75rem",
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    {PLANS[activeIndex]?.tier}
                  </p>
                </div>
              </div>
            </div>

            {PLANS.map((plan, index) => {
              const status = getStatus(plan.status);
              return (
                <div
                  key={plan.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`tour-item transition-all duration-300 ${activeIndex === index ? "bg-white/95" : "bg-white/40"}`}
                  style={{
                    position: "relative",
                    padding: "clamp(1rem, 4vw, 1.5rem)",
                    borderRadius: "1rem",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    cursor: "pointer",
                  }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    {/* Left: Icon + Text */}
                    <div className="flex items-center gap-4 grow">
                      <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center shrink-0">
                        <Star className="w-5 h-5 text-black/80" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <MapPin className="w-3 h-3 text-black/40" />
                          <span className="font-display text-lg text-black">
                            {plan.name}
                          </span>
                        </div>
                        <p className="hidden sm:block text-sm text-black/60">
                          {plan.description}
                        </p>
                      </div>
                    </div>

                    {/* Right: Info + Action */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-black/5">
                      <div className="flex flex-col items-start sm:items-end">
                        <span
                          className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider mb-1"
                          style={{
                            ...Object.fromEntries(
                              status.color
                                .split(";")
                                .filter(Boolean)
                                .map((s) => {
                                  const [k, v] = s.split(":");
                                  return [
                                    k.trim().replace(/-([a-z])/g, (m) =>
                                      m[1].toUpperCase(),
                                    ),
                                    v.trim(),
                                  ];
                                }),
                            ),
                          }}
                        >
                          {status.text}
                        </span>
                        <div className="flex items-center gap-1.5 text-black/40">
                          <Clock className="w-3 h-3" />
                          <span className="font-mono-custom text-[10px]">
                            {plan.tier}
                          </span>
                        </div>
                      </div>

                      {plan.status === "on-sale" ? (
                        <Link
                          to="/contact"
                          className="flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white text-xs font-bold no-underline hover:bg-black/80 transition-colors shrink-0"
                        >
                          <Ticket className="w-3 h-3" />
                          <span>Get Started</span>
                        </Link>
                      ) : (
                        <Link
                          to="/contact"
                          className="flex items-center gap-2 px-4 py-2 rounded-full border border-black/10 text-black/60 text-xs font-medium no-underline shrink-0"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Details</span>
                        </Link>
                      )}
                    </div>
                  </div>
                  {/* Active Indicator Bar */}
                  <div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-full bg-black transition-all duration-300"
                    style={{ height: activeIndex === index ? "40%" : "0" }}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{ marginTop: "5rem", textAlign: "center" }}>
          <p
            className="font-mono-custom"
            style={{
              fontSize: "0.85rem",
              color: "rgba(31,31,31,0.6)",
              marginBottom: "1rem",
            }}
          >
            All plans include lifetime support and ongoing optimization
          </p>
          <Link
            to="/contact"
            style={{
              display: "inline-block",
              padding: "1rem 2rem",
              borderRadius: "999px",
              background: "#1F1F1F",
              color: "#fff",
              fontFamily: "inherit",
              fontSize: "0.85rem",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              textDecoration: "none",
              transition: "background 0.3s",
            }}
          >
            Need a custom engagement? Talk to us
          </Link>
        </div>
      </div>

      {/* Bottom divider */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(to right, transparent, rgba(31,31,31,0.2), transparent)",
        }}
      />
    </section>
  );
};

export default PricingTour;
