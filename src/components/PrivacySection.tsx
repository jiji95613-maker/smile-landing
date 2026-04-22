const badges = [
  "IA embarquée",
  "Zéro cloud audio",
  "Conforme RGPD",
  "Détection Duchenne",
  "Sync Bluetooth",
];

export default function PrivacySection() {
  return (
    <section className="bg-[#1a1a1a] py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8">
          Ton audio ne quitte jamais ton téléphone.
        </h2>
        <p className="text-[#a0a0a0] leading-relaxed mb-12 max-w-xl mx-auto">
          SMILE utilise de l&apos;IA embarquée pour tout traiter en local. Aucun
          audio stocké, aucun enregistrement conservé. Seulement des signatures
          mathématiques. Tes conversations restent tes conversations.
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          {badges.map((badge) => (
            <span
              key={badge}
              className="px-4 py-2 rounded-full border border-[#FFD700]/30 text-[#FFD700] text-sm font-medium bg-[#FFD700]/5"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
