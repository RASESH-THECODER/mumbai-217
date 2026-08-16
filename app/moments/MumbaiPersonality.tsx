"use client";

import { useState } from "react";

type MumbaiPersonalityProps = {
  onClose: () => void;
};

type PersonalityType =
  | "overthinker"
  | "foodie"
  | "survivor"
  | "local"
  | "philosopher";

type Answer = {
  value: string;
  points: Partial<Record<PersonalityType, number>>;
};

type Question = {
  question: string;
  answers: Answer[];
};

const questions: Question[] = [
  {
    question: "It's 2:17 AM. What are you doing?",
    answers: [
      {
        value: "Looking outside the window",
        points: {
          overthinker: 3,
          philosopher: 2,
        },
      },
      {
        value: "Eating something",
        points: {
          foodie: 3,
          survivor: 1,
        },
      },
      {
        value: "Still travelling",
        points: {
          survivor: 3,
          local: 2,
        },
      },
      {
        value: "Wondering why I'm still awake",
        points: {
          overthinker: 3,
          philosopher: 1,
        },
      },
    ],
  },

  {
    question: "Someone says: 'Chai?'",
    answers: [
      {
        value: "Cutting. Obviously.",
        points: {
          foodie: 3,
          philosopher: 1,
        },
      },
      {
        value: "Full glass. Long night.",
        points: {
          philosopher: 3,
          foodie: 1,
        },
      },
      {
        value: "Only if there's bun maska.",
        points: {
          foodie: 4,
        },
      },
      {
        value: "No thanks. I'm already awake enough.",
        points: {
          overthinker: 2,
          survivor: 1,
        },
      },
    ],
  },

  {
    question: "Your train is arriving in 30 seconds.",
    answers: [
      {
        value: "RUN.",
        points: {
          survivor: 4,
          local: 2,
        },
      },
      {
        value: "There's always another train.",
        points: {
          philosopher: 3,
          local: 1,
        },
      },
      {
        value: "I'm already inside.",
        points: {
          local: 4,
        },
      },
      {
        value: "Wait... which platform?",
        points: {
          overthinker: 3,
          survivor: 1,
        },
      },
    ],
  },

  {
    question: "Marine Drive at night means...",
    answers: [
      {
        value: "Therapy.",
        points: {
          philosopher: 4,
        },
      },
      {
        value: "Photos for Instagram.",
        points: {
          foodie: 1,
          philosopher: 2,
        },
      },
      {
        value: "A place to overthink peacefully.",
        points: {
          overthinker: 4,
        },
      },
      {
        value: "Why am I sitting on these rocks?",
        points: {
          survivor: 2,
          overthinker: 2,
        },
      },
    ],
  },

  {
    question: "Your friend says: 'Let's go out for 10 minutes.'",
    answers: [
      {
        value: "I'll be ready in 5.",
        points: {
          local: 2,
          survivor: 1,
        },
      },
      {
        value: "Where?",
        points: {
          overthinker: 2,
        },
      },
      {
        value: "Bro it's already 2 AM.",
        points: {
          philosopher: 2,
          survivor: 2,
        },
      },
      {
        value: "SEND LOCATION.",
        points: {
          survivor: 3,
          local: 2,
        },
      },
    ],
  },
];

const results: Record<
  PersonalityType,
  {
    emoji: string;
    title: string;
    subtitle: string;
    description: string;
    quote: string;
  }
