const practices = [
  {
    title: "Soil first",
    role: "Land",
    summary:
      "We rebuild living soil with cover crops, compost, and rest—because healthy dirt is the whole point.",
  },
  {
    title: "Seasonal harvests",
    role: "Food",
    summary:
      "Vegetables, herbs, and eggs when the land is ready—not forced for a year-round shelf.",
  },
  {
    title: "Open learning",
    role: "Practice",
    summary:
      "Mistakes, experiments, and small wins stay visible. We are figuring this out in public.",
  },
];

export function WorkSection() {
  return (
    <section id="growing" className="bg-skywash px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-heading text-sm font-semibold tracking-[0.18em] text-leaf uppercase">
          Growing
        </p>
        <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-soil sm:text-4xl md:text-5xl">
          Food that starts with care for the ground underfoot.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Jubilee Farm is not a finished system. It is a place where ethical
          food means slower choices and clearer tradeoffs.
        </p>

        <ul className="mt-16 divide-y divide-border border-y border-border">
          {practices.map((item) => (
            <li
              key={item.title}
              className="group grid gap-3 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-baseline md:gap-10"
            >
              <h3 className="font-heading text-2xl font-semibold tracking-tight text-soil md:text-3xl">
                {item.title}
              </h3>
              <p className="text-base leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
              <span className="text-sm font-medium tracking-wide text-leaf uppercase md:justify-self-end">
                {item.role}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
