const steps = [
  {
    num: "01",
    title: "Pose ton téléphone",
    desc: "Chacun pose son téléphone sur la table. Le Bluetooth reconnaît ton groupe automatiquement.",
  },
  {
    num: "02",
    title: "L'IA écoute les rires",
    desc: "IA embarquée qui détecte chaque rire, attribue à ta signature vocale, distingue joie sincère et rire poli. Tout en local.",
  },
  {
    num: "03",
    title: "Le verdict tombe",
    desc: "Fin de session. Qui a fait le plus rire, qui avait le rire le plus authentique, qui offre la prochaine tournée.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#0a0a0a] py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-center">
          Un dîner. Zéro écran. Mille rires.
        </h2>
        <p className="text-[#a0a0a0] text-center mb-16 text-sm tracking-widest uppercase">
          Comment ça marche
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step) => (
            <div key={step.num} className="flex flex-col gap-4">
              <span className="text-5xl font-bold text-[#FFD700] opacity-40">
                {step.num}
              </span>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-[#a0a0a0] leading-relaxed text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
