export function Longform({ sections }: { sections: { heading: string; paragraphs: string[] }[] }) {
  return (
    <div className="max-w-3xl space-y-12">
      {sections.map((section) => (
        <section key={section.heading} className="space-y-4">
          <h2 className="text-3xl text-ink sm:text-4xl">{section.heading}</h2>
          {section.paragraphs.map((paragraph, index) => (
            <p key={`${section.heading}-${index}`} className="text-base leading-relaxed text-ink-soft sm:text-lg">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </div>
  )
}
