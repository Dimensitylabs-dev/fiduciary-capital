import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <LogoMark size={96} className="animate-spin-slow" />
      <p className="text-gradient mt-8 font-display text-7xl font-semibold">404</p>
      <h1 className="mt-4 text-2xl font-semibold">This page took a different route.</h1>
      <p className="text-muted mt-2">The page you are looking for has moved or no longer exists.</p>
      <div className="mt-8">
        <Button href="/">Back to home</Button>
      </div>
    </section>
  );
}
