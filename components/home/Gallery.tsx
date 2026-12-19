"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gallery } from "@/lib/content";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const [last, setLast] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = (d: number) => setLast((l) => { const n = (l + d + gallery.length) % gallery.length; setOpen(n); return n; });

  useEffect(() => {
    if (open !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [open]);

  const btn = "grid size-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25";
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {gallery.map((g, i) => (
          <li key={g.src} className={`reveal-2 ${["sm:col-span-2 lg:col-span-7", "lg:col-span-5"][i] ?? "lg:col-span-4"}`}>
            <button type="button" onClick={() => { setLast(i); setOpen(i); }} className={`photo-tile block w-full ${i < 2 ? "aspect-[3/2] lg:aspect-auto lg:h-[400px]" : "aspect-[3/2]"}`}>
              <Image src={g.src} alt={g.alt} width={370} height={370} sizes="(min-width: 1024px) 720px, 100vw" className={i === 2 || i === 3 ? "object-bottom" : ""} />
              <span className="caption">{g.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onCancel={(e) => { e.preventDefault(); setOpen(null); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent backdrop:bg-transparent"
      >
        <AnimatePresence onExitComplete={() => dialog.current?.close()}>
          {open !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }} className="grid size-full place-items-center bg-[#06121a]/95 p-5">
              <motion.figure key={open} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="w-full max-w-[480px]">
                <Image src={gallery[open].src} alt={gallery[open].alt} width={370} height={370} sizes="480px" className="w-full rounded-2xl" />
                <figcaption className="mt-4 text-center text-white">{gallery[open].caption}</figcaption>
                <div className="mt-5 flex justify-center gap-3">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={btn}><ArrowLeft aria-hidden className="size-5" /></button>
                  <button type="button" onClick={() => setOpen(null)} aria-label="Close" className={btn}><X aria-hidden className="size-5" /></button>
                  <button type="button" onClick={() => step(1)} aria-label="Next photo" className={btn}><ArrowRight aria-hidden className="size-5" /></button>
                </div>
              </motion.figure>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}
