import type { Metadata } from "next";
import { sajt } from "@/konfig/sajt";
import { foretagsuppgifter } from "@/lib/foretag";
import { Juridiksida } from "@/komponenter/sektioner/Juridiksida";

export const metadata: Metadata = {
  title: `Integritetspolicy – ${sajt.produktnamn}`,
};

/** Hur länge uppgifter om den som hört av sig utan att bli kund sparas, räknat från den senaste kontakten. */
const MANADER_UTAN_KONTAKT = 12;

/**
 * Dagen då Vercel Inc., Calendly LLC och Google LLC senast lästes som aktiva
 * i förteckningen på dataprivacyframework.gov/list. Kontrollera igen minst en
 * gång om året och när en leverantör byts, och ändra datumet då.
 */
const DPF_KONTROLLERAD = "6 december 2026";

/**
 * Gäller WEBBPLATSEN, inte tjänsten: avtalet och personuppgiftsbiträdesavtalet
 * för tjänsten lämnas vid uppstarten (beslut 2026-12-06).
 *
 * Det som står här är det webbplatsen faktiskt gör (läst ur koden och
 * kontrollerat i webbläsaren 2026-12-06: inga egna kakor, ingen
 * besöksstatistik, inga formulär; typsnitten ligger på den egna servern;
 * Calendly laddas först när besökaren öppnar bokningen) och det ägaren har
 * beslutat 2026-12-06: berättigat intresse som rättslig grund och 12 månaders
 * lagring efter den senaste kontakten. Avvägningen bakom den rättsliga
 * grunden, och källorna för det som sägs om leverantörerna, står i
 * docs/intresseavvagning-webbplatsen.md.
 *
 * Ändras något av det (statistik, formulär, video, en ny leverantör) ska
 * sidan och avvägningen ändras samtidigt. Lova inget här som inte görs.
 */
export default function Integritetspolicy() {
  const f = foretagsuppgifter();
  const kontakt = f.epost.map((adress, i) => (
    <span key={adress}>
      {i > 0 && " eller "}
      <a href={`mailto:${adress}`}>{adress}</a>
    </span>
  ));
  const harKontakt = f.epost.length > 0;

  return (
    <Juridiksida
      titel="Integritetspolicy"
      ingress={`Så hanteras personuppgifter på webbplatsen ${sajt.doman.replace(/^https?:\/\/(www\.)?/, "")}, när du bokar ett möte med oss och när du hör av dig.`}
      avsnitt={[
        {
          rubrik: "Vem som ansvarar",
          innehall: (
            <>
              <p>
                {sajt.produktnamn} är en tjänst som tillhandahålls av {f.namn ?? sajt.produktnamn}
                {f.form && <>, en {f.form}</>}. {f.namn ?? sajt.produktnamn} är personuppgiftsansvarig för
                uppgifterna som beskrivs här.{harKontakt && <> Du når oss på {kontakt}.</>}
              </p>
              <p>
                Fullständiga uppgifter om företaget står under <a href="/foretagsuppgifter">Företagsuppgifter</a>.
              </p>
            </>
          ),
        },
        {
          rubrik: "När du besöker webbplatsen",
          innehall: (
            <>
              <p>Webbplatsen sätter inga egna kakor och mäter inte besöken. Den har inga formulär.</p>
              <p>
                Webbplatsen drivs hos Vercel. För att kunna visa sidan och hålla den säker tar Vercel emot
                tekniska uppgifter från din webbläsare, till exempel din IP-adress.
              </p>
              <p>
                <strong>Rättslig grund:</strong> vårt berättigade intresse av att kunna visa webbplatsen och
                hålla den säker.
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
                namn, din e-postadress och det du själv skriver. Vi använder uppgifterna för att boka, hålla och
                följa upp mötet. Bokningen hamnar också i vår kalender och bekräftas med e-post.
              </p>
              <p>Calendly kan sätta egna kakor när kalendern visas.</p>
              <p>
                <strong>Rättslig grund:</strong> vårt berättigade intresse av att kunna hålla det möte du har
                bett om och besvara din förfrågan. Är det du själv som ska ingå avtalet, till exempel som
                enskild näringsidkare, är grunden i stället att vi gör det du har bett om innan ett avtal ingås.
              </p>
            </>
          ),
        },
        {
          rubrik: "När du mejlar oss eller anmäler intresse",
          innehall: (
            <>
              <p>
                Då får vi din e-postadress och det du skriver, till exempel ditt namn, din verksamhet, ditt
                telefonnummer och vilket bokningssystem du använder. Vi använder uppgifterna för att svara dig
                och, om du har anmält intresse, för att höra av oss när vi kan hjälpa din verksamhet.
              </p>
              <p>
                <strong>Rättslig grund:</strong> vårt berättigade intresse av att besvara förfrågningar från
                verksamheter som är intresserade av tjänsten.
              </p>
            </>
          ),
        },
        {
          rubrik: "Vilka som tar emot uppgifterna",
          innehall: (
            <>
              <p>
                Vi säljer inte uppgifter och lämnar dem inte vidare för andras marknadsföring. De hanteras av
                leverantörer som vi använder för att driva webbplatsen och sköta kontakten med dig:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>Vercel, som driver webbplatsen.</li>
                <li>Calendly, som sköter bokningen av möten.</li>
                <li>Google, som tillhandahåller vår e-post.</li>
              </ul>
              <p>
                De tre är amerikanska företag, och uppgifterna kan därför behandlas i USA. Alla tre är anslutna
                till EU–U.S. Data Privacy Framework, som enligt EU-kommissionens beslut ger en skyddsnivå som
                motsvarar den inom EU (kontrollerat i den officiella förteckningen {DPF_KONTROLLERAD}).
              </p>
            </>
          ),
        },
        {
          rubrik: "Hur länge uppgifterna sparas",
          innehall: (
            <>
              <p>
                Har du hört av dig eller bokat ett möte utan att bli kund raderar vi dina uppgifter senast{" "}
                {MANADER_UTAN_KONTAKT} månader efter vår senaste kontakt. Du kan när som helst be oss radera dem
                tidigare.
              </p>
              <p>
                Blir du kund gäller avtalet för tjänsten. Uppgifter som vi enligt lag måste spara längre, till
                exempel i bokföringen, sparar vi så länge lagen kräver.
              </p>
            </>
          ),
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
            <>
              <p>
                Du har rätt att få veta vilka uppgifter vi har om dig och att få en kopia av dem, att få
                felaktiga uppgifter rättade, att få uppgifter raderade och att begära att vi begränsar hur de
                används. Du har också rätt att invända mot behandling som grundar sig på vårt berättigade
                intresse.{harKontakt && <> Hör av dig till {kontakt}.</>}
              </p>
              <p>
                Du behöver inte lämna några uppgifter för att besöka webbplatsen. För att boka ett möte behövs
                ditt namn och din e-postadress. Vi fattar inga automatiska beslut om dig och gör ingen
                profilering.
              </p>
              <p>
                Är du inte nöjd med hur vi hanterar dina uppgifter kan du klaga hos Integritetsskyddsmyndigheten,{" "}
                <a href="https://www.imy.se">imy.se</a>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
