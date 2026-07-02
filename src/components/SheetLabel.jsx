export default function SheetLabel({ number, title }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <span className="font-mono text-xs tracking-[0.25em] text-redline border border-redline/50 px-2 py-1">
        SHEET {number}
      </span>
      <span className="font-display uppercase tracking-[0.15em] text-line-dim text-sm md:text-base">
        {title}
      </span>
      <span className="flex-1 h-px bg-grid" />
    </div>
  )
}