> = {
  overthinker: {
    emoji: "🧠",
    title: "THE 2 AM OVERTHINKER",
    subtitle: "Mumbai gave you peace. Your brain refused it.",
    description:
      "You came to the city for a little silence and somehow started analysing your entire life.",
    quote: "“Bas ek thought aur... phir pakka soyunga.”",
  },

  foodie: {
    emoji: "☕",
    title: "THE CUTTING CHAI PHILOSOPHER",
    subtitle: "Your solutions begin with chai.",
    description:
      "Problems? Chai. Happiness? Chai. Existential crisis at 2:17 AM? Obviously chai.",
    quote: "“Pehle chai. Baaki baad mein dekhte hain.”",
  },

  survivor: {
    emoji: "🚕",
    title: "THE MUMBAI SURVIVOR",
    subtitle: "Nothing scares you anymore.",
    description:
      "You've survived peak-hour traffic, impossible autos, packed trains and the legendary '5 minutes away' friend.",
    quote: "“Mumbai mein kuch bhi possible hai.”",
  },

  local: {
    emoji: "🚆",
    title: "THE LOCAL TRAIN WARRIOR",
    subtitle: "You don't catch trains. Trains catch you.",
    description:
      "You know the platform, the coach, the shortcut and exactly where to stand before the doors open.",
    quote: "“Chal bhai, train aa gayi.”",
  },

  philosopher: {
    emoji: "🌊",
    title: "THE MARINE DRIVE PHILOSOPHER",
    subtitle: "You came for the view. Stayed for the existential crisis.",
    description:
      "Give you the sea, a little breeze and an empty bench and suddenly you've solved three problems nobody asked you about.",
    quote: "“Maybe life is just traffic with better timing.”",
  },
};

