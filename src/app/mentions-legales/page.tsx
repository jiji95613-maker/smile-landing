import Link from "next/link";

export default function MentionsLegales() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <h1 className="text-2xl font-bold mb-4">Mentions légales</h1>
        <p className="text-[#a0a0a0] mb-8">Page en cours de rédaction.</p>
        <Link href="/" className="text-[#FFD700] hover:underline text-sm">
          ← Retour
        </Link>
      </div>
    </div>
  );
}
