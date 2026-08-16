"use client";

import { useState } from "react";

type TaxiWorldProps = {
  onClose: () => void;
};

export default function TaxiWorld({ onClose }: TaxiWorldProps) {
  const [destination, setDestination] = useState<string | null>(null);

  const [taxiSecretClicks, setTaxiSecretClicks] = useState(0);
  const [taxiSecret, setTaxiSecret] = useState(false);

  const handleTaxiMeterClick = () => {
    setTaxiSecretClicks((current) => {
      const next = current + 1;

      if (next >= 5) {
        setTaxiSecret(true);
        return 0;
      }

      return next;
    });
  };


  return (
    <div className="taxi-world fixed inset-0 z-[100] overflow-hidden">
      {/* Rain */}
      <div className="taxi-rain">
        {Array.from({ length: 45 }).map((_, index) => (
          <span
            key={index}
            className="taxi-rain-drop"
            style={{
              left: `${(index * 41) % 100}%`,
              animationDelay: `${(index * 0.13) % 3}s`,
              animationDuration: `${1 + ((index * 7) % 10) / 10}s`,
            }}
          />
        ))}
      </div>

      {/* Passing lights */}
      <div className="passing-light light-a" />
      <div className="passing-light light-b" />
      <div className="passing-light light-c" />

      {/* Header */}
      <div className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">
        <div>
          <div className="text-[10px] tracking-[0.45em] text-white/40">
            MUMBAI
          </div>

          <div className="mt-2 text-[9px] tracking-[0.3em] text-white/20">
            NIGHT DRIVE
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-xs text-white/30 transition hover:text-white"
          aria-label="Close taxi"
        >
          ✕
        </button>
      </div>

      {/* Main Taxi Scene */}
      <div className="relative z-20 flex h-[calc(100vh-100px)] flex-col items-center justify-center overflow-y-auto px-6 pb-10 text-center">
        
        {/* Taxi Window */}
        <div className="taxi-window relative flex h-[230px] w-[85vw] max-w-[700px] items-center justify-center overflow-hidden rounded-[50%] border border-white/[0.12] bg-[#071019]/70 shadow-[0_0_100px_rgba(20,100,160,0.12)] backdrop-blur-sm md:h-[320px]">
          
          {/* City */}
          <div className="taxi-city">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent" />

          <div className="relative z-10">
            <div className="text-[9px] tracking-[0.5em] text-white/30">
              02:17 AM
            </div>

            <div className="mt-4 text-4xl font-extralight tracking-tight text-white/80 md:text-6xl">
              MUMBAI
            </div>

            <div className="mt-3 text-[9px] tracking-[0.4em] text-white/20">
              THROUGH THE WINDOW
            </div>
          </div>
        </div>

        {/* Meter */}
        <button
        onClick={handleTaxiMeterClick}
        className="mt-8 flex items-center gap-4 rounded-full border border-white/[0.08] bg-black/... transition hover:border-white/20 active:scale-95"
        >
          <span className="text-[8px] tracking-[0.3em] text-white/20">
            METER
          </span>

          <span className="text-sm font-light text-orange-200/70">
            ₹ 87.00
          </span>

          <span className="text-[8px] text-white/20">
            + 2.1 KM
          </span>
        </button>

        {/* Destination Selection */}
        {!destination ? (
          <>
            <p className="mt-10 text-xs tracking-[0.3em] text-white/40">
              WHERE ARE YOU GOING?
            </p>

            <div className="mt-6 grid w-full max-w-xl grid-cols-2 gap-3">
              {[
                "MARINE DRIVE",
                "BANDRA",
                "DADAR",
                "UNKNOWN",
              ].map((place) => (
                <button
                  key={place}
                  onClick={() => setDestination(place)}
                  className="taxi-destination rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-4 text-[9px] tracking-[0.25em] text-white/50 backdrop-blur transition hover:border-orange-200/30 hover:bg-orange-200/[0.06] hover:text-white"
                >
                  {place}
                </button>
              ))}
            </div>
          </>
        ) : (
          /* Destination Story */
          <div className="taxi-story mt-10 max-w-xl">
            <div className="text-[9px] tracking-[0.45em] text-orange-200/40">
              DESTINATION
            </div>

            <h2 className="mt-4 text-3xl font-extralight tracking-tight text-white/90 md:text-5xl">
              {destination}
            </h2>

            <p className="mt-8 text-sm leading-8 text-white/50">
              {destination === "MARINE DRIVE" &&
                "The driver takes the sea-facing road. The rain has stopped. For a few minutes, the entire city seems to disappear behind the windshield."}

              {destination === "BANDRA" &&
                "The streets become quieter as the taxi moves west. Neon signs pass across the window. Somewhere, someone is still waiting."}

              {destination === "DADAR" &&
                "The city is beginning to wake up in strange little ways. A bakery is opening. A newspaper lands on a doorstep."}

              {destination === "UNKNOWN" &&
                "You tell the driver you don't really know where you want to go. He smiles, turns up the radio, and keeps driving."}
            </p>

            <p className="mt-8 text-lg font-light italic text-white/70">
              {destination === "UNKNOWN"
                ? "“Sometimes that's the best destination.”"
                : "“The night isn't over yet.”"}
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setDestination(null)}
                className="rounded-full border border-white/10 px-6 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/10 hover:text-white"
              >
                CHANGE DESTINATION
              </button>

              <button
                onClick={onClose}
                className="rounded-full bg-white px-6 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-orange-100"
              >
                END THE RIDE
              </button>
            </div>
          </div>
        )}
            </div>

      {/* SECRET TAXI EASTER EGG */}
      {taxiSecret && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm">

          <div className="w-full max-w-sm rounded-[28px] border border-white/10 bg-[#101318] p-8 text-center shadow-[0_30px_100px_rgba(0,0,0,0.8)]">

            <div className="text-5xl">
              🚕
            </div>

            <div className="mt-5 text-[8px] tracking-[0.45em] text-white/20">
              MUMBAI TAXI SECRET
            </div>

            <p className="mt-6 text-lg font-light italic leading-8 text-white/70">
              "Bhai UI test kar raha hai kya?"
            </p>

            <p className="mt-4 text-[9px] tracking-[0.25em] text-white/20">
              YOU CLICKED THE METER 5 TIMES
            </p>

            <button
              onClick={() => setTaxiSecret(false)}
              className="mt-7 rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-yellow-50"
            >
              OKAY BHAI 😭
            </button>

          </div>

        </div>
      )}

    </div>
  );
}