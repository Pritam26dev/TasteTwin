"use client";

import { useState } from "react";
import Link from "next/link";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  RotateCcw,
} from "lucide-react";

import {
  questions,
  type FoodAnswers,
} from "@/data/questions";

import { getPersonality } from "@/lib/personality";

export default function FoodDNAPage() {
  const [current, setCurrent] = useState(0);

  const [answers, setAnswers] =
    useState<FoodAnswers>({});

  const [completed, setCompleted] = useState(false);

  const [storageError, setStorageError] = useState(false);

  const question = questions[current];

  const progress =
    ((current + 1) / questions.length) * 100;

  const personality = getPersonality(answers);

  // Store the selected answer
  function handleSelect(option: string) {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [question.id]: option,
    }));
  }

  // Move to the next question
  function handleNext() {
    if (!answers[question.id]) {
      return;
    }

    if (current === questions.length - 1) {
      try {
        localStorage.setItem(
          "tastetwin-food-dna",
          JSON.stringify(answers)
        );
        setStorageError(false);
      } catch {
        setStorageError(true);
      }

      setCompleted(true);
      return;
    }

    setCurrent((previous) => previous + 1);
  }

  // Move to the previous question
  function handleBack() {
    if (current > 0) {
      setCurrent((previous) => previous - 1);
    }
  }

  // Reset the questionnaire
  function handleReset() {
    setCurrent(0);
    setAnswers({});
    setCompleted(false);
    setStorageError(false);

    try {
      localStorage.removeItem("tastetwin-food-dna");
    } catch {
      setStorageError(true);
    }
  }

  // Result Screen
  if (completed) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6 py-12">

        <Link
          href="/"
          className="mb-8 text-3xl font-black tracking-tighter"
        >
          taste<span className="text-primary">twin.</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            backgroundColor: personality.color,
          }}
          className="relative w-full max-w-lg overflow-hidden rounded-[40px] p-8 text-white sm:p-12"
        >

          {/* Decorative Circles */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/20" />

          <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/20" />

          <div className="relative text-center">

            <p className="text-sm font-semibold tracking-[0.25em] text-white/80">
              YOUR FOOD DNA
            </p>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 150,
                delay: 0.3,
              }}
              className="my-10 text-8xl"
            >
              {personality.emoji}
            </motion.div>

            <h1 className="text-5xl leading-none font-black tracking-tighter sm:text-6xl">
              {personality.name}
            </h1>

            <p className="mt-6 leading-relaxed text-white/85">
              {personality.description}
            </p>

          </div>

          {/* Food Preference Summary */}
          <div className="relative mt-10 space-y-4 rounded-3xl bg-white/10 p-6">

            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-white/70">
                Favourite cuisine
              </span>

              <span className="font-bold">
                {answers.cuisine}
              </span>
            </div>

            <div className="h-px bg-white/15" />

            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-white/70">
                Comfort food
              </span>

              <span className="font-bold">
                {answers.dish}
              </span>
            </div>

            <div className="h-px bg-white/15" />

            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-white/70">
                Spice preference
              </span>

              <span className="font-bold">
                {answers.spice}
              </span>
            </div>

            <div className="h-px bg-white/15" />

            <div className="flex flex-wrap justify-between gap-2">
              <span className="text-white/70">
                Dining budget
              </span>

              <span className="font-bold">
                {answers.budget}
              </span>
            </div>

          </div>

          <div className="relative mt-8 flex items-center justify-center gap-2 text-sm text-white/80">
            <Sparkles size={18} />
            Somewhere, someone shares your taste.
          </div>

        </motion.div>

        {/* Action Buttons */}
        <div className="mt-8 flex w-full max-w-lg flex-col gap-3">

          <button
            disabled
            className="flex items-center justify-center gap-3 rounded-full bg-dark px-8 py-4 font-bold text-white opacity-50"
          >
            Find my TasteTwin — Coming soon
            <ArrowRight size={18} />
          </button>

          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-2 rounded-full border border-neutral-200 px-8 py-4 font-semibold transition hover:bg-white"
          >
            <RotateCcw size={16} />
            Retake quiz
          </button>

          <Link
            href="/"
            className="mt-2 text-center text-sm text-neutral-500 hover:text-primary"
          >
            Back to homepage
          </Link>

          {storageError && (
            <p
              role="status"
              className="text-center text-sm text-red-700"
            >
              Browser storage is unavailable. Your preferences
              may not be saved after leaving this page.
            </p>
          )}

        </div>

      </main>
    );
  }

  // Questionnaire Screen
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-12">

      {/* Logo */}
      <Link
        href="/"
        className="mb-12 text-3xl font-black tracking-tighter"
      >
        taste<span className="text-primary">twin.</span>
      </Link>

      {/* Progress Section */}
      <div className="mb-3 flex items-center justify-between text-sm">

        <span className="font-medium text-neutral-500">
          Discover your Food DNA
        </span>

        <span className="font-bold text-orange-700">
          {current + 1} / {questions.length}
        </span>

      </div>

      <div
        role="progressbar"
        aria-label="Questionnaire progress"
        aria-valuemin={0}
        aria-valuemax={questions.length}
        aria-valuenow={current + 1}
        className="mb-12 h-2 overflow-hidden rounded-full bg-orange-100"
      >

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
          className="h-full rounded-full bg-primary"
        />

      </div>

      {/* Animated Questions */}
      <AnimatePresence mode="wait">

        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >

          <p className="mb-4 text-xs font-bold tracking-widest text-orange-700">
            QUESTION {String(current + 1).padStart(2, "0")}
          </p>

          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            {question.title}
          </h1>

          <p className="mb-10 mt-4 text-lg text-neutral-500">
            {question.subtitle}
          </p>

          {/* Answer Options */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {question.options.map((option) => {
              const isSelected =
                answers[question.id] === option;

              return (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  aria-pressed={isSelected}
                  className={`flex min-h-16 items-center justify-between gap-3 rounded-2xl border-2 p-5 text-left font-semibold transition duration-200 ${
                    isSelected
                      ? "border-primary bg-orange-50 text-orange-700"
                      : "border-orange-100 bg-white hover:border-orange-300"
                  }`}
                >

                  {option}

                  {isSelected && (
                    <span className="rounded-full bg-primary p-1 text-dark">
                      <Check size={15} />
                    </span>
                  )}

                </button>
              );
            })}

          </div>

        </motion.div>

      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="mt-12 flex items-center justify-between gap-4">

        <button
          onClick={handleBack}
          disabled={current === 0}
          className="flex items-center gap-2 font-semibold text-neutral-600 transition hover:text-dark disabled:opacity-30"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <button
          onClick={handleNext}
          disabled={!answers[question.id]}
          className="flex items-center gap-3 rounded-full bg-primary px-6 py-4 font-bold text-dark transition hover:bg-orange-400 disabled:opacity-40 sm:px-8"
        >

          {current === questions.length - 1
            ? "Reveal my Food DNA"
            : "Continue"}

          <ArrowRight size={18} />

        </button>

      </div>

      <p className="mt-10 text-center text-xs text-neutral-400">
        Your preferences stay on this device during this prototype.
      </p>

    </main>
  );
}