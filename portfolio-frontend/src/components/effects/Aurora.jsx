// Slow, soft gradient blobs that breathe across the page.
// CSS animations only — no JS per frame, no GPU thrash.
// Designed to live BEHIND content and add depth without competing.

export default function Aurora() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-0 pointer-events-none overflow-hidden"
    >
      <div className="aurora-blob aurora-1" />
      <div className="aurora-blob aurora-2" />
      <div className="aurora-blob aurora-3" />
      <div className="aurora-grain" />
    </div>
  )
}
