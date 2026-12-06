import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Behallare } from "@/komponenter/ui/Behallare";
import { Ordmarke } from "@/komponenter/ui/Ordmarke";
import { StartsidaLank } from "@/komponenter/ui/StartsidaLank";
import { Sidfot } from "./Sidfot";

/**
 * Gemensam layout för integritetspolicyn och företagsuppgifterna.
 *
 * Båda är UTKAST: rubrikerna visar vad som ska stå, men texten ska skrivas
 * (gärna granskas juridiskt) innan sidan publiceras. Sidorna indexeras inte.
 */
export function Juridiksida({
  titel,
  ingress,
  avsnitt,
}: {
  titel: string;
  ingress: string;
  avsnitt: { rubrik: string; innehall: ReactNode }[];
}) {
  return (
    <>
      <header className="border-b border-line">
        <Behallare className="flex h-16 items-center justify-between">
          <StartsidaLank className="rounded-lg">
            <Ordmarke />
            <span className="sr-only"> – till startsidan</span>
          </StartsidaLank>
          <StartsidaLank className="inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-ink-soft hover:text-ink">
            <ArrowLeft aria-hidden className="size-4" />
            Till startsidan
          </StartsidaLank>
        </Behallare>
      </header>

      <main id="innehall">
        <Behallare bredd="text" className="py-16 sm:py-20">
          <h1 className="text-h2 font-bold text-ink">{titel}</h1>
          <p className="mt-4 text-lead text-ink-soft">{ingress}</p>

          <div className="mt-12 space-y-10">
            {avsnitt.map((a) => (
              <section key={a.rubrik}>
                <h2 className="text-h3 font-bold text-ink">{a.rubrik}</h2>
                <div className="mt-3 space-y-3 text-ink-soft [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4">
                  {a.innehall}
                </div>
              </section>
            ))}
          </div>
        </Behallare>
      </main>
      <Sidfot />
    </>
  );
}
