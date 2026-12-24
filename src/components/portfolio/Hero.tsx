interface HeroProps {
  name: string;
  headline: string;
  intro: string;
  email: string;
  location: string;
  availability: string;
  photo: string;
  fallbackPhoto: string;
}

export function Hero({ name, headline, intro, email, location, availability, photo, fallbackPhoto }: HeroProps) {
  return (
    <section
      id="top"
      className="wrap flex flex-wrap items-end gap-x-[clamp(2.5rem,6vw,5.5rem)] gap-y-12 pb-[clamp(3.5rem,7vw,6rem)] pt-[clamp(2.5rem,6vw,5.5rem)]"
    >
      <div className="hero-in flex min-w-0 flex-[999_1_32rem] flex-col gap-7">
        <h1 className="text-balance text-[clamp(2.625rem,6.1vw,5.25rem)] font-bold leading-[0.99] tracking-[-0.045em]">
          {headline}
        </h1>
        <p className="max-w-[37.5rem] text-pretty text-[clamp(1.125rem,1.6vw,1.3rem)] leading-normal text-muted">
          {intro}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#projects" className="btn bg-accent text-on-accent hover:opacity-90">
            See the work
          </a>
          <a href={`mailto:${email}`} className="btn border border-text hover:bg-surface">
            Email me
          </a>
        </div>
      </div>
      <figure className="flex max-w-[17.5rem] flex-[1_1_15rem] flex-col gap-3">
        <img
          src={photo}
          onError={(e) => {
            if (!e.currentTarget.src.endsWith(fallbackPhoto)) e.currentTarget.src = fallbackPhoto;
          }}
          alt={`Portrait of ${name}`}
          width={960}
          height={1200}
          fetchPriority="high"
          className="aspect-[4/5] w-full rounded-md object-cover"
        />
        <figcaption className="text-[15px] leading-normal text-muted">
          {location}. {availability}.
        </figcaption>
      </figure>
    </section>
  );
}
