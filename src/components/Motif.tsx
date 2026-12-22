const M: Record<string, React.ReactNode> = {
  "mutual-funds": <><path d="M8 58V42M28 58V34M48 58V38M68 58V24M88 58V28M108 58V12" /><path d="M8 36l20-8 20 4 20-14 20 4 20-16" /></>,
  insurance: <><path d="M60 6l30 10v18c0 14-12 22-30 26C42 56 30 48 30 34V16z" /><path d="M48 32l9 9 16-18" /></>,
  "pms-aif": <><circle cx="60" cy="32" r="25" /><path d="M60 32V7M60 32l21.600 12.500" /><circle cx="60" cy="32" r="9" /></>,
  "direct-equity": <><path d="M16 8v48M40 16v40M64 6v44M88 20v38M108 10v42" /><rect x="11" y="18" width="10" height="22" /><rect x="35" y="26" width="10" height="16" /><rect x="59" y="14" width="10" height="20" /><rect x="83" y="30" width="10" height="16" /><rect x="103" y="16" width="10" height="20" /></>,
  "fixed-deposit": <path d="M8 58h104M8 46h26v12M34 46V34h26M60 34V22h26M86 22V8h26" />,
  bonds: <><rect x="12" y="8" width="96" height="48" rx="4" /><path d="M26 22h42M26 32h30M26 42h20" /><circle cx="88" cy="38" r="10" /></>,
  smallcase: <><rect x="14" y="8" width="40" height="22" rx="3" /><rect x="66" y="8" width="40" height="22" rx="3" /><rect x="14" y="38" width="40" height="20" rx="3" /><rect x="66" y="38" width="40" height="20" rx="3" /></>,
  sif: <><path d="M60 4l42 18-42 18L18 22z" /><path d="M18 34l42 18 42-18" /></>,
};

export default function Motif({ id, className = "m" }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 64" aria-hidden="true">
      {M[id]}
    </svg>
  );
}
