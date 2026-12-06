import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { ankare, texter } from "@/innehall/texter";
import { sajt } from "@/konfig/sajt";
import { intresseAdresser, intresseHref, kontaktTelefon, telefonHref } from "@/lib/lankar";
import { antalMedBokstaver, kronor, rabatteratPris } from "@/lib/pris";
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
  const adresser = intresseAdresser();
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
          <p className="mt-2 text-lead text-bg/75">{t.text}</p>

          {/* De två vägarna in. Staplade på mobil, sida vid sida från md. */}
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Vag rubrik={t.bokadirekt.rubrik} text={t.bokadirekt.text}>
              <BokaMoteKnapp variant="ljus" storlek="lg" className="max-sm:w-full" />
            </Vag>
            {intresse && (
              <Vag rubrik={t.annat.rubrik} text={t.annat.text}>
                {erbjudande && (
                  <div className="mb-6 border-l-2 border-accent-light pl-4">
                    <p className="font-semibold text-bg">
                      {t.annat.erbjudande(erbjudande.rabattProcent, antalMedBokstaver(erbjudande.manader))}
                    </p>
                    <p className="mt-2 text-[0.88rem] text-bg/65">
                      {t.annat.erbjudandeVillkor(
                        kronor(sajt.pris.ordinarie),
                        kronor(rabatteratPris(sajt.pris.ordinarie, erbjudande.rabattProcent)),
                        sajt.pris.period,
                        sajt.pris.momstext,
                      )}
                    </p>
                  </div>
                )}
                <KnappLank href={intresse} variant="kontur" storlek="lg" pil className="max-sm:w-full">
                  {t.annat.knapp}
                </KnappLank>
                <p className="mt-3 text-[0.88rem] text-bg/65">
                  {t.annat.ellerMejla}{" "}
                  {adresser.map((adress, i) => (
                    <span key={adress}>
                      {i > 0 && " eller "}
                      <a href={`mailto:${adress}`} className="text-bg underline decoration-bg/30 underline-offset-4 hover:decoration-bg">
                        {adress}
                      </a>
                    </span>
                  ))}
                  .
                </p>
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

/** En väg in: ett kort på den mörka ytan med rubrik, en mening och knappen längst ner. */
function Vag({ rubrik, text, children }: { rubrik: string; text: string; children: ReactNode }) {
  return (
    <div className="flex flex-col rounded-[1.75rem] bg-bg/[0.06] p-6 ring-1 ring-bg/15 sm:p-8">
      <h4 className="font-display text-[1.2rem] font-bold tracking-[-0.02em] text-bg">{rubrik}</h4>
      <p className="mt-2 text-bg/75">{text}</p>
      <div className="mt-auto pt-6">{children}</div>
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
