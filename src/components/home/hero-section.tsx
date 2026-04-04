import UrlInput from "@/components/home/url-input";

export default function HeroSection() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-24 pb-12 text-center">
      <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
        Drop a link. Get the vibe.
      </h1>
      <p className="mb-10 max-w-xl text-lg text-muted-foreground">
        Turn any YouTube video into a rich, AI-powered breakdown in one click.
      </p>
      <UrlInput />
    </section>
  );
}
