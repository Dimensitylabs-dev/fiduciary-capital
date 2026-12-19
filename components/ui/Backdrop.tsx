/** Soft grid and drifting colour behind page openings. The parent needs `relative overflow-clip` (not hidden: a hidden section can still be scrolled sideways by focus). */
export function Backdrop({ full = false }: { full?: boolean }) {
  return (
    <div aria-hidden>
      <div className="grid-bg" />
      <div className="blob -top-20 -left-36 size-72 md:size-[32rem] bg-[#0078bc]" />
      <div className="blob top-28 -right-32 size-64 md:size-[28rem] bg-[#2ebd7b] [animation-delay:-6s] [animation-duration:21s]" />
      {full && <div className="blob -bottom-32 left-[38%] size-[21rem] bg-[#62bdf2] [animation-delay:-12s] [animation-duration:25s]" />}
    </div>
  );
}
