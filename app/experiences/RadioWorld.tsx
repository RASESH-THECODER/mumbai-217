"use client";

import { useState } from "react";

type RadioWorldProps = {
  onClose: () => void;
};

export default function RadioWorld({ onClose }: RadioWorldProps) {
  const [stage, setStage] = useState(0);
  const [frequency, setFrequency] = useState("93.5");
  const [radioClicks, setRadioClicks] = useState(0);
  const [radioSecret, setRadioSecret] = useState(false);

  const stations = {
    "93.5": {
      name: "THE NIGHT SHIFT",
      text: "If you're listening right now, you're probably awake for a reason.",
    },

    "94.7": {
      name: "STATIC FM",
      text: "....shhhhh.... Mumbai... two seventeen... shhhhh....",
    },

    "91.1": {
      name: "CITY LIGHTS",
      text: "The roads are empty tonight. Enjoy them while they last.",
    },

    "88.8": {
      name: "EMOTIONAL DAMAGE FM",
      text: "You have changed the station seven times. Please go outside.",
    },
  };

  const currentStation =
    stations[frequency as keyof typeof stations];

  const changeStation = () => {
    const nextClicks = radioClicks + 1;

    // SECRET FREQUENCY
    if (nextClicks >= 7) {
      setRadioClicks(0);
      setFrequency("88.8");
      setRadioSecret(true);
      return;
    }

    setRadioClicks(nextClicks);

    if (frequency === "93.5") {
      setFrequency("94.7");
    } else if (frequency === "94.7") {
      setFrequency("91.1");
    } else if (frequency === "91.1") {
      setFrequency("93.5");
    }
  };

  const restartRadio = () => {
    setStage(0);
    setFrequency("93.5");
    setRadioClicks(0);
    setRadioSecret(false);
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden bg-[#030508] text-white">

      {/* AMBIENT BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,60,80,0.18),transparent_60%)]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/[0.03] blur-[100px]" />

      {/* HEADER */}
      <div className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">

        <div>
          <div className="text-[9px] tracking-[0.5em] text-white/30">
            MUMBAI FM
          </div>

          <div className="mt-2 text-[8px] tracking-[0.35em] text-white/15">
            LATE NIGHT BROADCAST
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-full border border-white/10 px-4 py-2 text-[9px] tracking-[0.2em] text-white/60 transition hover:border-white/20 hover:text-white"
        >
          CLOSE
        </button>

      </div>

      {/* MAIN */}
      <div className="relative z-10 flex h-[calc(100vh-90px)] flex-col items-center justify-center overflow-y-auto px-6 py-4 text-center">

        {/* RADIO */}
        <div className="relative w-full max-w-[520px]">

          <div className="rounded-[32px] border border-white/[0.08] bg-[#0a0d11] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.5)] md:p-8">

            {/* TOP LABEL */}
            <div className="flex items-center justify-between">

              <span className="text-[8px] tracking-[0.4em] text-white/20">
                MUMBAI
              </span>

              <span className="flex items-center gap-2 text-[8px] tracking-[0.3em] text-red-300/40">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400/60" />
                LIVE
              </span>

            </div>

            {/* FREQUENCY */}
            <div className="mt-5 rounded-2xl border border-white/[0.06] bg-black/50 px-6 py-8">

              <div className="text-[8px] tracking-[0.45em] text-white/20">
                FREQUENCY
              </div>

              <div
                className={`mt-3 font-mono text-6xl font-light tracking-tight md:text-7xl ${
                  frequency === "88.8"
                    ? "text-red-300/80"
                    : "text-white/80"
                }`}
              >
                {frequency}
              </div>

              <div className="mt-2 text-[8px] tracking-[0.5em] text-white/20">
                MHz
              </div>

            </div>

            {/* EQUALIZER */}
            <div className="mt-5 flex h-12 items-center justify-center gap-1">

              {Array.from({ length: 28 }).map((_, index) => (
                <span
                  key={index}
                  className="radio-bar"
                  style={{
                    height: `${8 + ((index * 13) % 28)}px`,
                    animationDelay: `${index * 0.04}s`,
                  }}
                />
              ))}

            </div>

            {/* STATION */}
            <div className="mt-5">

              <div className="text-[9px] tracking-[0.4em] text-white/25">
                NOW PLAYING
              </div>

              <div className="mt-3 text-lg font-light text-white/70">
                {currentStation.name}
              </div>

            </div>

          </div>
        </div>

        {/* BROADCAST */}
        <div className="mt-6 max-w-xl">

          <div className="text-[8px] tracking-[0.5em] text-white/20">
            02:
            {stage === 0
              ? "17"
              : stage === 1
              ? "21"
              : "24"} AM
          </div>

          <p className="mt-7 text-lg font-light italic leading-9 text-white/60 md:text-xl">
            “{currentStation.text}”
          </p>

          {/* 93.5 — STAGE 0 */}
          {stage === 0 && frequency === "93.5" && (
            <p className="mt-5 text-xs leading-7 text-white/25">
              The presenter pauses.
              <br />
              You can hear rain against the studio window.
            </p>
          )}

          {/* 93.5 — STAGE 1 */}
          {stage === 1 && frequency === "93.5" && (
            <p className="mt-5 text-xs leading-7 text-white/25">
              “There's still a chai stall open near Dadar.”
              <br />
              “There's always one.”
            </p>
          )}

          {/* SECRET FREQUENCY */}
          {frequency === "88.8" && (
            <p className="mt-5 text-xs leading-7 text-red-200/40">
              The presenter goes silent.
              <br />
              Someone in the studio starts laughing.
            </p>
          )}

        </div>

        {/* CONTROLS */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">

          {/* FIRST EXPERIENCE */}
          {frequency === "93.5" && stage === 0 && (
            <button
              onClick={() => setStage(1)}
              className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-orange-100"
            >
              KEEP LISTENING
            </button>
          )}

          {/* SECOND EXPERIENCE */}
          {frequency === "93.5" && stage === 1 && (
            <>
              <button
                onClick={() => setStage(2)}
                className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-orange-100"
              >
                LISTEN
              </button>

              <button
                onClick={changeStation}
                className="rounded-full border border-white/20 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/5 hover:text-white"
              >
                CHANGE STATION
              </button>
            </>
          )}

          {/* THIRD EXPERIENCE */}
          {frequency === "93.5" && stage === 2 && (
            <>
              <button
                onClick={onClose}
                className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-orange-100"
              >
                LEAVE THE RADIO
              </button>

              <button
                onClick={restartRadio}
                className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/5 hover:text-white"
              >
                START AGAIN
              </button>
            </>
          )}

          {/* DIAL */}
          {frequency !== "88.8" && (
            <button
              onClick={changeStation}
              className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-orange-100"
            >
              TURN THE DIAL
            </button>
          )}

          {/* TURN OFF */}
          <button
            onClick={onClose}
            className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/5 hover:text-white"
          >
            TURN IT OFF
          </button>

        </div>

        {/* BOTTOM HINT */}
        <div className="mt-12 text-[8px] tracking-[0.35em] text-white/10">
          SOME FREQUENCIES ARE BETTER LEFT UNHEARD
        </div>

        {/* SECRET EASTER EGG */}
        {radioSecret && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/75 px-6 backdrop-blur-sm">

            <div className="w-full max-w-sm rounded-[28px] border border-white/10 bg-[#0b0e12] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.8)]">

              <div className="text-5xl">
                📻
              </div>

              <div className="mt-5 text-[8px] tracking-[0.45em] text-white/20">
                MUMBAI FM — SECRET FREQUENCY
              </div>

              <div className="mt-6 text-3xl font-light tracking-widest text-red-200/70">
                88.8
              </div>

              <div className="mt-2 text-[8px] tracking-[0.4em] text-white/20">
                EMOTIONAL DAMAGE FM
              </div>

              <p className="mt-7 text-lg font-light italic leading-8 text-white/60">
                “Bro... you changed the station seven times.”
              </p>

              <p className="mt-2 text-sm font-light text-white/30">
                Pick one. 😭
              </p>

              <button
                onClick={() => setRadioSecret(false)}
                className="mt-7 rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-orange-100"
              >
                I'LL STAY HERE 😭
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}