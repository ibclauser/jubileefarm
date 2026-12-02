const principles = [
  {
    title: "Animals as neighbors",
    body: "Livestock get space, pasture when we can manage it, and care that treats them as more than inventory.",
  },
  {
    title: "Less waste, more use",
    body: "Scraps become compost. Surplus finds a table. Packaging stays simple so the food can speak for itself.",
  },
  {
    title: "Community on the calendar",
    body: "Farm days, pickups, and shared meals keep the work honest—people see where their food comes from.",
  },
];

export function ApproachSection() {
  return (
    <section id="about" className="bg-meadow px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-heading text-sm font-semibold tracking-[0.18em] text-leaf uppercase">
          About
        </p>
        <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-soil sm:text-4xl md:text-5xl">
          Ethical food is a practice, not a slogan.
        </h2>
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {principles.map((item, index) => (
            <div key={item.title}>
              <p className="font-heading text-sm font-semibold text-leaf">
                0{index + 1}
              </p>
              <h3 className="mt-4 font-heading text-xl font-semibold tracking-tight text-soil">
                {item.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
