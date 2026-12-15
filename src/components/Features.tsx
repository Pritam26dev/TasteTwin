import {
  Fingerprint,
  Users,
  Utensils,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Discover yourself.",
    description:
      "Unlock your Food DNA and discover what your favourite dishes, cravings and habits say about your food personality.",
    icon: Fingerprint,
    label: "FOOD DNA",
  },
  {
    number: "02",
    title: "Find your twin.",
    description:
      "Discover someone on campus who shares your favourite flavours, food preferences and dining habits.",
    icon: Users,
    label: "TASTE TWIN",
  },
  {
    number: "03",
    title: "Share a meal.",
    description:
      "Turn shared tastes into real experiences by discovering restaurants that suit both of you.",
    icon: Utensils,
    label: "TWIN TABLE",
  },
];

export default function Features() {
  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-7xl px-6 py-24"
    >

      <p className="mb-4 text-sm font-bold tracking-widest text-orange-700">
        HOW IT WORKS
      </p>

      <h2 className="mb-12 text-4xl font-black tracking-tight md:text-6xl">
        Three steps.
        <br />
        <span className="text-primary">
          Endless food adventures.
        </span>
      </h2>

      <div className="grid gap-5 md:grid-cols-3">

        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article
              key={feature.number}
              className="group rounded-3xl border border-orange-100 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-lg"
            >

              <div className="mb-10 flex items-center justify-between">

                <div className="rounded-2xl bg-orange-50 p-4">
                  <Icon
                    size={30}
                    className="text-primary"
                  />
                </div>

                <span className="text-sm font-semibold text-neutral-400">
                  /{feature.number}
                </span>

              </div>

              <p className="mb-3 text-xs font-bold tracking-widest text-orange-700">
                {feature.label}
              </p>

              <h3 className="mb-4 text-2xl font-black">
                {feature.title}
              </h3>

              <p className="leading-relaxed text-neutral-600">
                {feature.description}
              </p>

              <ArrowUpRight
                size={24}
                className="mt-8 text-primary transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />

            </article>
          );
        })}

      </div>
    </section>
  );
}