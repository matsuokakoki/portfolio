"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type Deck = "hayo" | "attendance" | "nigeyo";

const slideCounts: Record<Deck, number> = { hayo: 9, attendance: 17, nigeyo: 22 };

export function SlideViewer({
  deck,
  title,
  lang,
}: {
  deck: Deck;
  title: string;
  lang: "ja" | "en";
}) {
  const touchStart = useRef<number | null>(null);
  const [page, setPage] = useState(1);
  const total = slideCounts[deck];
  const isJapanese = lang === "ja";

  const move = (direction: number) => {
    setPage((current) => Math.min(total, Math.max(1, current + direction)));
  };

  return (
    <section
      aria-label={`${title} ${isJapanese ? "説明スライド" : "presentation slides"}`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
      className="mt-5 overflow-hidden border border-black/20 bg-white"
    >
      <p className="border-b border-black/10 px-3 py-2 text-sm font-bold">
        {isJapanese ? "発表スライド" : deck === "nigeyo" ? "Presentation slides (Japanese)" : "Presentation slides"}
      </p>
      <div
        className="bg-gray-100"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current === null) return;
          const delta = event.changedTouches[0]?.clientX - touchStart.current;
          if (Math.abs(delta) > 55) move(delta < 0 ? 1 : -1);
          touchStart.current = null;
        }}
      >
        <Image
          src={`/slides/${deck}${isJapanese || deck === "nigeyo" ? "" : "-en"}/${String(page).padStart(2, "0")}.jpg`}
          width={1600}
          height={900}
          sizes="(max-width: 767px) 90vw, (max-width: 1280px) 45vw, 560px"
          alt={`${title} — ${isJapanese ? "スライド" : "slide"} ${page}/${total}`}
          className="aspect-video h-auto w-full object-contain"
        />
      </div>

      <div className="flex items-center gap-3 border-t border-black/10 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => move(-1)}
          disabled={page === 1}
          className="border border-black px-3 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isJapanese ? "前へ" : "Previous"}
        </button>
        <label className="min-w-0 flex-1">
          <span className="sr-only">{isJapanese ? "ページを選ぶ" : "Choose slide"}</span>
          <input
            type="range"
            min={1}
            max={total}
            value={page}
            onChange={(event) => setPage(Number(event.target.value))}
            className="w-full accent-blue-950"
          />
        </label>
        <span aria-live="polite" className="shrink-0 text-sm font-bold tabular-nums">{page} / {total}</span>
        <button
          type="button"
          onClick={() => move(1)}
          disabled={page === total}
          className="border border-black px-3 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isJapanese ? "次へ" : "Next"}
        </button>
      </div>
    </section>
  );
}
