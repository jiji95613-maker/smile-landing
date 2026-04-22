const modes = [
  {
    emoji: "🍽️",
    name: "Dinner Mode",
    desc: "Le d\u00eener entre potes",
    soon: false,
  },
  {
    emoji: "🚗",
    name: "Road Trip Mode",
    desc: "Rires + chants sur la route",
    soon: true,
  },
  {
    emoji: "🎉",
    name: "Party Mode",
    desc: "La soirée complète",
    soon: true,
  },
  {
    emoji: "👨‍👩‍👧‍👦",
    name: "Family Mode",
    desc: "Qui fait rire les grands-parents",
    soon: true,
  },
  {
    emoji: "💘",
    name: "Date Mode",
    desc: "Le score vibe d'un rencard",
    soon: true,
  },
  {
    emoji: "🎂",
    name: "Birthday Mode",
    desc: "Le meilleur moment de la soirée",
    soon: true,
  },
];

export default function ModesGrid() {
  return (
    <section className="bg-[#0a0a0a] py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
          Pas qu&apos;au resto. Partout.
        </h2>
        <p className="text-[#a0a0a0] text-center mb-16 text-sm tracking-widest uppercase">
          Les modes
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {modes.map((mode) => (
            <div
              key={mode.name}
              className="relative bg-[#1a1a1a] border border-white/10 rounded-xl p-6 hover:border-[#FFD700]/30 transition-colors"
            >
              {mode.soon && (
                <span className="absolute top-3 right-3 text-xs text-[#a0a0a0] bg-white/5 px-2 py-0.5 rounded-full">
                  Coming 2026
                </span>
              )}
              <div className="text-3xl mb-3">{mode.emoji}</div>
              <h3 className="font-semibold text-sm mb-1">{mode.name}</h3>
              <p className="text-[#a0a0a0] text-xs">{mode.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
