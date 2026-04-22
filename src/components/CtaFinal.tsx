import WaitlistForm from "./WaitlistForm";

export default function CtaFinal() {
  return (
    <section className="bg-[#0a0a0a] py-24 px-6 border-t border-white/5">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Rejoins la waitlist.
        </h2>
        <p className="text-[#a0a0a0] mb-10">
          Les 1000 premiers auront accès à la beta fermée.{" "}
          <span className="text-white">Lancement 2026.</span>
        </p>
        <WaitlistForm />
      </div>
    </section>
  );
}
