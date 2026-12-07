import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { ankare, texter } from "@/innehall/texter";
import { sajt } from "@/konfig/sajt";
import { klass } from "@/lib/klass";
import { intresseHref, kontaktTelefon, telefonHref } from "@/lib/lankar";
import { antalMedBokstaver } from "@/lib/pris";
import { BokaMoteKnapp } from "@/komponenter/Bokning";
import { Behallare } from "@/komponenter/ui/Behallare";
import { Gnista3D } from "@/komponenter/ui/Gnista3D";
import { KnappLank } from "@/komponenter/ui/Knapp";

/**
 * Avslutningen: ett mörkt band över hela bredden med en stor rubrik. Den
 * speglar heron (också över hela bredden, rubriken lika stor), så att sidan
 * börjar och slutar likadant.
 *
 * Under rubriken står de två vägarna in (2026-12-06), sida vid sida: den som
 * har Bokadirekt bokar ett uppstartsmöte, den som har ett annat
 * bokningssystem anmäler intresse med ett mejl (intresseHref – inget
 * formulär, webbplatsen tar inte emot några uppgifter själv). Ingen väg leder
 * till registrering eller betalning. Under korten står det som sänker
 * tröskeln (provperiod, ingen bindningstid), och finns ett nummer kan
 * besökaren ringa i stället.
 *
 * Till höger om rubrikens nedre rader svävar loggans gnista i 3D (Gnista3D,
 * 2026-11-10), i det varma skenet – samma gnista som flyger in i telefonen i
 * heron. Från md, där den får plats bredvid rubriken. Den sitter nedtill
 * eftersom rubrikens första rad är längst och når nästan hela vägen ut.
 */
export function KomIgang() {
  const t = texter.komIgang;
  const telefon = kontaktTelefon();
  const intresse = intresseHref();
  const erbjudande = sajt.pris.visning === "bekraftad" ? sajt.pris.intresseerbjudande : null;
  return (
    <section
      id={ankare.komIgang}
      aria-labelledby="kom-igang-rubrik"
      className="relative isolate overflow-hidden bg-ink py-20 sm:py-28 lg:py-32"
    >
      {/* Varmt sken uppe till höger */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-64 -right-48 -z-10 size-[52rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--farg-accent)_30%,transparent),transparent)]"
      />

      <Behallare>
        <div className="relative">
          <h2 id="kom-igang-rubrik" className="max-w-[15ch] text-hero font-extrabold text-bg">
            {t.rubrik}
          </h2>
          <Gnista3D className="absolute right-0 -bottom-3 hidden size-36 md:block lg:size-48 xl:size-52" />
        </div>
        <div className="mt-10 border-t border-bg/15 pt-8 lg:mt-14">
          <h3 className="font-display text-[1.45rem] font-bold tracking-[-0.025em] text-bg">{t.fraga}</h3>

          {/*
            De två vägarna in. Staplade på mobil, sida vid sida från md. Kortet
            för Bokadirekt är det starka (ljusare yta, ljus knapp). Det andra
            är tystare: bara en kant, en konturknapp och erbjudandet som enda
            accent. Villkoren för erbjudandet står bland frågorna.
          */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Vag stark rubrik={t.bokadirekt.rubrik} text={t.bokadirekt.text}>
              <BokaMoteKnapp variant="ljus" storlek="lg" className="max-sm:w-full" />
            </Vag>
            {intresse && (
              <Vag
                rubrik={t.annat.rubrik}
                text={t.annat.text}
                etikett={
                  erbjudande ? t.annat.erbjudande(erbjudande.rabattProcent, antalMedBokstaver(erbjudande.manader)) : undefined
                }
              >
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <KnappLank href={intresse} variant="kontur" storlek="lg" pil className="max-sm:w-full">
                    {t.annat.knapp}
                  </KnappLank>
                  {erbjudande && (
                    <a
                      href={`#${ankare.fragor}`}
                      className="text-[0.9rem] text-bg/65 underline decoration-bg/25 underline-offset-4 transition-colors hover:text-bg hover:decoration-bg/60"
                    >
                      {t.annat.erbjudandeVillkor}
                    </a>
                  )}
                </div>
              </Vag>
            )}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
            <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-[0.95rem] font-medium text-bg">
              {sajt.pris.provperiodDagar && <Trygghet>{texter.pris.trygghet.provperiod(sajt.pris.provperiodDagar)}</Trygghet>}
              {sajt.pris.ingenBindningstid && <Trygghet>{texter.pris.trygghet.bindning}</Trygghet>}
            </ul>
            {telefon && (
              <a
                href={telefonHref(telefon)}
                className="py-2 font-semibold text-bg underline decoration-bg/30 underline-offset-[6px] transition-colors hover:decoration-bg"
              >
                {texter.mobilKnappar.ring}
              </a>
            )}
          </div>
        </div>
      </Behallare>
    </section>
  );
}

/**
 * En väg in: ett kort på den mörka ytan med rubrik, en mening och knappen
 * längst ner. stark = det kort som ska synas först. etikett = en liten
 * markering över rubriken (erbjudandet).
 */
function Vag({
  rubrik,
  text,
  etikett,
  stark = false,
  children,
}: {
  rubrik: string;
  text: string;
  etikett?: string;
  stark?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={klass(
        "flex flex-col rounded-[1.75rem] p-6 sm:p-8",
        stark ? "bg-bg/[0.09] ring-1 ring-bg/25" : "ring-1 ring-bg/12",
      )}
    >
      {etikett && (
        <p className="mb-4 inline-flex items-center gap-2 self-start rounded-full bg-accent-light/15 px-3 py-1 text-[0.82rem] font-semibold text-accent-light">
          <span aria-hidden className="size-1.5 rounded-full bg-accent-light" />
          {etikett}
        </p>
      )}
      <h4 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] text-bg">{rubrik}</h4>
      <p className="mt-2 max-w-[26rem] text-bg/70">{text}</p>
      <div className="mt-auto pt-7">{children}</div>
    </div>
  );
}

function Trygghet({ children }: { children: string }) {
  return (
    <li className="flex items-center gap-2">
      <Check aria-hidden className="size-4 text-framgang-ljus" strokeWidth={2.8} />
      {children}
    </li>
  );
}
