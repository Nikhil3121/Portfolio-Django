// Left-aligned section title with an optional short note on the right.
export default function SectionHead({ label, title, id, children }) {
  return (
    <div className="grid lg:grid-cols-12 gap-4 lg:gap-6 items-end mb-6 md:mb-8">
      <div className="lg:col-span-7">
        <p className="label">{label}</p>
        <h2 id={id} className="font-display font-medium text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] tracking-[-0.02em] mt-3">
          {title}
        </h2>
      </div>
      {children && (
        <p className="lg:col-span-5 text-ink-soft text-[17px] leading-relaxed max-w-[52ch]">{children}</p>
      )}
    </div>
  )
}
