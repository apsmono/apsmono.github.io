interface ExperienceProps {
  current: string;
  title: string;
  summary: string;
  wins: { area: string; detail: string }[];
  onReadCv: () => void;
}

export function Experience({ current, title, summary, wins, onReadCv }: ExperienceProps) {
  return (
    <section id="background" className="bg-band text-band-text">
      <div className="wrap section-y flex flex-wrap gap-x-[clamp(2.5rem,6vw,5.5rem)] gap-y-10">
        <div className="flex min-w-0 flex-[2_1_20rem] flex-col items-start gap-5 max-sm:basis-full">
          <h2 className="heading">{title}</h2>
          <p className="text-lg leading-relaxed text-band-muted">{summary}</p>
          <p className="text-lg leading-relaxed text-band-muted">
            <strong className="text-band-text">Now:</strong> {current}
          </p>
          <button type="button" onClick={onReadCv} className="text-link">
            Read the full CV
          </button>
        </div>
        <dl className="min-w-0 flex-[3_1_26rem] max-sm:basis-full">
          {wins.map(({ area, detail }) => (
            <div
              key={area}
              className="grid gap-x-8 gap-y-1.5 border-t border-band-border py-5 sm:grid-cols-[7.5rem_1fr]"
            >
              <dt className="text-lg font-bold">{area}</dt>
              <dd className="text-[17px] leading-relaxed text-band-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
