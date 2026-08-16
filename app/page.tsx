"use client";

import { useState } from "react";

import TaxiWorld from "./experiences/TaxiWorld";
import RadioWorld from "./experiences/RadioWorld";
import ChaiWorld from "./experiences/ChaiWorld";
import SeaWorld from "./experiences/SeaWorld";
import LocalWorld from "./experiences/LocalWorld";
import PersonalityWorld from "./experiences/PersonalityWorld";
import MumbaiMoment from "./moments/MumbaiMoment";

type Experience = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  response: string;
};

const experiences: Experience[] = [
  {
    id: "rain",
    icon: "🌧️",
    title: "THE RAIN",
    subtitle: "Mumbai monsoon.",
    description:
      "For a few seconds, the traffic disappears behind the sound of rain.",
    response: "The city sounds completely different now.",
  },

  {
    id: "taxi",
    icon: "🚕",
    title: "THE TAXI",
    subtitle: "02:17 AM.",
    description:
      "A yellow-black taxi is still moving through the sleeping city.",
    response: "Where are you going?",
  },

  {
    id: "chai",
    icon: "☕",
    title: "THE CHAI",
    subtitle: "One last cutting.",
    description:
      "A tiny tea stall is still awake while most of Mumbai sleeps.",
    response: "The kettle is still warm.",
  },

  {
    id: "radio",
    icon: "📻",
    title: "THE RADIO",
    subtitle: "FM 93.5 · 02:17 AM",
    description:
      "A late-night voice quietly fills an empty taxi.",
    response:
      "“If you're listening right now, you're probably awake for a reason.”",
  },

  {
    id: "sea",
    icon: "🌊",
    title: "THE SEA",
    subtitle: "Marine Drive.",
    description:
      "The lights stretch along the curve of the sea.",
    response: "For once, you don't need to go anywhere.",
  },

  {
    id: "local",
    icon: "🚆",
    title: "THE LOCAL",
    subtitle: "Last train.",
    description:
      "The platform is almost empty. One train is still waiting.",
    response: "Doors closing.",
  },

  {
    id: "street",
    icon: "🌃",
    title: "THE STREET",
    subtitle: "After midnight.",
    description:
      "Shutters are down. Streetlights remain on.",
    response: "Mumbai never completely switches off.",
  },

  {
    id: "window",
    icon: "🪟",
    title: "THE WINDOW",
    subtitle: "Look outside.",
    description:
      "Sometimes the best thing happening in Mumbai is nothing at all.",
    response: "Stay here for a while.",
  },

  {
    id: "personality",
    icon: "🧠",
    title: "WHAT ARE YOU AT 2:17?",
    subtitle: "Find your Mumbai type.",
    description:
      "Five questions. One suspiciously accurate diagnosis.",
    response:
      "You might want to sit down for this.",
  },
];

const thoughts = [
  "Somewhere in Mumbai, someone is still awake.",
  "The city never really sleeps. It only changes volume.",
  "There are millions of stories happening outside your window.",
  "At 2:17 AM, Mumbai feels like a different city.",
  "Maybe you don't need to go anywhere tonight.",
  "Someone is probably drinking chai right now.",
  "The night makes ordinary things feel important.",
];

