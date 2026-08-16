"use client";

import { useEffect, useState } from "react";

type LocalWorldProps = {
  onClose: () => void;
};

type Choice = "none" | "run" | "wait" | "back";
type TrainStage = "platform" | "arriving" | "inside" | "seated";

export default function LocalWorld({ onClose }: LocalWorldProps) {
  const [timeLeft, setTimeLeft] = useState(18);
  const [choice, setChoice] = useState<Choice>("none");
  const [stage, setStage] = useState<TrainStage>("platform");
  const [missed, setMissed] = useState(false);
  const [message, setMessage] = useState(
    "The platform is almost empty."
  );

  /* -------------------------------------------------
     COUNTDOWN
  ------------------------------------------------- */

  useEffect(() => {
    if (choice !== "none" || stage !== "platform" || missed) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((current) => {
        if (current <= 1) {
          clearInterval(timer);

          setMissed(true);
          setMessage(
            "The headlights disappear into the distance."
          );

          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [choice, stage, missed]);

  /* -------------------------------------------------
     RUN TO TRAIN
  ------------------------------------------------- */

  const chooseRun = () => {
    setChoice("run");

    if (timeLeft > 7) {
      setStage("arriving");

      setMessage(
        "You make it to the platform. The doors are still open."
      );
    } else {
      setMissed(true);

      setMessage(
        "You run, but the doors close before you reach them."
      );
    }
  };

  /* -------------------------------------------------
     WAIT
  ------------------------------------------------- */

  const chooseWait = () => {
    setChoice("wait");

    if (timeLeft > 10) {
      setStage("arriving");

      setMessage(
        "You stay where you are. Somehow, the train waits."
      );
    } else {
      setMissed(true);

      setMessage(
        "You waited too long."
      );
    }
  };

  /* -------------------------------------------------
     TURN BACK
  ------------------------------------------------- */

  const chooseBack = () => {
    setChoice("back");

    setMessage(
      "You walk back toward the exit. The station becomes quiet again."
    );
  };

  /* -------------------------------------------------
     ENTER TRAIN
  ------------------------------------------------- */

  const enterTrain = () => {
    setStage("inside");

    setMessage(
      "The doors close behind you."
    );
  };

  /* -------------------------------------------------
     SIT DOWN
  ------------------------------------------------- */

  const sitDown = () => {
    setStage("seated");

    setMessage(
      "Mumbai starts moving past the window."
    );
  };

  /* -------------------------------------------------
     RESTART
  ------------------------------------------------- */

  const restart = () => {
    setTimeLeft(18);
    setChoice("none");
    setStage("platform");
    setMissed(false);

    setMessage(
      "The platform is almost empty."
    );
  };

  /* -------------------------------------------------
     PLATFORM WORLD
  ------------------------------------------------- */

  if (stage === "platform" || stage === "arriving") {
    return (
      <div className="fixed inset-0 z-[100] overflow-hidden bg-[#07090c] text-white">

        {/* Atmosphere */}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(90,105,120,0.12),transparent_55%)]" />

        {/* Fluorescent lights */}

        <div className="pointer-events-none absolute left-[8%] right-[8%] top-[12%] flex justify-between opacity-20">

          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="h-1 w-20 rounded-full bg-white shadow-[0_0_25px_rgba(255,255,255,0.5)]"
            />
          ))}

        </div>

        {/* Header */}

        <div className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">

          <div>

            <div className="text-[9px] tracking-[0.5em] text-white/30">
              MUMBAI LOCAL
            </div>

            <div className="mt-2 text-[8px] tracking-[0.35em] text-white/20">
              PLATFORM 04 · 02:17 AM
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

          <div className="w-full max-w-[720px]">

            <div className="rounded-[30px] border border-white/[0.08] bg-[#0b0e12] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.6)] md:p-9">

              {/* Board header */}

              <div className="flex items-center justify-between">

                <span className="text-[8px] tracking-[0.4em] text-white/20">
                  WESTERN LINE
                </span>

                <span className="text-[8px] tracking-[0.3em] text-green-300/30">
                  PLATFORM 04
                </span>

              </div>

              {/* Destination */}

              <div className="mt-6 rounded-2xl border border-white/[0.06] bg-black/50 px-5 py-7">

                <div className="text-[8px] tracking-[0.45em] text-white/20">
                  NEXT LOCAL
                </div>

                <div className="mt-4 flex flex-col items-center justify-center gap-2 md:flex-row md:gap-5">

                  <div className="text-3xl font-light tracking-wide text-white/75 md:text-4xl">
                    CHURCHGATE
                  </div>

                  <div className="hidden text-white/15 md:block">
                    →
                  </div>

                  <div className="text-3xl font-light tracking-wide text-white/75 md:text-4xl">
                    BORIVALI
                  </div>

                </div>

                <div className="mt-5 text-center text-[8px] tracking-[0.35em] text-white/20">
                  VIA BANDRA
                </div>

              </div>

              {/* Countdown */}

              <div className="mt-7 text-center">

                <div className="text-[8px] tracking-[0.5em] text-white/20">

                  {stage === "arriving"
                    ? "TRAIN ARRIVED"
                    : missed
                      ? "TRAIN DEPARTED"
                      : "ARRIVING IN"}

                </div>

                <div
                  className={`mt-3 font-mono text-6xl font-light tracking-tight ${
                    timeLeft <= 5 &&
                    !missed &&
                    stage === "platform"
                      ? "text-red-200/70"
                      : "text-white/75"
                  }`}
                >
                  00:{String(timeLeft).padStart(2, "0")}
                </div>

              </div>

              {/* Platform */}

              <div className="relative mt-8 h-28 overflow-hidden rounded-2xl border border-white/[0.05] bg-[#080b0e]">

                {/* Platform line */}

                <div className="absolute bottom-7 left-0 right-0 h-px bg-yellow-100/20" />

                {/* Track */}

                <div className="absolute bottom-3 left-0 right-0 h-px bg-white/10" />

                {/* Pillars */}

                <div className="absolute bottom-7 left-[12%] h-16 w-2 bg-white/[0.06]" />

                <div className="absolute bottom-7 left-[50%] h-16 w-2 bg-white/[0.06]" />

                <div className="absolute bottom-7 right-[12%] h-16 w-2 bg-white/[0.06]" />

                {/* Train */}

                {stage === "arriving" && (
                  <div className="absolute bottom-9 left-1/2 h-12 w-52 -translate-x-1/2 rounded-md bg-[#151b20] shadow-[0_0_35px_rgba(220,230,230,0.08)]">

                    <div className="absolute left-4 top-2 h-3 w-8 rounded-sm bg-white/10" />

                    <div className="absolute left-16 top-2 h-3 w-8 rounded-sm bg-white/10" />

                    <div className="absolute left-4 bottom-2 h-1 w-6 bg-yellow-100/30" />

                    <div className="absolute right-4 bottom-2 h-1 w-6 bg-yellow-100/30" />

                    {/* Door */}

                    <div className="absolute left-1/2 top-1/2 h-8 w-10 -translate-x-1/2 -translate-y-1/2 border border-white/10 bg-black/20" />

                  </div>
                )}

                {/* Person */}

                {stage === "platform" && !missed && (
                  <div className="absolute bottom-8 left-[22%]">

                    <div className="mx-auto h-4 w-4 rounded-full bg-black/80" />

                    <div className="mx-auto h-9 w-7 rounded-t-full bg-black/80" />

                  </div>
                )}

              </div>

              {/* Message */}

              <div className="mt-7 min-h-[65px] text-center">

                <p className="text-sm font-light italic leading-7 text-white/45">
                  “{message}”
                </p>

                {stage === "arriving" && (
                  <p className="mt-3 text-[8px] tracking-[0.35em] text-green-200/30">
                    DOORS OPEN
                  </p>
                )}

                {missed && (
                  <p className="mt-3 text-[8px] tracking-[0.35em] text-red-200/30">
                    TOO LATE
                  </p>
                )}

              </div>

            </div>

          </div>

          {/* Controls */}

          <div className="mt-7 flex flex-wrap justify-center gap-3">

            {stage === "platform" &&
              choice === "none" &&
              !missed && (
                <>
                  <button
                    onClick={chooseRun}
                    className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-yellow-50"
                  >
                    RUN TO PLATFORM
                  </button>

                  <button
                    onClick={chooseWait}
                    className="rounded-full border border-white/15 px-7 py-3 text-[9px] tracking-[0.3em] text-white/50 transition hover:border-white/30 hover:text-white"
                  >
                    WAIT
                  </button>

                  <button
                    onClick={chooseBack}
                    className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/30 transition hover:border-white/20 hover:text-white/60"
                  >
                    TURN BACK
                  </button>
                </>
              )}

            {stage === "arriving" && (
              <button
                onClick={enterTrain}
                className="rounded-full bg-white px-8 py-3 text-[9px] tracking-[0.35em] text-black shadow-[0_0_30px_rgba(255,255,255,0.08)] transition hover:bg-yellow-50"
              >
                ENTER TRAIN
              </button>
            )}

            {choice === "back" && (
              <>
                <button
                  onClick={restart}
                  className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/5 hover:text-white"
                >
                  RETURN TO PLATFORM
                </button>

                <button
                  onClick={onClose}
                  className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-yellow-50"
                >
                  LEAVE STATION
                </button>
              </>
            )}

            {missed && (
              <>
                <button
                  onClick={restart}
                  className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/5 hover:text-white"
                >
                  TRY AGAIN
                </button>

                <button
                  onClick={onClose}
                  className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-yellow-50"
                >
                  LEAVE STATION
                </button>
              </>
            )}

          </div>

          <div className="mt-7 text-[8px] tracking-[0.35em] text-white/10">
            THE LAST TRAIN DOESN'T ALWAYS WAIT
          </div>

        </div>

        <style jsx>{`
          @keyframes trainMove {
            from {
              left: 105%;
            }

            to {
              left: 45%;
            }
          }
        `}</style>

      </div>
    );
  }

  /* -------------------------------------------------
     INSIDE TRAIN
  ------------------------------------------------- */

  if (stage === "inside") {
    return (
      <div className="fixed inset-0 z-[100] overflow-hidden bg-[#080a0d] text-white">

        {/* Window glow */}

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(80,110,130,0.12),transparent_60%)]" />

        {/* Header */}

        <div className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">

          <div>

            <div className="text-[9px] tracking-[0.5em] text-white/30">
              MUMBAI LOCAL
            </div>

            <div className="mt-2 text-[8px] tracking-[0.35em] text-white/20">
              INSIDE · 02:17 AM
            </div>

          </div>

          <button
            onClick={onClose}
            className="rounded-full border border-white/10 px-4 py-2 text-[9px] tracking-[0.2em] text-white/40 transition hover:border-white/25 hover:text-white"
          >
            CLOSE
          </button>

        </div>

        {/* Train interior */}

        <div className="relative z-10 flex h-[calc(100vh-90px)] flex-col items-center justify-center px-6">

          <div className="w-full max-w-[720px] rounded-[32px] border border-white/[0.07] bg-[#0d1014] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.7)] md:p-10">

            {/* Window */}

            <div className="relative h-[240px] overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#05090d]">

              {/* Moving city */}

              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#07121b_0%,#0a1217_55%,#05080a_100%)]" />

              <div className="absolute bottom-0 left-0 right-0 flex h-[55%] items-end">

                {Array.from({ length: 28 }).map((_, index) => (
                  <div
                    key={index}
                    className="relative flex-1 bg-white/[0.025]"
                    style={{
                      height: `${20 + ((index * 31) % 65)}%`,
                    }}
                  >
                    {index % 3 === 0 && (
                      <span className="absolute left-1/2 top-3 h-1 w-1 -translate-x-1/2 rounded-full bg-amber-100/30 shadow-[0_0_7px_rgba(255,220,150,0.25)]" />
                    )}
                  </div>
                ))}

              </div>

              {/* Window reflections */}

              <div className="absolute left-[15%] top-[15%] h-16 w-20 rounded-full bg-white/[0.015] blur-xl" />

              <div className="absolute right-[18%] top-[25%] h-24 w-16 rounded-full bg-cyan-100/[0.02] blur-xl" />

              {/* Window label */}

              <div className="absolute left-5 top-5 text-[8px] tracking-[0.35em] text-white/15">
                BANDRA
              </div>

              <div className="absolute bottom-5 right-5 text-[8px] tracking-[0.35em] text-white/15">
                02:18 AM
              </div>

            </div>

            {/* Seats */}

            <div className="mt-6 grid grid-cols-2 gap-4">

              <div className="h-20 rounded-t-[24px] bg-[#171b20] shadow-inner" />

              <div className="h-20 rounded-t-[24px] bg-[#171b20] shadow-inner" />

            </div>

            {/* Message */}

            <div className="mt-7 text-center">

              <div className="text-[8px] tracking-[0.5em] text-white/20">
                THE TRAIN IS MOVING
              </div>

              <p className="mt-5 text-lg font-light italic leading-8 text-white/55">
                “The doors close behind you.”
                <br />
                “The city starts moving past the window.”
              </p>

            </div>

            {/* Action */}

            <div className="mt-7 flex justify-center">

              <button
                onClick={sitDown}
                className="rounded-full bg-white px-8 py-3 text-[9px] tracking-[0.35em] text-black transition hover:bg-cyan-50"
              >
                SIT DOWN
              </button>

            </div>

          </div>

        </div>

      </div>
    );
  }

  /* -------------------------------------------------
     SEATED / SECRET MOMENT
  ------------------------------------------------- */

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden bg-[#05080b] text-white">

      {/* Moving night */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(40,75,95,0.13),transparent_60%)]" />

      {/* City streaks */}

      {Array.from({ length: 18 }).map((_, index) => (
        <div
          key={index}
          className="absolute h-px bg-white/[0.08]"
          style={{
            left: `${(index * 17) % 100}%`,
            top: `${20 + ((index * 23) % 60)}%`,
            width: `${30 + ((index * 13) % 80)}px`,
            animation: `cityMove ${1.2 + (index % 4) * 0.3}s linear infinite`,
            animationDelay: `${index * 0.12}s`,
          }}
        />
      ))}

      {/* Header */}

      <div className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">

        <div>

          <div className="text-[9px] tracking-[0.5em] text-white/30">
            MUMBAI LOCAL
          </div>

          <div className="mt-2 text-[8px] tracking-[0.35em] text-white/20">
            MOVING THROUGH THE NIGHT
          </div>

        </div>

        <button
          onClick={onClose}
          className="rounded-full border border-white/10 px-4 py-2 text-[9px] tracking-[0.2em] text-white/40 transition hover:border-white/25 hover:text-white"
        >
          CLOSE
        </button>

      </div>

      {/* Final scene */}

      <div className="relative z-10 flex h-[calc(100vh-90px)] flex-col items-center justify-center px-6">

        <div className="w-full max-w-[650px] rounded-[34px] border border-white/[0.07] bg-[#0a0e12]/90 p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.7)] md:p-12">

          <div className="text-[8px] tracking-[0.55em] text-cyan-100/25">
            02:18 AM
          </div>

          <div className="mt-7 text-3xl font-light tracking-wide text-white/70 md:text-4xl">
            SOMEWHERE BETWEEN
          </div>

          <div className="mt-2 text-3xl font-light tracking-wide text-white/70 md:text-4xl">
            HERE & THERE
          </div>

          <div className="mx-auto mt-8 h-px w-24 bg-white/10" />

          <p className="mt-8 text-lg font-light italic leading-9 text-white/50">
            “The doors close.”
            <br />
            “Mumbai starts moving past the window.”
            <br />
            “For the first time tonight, you're going somewhere”
            <br />
            “without knowing why.”
          </p>

          {/* Secret clue */}

          <div className="mt-9 rounded-2xl border border-white/[0.05] bg-white/[0.02] px-5 py-5">

            <div className="text-[8px] tracking-[0.45em] text-white/15">
              FROM THE SPEAKER
            </div>

            <p className="mt-4 text-sm font-light italic text-white/35">
              “...93.5...”
            </p>

            <p className="mt-3 text-[8px] tracking-[0.3em] text-white/10">
              YOU'VE HEARD THAT FREQUENCY BEFORE
            </p>

          </div>

          {/* Final buttons */}

          <div className="mt-9 flex flex-wrap justify-center gap-3">

            <button
              onClick={() => {
                setStage("platform");
                setChoice("none");
                setMissed(false);
                setTimeLeft(18);
                setMessage(
                  "The platform is almost empty."
                );
              }}
              className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/5 hover:text-white"
            >
              GET OFF AT THE NEXT STOP
            </button>

            <button
              onClick={onClose}
              className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-cyan-50"
            >
              STAY ON THE TRAIN
            </button>

          </div>

        </div>

        <div className="mt-7 text-[8px] tracking-[0.35em] text-white/10">
          SOME JOURNEYS AREN'T ABOUT THE DESTINATION
        </div>

      </div>

      <style jsx>{`
        @keyframes cityMove {
          from {
            transform: translateX(100vw);
            opacity: 0;
          }

          20% {
            opacity: 0.7;
          }

          80% {
            opacity: 0.4;
          }

          to {
            transform: translateX(-200px);
            opacity: 0;
          }
        }
      `}</style>

    </div>
  );
}