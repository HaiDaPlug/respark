import type { Metadata } from "next";
import { sajt } from "@/konfig/sajt";
import { foretagsuppgifter } from "@/lib/foretag";
import { Juridiksida } from "@/komponenter/sektioner/Juridiksida";

export const metadata: Metadata = {
  title: `Integritetspolicy – ${sajt.produktnamn}`,
};

/**
 * Gäller WEBBPLATSEN, inte tjänsten: avtalet och personuppgiftsbiträdesavtalet
 * för tjänsten lämnas vid uppstarten (beslut 2026-12-06).
 *
 * Här står bara det som webbplatsen faktiskt gör, läst ur koden och
 * kontrollerat i webbläsaren 2026-12-06: inga egna kakor, ingen
 * besöksstatistik, inga formulär; typsnitten ligger på den egna servern;
 * Calendly laddas först när besökaren öppnar bokningen. Ändras något av det
 * (statistik, formulär, video) ska sidan ändras samtidigt.
 *
 * SAKNAS, och ska inte hittas på här: rättslig grund för varje behandling,
 * hur länge uppgifterna sparas, och på vilken grund uppgifter förs över till
 * USA (Calendly, Vercel). Det är ägarens och juristens text.
 */
export default function Integritetspolicy() {
  const f = foretagsuppgifter();
  const epost = f.epost;
  const kontakt = epost.map((adress, i) => (
    <span key={adress}>
      {i > 0 && " eller "}
      <a href={`mailto:${adress}`}>{adress}</a>
    </span>
  ));

  return (
    <Juridiksida
      titel="Integritetspolicy"
      ingress={`Så hanteras personuppgifter på webbplatsen ${sajt.doman.replace(/^https?:\/\/(www\.)?/, "")}.`}
      avsnitt={[
        {
          rubrik: "Vem som ansvarar",
          innehall: (
            <p>
              {sajt.produktnamn} är en tjänst som tillhandahålls av {f.namn ?? sajt.produktnamn}, som ansvarar för
              personuppgifterna som beskrivs här.{epost.length > 0 && <> Du når oss på {kontakt}.</>}
            </p>
          ),
        },
        {
          rubrik: "När du besöker webbplatsen",
          innehall: (
            <>
              <p>Webbplatsen sätter inga egna kakor och mäter inte besöken. Den har inga formulär.</p>
              <p>
                Webbplatsen drivs hos Vercel. För att kunna visa sidan tar Vercel emot tekniska uppgifter från din
                webbläsare, till exempel din IP-adress.
              </p>
            </>
          ),
        },
        {
          rubrik: "När du bokar ett uppstartsmöte",
          innehall: (
            <>
              <p>
                Bokningen görs i Calendly, som visas på sidan först när du öppnar bokningen. Där lämnar du ditt
                namn, din e-postadress och det du själv skriver. Vi använder uppgifterna för att hålla mötet och
                för att höra av oss om det.
              </p>
              <p>
                Calendly är ett amerikanskt företag och kan sätta egna kakor när kalendern visas.
              </p>
            </>
          ),
        },
        {
          rubrik: "När du mejlar oss",
          innehall: <p>Då får vi din e-postadress och det du skriver, och använder det för att svara dig.</p>,
        },
        {
          rubrik: `Uppgifter i tjänsten ${sajt.produktnamn}`,
          innehall: (
            <p>
              Den här sidan gäller webbplatsen. Verksamheter som använder {sajt.produktnamn} får avtalet för
              tjänsten och ett personuppgiftsbiträdesavtal av oss i samband med uppstarten.
            </p>
          ),
        },
        {
          rubrik: "Dina rättigheter",
          innehall: (
            <p>
              Du har rätt att få veta vilka uppgifter vi har om dig, att få dem rättade eller raderade, och att
              invända mot eller begränsa hur de används.{epost.length > 0 && <> Hör av dig till {kontakt}.</>} Du
              kan också klaga hos Integritetsskyddsmyndigheten, <a href="https://www.imy.se">imy.se</a>.
            </p>
          ),
        },
      ]}
    />
  );
}
