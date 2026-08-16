"use client";

import { useState } from "react";

type PersonalityWorldProps = {
  onClose: () => void;
};


type Result = {
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
  quote: string;
};

const results: Result[] = [
  {
    emoji: "🚕",
    title: "THE METER NEGOTIATOR",
    subtitle: "You never accept the first fare.",
    description:
      'You don\'t fear traffic. You fear the words "₹300 final hai." Negotiation is not a skill for you. It is a lifestyle.',
    quote: "Bhai meter se.",
  },
  {
    emoji: "☕",
    title: "THE CUTTING CHAI PHILOSOPHER",
    subtitle: "You came for chai. You stayed to solve life.",
    description:
      "At 2:17 AM, somehow every problem becomes philosophical. One cutting chai later, you have a five-year plan.",
    quote: "Ek cutting dena.",
  },
  {
    emoji: "🌊",
    title: "THE MARINE DRIVE NPC",
    subtitle: "You stare at the sea like it owes you answers.",
    description:
      "You don't need therapy. You need Marine Drive, headphones, and approximately 47 minutes of doing absolutely nothing.",
    quote: "Bas thodi der yahin baithta hoon.",
  },
  {
    emoji: "📻",
    title: "THE NIGHT RADIO ADDICT",
    subtitle: "Sleep is optional. Good music isn't.",
    description:
      "Everybody else is asleep. You're changing stations at 2:17 AM hoping some random song will fix your entire mood.",
    quote: "Ye gaana kaunsa hai?",
  },
  {
    emoji: "🚆",
    title: "THE LAST LOCAL SURVIVOR",
    subtitle: "You don't run from problems. You run for trains.",
    description:
      "The doors are closing. Your brain says stop. Your legs say CHAL BHAI. Somehow, you make it.",
    quote: "RUKO RUKO RUKO!",
  },
  {
    emoji: "💀",
    title: "THE 5-MINUTES-AWAY PERSON",
    subtitle: "Your location is a work of fiction.",
    description:
      "You said five minutes. It has been 38 minutes. Your friends have accepted that time works differently around you.",
    quote: "Bas 5 min.",
  },
  {
    emoji: "🌙",
    title: "THE 2:17 AM PHILOSOPHER",
    subtitle: "Everyone sleeps. You think.",
    description:
      "You somehow turn a random Tuesday night into an existential documentary about life, destiny, Mumbai and where you are going.",
    quote: "Life is strange, yaar.",
  },
  {
    emoji: "🗿",
    title: "THE MUMBAI NPC",
    subtitle: "Nothing surprises you anymore.",
    description:
      "Rain, traffic, a random dog following you, three people asking for directions and a train arriving early. You have seen everything.",
    quote: "Haan bhai, normal hai.",
  },
];

