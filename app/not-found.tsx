import { ButtonLink } from "@/components/ui/Button";

import { Accent } from "@/components/ui/Accent";
import { Backdrop } from "@/components/ui/Backdrop";

export default function NotFound() {
  return (
    <section className="relative overflow-clip"><Backdrop /><div className="wrap relative flex min-h-[65vh] flex-col items-start justify-center py-20">
      <h1 className="title-xl max-w-[14ch]">This page does <Accent>not exist</Accent></h1>
      <p className="lead mt-5 max-w-[46ch]">The address may have changed. Try the home page, or start a plan.</p>
      <div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="/">Go to home</ButtonLink><ButtonLink href="/plan" variant="quiet">Plan a goal</ButtonLink></div>
    </div></section>
  );
}
