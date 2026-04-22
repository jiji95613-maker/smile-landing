export default function ProfileShowcase() {
  return (
    <section className="bg-[#0a0a0a] py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Text */}
          <div className="flex-1">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ton identité sociale.{" "}
              <span className="text-[#FFD700]">Quantifiée.</span>
            </h2>
            <p className="text-[#a0a0a0] leading-relaxed">
              Chaque session nourrit ton profil. Tes stats s&apos;accumulent, ton
              niveau monte, tes duos comiques se révèlent. Une mémoire de ta
              vie sociale, construite rire par rire.
            </p>
          </div>

          {/* Profile Card */}
          <div className="flex-shrink-0 w-full max-w-sm">
            <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6 space-y-4">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-lg tracking-wide">ADIL</p>
                  <p className="text-[#a0a0a0] text-xs">niveau 12</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#FFD700]/20 border border-[#FFD700]/40 flex items-center justify-center text-lg">
                  🎭
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 space-y-2">
                <p className="text-sm font-medium text-[#FFD700]">Le Catalyseur</p>
                <div className="space-y-1.5 text-sm text-[#a0a0a0]">
                  <p>🔥 847 rires déclenchés</p>
                  <p>⭐ Authenticité élevée</p>
                  <p>🏆 23 soirées MVP</p>
                  <p>🎯 Synchronie max avec : <span className="text-white">Karim</span></p>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4">
                <p className="text-xs text-[#a0a0a0] mb-2">Modes préférés</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="bg-white/5 px-2 py-1 rounded-full">🍽️ Dinner × 34</span>
                  <span className="bg-white/5 px-2 py-1 rounded-full">🚗 Road Trip × 12</span>
                  <span className="bg-white/5 px-2 py-1 rounded-full">🎉 Party × 8</span>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4">
                <div className="flex items-center justify-between text-xs text-[#a0a0a0]">
                  <span>Achievements</span>
                  <span className="text-[#FFD700] font-medium">18 / 47</span>
                </div>
                <div className="mt-2 h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#FFD700] rounded-full"
                    style={{ width: "38%" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
