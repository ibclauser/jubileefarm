import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section id="visit" className="bg-field px-6 py-24 text-skywash md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-heading text-sm font-semibold tracking-[0.18em] text-meadow/80 uppercase">
          Visit
        </p>
        <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          Come see the work in progress.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-skywash/75 sm:text-lg">
          Want eggs, a farm walk, or to help for a morning? Send a note with
          what you are looking for and when you can come by.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Button
            render={<a href="mailto:hello@jubileefarm.example" />}
            nativeButton={false}
            size="lg"
            className="h-11 rounded-md bg-skywash px-5 text-field hover:bg-meadow"
          >
            hello@jubileefarm.example
          </Button>
          <a
            href="https://github.com/ibclauser/jubileefarm"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-skywash/80 underline-offset-4 transition-colors hover:text-skywash hover:underline"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
