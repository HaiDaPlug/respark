import type { Metadata } from "next";
import { sajt } from "@/konfig/sajt";
import { foretagetsEpost } from "@/lib/lankar";
import { Juridiksida } from "@/komponenter/sektioner/Juridiksida";

export const metadata: Metadata = {
  title: `Företagsuppgifter – ${sajt.produktnamn}`,
};

/**
 * Vem som står bakom tjänsten. Allt kommer från sajt.foretag, och en uppgift
 * som inte är ifylld där visas inte: hitta aldrig på adress eller nummer här.
 * Respark är en produkt, inget eget bolag (beslut 2026-12-06).
 */
export default function Foretagsuppgifter() {
  const f = sajt.foretag;
  const epost = foretagetsEpost();
  const rader: { etikett: string; varde: React.ReactNode }[] = [
    { etikett: "Tjänst", varde: sajt.produktnamn },
    ...(f.namn ? [{ etikett: "Tillhandahålls av", varde: f.form ? `${f.namn}, ${f.form}` : f.namn }] : []),
    ...(f.orgnr ? [{ etikett: "Organisationsnummer", varde: f.orgnr }] : []),
    ...(f.momsnr ? [{ etikett: "Momsregistreringsnummer", varde: f.momsnr }] : []),
    ...(f.adress
      ? [
          {
            etikett: "Adress",
            varde: f.adress.map((rad) => (
              <span key={rad} className="block">
                {rad}
              </span>
            )),
          },
        ]
      : []),
    ...(epost.length
      ? [
          {
            etikett: "E-post",
            varde: epost.map((adress) => (
              <a key={adress} href={`mailto:${adress}`} className="block">
                {adress}
              </a>
            )),
          },
        ]
      : []),
    ...(f.webbplats ? [{ etikett: "Webbplats", varde: <a href={f.webbplats}>{f.webbplats.replace(/^https?:\/\//, "")}</a> }] : []),
  ];

  return (
    <Juridiksida
      titel="Företagsuppgifter"
      ingress={
        f.namn
          ? `${sajt.produktnamn} är en tjänst som tillhandahålls av ${f.namn}.`
          : `Vem som står bakom ${sajt.produktnamn}.`
      }
      avsnitt={[
        {
          rubrik: "Uppgifter",
          innehall: (
            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-[14rem_1fr]">
              {rader.map((rad) => (
                <div key={rad.etikett} className="contents">
                  <dt className="font-semibold text-ink">{rad.etikett}</dt>
                  <dd className="max-sm:mb-2">{rad.varde}</dd>
                </div>
              ))}
            </dl>
          ),
        },
        {
          rubrik: "Avtal",
          innehall: (
            <p>
              Avtalet för tjänsten och personuppgiftsbiträdesavtalet får du av oss i samband med uppstarten, innan
              du börjar använda {sajt.produktnamn}.
            </p>
          ),
        },
      ]}
    />
  );
}