export default function Home() {
  const [selected, setSelected] = useState<Experience | null>(null);
  const [thought, setThought] = useState(thoughts[0]);

  const [rainMode, setRainMode] = useState(false);

  const [taxiMode, setTaxiMode] = useState(false);
  const [radioMode, setRadioMode] = useState(false);
  const [chaiMode, setChaiMode] = useState(false);
  const [seaMode, setSeaMode] = useState(false);
  const [localMode, setLocalMode] = useState(false);
  const [personalityMode, setPersonalityMode] = useState(false);

  const [streetMode, setStreetMode] = useState(false);
  const [windowMode, setWindowMode] = useState(false);

  const [showMoment, setShowMoment] = useState(false);

  /*
   * =========================================
   * EXPERIENCE HANDLER
   * =========================================
   */

  const chooseExperience = (experience: Experience) => {
    setSelected(null);

    switch (experience.id) {
      case "taxi":
        setTaxiMode(true);
        return;

      case "radio":
        setRadioMode(true);
        return;

      case "chai":
        setChaiMode(true);
        return;

      case "sea":
        setSeaMode(true);
        return;

      case "local":
        setLocalMode(true);
        return;

      case "personality":
        setPersonalityMode(true);
        return;

      case "street":
        setStreetMode(true);
        return;

      case "window":
        setWindowMode(true);
        return;

      case "rain":
        setRainMode((current) => !current);
        setSelected(experience);

        setTimeout(() => {
          document
            .getElementById("experience")
            ?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
        }, 100);

        return;

      default:
        setSelected(experience);

        setTimeout(() => {
          document
            .getElementById("experience")
            ?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
        }, 100);
    }
  };

  /*
   * =========================================
   * THOUGHT GENERATOR
   * =========================================
   */

  const anotherThought = () => {
    const available = thoughts.filter(
      (item) => item !== thought
    );

    const next =
      available[
        Math.floor(Math.random() * available.length)
      ];

    setThought(next);
  };

  /*
   * =========================================
   * SHARE WEBSITE
   * =========================================
   */

  const shareWebsite = async () => {
    const shareText =
      "I found a strange little Mumbai experience at 2:17 AM 🌃\n\n" +
      "You should explore it.";

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Mumbai at 2:17 AM",
          text: shareText,
          url: window.location.href,
        });
      } catch {
        // User cancelled sharing.
      }

      return;
    }

    try {
      await navigator.clipboard.writeText(
        `${shareText}\n${window.location.href}`
      );

      alert(
        "Link copied. Send it to your Mumbai friend 🌃"
      );
    } catch {
      alert(
        "Copy failed. Send your friend this website 😎"
      );
    }
  };

  return (
    <div
      className={
        rainMode
          ? "rain-active min-h-screen"
          : "min-h-screen"
      }
    >
      {/* =========================================
          INTERACTIVE WORLDS
      ========================================= */}

      {taxiMode && (
        <TaxiWorld
          onClose={() => setTaxiMode(false)}
        />
      )}

      {radioMode && (
        <RadioWorld
          onClose={() => setRadioMode(false)}
        />
      )}

      {chaiMode && (
        <ChaiWorld
          onClose={() => setChaiMode(false)}
        />
      )}

      {seaMode && (
        <SeaWorld
          onClose={() => setSeaMode(false)}
        />
      )}

      {localMode && (
        <LocalWorld
          onClose={() => setLocalMode(false)}
        />
      )}

      {personalityMode && (
        <PersonalityWorld
          onClose={() => setPersonalityMode(false)}
        />
      )}

      {/* =========================================
          STREET WORLD
      ========================================= */}

      {streetMode && (
        <div className="fixed inset-0 z-[200] overflow-y-auto bg-[#030405] px-6 py-10 text-white">
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,150,60,0.08),transparent_60%)]" />

          <div className="relative mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-2xl items-center justify-center">
            <div className="w-full text-center">
              <button
                onClick={() => setStreetMode(false)}
                className="absolute right-0 top-0 rounded-full border border-white/10 px-4 py-2 text-[9px] tracking-[0.25em] text-white/40 transition hover:border-white/25 hover:text-white"
              >
                CLOSE
              </button>

              <div className="pt-12">
                <div className="text-6xl">🌃</div>

                <div className="mt-8 text-[9px] tracking-[0.5em] text-orange-200/30">
                  MUMBAI · AFTER MIDNIGHT
                </div>

                <h1 className="mt-5 text-4xl font-extralight text-white/85 md:text-6xl">
                  THE STREET
                </h1>

                <p className="mt-6 text-xs tracking-[0.35em] text-white/25">
                  02:17 AM
                </p>

                <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-white/[0.08] bg-white/[0.025] p-8 md:p-12">
                  <div className="text-4xl">🚦</div>

                  <p className="mt-7 text-base font-light leading-8 text-white/50 md:text-lg">
                    The shutters are down.
                    <br />
                    The roads are almost empty.
                    <br />
                    But somewhere, a light is still on.
                  </p>

                  <div className="mx-auto mt-8 h-px w-20 bg-white/10" />

                  <p className="mt-8 text-lg font-light italic text-white/65">
                    “Mumbai never completely switches off.”
                  </p>
                </div>

                <button
                  onClick={() => setStreetMode(false)}
                  className="mt-8 rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/5 hover:text-white"
                >
                  RETURN TO THE CITY
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          WINDOW WORLD
      ========================================= */}

      {windowMode && (
        <div className="fixed inset-0 z-[200] overflow-y-auto bg-[#020305] px-6 py-10 text-white">
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(70,100,150,0.10),transparent_60%)]" />

          <div className="relative mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-2xl items-center justify-center">
            <div className="w-full text-center">
              <button
                onClick={() => setWindowMode(false)}
                className="absolute right-0 top-0 rounded-full border border-white/10 px-4 py-2 text-[9px] tracking-[0.25em] text-white/40 transition hover:border-white/25 hover:text-white"
              >
                CLOSE
              </button>

              <div className="pt-12">
                <div className="text-6xl">🪟</div>

                <div className="mt-8 text-[9px] tracking-[0.5em] text-white/25">
                  LOOK OUTSIDE
                </div>

                <h1 className="mt-5 text-4xl font-extralight text-white/85 md:text-6xl">
                  THE WINDOW
                </h1>

                <p className="mt-6 text-xs tracking-[0.35em] text-white/20">
                  02:17 AM · MUMBAI
                </p>

                <div className="mx-auto mt-10 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-8 md:p-12">
                  <div className="mx-auto flex h-48 max-w-md items-end justify-center gap-2 overflow-hidden rounded-2xl border border-white/[0.06] bg-[#080b10] px-8">
                    <div className="h-20 w-10 bg-white/[0.025]" />
                    <div className="h-32 w-12 bg-white/[0.03]" />
                    <div className="h-24 w-8 bg-white/[0.025]" />
                    <div className="h-40 w-14 bg-white/[0.035]" />
                    <div className="h-28 w-10 bg-white/[0.025]" />
                    <div className="h-36 w-12 bg-white/[0.03]" />
                  </div>

                  <p className="mx-auto mt-8 max-w-md text-base font-light leading-8 text-white/45 md:text-lg">
                    Sometimes the best thing happening in
                    Mumbai is nothing at all.
                  </p>

                  <div className="mx-auto mt-8 h-px w-20 bg-white/10" />

                  <p className="mt-8 text-lg font-light italic text-white/60">
                    “Stay here for a while.”
                  </p>
                </div>

                <button
                  onClick={() => setWindowMode(false)}
                  className="mt-8 rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/5 hover:text-white"
                >
                  RETURN TO THE CITY
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          MUMBAI MOMENT
      ========================================= */}

      {showMoment && (
        <MumbaiMoment
          onClose={() => setShowMoment(false)}
        />
      )}

      {/* =========================================
          MAIN PAGE
      ========================================= */}

      <main className="relative min-h-screen overflow-hidden">
        {/* Background */}

        <div className="pointer-events-none fixed inset-0 -z-10 bg-[#050608]" />

        <div className="pointer-events-none fixed inset-0 -z-10 opacity-40">
          <div className="absolute left-[10%] top-[20%] h-40 w-40 rounded-full bg-blue-500/5 blur-3xl" />

          <div className="absolute right-[10%] top-[40%] h-60 w-60 rounded-full bg-orange-500/5 blur-3xl" />
        </div>

        {/* =========================================
            RAIN
        ========================================= */}

        <div className="rain pointer-events-none fixed inset-0 -z-5">
          {Array.from({ length: 35 }).map(
            (_, index) => (
              <span
                key={index}
                className="rain-drop"
                style={{
                  left: `${(index * 37) % 100}%`,
                  animationDelay: `${
                    (index * 0.17) % 3
                  }s`,
                }}
              />
            )
          )}
        </div>

        {/* =========================================
            HERO
        ========================================= */}

        <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 py-20 text-center">
          <div className="text-[9px] tracking-[0.55em] text-white/30">
            MUMBAI · INDIA
          </div>

          <h1 className="mt-8 text-6xl font-extralight tracking-[-0.05em] text-white/90 md:text-8xl">
            02:17
          </h1>

          <p className="mt-5 text-xs tracking-[0.45em] text-white/30">
            THE CITY IS STILL AWAKE
          </p>

          <p className="mx-auto mt-10 max-w-md text-sm leading-8 text-white/30">
            Somewhere in Mumbai, something is happening
            right now. You just have to find it.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <button
              onClick={() =>
                document
                  .getElementById("experience")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
              className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.35em] text-white/40 transition hover:border-white/20 hover:bg-white/5 hover:text-white"
            >
              ENTER THE NIGHT
            </button>

            <button
              onClick={shareWebsite}
              className="rounded-full border border-orange-200/10 px-7 py-3 text-[9px] tracking-[0.3em] text-orange-100/40 transition hover:border-orange-200/25 hover:bg-orange-100/5 hover:text-orange-100"
            >
              ✦ SHARE THE NIGHT
            </button>
          </div>
        </section>

        {/* =========================================
            EXPERIENCE SECTION
        ========================================= */}

        <section
          id="experience"
          className="mx-auto w-full max-w-6xl px-6 pb-32"
        >
          <div className="mb-10">
            <div className="text-[9px] tracking-[0.45em] text-white/25">
              EXPLORE THE CITY
            </div>

            <h2 className="mt-4 text-3xl font-extralight text-white/80 md:text-4xl">
              Something is happening somewhere.
            </h2>

            <p className="mt-5 max-w-md text-xs leading-7 text-white/30">
              Find it.
            </p>
          </div>

          {/* EXPERIENCE CARDS */}

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {experiences.map((experience) => (
              <button
                key={experience.id}
                onClick={() =>
                  chooseExperience(experience)
                }
                className={`experience-card group relative min-h-[190px] overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-6 text-left backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-white/[0.16] hover:bg-white/[0.05] ${
                  selected?.id === experience.id
                    ? "selected-card"
                    : ""
                }`}
              >
                <div className="text-2xl opacity-70 transition duration-500 group-hover:scale-110">
                  {experience.icon}
                </div>

                <div className="mt-8">
                  <div className="text-[10px] tracking-[0.3em] text-white/60">
                    {experience.title}
                  </div>

                  <div className="mt-2 text-[9px] tracking-[0.2em] text-white/25">
                    {experience.subtitle}
                  </div>
                </div>

                <div className="absolute bottom-5 right-5 text-white/10 transition group-hover:text-white/40">
                  ↗
                </div>
              </button>
            ))}
          </div>

          {/* =========================================
              DISCOVER MOMENT
          ========================================= */}

          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setShowMoment(true)}
              className="group rounded-full border border-orange-200/10 px-7 py-3 text-[9px] tracking-[0.3em] text-orange-100/40 transition hover:border-orange-200/25 hover:bg-orange-100/5 hover:text-orange-100"
            >
              <span className="mr-2 transition group-hover:animate-pulse">
                ✦
              </span>
              DISCOVER A MOMENT
            </button>
          </div>

          {/* =========================================
              SELECTED EXPERIENCE
          ========================================= */}

          {selected && (
            <div className="experience-detail mt-8 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-8 text-center backdrop-blur-sm md:p-12">
              <div className="text-3xl">
                {selected.icon}
              </div>

              <div className="mt-5 text-[9px] tracking-[0.45em] text-white/30">
                {selected.subtitle}
              </div>

              <h3 className="mt-4 text-3xl font-extralight text-white/85">
                {selected.title}
              </h3>

              <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/40">
                {selected.description}
              </p>

              <div className="mx-auto mt-8 h-px w-24 bg-white/10" />

              <p className="mt-8 text-lg font-light italic text-white/65">
                {selected.response}
              </p>

              <button
                onClick={() => setSelected(null)}
                className="mt-8 rounded-full border border-white/10 px-6 py-3 text-[9px] tracking-[0.3em] text-white/35 transition hover:bg-white/5 hover:text-white"
              >
                CLOSE
              </button>
            </div>
          )}

          {/* =========================================
              THOUGHT
          ========================================= */}

          <div className="mt-16 rounded-3xl border border-white/[0.06] bg-white/[0.015] p-8 text-center md:p-12">
            <div className="text-[9px] tracking-[0.45em] text-white/20">
              A THOUGHT AT 02:17
            </div>

            <p className="mx-auto mt-7 max-w-2xl text-lg font-light italic leading-8 text-white/55 md:text-xl">
              “{thought}”
            </p>

            <button
              onClick={anotherThought}
              className="mt-8 rounded-full border border-white/10 px-6 py-3 text-[9px] tracking-[0.3em] text-white/30 transition hover:bg-white/5 hover:text-white"
            >
              ANOTHER THOUGHT
            </button>
          </div>

          {/* =========================================
              SHARE CTA
          ========================================= */}

          <div className="mt-8 rounded-3xl border border-orange-200/[0.08] bg-orange-100/[0.015] p-8 text-center md:p-10">
            <div className="text-[9px] tracking-[0.45em] text-orange-200/25">
              FOUND YOUR MUMBAI?
            </div>

            <h3 className="mt-4 text-2xl font-extralight text-white/75 md:text-3xl">
              Someone you know is probably awake too.
            </h3>

            <p className="mx-auto mt-4 max-w-md text-xs leading-7 text-white/30">
              Send them a little piece of Mumbai at
              2:17 AM.
            </p>

            <button
              onClick={shareWebsite}
              className="mt-7 rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-orange-100"
            >
              ✦ SHARE THE NIGHT
            </button>
          </div>
        </section>

        {/* =========================================
            FOOTER
        ========================================= */}

        <footer className="border-t border-white/[0.05] px-6 py-12 text-center">
          <div className="text-[9px] tracking-[0.45em] text-white/20">
            MUMBAI AT 2:17 AM
          </div>

          <p className="mt-4 text-[10px] text-white/15">
            Made for the people who are still awake.
          </p>

          <button
            onClick={shareWebsite}
            className="mt-6 text-[8px] tracking-[0.3em] text-white/20 transition hover:text-orange-100/50"
          >
            ↗ SHARE WITH SOMEONE
          </button>
        </footer>
      </main>
    </div>
  );
}