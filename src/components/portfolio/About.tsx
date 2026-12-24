interface AboutProps {
  name: string;
  photo: string;
  fallbackPhoto: string;
  title: string;
  body: string;
  skills: string;
}

export function About({ name, photo, fallbackPhoto, title, body, skills }: AboutProps) {
  return (
    <section
      id="about"
      className="wrap section-y flex flex-wrap items-center gap-x-[clamp(2.5rem,6vw,5.5rem)] gap-y-10"
    >
      <img
        src={photo}
        onError={(e) => {
          if (!e.currentTarget.src.endsWith(fallbackPhoto)) e.currentTarget.src = fallbackPhoto;
        }}
        alt={`${name}, seated, in a white shirt`}
        width={900}
        height={1200}
        loading="lazy"
        className="aspect-[4/5] w-full min-w-0 max-w-[26rem] flex-[2_1_17.5rem] rounded-md object-cover"
      />
      <div className="flex min-w-0 flex-[3_1_26rem] flex-col gap-5 max-sm:basis-full">
        <h2 className="heading">{title}</h2>
        <p className="text-pretty text-lg leading-relaxed text-muted">{body}</p>
        <p id="skills" className="text-pretty text-lg leading-relaxed text-muted">
          {skills}
        </p>
      </div>
    </section>
  );
}
