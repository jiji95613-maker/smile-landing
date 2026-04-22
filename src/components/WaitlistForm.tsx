"use client";

import { useRef, useState, useTransition } from "react";
import { joinWaitlist } from "@/app/actions/waitlist";

export default function WaitlistForm({ id }: { id?: string }) {
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [isPending, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(async () => {
      const result = await joinWaitlist(data);
      if (result.success) {
        setMessage({ text: result.success, ok: true });
        formRef.current?.reset();
      } else {
        setMessage({ text: result.error ?? "Erreur inconnue.", ok: false });
      }
    });
  }

  return (
    <div id={id}>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto"
      >
        <input
          type="email"
          name="email"
          required
          placeholder="ton@email.com"
          className="flex-1 px-4 py-3 rounded-lg bg-[#1a1a1a] border border-white/10 text-white placeholder-[#a0a0a0] focus:outline-none focus:border-[#FFD700] transition-colors text-sm"
        />
        <button
          type="submit"
          disabled={isPending}
          className="px-6 py-3 rounded-lg bg-[#FFD700] text-black font-semibold text-sm hover:bg-yellow-300 transition-colors disabled:opacity-60 whitespace-nowrap"
        >
          {isPending ? "..." : "Rejoindre la waitlist"}
        </button>
      </form>
      {message && (
        <p
          className={`mt-3 text-sm text-center ${
            message.ok ? "text-[#FFD700]" : "text-red-400"
          }`}
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
