import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-field text-skywash">
      <Image
        src="/hero.jpg"
        alt="Open farmland under a wide sky"
        fill
        priority
        className="animate-soft-zoom object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-field via-field/60 to-field/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_transparent_15%,_rgba(22,29,25,0.4)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:px-8 md:pb-20">
        <p className="animate-rise font-heading text-5xl leading-none font-semibold tracking-tight text-skywash sm:text-7xl md:text-8xl">
          Jubilee Farm
        </p>
        <div className="mt-8 h-px w-24 origin-left bg-skywash/70 animate-draw-line" />
        <h1 className="animate-rise-delay-1 mt-8 max-w-xl font-heading text-2xl leading-snug font-medium tracking-tight text-skywash sm:text-3xl md:text-4xl">
          Learning as we go. Trying to make food ethical.
        </h1>
        <p className="animate-rise-delay-2 mt-4 max-w-md text-base leading-relaxed text-skywash/80 sm:text-lg">
          A working farm built on patience, honest practice, and food that
          respects the land and the people who eat it.
        </p>
        <div className="animate-rise-delay-3 mt-8 flex flex-wrap items-center gap-3">
          <Button
            render={<a href="#growing" />}
            nativeButton={false}
            size="lg"
            className="h-11 rounded-md bg-skywash px-5 text-field hover:bg-meadow"
          >
            See what we grow
          </Button>
          <Button
            render={<a href="#visit" />}
            nativeButton={false}
            variant="outline"
            size="lg"
            className="h-11 rounded-md border-skywash/35 bg-transparent px-5 text-skywash hover:bg-skywash/10 hover:text-skywash"
          >
            Plan a visit
          </Button>
        </div>
      </div>
    </section>
  );
}
