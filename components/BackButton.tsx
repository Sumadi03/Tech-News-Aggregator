"use client";

//required for client-side navigation in Next.js 
//Required because you're using useRouter(), which relies on browser features (like history).

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="text-blue-600 hover:text-blue-800 text-sm underline transition"
    >
      ← Go Back
    </button>
  );
}
