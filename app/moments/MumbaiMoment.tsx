"use client";

import { useEffect, useState } from "react";

type MumbaiMomentProps = {
  onClose: () => void;
};

type Moment = {
  emoji: string;
  title: string;
  text: string;
  rarity: "COMMON" | "RARE" | "LEGENDARY";
};

const moments: Moment[] = [
  {
    emoji: "🚕",
    title: "THE TAXI",
    text: "A taxi just passed you. You weren't even trying to get one.",
    rarity: "COMMON",
  },
  {
    emoji: "🐕",
    title: "THE STREET DOG",
    text: "A street dog has decided you're trustworthy. Congratulations.",
    rarity: "COMMON",
  },
  {
    emoji: "☕",
    title: "ONE MORE CUTTING?",
    text: "The chaiwala looks at your cup. You already know what he's going to say.",
    rarity: "COMMON",
  },
  {
    emoji: "📱",
    title: "THE PHONE CALL",
    text: "\"Bhai, main ghar pe hoon.\" He is very clearly not at home.",
    rarity: "COMMON",
  },
  {
    emoji: "🌧️",
    title: "OF COURSE",
    text: "It started raining again. Mumbai has excellent timing.",
    rarity: "COMMON",
  },
  {
    emoji: "🚆",
    title: "THE LOCAL",
    text: "You hear a train in the distance. Somehow, everyone knows which one it is.",
    rarity: "COMMON",
  },
  {
    emoji: "🍞",
    title: "BUN MASKA",
    text: "Someone nearby is having bun maska at 2:17 AM. Priorities.",
    rarity: "RARE",
  },
  {
    emoji: "🏏",
    title: "MIDNIGHT CRICKET",
    text: "Three people have started playing cricket under a streetlight.",
    rarity: "RARE",
  },
  {
    emoji: "🌊",
    title: "MARINE DRIVE",
    text: "The sea is louder than the city for a moment.",
    rarity: "RARE",
  },
  {
    emoji: "🎧",
    title: "SOMEONE ELSE IS AWAKE",
    text: "You suddenly realize thousands of people in Mumbai are awake right now.",
    rarity: "RARE",
  },
  {
    emoji: "🌙",
    title: "02:17 AM",
    text: "For a few seconds, Mumbai feels completely silent.",
    rarity: "LEGENDARY",
  },
  {
    emoji: "👀",
    title: "YOU WERE HERE BEFORE",
    text: "The strange part? You don't remember visiting this place before.",
    rarity: "LEGENDARY",
  },
];

export default function MumbaiMoment({
  onClose,
}: MumbaiMomentProps) {
  const [moment, setMoment] = useState<Moment | null>(null);
  const [revealed, setRevealed] = useState(false);

  const discoverMoment = () => {
    const randomIndex = Math.floor(
      Math.random() * moments.length
    );

    setMoment(moments[randomIndex]);
    setRevealed(false);

    setTimeout(() => {
      setRevealed(true);
    }, 250);
  };

  useEffect(() => {
    discoverMoment();
  }, []);

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center overflow-hidden bg-black/80 px-6 backdrop-blur-md">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/[0.04] blur-[120px]" />

      {/* Card */}
      <div
        className={`relative w-full max-w-md rounded-[32px] border border-white/[0.08] bg-[#080a0d] p-8 text-center shadow-[0_30px_120px_rgba(0,0,0,0.8)] transition-all duration-700 md:p-10 ${
          revealed
            ? "translate-y-0 opacity-100"
            : "translate-y-3 opacity-0"
        }`}
      >

        {/* Header */}
        <div className="text-[8px] tracking-[0.5em] text-white/20">
          MUMBAI 2:17 AM
        </div>

        <div className="mt-3 text-[8px] tracking-[0.35em] text-white/10">
          A MOMENT YOU DIDN'T ASK FOR
        </div>

        {/* Emoji */}
        <div className="mt-9 text-5xl">
          {moment?.emoji}
        </div>

        {/* Rarity */}
        <div
          className={`mt-7 text-[8px] tracking-[0.45em] ${
            moment?.rarity === "LEGENDARY"
              ? "text-orange-200/60"
              : moment?.rarity === "RARE"
              ? "text-blue-200/40"
              : "text-white/20"
          }`}
        >
          {moment?.rarity}
        </div>

        {/* Title */}
        <h2 className="mt-5 text-2xl font-light tracking-wide text-white/75">
          {moment?.title}
        </h2>

        {/* Story */}
        <p className="mx-auto mt-6 max-w-sm text-sm font-light leading-7 text-white/40">
          {moment?.text}
        </p>

        {/* Divider */}
        <div className="mx-auto mt-8 h-px w-16 bg-white/[0.06]" />

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">

          <button
            onClick={discoverMoment}
            className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-orange-100 active:scale-95"
          >
            ANOTHER MOMENT
          </button>

          <button
            onClick={onClose}
            className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/35 transition hover:bg-white/5 hover:text-white"
          >
            BACK TO MUMBAI
          </button>

        </div>

        {/* Footer */}
        <div className="mt-8 text-[7px] tracking-[0.35em] text-white/[0.08]">
          SOME MOMENTS ONLY HAPPEN ONCE
        </div>

      </div>
    </div>
  );
}