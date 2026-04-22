import WaitlistForm from "./WaitlistForm";

function AcousticWave() {
  const bars = [
    { delay: "0s", height: 40 },
    { delay: "0.1s", height: 60 },
    { delay: "0.2s", height: 80 },
    { delay: "0.3s", height: 100 },
    { delay: "0.4s", height: 70 },
    { delay: "0.5s", height: 90 },
    { delay: "0.6s", height: 55 },
    { delay: "0.7s", height: 75 },
    { delay: "0.8s", height: 45 },
    { delay: "0.9s", height: 65 },
    { delay: "1.0s", height: 85 },
    { delay: "0.7s", height: 50 },
    { delay: "0.6s", height: 70 },
    { delay: "0.5s", height: 40 },
    { delay: "0.4s", height: 60 },
    { delay: "0.3s", height: 80 },
    { delay: "0.2s", height: 55 },
    { delay: "0.1s", height: 45 },
    { delay: "0s", height: 35 },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none overflow-hidden">
      <div className="flex items-center gap-1 h-64">
        {bars.map((bar, i) => (
          <div
            key={i}
            className="wave-bar w-2 rounded-full bg-[#FFD700]"
            style={{
              height: `${bar.height}%`,
              animationDelay: bar.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col bg-[#0a0a0a] overflow-hidden">
      <AcousticWave />

      {/* Nav */}
      <div className="relative z-10 flex justify-end px-6 pt-6">
        <span className="text-xs text-[#a0a0a0] tracking-widest uppercase">
          Lancement 2026
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 py-20 text-center">
        <div className="animate-fade-in-up" style={{ animationDelay: "0.1s", opacity: 0 }}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-none mb-6">
            Le Monopoly de<br />la vraie vie.
          </h1>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: "0.3s", opacity: 0 }}>
          <p className="text-lg sm:text-xl text-[#a0a0a0] max-w-xl mb-8 leading-relaxed">
            Pose ton téléphone. Vis le moment.{" "}
            <span className="text-white">Le meilleur comique paye pas la tournée.</span>
          </p>
        </div>

        <div className="animate-fade-in-up mb-12" style={{ animationDelay: "0.5s", opacity: 0 }}>
          <WaitlistForm />
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: "0.7s", opacity: 0 }}>
          <blockquote className="max-w-lg text-sm text-[#a0a0a0] italic border-l-2 border-[#FFD700] pl-4 text-left">
            &ldquo;Google sait ce que tu penses. Amazon sait ce que tu achètes.
            SMILE saura ce qui te rend heureux.&rdquo;
          </blockquote>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8">
        <div className="flex flex-col items-center gap-1 opacity-30">
          <div className="w-px h-8 bg-white" />
          <div className="w-1.5 h-1.5 rounded-full bg-white" />
        </div>
      </div>
    </section>
  );
}
