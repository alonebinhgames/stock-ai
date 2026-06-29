"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const [ticker, setTicker] = useState("");
  const router = useRouter();

  function handleSearch() {
    const code = ticker.trim().toUpperCase();

    if (!code) return;

    router.push(`/stock/${code}`);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">

        <div className="text-center">

          <h1 className="text-5xl font-bold">
            📈 StockAI
          </h1>

          <p className="mt-4 text-gray-400 text-lg">
            AI đồng hành cùng nhà đầu tư chứng khoán Việt Nam
          </p>

        </div>

        <div className="mt-12 flex gap-3">

          <input
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
            placeholder="HPG, FPT, VCB..."
            className="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-5 py-4 text-lg outline-none focus:border-green-500"
          />

          <button
            onClick={handleSearch}
            className="bg-green-600 hover:bg-green-700 px-8 rounded-xl font-semibold"
          >
            Phân tích
          </button>

        </div>

      </div>
    </main>
  );
}