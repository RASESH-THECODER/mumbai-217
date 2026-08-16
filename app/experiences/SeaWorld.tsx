"use client";

import { useState } from "react";

type SeaWorldProps = {
  onClose: () => void;
};

export default function SeaWorld({ onClose }: SeaWorldProps) {
  const [choice, setChoice] = useState<
    "none" | "sit" | "walk" | "watch"
  >("none");

  const [wave, setWave] = useState(0);

  const choose = (value: "sit" | "walk" | "watch") => {
    setChoice(value);

    if (value === "watch") {
      setWave((previous) => previous + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden bg-[#03080b] text-white">

      {/* Night sky */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(40,90,120,0.18),transparent_55%)]" />

      {/* Moon glow */}
      <div className="absolute right-[18%] top-[12%] h-24 w-24 rounded-full bg-white/[0.035] blur-2xl" />

      {/* Stars */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-[18%] top-[18%] h-1 w-1 rounded-full bg-white" />
        <div className="absolute left-[31%] top-[11%] h-1 w-1 rounded-full bg-white/60" />
        <div className="absolute left-[72%] top-[24%] h-1 w-1 rounded-full bg-white/70" />
        <div className="absolute left-[82%] top-[14%] h-1 w-1 rounded-full bg-white/40" />
        <div className="absolute left-[56%] top-[17%] h-1 w-1 rounded-full bg-white/50" />
      </div>

      {/* Rain */}
      <div className="pointer-events-none absolute inset-0 opacity-20">
        {Array.from({ length: 35 }).map((_, index) => (
          <span
            key={index}
            className="absolute h-8 w-px rotate-[15deg] bg-white/20"
            style={{
              left: `${(index * 29) % 100}%`,
              top: `${(index * 17) % 100}%`,
              animation: `seaRain ${1.5 + (index % 4) * 0.4}s linear infinite`,
              animationDelay: `${index * 0.08}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">

        <div>
          <div className="text-[9px] tracking-[0.5em] text-cyan-100/30">
            MARINE DRIVE
          </div>

          <div className="mt-2 text-[8px] tracking-[0.35em] text-white/20">
            02:17 AM
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-full border border-white/10 px-4 py-2 text-[9px] tracking-[0.2em] text-white/40 transition hover:border-white/25 hover:text-white"
        >
          CLOSE
        </button>

      </div>

      {/* Main */}
      <div className="relative z-10 flex h-[calc(100vh-90px)] flex-col items-center justify-center overflow-y-auto px-6 py-6">

        {/* Sea */}
        <div className="relative h-[280px] w-full max-w-[900px] overflow-hidden rounded-[40px] border border-white/[0.07] bg-[#061116] shadow-[0_30px_100px_rgba(0,0,0,0.7)]">

          {/* Skyline */}
          <div className="absolute bottom-[42%] left-0 right-0 flex h-24 items-end justify-center gap-1 opacity-30">

            {Array.from({ length: 35 }).map((_, index) => (
              <div
                key={index}
                className="bg-[#17262b]"
                style={{
                  width: `${8 + (index % 4) * 5}px`,
                  height: `${20 + ((index * 17) % 55)}px`,
                }}
              />
            ))}

          </div>

          {/* Queen's Necklace */}
          <div className="absolute bottom-[43%] left-[15%] right-[15%] h-[70px] rounded-[50%] border-b border-white/[0.08]" />

          <div className="absolute bottom-[42%] left-[20%] right-[20%] flex justify-between">

            {Array.from({ length: 18 }).map((_, index) => (
              <span
                key={index}
                className="h-1.5 w-1.5 rounded-full bg-amber-100/30 shadow-[0_0_8px_rgba(255,220,150,0.3)]"
              />
            ))}

          </div>

          {/* Sea */}
          <div className="absolute bottom-0 left-0 right-0 h-[45%] overflow-hidden bg-gradient-to-b from-[#07161c] to-[#02080b]">

            <div className="absolute inset-0 opacity-30">

              {Array.from({ length: 9 }).map((_, index) => (
                <div
                  key={index}
                  className="sea-wave absolute left-[-10%] h-px w-[120%] bg-cyan-100/20"
                  style={{
                    bottom: `${12 + index * 9}%`,
                    animationDelay: `${index * 0.3}s`,
                  }}
                />
              ))}

            </div>

          </div>

          {/* Lone person */}
          <div className="absolute bottom-[20%] left-[50%]">

            <div className="relative -translate-x-1/2">

              <div className="mx-auto h-6 w-6 rounded-full bg-black/80" />

              <div className="mx-auto h-16 w-12 rounded-t-[20px] bg-black/80" />

              <div className="mx-auto mt-[-4px] h-2 w-24 rounded-full bg-black/70" />

            </div>

          </div>

          {/* Caption */}
          <div className="absolute bottom-5 left-0 right-0 text-center">
            <span className="text-[8px] tracking-[0.45em] text-white/20">
              THE SEA IS STILL AWAKE
            </span>
          </div>

        </div>

        {/* Story */}
        <div className="mt-7 max-w-xl text-center">

          {choice === "none" && (
            <>
              <div className="text-[8px] tracking-[0.5em] text-cyan-100/25">
                MARINE DRIVE
              </div>

              <p className="mt-5 text-lg font-light italic leading-8 text-white/60">
                The lights stretch along the curve of the sea.
                <br />
                Someone is sitting alone.
              </p>
            </>
          )}

          {choice === "sit" && (
            <>
              <div className="text-[8px] tracking-[0.5em] text-cyan-100/25">
                YOU SIT DOWN
              </div>

              <p className="mt-5 text-lg font-light italic leading-8 text-white/60">
                The city keeps moving behind you.
                <br />
                For once, you don't need to.
              </p>
            </>
          )}

          {choice === "walk" && (
            <>
              <div className="text-[8px] tracking-[0.5em] text-cyan-100/25">
                YOU KEEP WALKING
              </div>

              <p className="mt-5 text-lg font-light italic leading-8 text-white/60">
                The promenade gets quieter.
                <br />
                Your footsteps become the only sound.
              </p>
            </>
          )}

          {choice === "watch" && (
            <>
              <div className="text-[8px] tracking-[0.5em] text-cyan-100/25">
                YOU WATCH THE WAVES
              </div>

              <p className="mt-5 text-lg font-light italic leading-8 text-white/60">
                One wave disappears.
                <br />
                Then another.
                <br />
                Nothing asks you to hurry.
              </p>

              {wave >= 2 && (
                <p className="mt-4 text-xs text-cyan-100/20">
                  Somewhere behind you, a radio is still playing.
                </p>
              )}
            </>
          )}

        </div>

        {/* Controls */}
        <div className="mt-7 flex flex-wrap justify-center gap-3">

          {choice === "none" && (
            <>
              <button
                onClick={() => choose("sit")}
                className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-cyan-50"
              >
                SIT HERE
              </button>

              <button
                onClick={() => choose("watch")}
                className="rounded-full border border-cyan-100/15 px-7 py-3 text-[9px] tracking-[0.3em] text-cyan-100/50 transition hover:border-cyan-100/30 hover:text-cyan-100"
              >
                WATCH THE WAVES
              </button>

              <button
                onClick={() => choose("walk")}
                className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/30 transition hover:border-white/20 hover:text-white/60"
              >
                KEEP WALKING
              </button>
            </>
          )}

          {choice !== "none" && (
            <>
              <button
                onClick={() => setChoice("none")}
                className="rounded-full border border-cyan-100/10 px-7 py-3 text-[9px] tracking-[0.3em] text-cyan-100/40 transition hover:bg-cyan-100/5 hover:text-cyan-100"
              >
                LOOK AROUND
              </button>

              <button
                onClick={onClose}
                className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/30 transition hover:bg-white/5 hover:text-white"
              >
                LEAVE THE SEA
              </button>
            </>
          )}

        </div>

        <div className="mt-7 text-[8px] tracking-[0.35em] text-white/10">
          FOR ONCE, YOU DON'T NEED TO GO ANYWHERE
        </div>

      </div>

      <style jsx>{`
        @keyframes seaRain {
          from {
            transform: translateY(-80px) rotate(15deg);
          }
          to {
            transform: translateY(100vh) rotate(15deg);
          }
        }

        .sea-wave {
          animation: seaWave 3s ease-in-out infinite alternate;
        }

        @keyframes seaWave {
          from {
            transform: translateX(-3%);
            opacity: 0.1;
          }
          to {
            transform: translateX(3%);
            opacity: 0.35;
          }
        }
      `}</style>

    </div>
  );
}