export default function PersonalityWorld({
  onClose,
}: PersonalityWorldProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<Result | null>(null);

  const questions = [
    {
      question: "It's 2:17 AM. Where are you?",
      options: [
        "Trying to get a taxi",
        "Drinking chai",
        "Sitting near the sea",
        "Listening to music",
      ],
    },
    {
      question: "Your train doors are closing. You...",
      options: [
        "Run. Obviously.",
        "Wait for the next one",
        "Run while screaming",
        "Pretend I wasn't going to catch it anyway",
      ],
    },
    {
      question: 'Someone says "₹300 final hai."',
      options: [
        "Meter se?",
        "Okay bhai 😭",
        "Walk instead",
        "Start negotiating immediately",
      ],
    },
    {
      question: "What's your ideal 2:17 AM activity?",
      options: [
        "Random adventure",
        "Chai + deep conversation",
        "Music + staring at the city",
        "Going somewhere for absolutely no reason",
      ],
    },
    {
      question: 'Your friend texts: "Where are you?"',
      options: [
        "5 mins away",
        "Almost there",
        "Sending live location",
        "Seen 2:17 AM",
      ],
    },
  ];

  const answerQuestion = (index: number) => {
    const updatedAnswers = [...answers, index];

    setAnswers(updatedAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
      return;
    }

    /*
      Give the result a little randomness while still
      making the answers influence the personality.
    */

    const score =
      updatedAnswers.reduce((total, value) => total + value, 0) +
      updatedAnswers.length;

    const resultIndex = score % results.length;

    setResult(results[resultIndex]);
  };

  const restart = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  const shareResult = async () => {
    if (!result) return;

    const shareText =
      `I just discovered my Mumbai at 2:17 AM personality 🌃\n\n` +
      `"${result.title}"\n` +
      `${result.subtitle}\n\n` +
      `Find your Mumbai type.`;

    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Mumbai at 2:17 AM",
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // User cancelled the share menu.
      }

      return;
    }

    try {
      await navigator.clipboard.writeText(
        `${shareText}\n\n${shareUrl}`
      );

      alert("Link copied. Send the night to a friend 🌃");
    } catch {
      alert("Copy failed. Send your friend this website 😎");
    }
  };

  if (result) {
    return (
      <div className="fixed inset-0 z-[120] overflow-y-auto bg-[#05070a] text-white">

        {/* Background */}

        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(120,130,145,0.14),transparent_55%)]" />

        {/* Header */}

        <div className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">

          <div>
            <div className="text-[9px] tracking-[0.5em] text-white/30">
              MUMBAI AT 2:17 AM
            </div>

            <div className="mt-2 text-[8px] tracking-[0.35em] text-white/15">
              YOUR NIGHT PROFILE
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-full border border-white/10 px-4 py-2 text-[9px] tracking-[0.2em] text-white/40 transition hover:border-white/25 hover:text-white"
          >
            CLOSE
          </button>

        </div>

        {/* Result */}

        <div className="relative z-10 flex min-h-[calc(100vh-90px)] items-center justify-center px-6 py-10">

          <div className="w-full max-w-[650px]">

            <div className="overflow-hidden rounded-[36px] border border-white/[0.08] bg-[#0b0e12] shadow-[0_40px_120px_rgba(0,0,0,0.7)]">

              {/* Top */}

              <div className="relative px-7 pb-10 pt-12 text-center md:px-12">

                <div className="text-[8px] tracking-[0.55em] text-white/20">
                  YOUR 2:17 AM TYPE
                </div>

                <div className="mt-7 text-7xl">
                  {result.emoji}
                </div>

                <h1 className="mt-7 text-3xl font-light tracking-[0.08em] text-white/80 md:text-4xl">
                  {result.title}
                </h1>

                <p className="mt-4 text-xs tracking-[0.2em] text-white/30">
                  {result.subtitle}
                </p>

                <div className="mx-auto mt-8 h-px w-20 bg-white/10" />

                <p className="mx-auto mt-8 max-w-[470px] text-base font-light leading-8 text-white/45">
                  {result.description}
                </p>

                {/* Quote */}

                <div className="mt-8 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-5">

                  <div className="text-[8px] tracking-[0.4em] text-white/15">
                    YOUR 2:17 AM QUOTE
                  </div>

                  <div className="mt-4 text-lg font-light italic text-white/60">
                    “{result.quote}”
                  </div>

                </div>

              </div>

              {/* Footer */}

              <div className="border-t border-white/[0.06] px-7 py-7 md:px-12">

                <div className="text-center text-[8px] tracking-[0.4em] text-white/15">
                  MUMBAI AT 2:17 AM
                </div>

                <div className="mt-5 flex flex-wrap justify-center gap-3">

                  {/* TAKE AGAIN */}

                  <button
                    onClick={restart}
                    className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:border-white/25 hover:text-white"
                  >
                    TAKE AGAIN
                  </button>

                  {/* SHARE THE NIGHT */}

                  <button
                    onClick={shareResult}
                    className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-yellow-50"
                  >
                    ↗ SHARE THE NIGHT
                  </button>

                </div>

              </div>

            </div>

            <div className="mt-7 text-center text-[8px] tracking-[0.35em] text-white/10">
              SEND THE NIGHT TO SOMEONE WHO IS STILL AWAKE
            </div>

          </div>

        </div>

      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[120] overflow-y-auto bg-[#05070a] text-white">

      {/* Background */}

      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(100,115,130,0.12),transparent_55%)]" />

      {/* Header */}

      <div className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">

        <div>

          <div className="text-[9px] tracking-[0.5em] text-white/30">
            MUMBAI AT 2:17 AM
          </div>

          <div className="mt-2 text-[8px] tracking-[0.35em] text-white/15">
            PERSONALITY TEST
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

      <div className="relative z-10 flex min-h-[calc(100vh-90px)] items-center justify-center px-6 py-10">

        <div className="w-full max-w-[680px]">

          {/* Intro */}

          <div className="mb-10 text-center">

            <div className="text-6xl">
              🌃
            </div>

            <h1 className="mt-7 text-3xl font-light tracking-wide text-white/80 md:text-5xl">
              WHAT ARE YOU DOING
              <br />
              AT 2:17 AM?
            </h1>

            <p className="mx-auto mt-6 max-w-[480px] text-sm font-light leading-7 text-white/35">
              Five questions.
              <br />
              One extremely accurate diagnosis of your
              Mumbai-at-2:17-AM personality.
            </p>

          </div>

          {/* Progress */}

          <div className="mb-6 flex items-center justify-between">

            <span className="text-[8px] tracking-[0.4em] text-white/15">
              QUESTION {step + 1} / {questions.length}
            </span>

            <span className="text-[8px] tracking-[0.3em] text-white/10">
              {Math.round(
                ((step + 1) / questions.length) * 100
              )}
              %
            </span>

          </div>

          {/* Progress bar */}

          <div className="mb-7 h-px overflow-hidden bg-white/[0.06]">

            <div
              className="h-full bg-white/30 transition-all duration-500"
              style={{
                width: `${((step + 1) / questions.length) * 100}%`,
              }}
            />

          </div>

          {/* Question card */}

          <div className="rounded-[32px] border border-white/[0.08] bg-[#0b0e12] p-7 shadow-[0_30px_100px_rgba(0,0,0,0.6)] md:p-10">

            <h2 className="text-center text-xl font-light leading-8 text-white/70 md:text-2xl">
              {questions[step].question}
            </h2>

            <div className="mt-8 space-y-3">

              {questions[step].options.map(
                (option, index) => (
                  <button
                    key={option}
                    onClick={() => answerQuestion(index)}
                    className="group flex w-full items-center rounded-2xl border border-white/[0.07] bg-white/[0.015] px-5 py-4 text-left transition duration-300 hover:border-white/20 hover:bg-white/[0.04]"
                  >

                    <span className="mr-4 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/[0.08] text-[9px] text-white/25 transition group-hover:border-white/20 group-hover:text-white/60">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="text-sm font-light text-white/40 transition group-hover:text-white/75">
                      {option}
                    </span>

                  </button>
                )
              )}

            </div>

          </div>

          <div className="mt-7 text-center text-[8px] tracking-[0.35em] text-white/10">
            ANSWER HONESTLY. MUMBAI IS WATCHING.
          </div>

        </div>

      </div>

    </div>
  );
}