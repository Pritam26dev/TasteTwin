import type { FoodAnswers } from "@/data/questions";

export function getPersonality(answers: FoodAnswers) {
  if (answers.time === "Late night") {
    return {
      name: "The Midnight Muncher",
      emoji: "🌙",
      description:
        "The world might be asleep, but your cravings never are. Late-night food adventures are your love language.",
      color: "#322659",
    };
  }

  if (answers.spice === "Extra spicy") {
    return {
      name: "The Spice Warrior",
      emoji: "🌶️",
      description:
        "You believe every meal deserves a little heat. Ordinary flavours simply aren't enough for you.",
      color: "#B91C1C",
    };
  }

  if (answers.experience === "Aesthetic cafés") {
    return {
      name: "The Café Soul",
      emoji: "☕",
      description:
        "Good coffee, beautiful spaces and meaningful conversations are your perfect recipe for happiness.",
      color: "#482819",
    };
  }

  if (answers.budget === "Under ₹150") {
    return {
      name: "The Budget Gourmet",
      emoji: "💸",
      description:
        "Exceptional taste doesn't require an exceptional budget. You know exactly where to find the good stuff.",
      color: "#166534",
    };
  }

  if (answers.exploration === "Always exploring") {
    return {
      name: "The Culinary Explorer",
      emoji: "🧭",
      description:
        "Every unfamiliar dish is a new adventure. Your curiosity is always bigger than your comfort zone.",
      color: "#1D4ED8",
    };
  }

  return {
    name: "The Comfort Foodie",
    emoji: "🍜",
    description:
      "You know what makes you happy. Familiar flavours, comforting meals and good company are all you need.",
    color: "#C2410C",
  };
}