export const questions = [
  {
    id: "cuisine",
    title: "What's your go-to cuisine?",
    subtitle: "The one you can never say no to.",
    options: [
      "North Indian",
      "South Indian",
      "Chinese",
      "Italian",
      "Bengali",
      "Continental",
      "Other",
    ],
  },
  {
    id: "dish",
    title: "Pick your ultimate comfort food.",
    subtitle: "One dish to rule them all.",
    options: [
      "Biryani",
      "Momos",
      "Pizza",
      "Burger",
      "Dosa",
      "Noodles",
      "Other",
    ],
  },
  {
    id: "spice",
    title: "How much spice can you handle?",
    subtitle: "Be honest. Nobody's judging.",
    options: [
      "Mild",
      "Medium",
      "Spicy",
      "Extra spicy",
    ],
  },
  {
    id: "diet",
    title: "What are your dietary preferences?",
    subtitle: "Let's find food that works for you.",
    options: [
      "Vegetarian",
      "Non-vegetarian",
      "Eggetarian",
      "Vegan",
      "Other dietary preference",
    ],
  },
  {
    id: "budget",
    title: "What's your usual food outing budget?",
    subtitle: "Good food doesn't have to be expensive.",
    options: [
      "Under ₹150",
      "₹150–299",
      "₹300–499",
      "₹500 or more",
    ],
  },
  {
    id: "time",
    title: "When do your cravings hit hardest?",
    subtitle: "Everyone has their food hour.",
    options: [
      "Breakfast",
      "Lunch",
      "Evening snacks",
      "Dinner",
      "Late night",
    ],
  },
  {
    id: "experience",
    title: "What's your ideal food outing?",
    subtitle: "Set the vibe.",
    options: [
      "Street food",
      "Aesthetic cafés",
      "Casual restaurants",
      "Fine dining",
    ],
  },
  {
    id: "exploration",
    title: "How adventurous are you with food?",
    subtitle: "Comfort zone or something new?",
    options: [
      "Stick to my favourites",
      "Occasionally try new dishes",
      "Always exploring",
    ],
  },
];

export type FoodAnswers = Record<string, string>;