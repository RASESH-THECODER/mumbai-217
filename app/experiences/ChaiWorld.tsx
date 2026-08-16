"use client";

import { useEffect, useState } from "react";

type ChaiWorldProps = {
  onClose: () => void;
};

type ChaiChoice = "none" | "cutting" | "full" | "nochai";

export default function ChaiWorld({ onClose }: ChaiWorldProps) {
  const [choice, setChoice] = useState<ChaiChoice>("none");
  const [served, setServed] = useState(false);
  const [cups, setCups] = useState(0);
  const [chaiSecret, setChaiSecret] = useState(false);
  const [taxiHint, setTaxiHint] = useState(false);

  const chooseChai = (type: ChaiChoice) => {
    setChoice(type);

    if (type === "nochai") {
      setServed(false);
      return;
    }

    setServed(false);

    const newCups = cups + 1;
    setCups(newCups);

    setTimeout(() => {
      setServed(true);
    }, 700);

    // Hidden interaction
    if (newCups >= 4) {
      setTimeout(() => {
        setChaiSecret(true);
      }, 900);
    }

    // Special taxi connection
    if (newCups === 2) {
      setTimeout(() => {
        setTaxiHint(true);
      }, 1000);
    }
  };

  const resetChai = () => {
    setChoice("none");
    setServed(false);
    setTaxiHint(false);
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden bg-[#090705] text-white">

      {/* Warm street glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(180,100,35,0.16),transparent_55%)]" />

      {/* Street light */}
      <div className="pointer-events-none absolute left-1/2 top-[12%] h-[250px] w-[250px] -translate-x-1/2 rounded-full bg-orange-400/[0.04] blur-[80px]" />

      {/* Header */}
      <div className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">

        <div>
          <div className="text-[9px] tracking-[0.5em] text-orange-200/30">
            MUMBAI
          </div>

          <div className="mt-2 text-[8px] tracking-[0.35em] text-white/20">
            02:17 AM
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-full border border-white/15 px-4 py-2 text-[9px] tracking-[0.2em] text-white/50 transition hover:border-orange-200/30 hover:text-white"
        >
          CLOSE
        </button>

      </div>

      {/* Main */}
      <div className="relative z-10 flex h-[calc(100vh-90px)] flex-col items-center justify-center overflow-y-auto px-6 py-6 text-center">

        {/* Stall */}
        <div className="w-full max-w-[560px]">

          <div className="rounded-[32px] border border-orange-100/[0.08] bg-[#100c08]/90 p-7 shadow-[0_30px_100px_rgba(0,0,0,0.6)] md:p-10">

            {/* Stall top */}
            <div className="flex items-center justify-between">

              <span className="text-[8px] tracking-[0.4em] text-orange-200/25">
                ROADSIDE CHAI
              </span>

              <span className="flex items-center gap-2 text-[8px] tracking-[0.3em] text-orange-200/20">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-300/60" />
                OPEN
              </span>

            </div>

            {/* Sign */}
            <div className="mt-6 rounded-2xl border border-orange-200/[0.08] bg-[#171008] px-6 py-8">

              <div className="text-[9px] tracking-[0.5em] text-orange-200/30">
                THE LAST
              </div>

              <div className="mt-3 text-4xl font-light tracking-wide text-orange-100/80 md:text-5xl">
                CHAI
              </div>

              <div className="mt-3 text-[8px] tracking-[0.45em] text-orange-200/20">
                ONE CUP • ONE NIGHT • ONE STORY
              </div>

            </div>

            {/* Cup */}
            <div className="mt-8">

              <div className="relative mx-auto flex h-[120px] w-[100px] items-end justify-center">

                {/* Steam */}
                <div
                  className={`absolute bottom-[65px] left-[28px] text-3xl text-white/15 transition-all duration-700 ${
                    served ? "translate-y-[-8px] opacity-70" : "opacity-30"
                  }`}
                >
                  ≋
                </div>

                <div
                  className={`absolute bottom-[68px] left-[48px] text-2xl text-white/10 transition-all duration-700 ${
                    served ? "translate-y-[-12px] opacity-70" : "opacity-30"
                  }`}
                >
                  ≋
                </div>

                <div
                  className={`absolute bottom-[65px] left-[63px] text-3xl text-white/15 transition-all duration-700 ${
                    served ? "translate-y-[-8px] opacity-70" : "opacity-30"
                  }`}
                >
                  ≋
                </div>

                {/* Glass */}
                <div
                  className={`relative h-[68px] w-[55px] rounded-b-[18px] border border-orange-100/20 bg-gradient-to-b from-orange-200/20 to-orange-900/30 transition-all duration-700 ${
                    served
                      ? "scale-110 shadow-[0_0_30px_rgba(220,120,30,0.12)]"
                      : ""
                  }`}
                >

                  <div className="absolute left-1/2 top-2 h-1 w-9 -translate-x-1/2 rounded-full bg-orange-100/20" />

                  <div className="absolute bottom-3 left-2 right-2 h-1 rounded-full bg-orange-100/10" />

                </div>

                {/* Handle */}
                <div className="absolute bottom-6 right-[14px] h-8 w-5 rounded-r-full border border-orange-100/20" />

              </div>

            </div>

            {/* Dialogue */}
            <div className="mt-6 min-h-[120px]">

              {choice === "none" && (
                <>
                  <div className="text-[8px] tracking-[0.4em] text-orange-200/25">
                    THE CHAIWALA LOOKS AT YOU
                  </div>

                  <p className="mt-5 text-xl font-light italic text-orange-50/70">
                    “Cutting?”
                  </p>
                </>
              )}

              {choice === "cutting" && !served && (
                <p className="text-sm text-white/40">
                  He turns toward the boiling pan...
                </p>
              )}

              {choice === "cutting" && served && (
                <>
                  <div className="text-[8px] tracking-[0.4em] text-orange-200/25">
                    CUTTING CHAI
                  </div>

                  <p className="mt-5 text-lg font-light italic text-orange-50/70">
                    {cups === 1
                      ? "“Raat lambi hai. Ek hi kaafi hai.”"
                      : cups === 2
                      ? "“Phir aa gaya?”"
                      : "“Ab toh dukaan mein ghar bana le.”"}
                  </p>
                </>
              )}

              {choice === "full" && !served && (
                <p className="text-sm text-white/40">
                  He smiles and reaches for a bigger glass...
                </p>
              )}

              {choice === "full" && served && (
                <>
                  <div className="text-[8px] tracking-[0.4em] text-orange-200/25">
                    FULL CUP
                  </div>

                  <p className="mt-5 text-lg font-light italic text-orange-50/70">
                    {cups === 1
                      ? "“Aaj raat neend nahi aayegi.”"
                      : "“Bhai, caffeine ka subscription le raha hai kya?”"}
                  </p>
                </>
              )}

              {choice === "nochai" && (
                <>
                  <div className="text-[8px] tracking-[0.4em] text-orange-200/25">
                    YOU WALK AWAY
                  </div>

                  <p className="mt-5 text-lg font-light italic text-orange-50/70">
                    “Kal phir milenge.”
                  </p>

                  <p className="mt-4 text-xs text-white/20">
                    You don't remember telling him your name.
                  </p>
                </>
              )}

              {/* Taxi connection */}
              {taxiHint && choice !== "nochai" && served && (
                <div className="mt-6 rounded-2xl border border-orange-100/[0.06] bg-black/20 px-5 py-4">

                  <div className="text-[8px] tracking-[0.4em] text-orange-200/20">
                    THE CHAIWALA REMEMBERS
                  </div>

                  <p className="mt-3 text-xs leading-6 text-white/30">
                    “Woh taxi wala bhi yahin se chai leta hai.”
                  </p>

                </div>
              )}

            </div>

          </div>

        </div>

        {/* Choices */}
        <div className="mt-7 flex flex-wrap justify-center gap-3">

          {choice === "none" && (
            <>
              <button
                onClick={() => chooseChai("cutting")}
                className="rounded-full bg-orange-100 px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-white active:scale-95"
              >
                CUTTING
              </button>

              <button
                onClick={() => chooseChai("full")}
                className="rounded-full border border-orange-100/15 px-7 py-3 text-[9px] tracking-[0.3em] text-orange-100/50 transition hover:border-orange-100/30 hover:text-orange-100 active:scale-95"
              >
                FULL CUP
              </button>

              <button
                onClick={() => chooseChai("nochai")}
                className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/30 transition hover:border-white/20 hover:text-white/60 active:scale-95"
              >
                NO CHAI
              </button>
            </>
          )}

          {choice !== "none" && (
            <>
              <button
                onClick={resetChai}
                className="rounded-full border border-orange-100/10 px-7 py-3 text-[9px] tracking-[0.3em] text-orange-100/40 transition hover:bg-orange-100/5 hover:text-orange-100"
              >
                ANOTHER CUP
              </button>

              <button
                onClick={onClose}
                className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/30 transition hover:bg-white/5 hover:text-white"
              >
                WALK AWAY
              </button>
            </>
          )}

        </div>

        {/* Cup counter */}
        {cups > 0 && (
          <div className="mt-5 text-[8px] tracking-[0.35em] text-orange-200/15">
            CUTTINGS TONIGHT: {cups}
          </div>
        )}

        <div className="mt-8 text-[8px] tracking-[0.35em] text-white/10">
          SOME STALLS NEVER REALLY CLOSE
        </div>

        {/* SECRET CHAI MOMENT */}
        {chaiSecret && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 px-6 backdrop-blur-sm">

            <div className="w-full max-w-sm rounded-[28px] border border-orange-100/10 bg-[#100c08] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.85)]">

              <div className="text-5xl">
                ☕
              </div>

              <div className="mt-5 text-[8px] tracking-[0.45em] text-orange-200/25">
                CHAI ACHIEVEMENT UNLOCKED
              </div>

              <div className="mt-6 text-2xl font-light text-orange-100/70">
                ONE MORE?
              </div>

              <p className="mt-5 text-lg font-light italic leading-8 text-white/60">
                “You came for one cutting.”
              </p>

              <p className="mt-2 text-sm leading-7 text-white/30">
                It's been 47 minutes.
                <br />
                You are now part of the furniture.
              </p>

              <button
                onClick={() => setChaiSecret(false)}
                className="mt-7 rounded-full bg-orange-100 px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-white"
              >
                FAIR ENOUGH 😭
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}