export default function PersonalityWorld({
  onClose,
}: MumbaiPersonalityProps) {
  const [questionIndex, setQuestionIndex] = useState(0);

  const [scores, setScores] = useState<
    Partial<Record<PersonalityType, number>>
  >({});

  const [result, setResult] = useState<PersonalityType | null>(null);

  const currentQuestion = questions[questionIndex];

  const chooseAnswer = (answer: Answer) => {
    const newScores: Partial<Record<PersonalityType, number>> = {
      ...scores,
    };

    Object.entries(answer.points).forEach(([type, points]) => {
      const personality = type as PersonalityType;

      newScores[personality] =
        (newScores[personality] ?? 0) + (points ?? 0);
    });

    setScores(newScores);

    if (questionIndex === questions.length - 1) {
      const winner = (
        Object.keys(results) as PersonalityType[]
      ).reduce((best, current) => {
        const bestScore = newScores[best] ?? 0;
        const currentScore = newScores[current] ?? 0;

        return currentScore > bestScore ? current : best;
      });

      setResult(winner);
      return;
    }

    setQuestionIndex((current) => current + 1);
  };

  const restart = () => {
    setQuestionIndex(0);
    setScores({});
    setResult(null);
  };

  const shareResult = async () => {
    if (!result) return;

    const personality = results[result];

    const shareText =
      `I got "${personality.title}" on Mumbai at 2:17 AM 🌃\n\n` +
      `${personality.subtitle}\n\n` +
      `What's your Mumbai type?`;

    if (
      typeof navigator !== "undefined" &&
      navigator.share
    ) {
      try {
        await navigator.share({
          title: "Mumbai at 2:17 AM",
          text: shareText,
          url: window.location.href,
        });
      } catch {
        // User closed the share menu.
      }

      return;
    }

    try {
      await navigator.clipboard.writeText(
        `${shareText}\n${window.location.href}`
      );

      alert(
        "Your Mumbai type has been copied. Send it to a friend 😎"
      );
    } catch {
      alert(
        "Copy failed. Screenshot your result and send it 😎"
      );
    }
  };

  return (
    <div className="fixed inset-0 z-[200] overflow-y-auto bg-[#040507] text-white">

      {/* Ambient background */}

      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(180,90,30,0.10),transparent_60%)]" />

      <div className="pointer-events-none fixed left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/[0.03] blur-[120px]" />

      {/* Header */}

      <div className="relative z-20 flex items-center justify-between px-6 py-6 md:px-12">

        <div>
          <div className="text-[9px] tracking-[0.5em] text-orange-200/30">
            MUMBAI
          </div>

          <div className="mt-2 text-[8px] tracking-[0.35em] text-white/15">
            PERSONALITY TEST · 02:17 AM
          </div>
        </div>

        <button
          onClick={onClose}
          className="rounded-full border border-white/10 px-4 py-2 text-[9px] tracking-[0.2em] text-white/50 transition hover:border-white/20 hover:text-white"
        >
          CLOSE
        </button>

      </div>

      {/* Main */}

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] w-full max-w-2xl flex-col items-center justify-center px-6 py-10 text-center">

        {!result ? (
          <>
            {/* Progress */}

            <div className="text-[8px] tracking-[0.5em] text-white/20">
              QUESTION {questionIndex + 1} / {questions.length}
            </div>

            <div className="mt-5 h-px w-40 overflow-hidden bg-white/10">
              <div
                className="h-full bg-orange-200/50 transition-all duration-500"
                style={{
                  width: `${
                    ((questionIndex + 1) /
                      questions.length) *
                    100
                  }%`,
                }}
              />
            </div>

            {/* Question */}

            <h1 className="mt-12 max-w-xl text-3xl font-extralight leading-tight text-white/85 md:text-5xl">
              {currentQuestion.question}
            </h1>

            <p className="mt-5 text-[9px] tracking-[0.35em] text-white/20">
              THERE IS NO WRONG ANSWER
            </p>

            {/* Answers */}

            <div className="mt-10 grid w-full gap-3">
              {currentQuestion.answers.map(
                (answer, index) => (
                  <button
                    key={answer.value}
                    onClick={() =>
                      chooseAnswer(answer)
                    }
                    className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] px-6 py-5 text-left transition duration-300 hover:-translate-y-0.5 hover:border-orange-200/20 hover:bg-orange-100/[0.04]"
                  >
                    <div className="flex items-center gap-4">

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[9px] text-white/20 transition group-hover:border-orange-200/20 group-hover:text-orange-100/60">
                        {String.fromCharCode(
                          65 + index
                        )}
                      </span>

                      <span className="text-sm font-light text-white/55 transition group-hover:text-white/85">
                        {answer.value}
                      </span>

                    </div>
                  </button>
                )
              )}
            </div>

            <div className="mt-10 text-[8px] tracking-[0.35em] text-white/10">
              TRUST YOUR FIRST ANSWER
            </div>
          </>
        ) : (
          <>
            {/* RESULT */}

            <div className="text-6xl">
              {results[result].emoji}
            </div>

            <div className="mt-7 text-[8px] tracking-[0.5em] text-orange-200/30">
              YOUR MUMBAI TYPE
            </div>

            <h1 className="mt-5 text-3xl font-light tracking-wide text-white/85 md:text-5xl">
              {results[result].title}
            </h1>

            <p className="mt-4 text-sm text-orange-100/45">
              {results[result].subtitle}
            </p>

            <div className="mt-8 rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 md:p-10">

              <p className="text-sm font-light leading-8 text-white/45 md:text-base">
                {results[result].description}
              </p>

              <div className="mx-auto mt-7 h-px w-20 bg-white/10" />

              <p className="mt-7 text-lg font-light italic leading-8 text-white/65">
                {results[result].quote}
              </p>

            </div>

            {/* Share buttons */}

            <div className="mt-8 flex flex-wrap justify-center gap-3">

              <button
                onClick={shareResult}
                className="rounded-full bg-white px-7 py-3 text-[9px] tracking-[0.3em] text-black transition hover:bg-orange-100"
              >
                ↗ SHARE MY MUMBAI TYPE
              </button>

              <button
                onClick={restart}
                className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/40 transition hover:bg-white/5 hover:text-white"
              >
                TRY AGAIN
              </button>

              <button
                onClick={onClose}
                className="rounded-full border border-white/10 px-7 py-3 text-[9px] tracking-[0.3em] text-white/30 transition hover:bg-white/5 hover:text-white"
              >
                LEAVE
              </button>

            </div>

            <div className="mt-10 text-[8px] tracking-[0.35em] text-white/10">
              SEND THIS TO THE FRIEND WHO IS DEFINITELY THIS PERSON
            </div>
          </>
        )}

      </div>
    </div>
  );
}